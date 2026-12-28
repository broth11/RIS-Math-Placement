window.UNITS=window.UNITS||{};
window.UNITS.s1={
 "id": "s1",
 "no": 1,
 "title": "Collecting Data",
 "pages": [
  {
   "n": 1,
   "title": "The statistical process",
   "skills": "1.1",
   "topic": "Asking questions with data",
   "uses": [],
   "goal": "Name the four steps of the statistical process, and find the population, the sample and the variable in a study.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s1-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the right order of the statistical process?",
     "opts": [
      {
       "t": "Ask a question, collect data, analyze the data, make a conclusion",
       "fb": "Each step uses the step before it.",
       "ok": true
      },
      {
       "t": "Collect data, ask a question, make a conclusion, analyze the data",
       "fb": "Without a question you do not know which data you need.",
       "ok": false,
       "y": "Started with the data."
      },
      {
       "t": "Ask a question, make a conclusion, collect data, analyze the data",
       "fb": "The conclusion must come from the data.",
       "ok": false,
       "y": "Decided on the answer first."
      },
      {
       "t": "Analyze the data, collect data, ask a question, make a conclusion",
       "fb": "There is nothing to analyze yet.",
       "ok": false,
       "y": "Mixed up the order of the middle steps."
      }
     ],
     "sol": [
      {
       "p": "Ask for each step what it needs before it can begin."
      },
      {
       "w": "Question $\\to$ data $\\to$ analysis $\\to$ conclusion",
       "r": "Read each arrow as \"is needed for\".",
       "rules": [
        [
         "Statistical process",
         "ask a question, collect data, analyze the data, make a conclusion",
         ""
        ]
       ],
       "y": "Each step depends on the one before it: a conclusion is only as good as the question and the data behind it."
      },
      {
       "k": "A conclusion needs an analysis, an analysis needs data, and data need a question."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A city wants to know how many liters of water its homes use in a day. It measures $300$ homes. What is the population?",
     "opts": [
      {
       "t": "The number of liters used",
       "fb": "This is the variable.",
       "ok": false,
       "y": "Named what was measured."
      },
      {
       "t": "All homes in the city",
       "fb": "The question is about all of them.",
       "ok": true
      },
      {
       "t": "All the people in the city",
       "fb": "The question is about homes.",
       "ok": false,
       "y": "Changed the individuals from homes to people."
      },
      {
       "t": "The $300$ homes that were measured",
       "fb": "This is the sample.",
       "ok": false,
       "y": "Mixed up sample and population."
      }
     ],
     "sol": [
      {
       "p": "Read the question that the city asked, not the way it got the data."
      },
      {
       "w": "\"Its homes\" means every home in the city",
       "r": "Find who the question is about.",
       "rules": [
        [
         "Population and sample",
         "population: everyone the question is about; sample: the part that gives data",
         ""
        ]
       ],
       "y": "A whole population is often too large to ask, so a part of it must speak for all."
      },
      {
       "k": "The conclusion will be a sentence that begins with \"Homes in this city use...\", so the city's homes are the population."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is a statistical question?",
     "opts": [
      {
       "t": "How long do students at this school sleep on a school night?",
       "fb": "The answers vary from student to student.",
       "ok": true
      },
      {
       "t": "How many days are there in March?",
       "fb": "There is a single answer.",
       "ok": false,
       "y": "Chose a question about a number, but without variability."
      },
      {
       "t": "How tall is the school building?",
       "fb": "One measurement answers it.",
       "ok": false,
       "y": "Chose a measurement of one thing."
      },
      {
       "t": "Did Mai sleep for $8$ hours last night?",
       "fb": "This is about one person on one night.",
       "ok": false,
       "y": "Used the right topic but only one value."
      }
     ],
     "sol": [
      {
       "p": "Ask if you would need many data values that differ from each other."
      },
      {
       "w": "Different students sleep for different times",
       "r": "Look for variability in the answers.",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         ""
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "A dotplot of the answers would have many columns. For the days in March it would have one."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A study asks $80$ of the $950$ members of a gym how often they visit. Of these, $60\\%$ say \"at least twice a week\". Which sentence is a careful conclusion?",
     "opts": [
      {
       "t": "About $60\\%$ of the members of this gym probably visit at least twice a week.",
       "fb": "It speaks about the population and says \"about\".",
       "ok": true
      },
      {
       "t": "About $60\\%$ of all people in the country visit a gym at least twice a week.",
       "fb": "Only members of one gym were asked.",
       "ok": false,
       "y": "Went far beyond the population."
      },
      {
       "t": "Exactly $60\\%$ of the members of this gym visit at least twice a week.",
       "fb": "Another sample would give a slightly different percent.",
       "ok": false,
       "y": "Took the sample result as exact for everyone."
      },
      {
       "t": "$60$ members visit at least twice a week.",
       "fb": "$60\\%$ of $80$ is $48$ people.",
       "ok": false,
       "y": "Read a percent as a count."
      }
     ],
     "sol": [
      {
       "p": "Decide who the result can speak for, and how certain it is."
      },
      {
       "w": "Population: the members of this gym",
       "r": "The sample was taken from them."
      },
      {
       "w": "\"About\" and \"probably\"",
       "r": "A sample gives an estimate.",
       "rules": [
        [
         "Population and sample",
         "population: everyone the question is about; sample: the part that gives data",
         ""
        ]
       ],
       "y": "A whole population is often too large to ask, so a part of it must speak for all."
      },
      {
       "k": "In the sample, $0.60 \\times 80 = 48$ people gave this answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A farmer wants to know which of two foods helps chickens grow faster. Match the actions with the steps of the statistical process.\n\nI. Draw boxplots of the masses for each food.\n\nII. Weigh $40$ chickens after $6$ weeks on the two foods.\n\nIII. Decide to use the second food.",
     "opts": [
      {
       "t": "I: conclude, II: collect, III: analyze",
       "fb": "A decision comes at the end.",
       "ok": false,
       "y": "Swapped the last two steps."
      },
      {
       "t": "I: collect, II: analyze, III: conclude",
       "fb": "The graph is made from data that already exist.",
       "ok": false,
       "y": "Took drawing a graph as collecting data."
      },
      {
       "t": "I: analyze, II: conclude, III: collect",
       "fb": "Weighing gives the data.",
       "ok": false,
       "y": "Swapped collecting and concluding."
      },
      {
       "t": "I: analyze, II: collect, III: conclude",
       "fb": "Graphs belong to the analysis.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "For each action, ask if it makes data, describes data or uses data for a decision."
      },
      {
       "w": "II makes data, I describes data, III uses them",
       "r": "Sort the three actions.",
       "rules": [
        [
         "Statistical process",
         "ask a question, collect data, analyze the data, make a conclusion",
         ""
        ]
       ],
       "y": "Each step depends on the one before it: a conclusion is only as good as the question and the data behind it."
      },
      {
       "k": "In the order II, I, III, the actions follow each other in a natural way after the question."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Lunch at school",
     "stem": "A school with $1200$ students wants to know how much money its students spend on lunch. It asks $75$ of them.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name the population and the sample.",
       "sol": [
        {
         "p": "The population comes from the question, and the sample is the part that gives data."
        },
        {
         "w": "Population: all $1200$ students of the school",
         "r": "The question is about \"its students\".",
         "m": "A1"
        },
        {
         "w": "Sample: the $75$ students who were asked",
         "r": "They give the data.",
         "m": "A1",
         "rules": [
          [
           "Population and sample",
           "population: everyone the question is about; sample: the part that gives data",
           ""
          ]
         ],
         "y": "A whole population is often too large to ask, so a part of it must speak for all."
        },
        {
         "k": "The $75$ students belong to the $1200$, as a sample must belong to its population."
        }
       ],
       "ans": "Population: all $1200$ students; sample: the $75$ asked"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Name the variable and say if it is categorical or quantitative.",
       "sol": [
        {
         "p": "Ask what is written down for each student."
        },
        {
         "w": "The money spent on lunch",
         "r": "Name the variable.",
         "m": "A1"
        },
        {
         "w": "Quantitative, because it is an amount of money",
         "r": "Decide on the type.",
         "m": "A1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           ""
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "It makes sense to find a mean of these values, so they are quantitative."
        }
       ],
       "ans": "Money spent on lunch; quantitative"
      }
     ],
     "marks": 4
    },
    {
     "id": "s1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Tired drivers",
     "stem": "A bus company worries that its drivers are tired. It asks, \"How many hours do our drivers sleep before a workday?\"",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why this is a statistical question.",
       "sol": [
        {
         "p": "Think about the answers of different drivers on different days."
        },
        {
         "w": "The answer varies from driver to driver",
         "r": "Look for variability.",
         "m": "A1"
        },
        {
         "w": "So data from many drivers are needed",
         "r": "Say what follows.",
         "m": "R1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           ""
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "The question \"How many drivers work here?\" has one fixed answer and is not statistical."
        }
       ],
       "ans": "The sleep times vary, so data are needed"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Describe how the company could carry out the other three steps.",
       "sol": [
        {
         "p": "Go through collecting, analyzing and concluding, one sentence for each."
        },
        {
         "w": "Collect: choose drivers at random and ask how long they slept",
         "r": "Say who gives data and what is asked.",
         "m": "A1"
        },
        {
         "w": "Analyze: draw a histogram and find the mean or the median",
         "r": "Describe the data.",
         "m": "A1"
        },
        {
         "w": "Conclude: answer the question, for example \"Our drivers typically sleep about $6$ hours\"",
         "r": "Go back to the question.",
         "m": "A1",
         "rules": [
          [
           "Statistical process",
           "ask a question, collect data, analyze the data, make a conclusion",
           ""
          ]
         ],
         "y": "Each step depends on the one before it: a conclusion is only as good as the question and the data behind it."
        },
        {
         "k": "The conclusion uses the same words as the question, hours of sleep before a workday."
        }
       ],
       "ans": "Random sample of drivers; histogram and center; an answer to the question"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Why might drivers not tell their manager the truth?",
       "sol": [
        {
         "p": "Imagine being a tired driver who is asked by the manager."
        },
        {
         "w": "They may fear trouble at work, so they may say that they slept longer",
         "r": "Give a reason and its effect.",
         "m": "R1",
         "rules": [
          [
           "Response bias",
           "something in the way of asking leads to untrue answers",
           ""
          ]
         ],
         "y": "Wording, an interviewer or a private topic can push answers in one direction."
        },
        {
         "k": "A form without names would reduce this fear."
        }
       ],
       "ans": "They may fear trouble and report more sleep"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two questions about phones",
     "stem": "A student wants to study phone use at a school and writes two questions.\n\n- Question 1: \"Do students use phones too much?\"\n- Question 2: \"How many minutes do Grade 11 students at our school use their phones on a school day?\"",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which question is better for a study? Give two reasons.",
       "sol": [
        {
         "p": "A good question says who is studied and what is measured."
        },
        {
         "w": "Question 2, because it says who is studied, Grade 11 students at the school",
         "r": "Check for the population.",
         "m": "R1"
        },
        {
         "w": "It also says what is measured, the minutes on a school day",
         "r": "Check for the variable.",
         "m": "R1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           ""
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "Two people could disagree about \"too much\" with the same data, so Question 1 has no clear answer."
        }
       ],
       "ans": "Question 2: it names the population and a variable that can be measured"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The student asks $30$ Grade 11 students and finds a mean of $142$ minutes. Write a conclusion.",
       "sol": [
        {
         "p": "Speak about the population, use \"about\" and name the variable with its unit."
        },
        {
         "w": "Grade 11 students at the school",
         "r": "Name the population.",
         "m": "A1"
        },
        {
         "w": "Use their phones for about $142$ minutes on a school day on average",
         "r": "Give the estimate in context.",
         "m": "A1",
         "rules": [
          [
           "Population and sample",
           "population: everyone the question is about; sample: the part that gives data",
           ""
          ]
         ],
         "y": "A whole population is often too large to ask, so a part of it must speak for all."
        },
        {
         "k": "$142$ minutes is about $2$ hours and $22$ minutes, a reasonable time."
        }
       ],
       "ans": "Grade 11 students at the school use their phones about $142$ minutes a day on average"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What new question could follow from this result?",
       "sol": [
        {
         "p": "The process can start again. Think of a comparison or a cause."
        },
        {
         "w": "For example: \"Do Grade 7 students use their phones for less time than Grade 11 students?\"",
         "r": "Name the groups and the variable.",
         "m": "A1",
         "rules": [
          [
           "Statistical process",
           "ask a question, collect data, analyze the data, make a conclusion",
           ""
          ]
         ],
         "y": "Each step depends on the one before it: a conclusion is only as good as the question and the data behind it."
        },
        {
         "k": "The new question again names who is studied and what is measured."
        }
       ],
       "ans": "For example, a comparison of two grades"
      }
     ],
     "marks": 5
    },
    {
     "id": "s1-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A report with a gap",
     "stem": "A sports magazine writes: \"Runners now prefer morning runs. We asked $64$ people at a running event that started at $6$ a.m., and $75\\%$ said that they prefer to run in the morning.\"",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name the population that the headline speaks about, and the sample.",
       "sol": [
        {
         "p": "Compare who the first sentence is about with who was asked."
        },
        {
         "w": "Population: all runners",
         "r": "\"Runners\" has no limit in the first sentence.",
         "m": "A1"
        },
        {
         "w": "Sample: the $64$ people at the event",
         "r": "They gave the data.",
         "m": "A1",
         "rules": [
          [
           "Population and sample",
           "population: everyone the question is about; sample: the part that gives data",
           ""
          ]
         ],
         "y": "A whole population is often too large to ask, so a part of it must speak for all."
        },
        {
         "k": "$75\\%$ of the sample is $48$ people, and the magazine speaks for all runners on this basis."
        }
       ],
       "ans": "Population: all runners; sample: $64$ people at the event"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In which step of the statistical process is the main problem? Explain.",
       "sol": [
        {
         "p": "Go through the four steps and ask where the result was pushed to one side."
        },
        {
         "w": "Collecting the data",
         "r": "Name the step.",
         "m": "A1"
        },
        {
         "w": "People who come to an event at $6$ a.m. are more likely to enjoy morning runs than other runners",
         "r": "Say how the sample is special.",
         "m": "R1",
         "rules": [
          [
           "Convenience sample",
           "the people who are easiest to reach",
           ""
          ]
         ],
         "y": "Those people are often alike in some way that matters for the question."
        },
        {
         "k": "A perfect analysis of these $64$ answers would still give a wrong picture of all runners."
        }
       ],
       "ans": "Collecting data: the sample favors people who like mornings"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The magazine repeats the survey at $20$ early events with $1280$ people. Does this solve the problem?",
       "sol": [
        {
         "p": "Ask if the method has changed or only the number of people."
        },
        {
         "w": "No",
         "r": "State the answer.",
         "m": "A1"
        },
        {
         "w": "The larger sample is taken in the same way and still leaves out runners who do not like mornings",
         "r": "Explain why size does not help.",
         "m": "R1",
         "rules": [
          [
           "Bias",
           "a method that tends to give results on one side of the truth",
           ""
          ]
         ],
         "y": "A larger sample taken in the same way repeats the same error."
        },
        {
         "k": "$1280 = 20 \\times 64$: the same mistake is made twenty times."
        }
       ],
       "ans": "No, the method is still biased"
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
   "title": "Three ways to choose a sample",
   "skills": "1.2",
   "topic": "Sampling",
   "uses": [],
   "goal": "Recognize convenience, voluntary response and simple random samples, and choose a simple random sample.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s1-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What makes a sample a simple random sample of $30$ students?",
     "opts": [
      {
       "t": "The students were met without any plan.",
       "fb": "\"Without a plan\" is not the same as \"by chance\".",
       "ok": false,
       "y": "Used the everyday meaning of \"random\"."
      },
      {
       "t": "The students who wanted to take part were chosen.",
       "fb": "These people chose themselves.",
       "ok": false,
       "y": "Described a voluntary response sample."
      },
      {
       "t": "The sample has the same number of boys and girls.",
       "fb": "A random sample may have more of one or the other.",
       "ok": false,
       "y": "Thought that random means balanced."
      },
      {
       "t": "Every group of $30$ students has the same chance of being chosen.",
       "fb": "Chance alone picks the group.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "In statistics, \"random\" means that a chance process makes the choice, such as names in a hat."
      },
      {
       "w": "All groups of $30$ are equally likely",
       "r": "Think of drawing $30$ names from a well mixed box.",
       "rules": [
        [
         "Simple random sample",
         "every group of $n$ members has the same chance of being chosen",
         ""
        ]
       ],
       "y": "Chance alone picks the sample, so no kind of person is favored."
      },
      {
       "k": "With names in a box, a group of $30$ friends is just as likely as any other group of $30$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student stands at the library door and asks the first $25$ people who come out about their reading. The student calls this a random sample. What is it?",
     "opts": [
      {
       "t": "A convenience sample",
       "fb": "These are the people who are easy to reach.",
       "ok": true
      },
      {
       "t": "A voluntary response sample",
       "fb": "The student chose whom to ask.",
       "ok": false,
       "y": "Mixed up who makes the choice."
      },
      {
       "t": "A simple random sample, because the student does not know who will come out",
       "fb": "People who never use the library have no chance.",
       "ok": false,
       "y": "Took \"not planned\" as \"random\"."
      },
      {
       "t": "The whole population",
       "fb": "Many people are not there.",
       "ok": false,
       "y": "Took the people at one place as everyone."
      }
     ],
     "sol": [
      {
       "p": "Ask who decided that these $25$ people are in the sample, and if everyone had the same chance."
      },
      {
       "w": "The place and the time decided, not a chance process",
       "r": "Look at how people got into the sample.",
       "rules": [
        [
         "Convenience sample",
         "the people who are easiest to reach",
         ""
        ]
       ],
       "y": "Those people are often alike in some way that matters for the question."
      },
      {
       "k": "People at a library probably read more than others, so the result would be too high."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want a simple random sample of $20$ of the $640$ workers in a factory. What do you do first?",
     "opts": [
      {
       "t": "Ask for $20$ volunteers",
       "fb": "The workers would choose themselves.",
       "ok": false,
       "y": "Used voluntary response."
      },
      {
       "t": "Give every worker a different number from $1$ to $640$",
       "fb": "Then a generator can choose.",
       "ok": true
      },
      {
       "t": "Choose $20$ random numbers",
       "fb": "The numbers need a meaning first.",
       "ok": false,
       "y": "Skipped a step."
      },
      {
       "t": "Walk through the factory and choose $20$ faces",
       "fb": "Your eyes are not a chance process.",
       "ok": false,
       "y": "Chose by hand."
      }
     ],
     "sol": [
      {
       "p": "A generator can only choose numbers, so connect the workers with numbers."
      },
      {
       "w": "Number the list from $1$ to $640$",
       "r": "Each worker gets one number.",
       "rules": [
        [
         "Random numbers",
         "number every member, let a generator choose, skip repeats, stop at $n$",
         ""
        ]
       ],
       "y": "Each number is equally likely, so each member is as well."
      },
      {
       "k": "With only the numbers $1$ to $600$, forty workers would have no chance."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A radio station asks, \"Should the speed limit be lower? Call us!\" Of $900$ callers, $82\\%$ say no. What can you conclude?",
     "opts": [
      {
       "t": "About $82\\%$ of all drivers are against a lower limit.",
       "fb": "The callers are not like all drivers.",
       "ok": false,
       "y": "Trusted a voluntary response sample."
      },
      {
       "t": "The $82\\%$ is probably higher than the percent among all listeners who think so.",
       "fb": "People who are angry are more likely to call.",
       "ok": true
      },
      {
       "t": "Nobody wants a lower limit.",
       "fb": "$18\\%$ of the callers do.",
       "ok": false,
       "y": "Read a large percent as everyone."
      },
      {
       "t": "The result is exact, because $900$ is a large number.",
       "fb": "Size does not repair a poor method.",
       "ok": false,
       "y": "Trusted the size of the sample."
      }
     ],
     "sol": [
      {
       "p": "Ask who takes the time to call, and what they probably think."
      },
      {
       "w": "Drivers who feel strongly against the change call more often",
       "r": "Find the direction of the error.",
       "rules": [
        [
         "Voluntary response sample",
         "people decide for themselves to answer",
         ""
        ]
       ],
       "y": "People with strong opinions answer more often, so they are counted too much."
      },
      {
       "k": "$18\\%$ of $900$ is $162$ callers in favor. Many others in favor may not have found it worth a call."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A theater has $400$ seats, numbered from $1$ to $400$. A generator gives these numbers:\n\n$317, \\; 52, \\; 488, \\; 9, \\; 52, \\; 400, \\; 126, \\; 73$\n\nWhich seats are the first five of a simple random sample?",
     "opts": [
      {
       "t": "$9, \\; 52, \\; 73, \\; 126, \\; 317$",
       "fb": "Use the order in which the numbers appear.",
       "ok": false,
       "y": "Sorted the numbers and took the smallest."
      },
      {
       "t": "$317, \\; 52, \\; 488, \\; 9, \\; 52$",
       "fb": "One number is too large and one is repeated.",
       "ok": false,
       "y": "Took the first five numbers without a check."
      },
      {
       "t": "$317, \\; 52, \\; 9, \\; 400, \\; 126$",
       "fb": "$488$ is not a seat, and the second $52$ is a repeat.",
       "ok": true
      },
      {
       "t": "$317, \\; 52, \\; 9, \\; 126, \\; 73$",
       "fb": "$400$ is a seat too.",
       "ok": false,
       "y": "Left out the last number of the list."
      }
     ],
     "sol": [
      {
       "p": "Go through the list from left to right. Skip numbers with no seat and numbers that were already used."
      },
      {
       "w": "Keep $317$, $52$. Skip $488$. Keep $9$. Skip $52$. Keep $400$, $126$",
       "r": "Stop after five seats.",
       "rules": [
        [
         "Random numbers",
         "number every member, let a generator choose, skip repeats, stop at $n$",
         ""
        ]
       ],
       "y": "Each number is equally likely, so each member is as well."
      },
      {
       "k": "All five numbers are different and lie from $1$ to $400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Which kind of sample?",
     "stem": "Name the kind of sample in each case and give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A hotel puts a card in every room: \"Tell us what you think!\" It uses the $90$ cards that come back.",
       "sol": [
        {
         "p": "Ask who decides that a guest is in the sample."
        },
        {
         "w": "Voluntary response sample",
         "r": "Name the kind.",
         "m": "A1"
        },
        {
         "w": "The guests decide for themselves to answer",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Voluntary response sample",
           "people decide for themselves to answer",
           ""
          ]
         ],
         "y": "People with strong opinions answer more often, so they are counted too much."
        },
        {
         "k": "Guests with a very good or very bad stay are more likely to fill in a card."
        }
       ],
       "ans": "Voluntary response: the guests choose to answer"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A teacher writes the names of all $32$ students on equal pieces of paper, mixes them and draws $6$.",
       "sol": [
        {
         "p": "Ask if chance makes the choice and if all groups are equally likely."
        },
        {
         "w": "Simple random sample",
         "r": "Name the kind.",
         "m": "A1"
        },
        {
         "w": "Every group of $6$ students has the same chance",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Simple random sample",
           "every group of $n$ members has the same chance of being chosen",
           ""
          ]
         ],
         "y": "Chance alone picks the sample, so no kind of person is favored."
        },
        {
         "k": "The papers are equal and mixed, so no name is easier to draw."
        }
       ],
       "ans": "Simple random sample: every group of $6$ is equally likely"
      }
     ],
     "marks": 4
    },
    {
     "id": "s1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Choosing trees",
     "stem": "A park has $850$ trees, numbered from $1$ to $850$. A worker wants to check a simple random sample of $40$ trees for a disease.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe how to choose the sample with a random number generator.",
       "sol": [
        {
         "p": "Say which numbers are used, what happens with repeats and when to stop."
        },
        {
         "w": "Let the generator give whole numbers from $1$ to $850$",
         "r": "The trees already have numbers.",
         "m": "A1"
        },
        {
         "w": "Skip every number that was already chosen",
         "r": "One tree cannot be checked twice.",
         "m": "A1"
        },
        {
         "w": "Stop when there are $40$ different numbers, and check these trees",
         "r": "Link the numbers with the trees.",
         "m": "A1",
         "rules": [
          [
           "Random numbers",
           "number every member, let a generator choose, skip repeats, stop at $n$",
           ""
          ]
         ],
         "y": "Each number is equally likely, so each member is as well."
        },
        {
         "k": "The method reaches every tree, also those far from the path."
        }
       ],
       "ans": "Random whole numbers from $1$ to $850$, no repeats, until $40$ trees are chosen"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A friend suggests checking the $40$ trees next to the entrance. Name this kind of sample, and explain why the result may be wrong.",
       "sol": [
        {
         "p": "Think about how trees at the entrance could be different."
        },
        {
         "w": "Convenience sample",
         "r": "Name the kind.",
         "m": "A1"
        },
        {
         "w": "Many people touch the trees at the entrance, so they may be ill more often than other trees",
         "r": "Say how they may differ.",
         "m": "R1",
         "rules": [
          [
           "Convenience sample",
           "the people who are easiest to reach",
           ""
          ]
         ],
         "y": "Those people are often alike in some way that matters for the question."
        },
        {
         "k": "The disease could also be carried in by visitors, which again affects the entrance most."
        }
       ],
       "ans": "Convenience sample; trees at the entrance may differ from the rest"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In the random sample, $6$ trees have the disease. Estimate the number of ill trees in the park, to the nearest whole number.",
       "sol": [
        {
         "p": "Use the share in the sample as an estimate for the whole park."
        },
        {
         "w": "$\\dfrac{6}{40} = 0.15$",
         "r": "Find the share in the sample.",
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
         "w": "$0.15 \\times 850 = 127.5 \\approx 128$",
         "r": "Take this share of all the trees.",
         "m": "A1"
        },
        {
         "k": "$850$ is a little more than $21$ times $40$, and $21 \\times 6 = 126$."
        }
       ],
       "ans": "About $128$ trees"
      }
     ],
     "marks": 7
    },
    {
     "id": "s1-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Asking about homework",
     "stem": "A principal wants to know what the $900$ students of a school think about homework. Three plans are suggested.\n\n- Plan 1: Ask the $45$ students in the math club.\n- Plan 2: Post a question on the school's web page and use all answers.\n- Plan 3: Number the students from $1$ to $900$, and let a generator choose $45$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name the kind of sample in Plan 1 and in Plan 2.",
       "sol": [
        {
         "p": "Find out who makes the choice in each plan."
        },
        {
         "w": "Plan 1: convenience sample",
         "r": "One group that is easy to reach.",
         "m": "A1",
         "rules": [
          [
           "Convenience sample",
           "the people who are easiest to reach",
           ""
          ]
         ],
         "y": "Those people are often alike in some way that matters for the question."
        },
        {
         "w": "Plan 2: voluntary response sample",
         "r": "The students decide to answer.",
         "m": "A1",
         "rules": [
          [
           "Voluntary response sample",
           "people decide for themselves to answer",
           ""
          ]
         ],
         "y": "People with strong opinions answer more often, so they are counted too much."
        },
        {
         "k": "In neither plan does chance choose the students."
        }
       ],
       "ans": "Plan 1: convenience; Plan 2: voluntary response"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For Plan 1, say in which direction the result is probably wrong.",
       "sol": [
        {
         "p": "Think about how the math club feels about homework compared with other students."
        },
        {
         "w": "Members of a math club probably like homework more than other students",
         "r": "Compare the groups.",
         "m": "R1"
        },
        {
         "w": "The result would show too much support for homework",
         "r": "Give the direction.",
         "m": "A1",
         "rules": [
          [
           "Bias",
           "a method that tends to give results on one side of the truth",
           ""
          ]
         ],
         "y": "A larger sample taken in the same way repeats the same error."
        },
        {
         "k": "Not one of the $45$ is a student who avoids math."
        }
       ],
       "ans": "It would overestimate the support for homework"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why Plan 3 is the best plan although it has only $45$ students.",
       "sol": [
        {
         "p": "Compare the way of choosing, not the number of answers."
        },
        {
         "w": "Every group of $45$ students has the same chance",
         "r": "Name the kind of sample.",
         "m": "R1"
        },
        {
         "w": "So the sample tends to represent all $900$ students",
         "r": "Say why this matters.",
         "m": "R1",
         "rules": [
          [
           "Simple random sample",
           "every group of $n$ members has the same chance of being chosen",
           ""
          ]
         ],
         "y": "Chance alone picks the sample, so no kind of person is favored."
        },
        {
         "k": "Even $500$ answers in Plan 2 would come only from students who wanted to give their opinion."
        }
       ],
       "ans": "Chance chooses the students, so the sample tends to be like the whole school"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Is it a simple random sample?",
     "stem": "A company has $300$ workers: $200$ in Building A and $100$ in Building B. The manager wants to ask $30$ of them.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Plan 1: toss a coin. Heads: ask $30$ workers chosen at random from Building A. Tails: ask $30$ chosen at random from Building B. Is this a simple random sample of the workers? Explain.",
       "sol": [
        {
         "p": "Test the definition: can every group of $30$ workers be chosen?"
        },
        {
         "w": "No",
         "r": "State the answer.",
         "m": "A1"
        },
        {
         "w": "A group with workers from both buildings can never be chosen",
         "r": "Find groups with no chance.",
         "m": "R1",
         "rules": [
          [
           "Simple random sample",
           "every group of $n$ members has the same chance of being chosen",
           ""
          ]
         ],
         "y": "Chance alone picks the sample, so no kind of person is favored."
        },
        {
         "k": "Chance is used twice in this plan, but the groups of $30$ are still not equally likely."
        }
       ],
       "ans": "No, mixed groups are impossible"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In Plan 1, does every worker have the same chance of being asked? Give both probabilities to $4$ decimal places.",
       "sol": [
        {
         "p": "Multiply the chance of the building by the chance inside the building."
        },
        {
         "w": "Building A: $\\dfrac12 \\times \\dfrac{30}{200} = 0.0750$",
         "r": "Heads, then chosen among $200$.",
         "m": "A1",
         "rules": [
          [
           "Two independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
        },
        {
         "w": "Building B: $\\dfrac12 \\times \\dfrac{30}{100} = 0.1500$, so the chances are different",
         "r": "Tails, then chosen among $100$.",
         "m": "A1"
        },
        {
         "k": "Workers in the smaller building have twice the chance, since the building is half as large."
        }
       ],
       "ans": "No: $0.0750$ and $0.1500$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Describe a correct method, and find each worker's chance in it.",
       "sol": [
        {
         "p": "Put all the workers in one list so that the building plays no role."
        },
        {
         "w": "Number all workers from $1$ to $300$ and let a generator choose $30$ different numbers",
         "r": "Use one list for both buildings.",
         "m": "A1",
         "rules": [
          [
           "Random numbers",
           "number every member, let a generator choose, skip repeats, stop at $n$",
           ""
          ]
         ],
         "y": "Each number is equally likely, so each member is as well."
        },
        {
         "w": "$\\dfrac{30}{300} = 0.1$",
         "r": "Every worker has the same chance.",
         "m": "A1"
        },
        {
         "k": "On average the sample then has $0.1 \\times 200 = 20$ workers from A and $10$ from B."
        }
       ],
       "ans": "One list from $1$ to $300$; chance $0.1$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Bias in surveys",
   "skills": "1.3",
   "topic": "Sampling",
   "uses": [],
   "goal": "Find undercoverage, nonresponse and response bias in a survey, and say in which direction the result is pushed.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s1-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does it mean that a survey method is biased?",
     "opts": [
      {
       "t": "The people who made it are dishonest.",
       "fb": "Bias can happen with the best intentions.",
       "ok": false,
       "y": "Used the everyday meaning of the word."
      },
      {
       "t": "Its result differs a little from the truth.",
       "fb": "Every sample differs a little, also a good one.",
       "ok": false,
       "y": "Mixed up bias with normal variation."
      },
      {
       "t": "It tends to give results that are too high, or too low, again and again.",
       "fb": "Bias pushes in one direction.",
       "ok": true
      },
      {
       "t": "The sample is too small.",
       "fb": "A small random sample is not biased.",
       "ok": false,
       "y": "Mixed up size and method."
      }
     ],
     "sol": [
      {
       "p": "Imagine repeating the survey many times. Ask where the results would lie compared with the truth."
      },
      {
       "w": "Good method: results on both sides of the truth. Biased method: mostly on one side",
       "r": "Compare the two patterns.",
       "rules": [
        [
         "Bias",
         "a method that tends to give results on one side of the truth",
         ""
        ]
       ],
       "y": "A larger sample taken in the same way repeats the same error."
      },
      {
       "k": "A scale that always shows $2$ kg too much gives a wrong mean however often you use it."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A phone survey calls $1000$ people chosen at random from a list of all adults in a town. $620$ do not pick up. What is the main problem?",
     "opts": [
      {
       "t": "Response bias",
       "fb": "This is about untrue answers.",
       "ok": false,
       "y": "Mixed up missing answers with false ones."
      },
      {
       "t": "Undercoverage",
       "fb": "The list has all adults, so everyone could be chosen.",
       "ok": false,
       "y": "Mixed up \"not chosen\" and \"did not answer\"."
      },
      {
       "t": "Voluntary response",
       "fb": "The callers chose the people at random.",
       "ok": false,
       "y": "Thought that not picking up makes it a voluntary sample."
      },
      {
       "t": "Nonresponse",
       "fb": "These people were chosen but gave no answer.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask at which moment people were lost: before the choice, after the choice, or in the answer itself."
      },
      {
       "w": "Chosen, but no answer",
       "r": "People were lost after the choice.",
       "rules": [
        [
         "Nonresponse bias",
         "chosen people cannot be reached or do not answer",
         ""
        ]
       ],
       "y": "Those who do not answer may differ from those who do."
      },
      {
       "k": "People who work late are at home less, so their opinions would be missing."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A survey uses a list of home phone numbers to choose people. You want to check for undercoverage. What do you ask first?",
     "opts": [
      {
       "t": "How large was the sample?",
       "fb": "Size has nothing to do with undercoverage.",
       "ok": false,
       "y": "Looked at the number of people."
      },
      {
       "t": "Who in the population is not on the list?",
       "fb": "These people cannot be chosen.",
       "ok": true
      },
      {
       "t": "How many people did not answer?",
       "fb": "This is about nonresponse.",
       "ok": false,
       "y": "Checked for another kind of bias."
      },
      {
       "t": "Was the question fair?",
       "fb": "This is about response bias.",
       "ok": false,
       "y": "Checked for another kind of bias."
      }
     ],
     "sol": [
      {
       "p": "Undercoverage happens before anyone is called. Look at the list."
      },
      {
       "w": "People with only a mobile phone are missing",
       "r": "Compare the list with the population.",
       "rules": [
        [
         "Undercoverage",
         "some of the population cannot be chosen",
         ""
        ]
       ],
       "y": "A group that is left out may differ from the others, and its answers are missing."
      },
      {
       "k": "Young adults often have no home phone, so their age group would be missing most."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two groups of similar people get two versions of a question.\n\n- Version 1: \"Should the city help poor families?\" Yes: $78\\%$.\n- Version 2: \"Should the city spend more tax money on welfare?\" Yes: $41\\%$.\n\nWhat does this show?",
     "opts": [
      {
       "t": "The wording of a question can change the answers.",
       "fb": "This is a kind of response bias.",
       "ok": true
      },
      {
       "t": "The people in the second group are less kind.",
       "fb": "The groups were similar.",
       "ok": false,
       "y": "Blamed the people, not the question."
      },
      {
       "t": "Many people did not answer.",
       "fb": "Nothing is said about missing answers.",
       "ok": false,
       "y": "Chose the wrong kind of bias."
      },
      {
       "t": "One of the samples must have been too small.",
       "fb": "The groups are similar, and only the wording is different.",
       "ok": false,
       "y": "Looked for the reason in the size."
      }
     ],
     "sol": [
      {
       "p": "The groups are alike. Look for what is different between the two versions."
      },
      {
       "w": "\"Help poor families\" sounds friendly, \"tax money\" sounds like a cost",
       "r": "Compare the words.",
       "rules": [
        [
         "Response bias",
         "something in the way of asking leads to untrue answers",
         ""
        ]
       ],
       "y": "Wording, an interviewer or a private topic can push answers in one direction."
      },
      {
       "k": "A neutral version would mention both the help and the cost."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A school wants to know how many of its students have ever cheated on a test. Teachers ask a random sample of students face to face. The result is $4\\%$. What is most likely?",
     "opts": [
      {
       "t": "The result is useless, because not all students were asked.",
       "fb": "A sample is fine in general.",
       "ok": false,
       "y": "Rejected sampling as a whole."
      },
      {
       "t": "The true percent is lower, because students like to show off.",
       "fb": "Few would admit cheating to a teacher.",
       "ok": false,
       "y": "Chose the wrong direction."
      },
      {
       "t": "The true percent is higher, because students may not tell a teacher the truth.",
       "fb": "The way of asking pushes the answers down.",
       "ok": true
      },
      {
       "t": "The true percent is $4\\%$, because the sample was random.",
       "fb": "A random sample does not make answers honest.",
       "ok": false,
       "y": "Thought that random choice removes every kind of bias."
      }
     ],
     "sol": [
      {
       "p": "The choice of students was fair. Think about what happens when the question is asked."
      },
      {
       "w": "Admitting it to a teacher has risks, so some say \"no\" although it is not true",
       "r": "Find the direction of the error.",
       "rules": [
        [
         "Response bias",
         "something in the way of asking leads to untrue answers",
         ""
        ]
       ],
       "y": "Wording, an interviewer or a private topic can push answers in one direction."
      },
      {
       "k": "A form without names, put into a closed box, would probably give a higher percent."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sunday survey",
     "stem": "A town asks people about a new shopping center. Workers knock on doors on a Sunday morning, at addresses chosen at random from a list of all homes. At $45$ of the $150$ homes nobody opens.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What percent of the chosen homes did not answer?",
       "sol": [
        {
         "p": "Compare the closed doors with all the chosen homes."
        },
        {
         "w": "$\\dfrac{45}{150} = 30\\%$",
         "r": "Divide by the number of chosen homes.",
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
         "k": "The other $105$ homes are $70\\%$."
        }
       ],
       "ans": "$30\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Name the kind of bias this can cause, and explain.",
       "sol": [
        {
         "p": "The homes were chosen but gave no data. Ask who is not at home on a Sunday morning."
        },
        {
         "w": "Nonresponse bias",
         "r": "Name it.",
         "m": "A1"
        },
        {
         "w": "People who go shopping or work on Sundays may think differently about a new shopping center",
         "r": "Say how they may differ.",
         "m": "R1",
         "rules": [
          [
           "Nonresponse bias",
           "chosen people cannot be reached or do not answer",
           ""
          ]
         ],
         "y": "Those who do not answer may differ from those who do."
        },
        {
         "k": "If the missing people had the same opinions as the others, there would be no bias."
        }
       ],
       "ans": "Nonresponse bias: people who are out may have other opinions"
      }
     ],
     "marks": 3
    },
    {
     "id": "s1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Internet and age",
     "stem": "A company wants to know how adults in a province use banks. It sends an online form to a random sample of $2000$ people from its list of email addresses. It gets $480$ answers.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain how undercoverage could happen here.",
       "sol": [
        {
         "p": "Ask who has no chance of getting the form."
        },
        {
         "w": "Adults who have no email address or are not on the list cannot be chosen",
         "r": "Find the missing group.",
         "m": "A1"
        },
        {
         "w": "These are often older people, who may use bank offices more",
         "r": "Say how they may differ.",
         "m": "R1",
         "rules": [
          [
           "Undercoverage",
           "some of the population cannot be chosen",
           ""
          ]
         ],
         "y": "A group that is left out may differ from the others, and its answers are missing."
        },
        {
         "k": "The population is \"adults in a province\", much larger than the company's list."
        }
       ],
       "ans": "Adults without email on the list cannot be chosen, and they may use banks differently"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the percent who answered, and name the second kind of bias.",
       "sol": [
        {
         "p": "Divide the answers by the forms sent, then name the problem with the rest."
        },
        {
         "w": "$\\dfrac{480}{2000} = 24\\%$",
         "r": "Find the share of answers.",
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
         "w": "Nonresponse bias, because $76\\%$ were chosen but did not answer",
         "r": "Name the bias.",
         "m": "A1",
         "rules": [
          [
           "Nonresponse bias",
           "chosen people cannot be reached or do not answer",
           ""
          ]
         ],
         "y": "Those who do not answer may differ from those who do."
        },
        {
         "k": "$2000 - 480 = 1520$ people did not answer, about three quarters."
        }
       ],
       "ans": "$24\\%$; nonresponse bias"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In the answers, $88\\%$ use online banking. Is the true percent for all adults in the province probably higher or lower? Explain.",
       "sol": [
        {
         "p": "Compare the people in the sample with those who are missing."
        },
        {
         "w": "Lower",
         "r": "Give the direction.",
         "m": "A1"
        },
        {
         "w": "The sample has only people who use email, and they are more likely to bank online",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Bias",
           "a method that tends to give results on one side of the truth",
           ""
          ]
         ],
         "y": "A larger sample taken in the same way repeats the same error."
        },
        {
         "k": "Adding people without internet to the sample could only bring the percent down."
        }
       ],
       "ans": "Lower, because the sample has only people who are online"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Asking the right way",
     "stem": "A dentist asks patients, \"You do brush your teeth twice a day as you should, don't you?\" Of $60$ patients, $57$ say yes.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What percent say yes?",
       "sol": [
        {
         "p": "Divide the number of \"yes\" answers by all answers."
        },
        {
         "w": "$\\dfrac{57}{60} = 95\\%$",
         "r": "Change to a percent.",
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
         "k": "Only $3$ of $60$ patients said no, which is $5\\%$."
        }
       ],
       "ans": "$95\\%$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Give two reasons for response bias, and say in which direction they push the result.",
       "sol": [
        {
         "p": "Look at the words of the question and at the person who asks it."
        },
        {
         "w": "The words \"as you should\" tell the patient which answer is expected",
         "r": "Look at the wording.",
         "m": "R1"
        },
        {
         "w": "Patients may not want to disappoint the dentist",
         "r": "Look at who asks.",
         "m": "R1"
        },
        {
         "w": "Both make the result too high",
         "r": "Give the direction.",
         "m": "A1",
         "rules": [
          [
           "Response bias",
           "something in the way of asking leads to untrue answers",
           ""
          ]
         ],
         "y": "Wording, an interviewer or a private topic can push answers in one direction."
        },
        {
         "k": "Nobody has a reason to say \"no\" when the truth is \"yes\", so the error goes one way only."
        }
       ],
       "ans": "Leading words, and the dentist asks in person; the result is too high"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write a better question, and say how to ask it.",
       "sol": [
        {
         "p": "Use neutral words and leave the answer open. Remove the pressure."
        },
        {
         "w": "\"How many times did you brush your teeth yesterday?\"",
         "r": "Ask for a fact, in neutral words.",
         "m": "A1"
        },
        {
         "w": "Use a form without names",
         "r": "Then nobody can be judged.",
         "m": "A1",
         "rules": [
          [
           "Response bias",
           "something in the way of asking leads to untrue answers",
           ""
          ]
         ],
         "y": "Wording, an interviewer or a private topic can push answers in one direction."
        },
        {
         "k": "The new question gives a number, and no answer looks better than another."
        }
       ],
       "ans": "\"How many times did you brush your teeth yesterday?\" on a form without names"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "How much can nonresponse matter?",
     "stem": "A city chooses $500$ homes at random and asks if they support a new road. $300$ homes answer, and $180$ of them say yes.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the percent of \"yes\" among the homes that answered. What would the city conclude?",
       "sol": [
        {
         "p": "Use the answers only, then see on which side of one half they are."
        },
        {
         "w": "$\\dfrac{180}{300} = 60\\%$",
         "r": "Divide by the homes that answered.",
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
         "w": "A majority seems to support the road",
         "r": "Compare with $50\\%$.",
         "m": "A1"
        },
        {
         "k": "The $120$ \"no\" answers are $40\\%$."
        }
       ],
       "ans": "$60\\%$; a majority seems to support it"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Suppose only $25\\%$ of the homes that did not answer support the road. Find the percent for all $500$ homes.",
       "sol": [
        {
         "p": "Turn both groups into numbers of homes, then join them."
        },
        {
         "w": "$180 + 0.25(200) = 230$",
         "r": "Add the supporters who did not answer.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 25$, $w = 200$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$\\dfrac{230}{500} = 46\\%$",
         "r": "Divide by all the chosen homes.",
         "m": "A1"
        },
        {
         "k": "The result must lie between $25\\%$ and $60\\%$, nearer to $60\\%$ because that group is larger."
        }
       ],
       "ans": "$46\\%$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What does this show about nonresponse? Suggest one way to reduce it.",
       "sol": [
        {
         "p": "Compare the two results with one half."
        },
        {
         "w": "The missing answers can turn a majority into a minority",
         "r": "Compare $60\\%$ and $46\\%$.",
         "m": "R1",
         "rules": [
          [
           "Nonresponse bias",
           "chosen people cannot be reached or do not answer",
           ""
          ]
         ],
         "y": "Those who do not answer may differ from those who do."
        },
        {
         "w": "Visit the homes again at other times of the day",
         "r": "Suggest a way to reach them.",
         "m": "A1"
        },
        {
         "k": "Asking $300$ other homes in place of the missing ones would not help, because those too are homes where somebody answers."
        }
       ],
       "ans": "It can change the conclusion; for example, go back at other times"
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
   "title": "Observational studies and experiments",
   "skills": "1.4",
   "topic": "Studies",
   "uses": [],
   "goal": "Tell an experiment from an observational study, and explain how confounding can mislead.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s1-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What makes a study an experiment?",
     "opts": [
      {
       "t": "The researchers decide which treatment each person gets.",
       "fb": "They change something on purpose.",
       "ok": true
      },
      {
       "t": "The study takes place in a laboratory.",
       "fb": "Experiments can happen in schools, farms and shops.",
       "ok": false,
       "y": "Looked at the place."
      },
      {
       "t": "The sample is chosen at random.",
       "fb": "This is about who takes part, not about treatments.",
       "ok": false,
       "y": "Mixed up random sampling with giving treatments."
      },
      {
       "t": "The researchers use numbers.",
       "fb": "Observational studies use numbers too.",
       "ok": false,
       "y": "Looked at the kind of data."
      }
     ],
     "sol": [
      {
       "p": "Ask what the researchers do to the people: only watch, or give them something?"
      },
      {
       "w": "Treatment given on purpose: experiment",
       "r": "Look for the person who decides.",
       "rules": [
        [
         "Experiment",
         "the researcher decides who gets which treatment",
         ""
        ]
       ],
       "y": "Only then can everything except the treatment be kept alike."
      },
      {
       "k": "If the people themselves choose what they do, the study is only observational."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A study compares people who drink green tea every day with people who do not. The tea drinkers have lower blood pressure. A reader says, \"Green tea lowers blood pressure.\" What is the best answer?",
     "opts": [
      {
       "t": "Tea drinkers may also eat better or exercise more, so the tea need not be the reason.",
       "fb": "Other variables are mixed in.",
       "ok": true
      },
      {
       "t": "The study should have used only tea drinkers.",
       "fb": "Then there would be nothing to compare.",
       "ok": false,
       "y": "Gave up the comparison."
      },
      {
       "t": "That is right, because the groups were compared.",
       "fb": "Comparison alone is not enough.",
       "ok": false,
       "y": "Thought that any comparison shows a cause."
      },
      {
       "t": "That is wrong, because tea cannot affect the body.",
       "fb": "The study does not show this either.",
       "ok": false,
       "y": "Went to the opposite claim without evidence."
      }
     ],
     "sol": [
      {
       "p": "The people chose for themselves whether to drink tea. Ask what else is different about people who do."
      },
      {
       "w": "Possible: healthier food, more exercise, less smoking",
       "r": "Name variables linked with both tea and blood pressure.",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "If tea drinkers and others had the same food and exercise, a difference would be more convincing."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You read, \"Children who have a garden at home are less often ill, a study of $2600$ children shows.\" What do you ask first?",
     "opts": [
      {
       "t": "What is the mean age of the parents?",
       "fb": "This may matter later, but not first.",
       "ok": false,
       "y": "Began with one possible variable, not with the design."
      },
      {
       "t": "Did the researchers decide who gets a garden, or did the families already have one?",
       "fb": "This decides between an experiment and an observational study.",
       "ok": true
      },
      {
       "t": "Is $2600$ an even number?",
       "fb": "This does not matter.",
       "ok": false,
       "y": "Looked at the number, not at the method."
      },
      {
       "t": "How many children did not like the garden?",
       "fb": "This does not affect the claim.",
       "ok": false,
       "y": "Asked about a detail."
      }
     ],
     "sol": [
      {
       "p": "A claim about a cause depends on how the groups were made."
      },
      {
       "w": "Families had the garden before: observational study",
       "r": "Nobody assigned the children to groups.",
       "rules": [
        [
         "Observational study",
         "the researcher measures or asks, and changes nothing",
         ""
        ]
       ],
       "y": "People choose their own groups, so the groups may differ in many ways."
      },
      {
       "k": "Families with a garden may also live in cleaner air, which could explain the better health."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a city, the more fire trucks go to a fire, the greater the damage is. What is the best explanation?",
     "opts": [
      {
       "t": "Damage calls more trucks after the fire.",
       "fb": "Trucks come during the fire, before the damage is known.",
       "ok": false,
       "y": "Turned the direction around."
      },
      {
       "t": "Large fires need more trucks and also cause more damage.",
       "fb": "The size of the fire is behind both.",
       "ok": true
      },
      {
       "t": "Fire trucks cause damage, so fewer should be sent.",
       "fb": "This takes a link as a cause.",
       "ok": false,
       "y": "Mixed up association and cause."
      },
      {
       "t": "The data must be wrong.",
       "fb": "The link is real.",
       "ok": false,
       "y": "Rejected true data because the simple explanation is false."
      }
     ],
     "sol": [
      {
       "p": "Look for a third variable that affects both the number of trucks and the damage."
      },
      {
       "w": "Size of the fire: more trucks and more damage",
       "r": "Name the variable.",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "Compare only fires of the same size: more trucks should then mean less damage."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which study is an experiment?",
     "opts": [
      {
       "t": "A teacher asks students if they study with music, then compares their scores.",
       "fb": "The students chose for themselves.",
       "ok": false,
       "y": "Took a comparison of groups as an experiment."
      },
      {
       "t": "A teacher looks at the scores of last year's students who had music lessons.",
       "fb": "These are data from the past.",
       "ok": false,
       "y": "Chose a study with past data."
      },
      {
       "t": "A teacher uses a random generator to decide which students study with music and which in silence, then compares their scores.",
       "fb": "The teacher decides on the treatment.",
       "ok": true
      },
      {
       "t": "A teacher watches how many students in the library wear headphones.",
       "fb": "Nothing is changed.",
       "ok": false,
       "y": "Took watching as an experiment."
      }
     ],
     "sol": [
      {
       "p": "Search each description for a treatment that someone gives."
      },
      {
       "w": "\"Uses a random generator to decide which students...\"",
       "r": "Only here does the researcher make the groups.",
       "rules": [
        [
         "Experiment",
         "the researcher decides who gets which treatment",
         ""
        ]
       ],
       "y": "Only then can everything except the treatment be kept alike."
      },
      {
       "k": "In the other three studies, you could remove the teacher and the students would behave in the same way."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Plants and sleep",
     "stem": "Say for each study if it is an observational study or an experiment. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A researcher asks $200$ adults if they have plants in the bedroom and how well they sleep.",
       "sol": [
        {
         "p": "Look for a treatment that the researcher gives."
        },
        {
         "w": "Observational study",
         "r": "Name the kind.",
         "m": "A1"
        },
        {
         "w": "The adults decided for themselves to have plants, and the researcher only asks",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Observational study",
           "the researcher measures or asks, and changes nothing",
           ""
          ]
         ],
         "y": "People choose their own groups, so the groups may differ in many ways."
        },
        {
         "k": "Nothing in the bedrooms changes because of the study."
        }
       ],
       "ans": "Observational study: nobody was given a treatment"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A researcher puts plants in the bedrooms of $50$ of $100$ adults, chosen by chance, and compares how well all of them sleep.",
       "sol": [
        {
         "p": "Look for a treatment that the researcher gives."
        },
        {
         "w": "Experiment",
         "r": "Name the kind.",
         "m": "A1"
        },
        {
         "w": "The researcher decides who gets plants",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Experiment",
           "the researcher decides who gets which treatment",
           ""
          ]
         ],
         "y": "Only then can everything except the treatment be kept alike."
        },
        {
         "k": "The other $50$ adults, without new plants, are the group for comparison."
        }
       ],
       "ans": "Experiment: the researcher gives the plants"
      }
     ],
     "marks": 4
    },
    {
     "id": "s1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Glasses and reading",
     "stem": "A study of $600$ adults finds that people who wear glasses read more books than people who do not. A writer claims, \"Wearing glasses makes you read more.\"",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Is this an observational study or an experiment?",
       "sol": [
        {
         "p": "Ask if someone decided who wears glasses."
        },
        {
         "w": "Observational study",
         "r": "Nobody gave glasses to people as a treatment.",
         "m": "A1",
         "rules": [
          [
           "Observational study",
           "the researcher measures or asks, and changes nothing",
           ""
          ]
         ],
         "y": "People choose their own groups, so the groups may differ in many ways."
        },
        {
         "k": "People wear glasses because of their eyes, not because of the study."
        }
       ],
       "ans": "Observational study"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Name a confounding variable, and explain how it is linked with both glasses and reading.",
       "sol": [
        {
         "p": "Look for something that goes with glasses and that also affects reading."
        },
        {
         "w": "Age",
         "r": "Name the variable.",
         "m": "A1"
        },
        {
         "w": "Older people need glasses more often",
         "r": "Link it with the groups.",
         "m": "R1"
        },
        {
         "w": "Older people, for example after they stop working, may have more time to read",
         "r": "Link it with the result.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "Both links are needed. Eye color, for example, is not linked with reading, so it is no confounding variable."
        }
       ],
       "ans": "Age: older people wear glasses more often and may have more time to read"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How could the data be used in a fairer way, without a new study?",
       "sol": [
        {
         "p": "Make the groups alike in the confounding variable."
        },
        {
         "w": "Compare people of the same age group with and without glasses",
         "r": "Keep age the same.",
         "m": "A1"
        },
        {
         "w": "If the difference disappears, age was the likely reason",
         "r": "Say what the result would mean.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "Within one age group, age cannot explain a difference any more."
        }
       ],
       "ans": "Compare people with and without glasses within the same age group"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Walking to school",
     "stem": "A school finds that students who walk to school have fewer sick days than students who come by car.\n\n| ¦ Students ¦ Mean number of sick days\n| Walk ¦ $120$ ¦ $2.1$\n| Car ¦ $260$ ¦ $3.8$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the association in context.",
       "sol": [
        {
         "p": "Use a comparing word and the two values."
        },
        {
         "w": "Students who walk have fewer sick days on average",
         "r": "Compare the groups.",
         "m": "A1"
        },
        {
         "w": "$2.1$ compared with $3.8$ days",
         "r": "Support it with values.",
         "m": "A1",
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
         "k": "The group sizes do not matter here, because means are compared and not totals."
        }
       ],
       "ans": "Walkers have fewer sick days on average: $2.1$ compared with $3.8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A newspaper writes, \"Walk to school and stay healthy!\" Explain why the data do not show this.",
       "sol": [
        {
         "p": "Who decided on the way to school? Then look for another difference between the groups."
        },
        {
         "w": "The students, or their parents, chose the way, so this is an observational study",
         "r": "Name the design.",
         "m": "R1"
        },
        {
         "w": "A student who is often ill may be brought by car for this reason",
         "r": "Give another explanation.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "In this explanation the direction is even turned around: health decides on the way to school."
        }
       ],
       "ans": "It is an observational study; for example, weak health may be the reason for the car"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Why would an experiment be difficult here?",
       "sol": [
        {
         "p": "Imagine what the school would have to do."
        },
        {
         "w": "The school would have to decide who walks and who comes by car",
         "r": "Describe the treatment.",
         "m": "R1"
        },
        {
         "w": "Many families could not accept this, because of distance or work",
         "r": "Give a practical problem.",
         "m": "R1",
         "rules": [
          [
           "Experiment",
           "the researcher decides who gets which treatment",
           ""
          ]
         ],
         "y": "Only then can everything except the treatment be kept alike."
        },
        {
         "k": "Some students live $20$ km away, so they could never be in the walking group."
        }
       ],
       "ans": "The school would have to tell families how to travel, which is not practical"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two hospitals",
     "stem": "Hospital H treats very serious cases. Hospital K does not. In one year, $30$ of $600$ patients died in Hospital H, and $6$ of $300$ in Hospital K.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the percent of patients who died in each hospital.",
       "sol": [
        {
         "p": "The hospitals have different sizes, so use percents."
        },
        {
         "w": "Hospital H: $\\dfrac{30}{600} = 5\\%$",
         "r": "Divide by the patients of Hospital H.",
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
         "w": "Hospital K: $\\dfrac{6}{300} = 2\\%$",
         "r": "Divide by the patients of Hospital K.",
         "m": "A1"
        },
        {
         "k": "At the rate of K, Hospital H would have had $12$ deaths."
        }
       ],
       "ans": "$5\\%$ and $2\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why this does not show that Hospital K gives better care. Name the confounding variable.",
       "sol": [
        {
         "p": "Ask how the patients got into the two groups."
        },
        {
         "w": "The confounding variable is how serious the illness is",
         "r": "Name it.",
         "m": "A1"
        },
        {
         "w": "Hospital H has more serious cases, and these patients are more likely to die in any hospital",
         "r": "Link it with the groups and the result.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "Patients were not sent to a hospital by chance. Their illness decided it."
        }
       ],
       "ans": "The seriousness of the illness: Hospital H has more serious cases"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The table splits the patients. Compare the hospitals again.\n\n| ¦ Serious cases ¦ Deaths ¦ Other cases ¦ Deaths\n| Hospital H ¦ $400$ ¦ $28$ ¦ $200$ ¦ $2$\n| Hospital K ¦ $50$ ¦ $4$ ¦ $250$ ¦ $2$\n\nGive rounded answers to $1$ decimal place.",
       "sol": [
        {
         "p": "Compare serious cases with serious cases, and other cases with other cases."
        },
        {
         "w": "Serious: H $\\dfrac{28}{400} = 7.0\\%$, K $\\dfrac{4}{50} = 8.0\\%$",
         "r": "Compare the serious cases.",
         "m": "A1",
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
         "w": "Other: H $\\dfrac{2}{200} = 1.0\\%$, K $\\dfrac{2}{250} = 0.8\\%$",
         "r": "Compare the other cases.",
         "m": "A1"
        },
        {
         "w": "For equal cases the hospitals are almost alike, so the first comparison was misleading",
         "r": "Draw the conclusion.",
         "m": "R1"
        },
        {
         "k": "The table adds up: $28 + 2 = 30$ and $4 + 2 = 6$ deaths, $400 + 200 = 600$ and $50 + 250 = 300$ patients."
        }
       ],
       "ans": "Serious $7.0\\%$ and $8.0\\%$; other $1.0\\%$ and $0.8\\%$: almost alike"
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
   "title": "Designing a good experiment",
   "skills": "1.5",
   "topic": "Studies",
   "uses": [
    4
   ],
   "goal": "Design an experiment with comparison, random assignment, control and replication.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s1-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why are people put into the groups of an experiment by chance?",
     "opts": [
      {
       "t": "So that the groups are about alike before the treatments begin",
       "fb": "Chance spreads all other differences evenly.",
       "ok": true
      },
      {
       "t": "So that all groups get the same result",
       "fb": "The results should show if the treatment works.",
       "ok": false,
       "y": "Thought that equal results are the goal."
      },
      {
       "t": "So that the sample represents the whole population",
       "fb": "This is the job of random sampling.",
       "ok": false,
       "y": "Mixed up random assignment and random sampling."
      },
      {
       "t": "So that nobody can choose to leave",
       "fb": "People can always leave a study.",
       "ok": false,
       "y": "Took \"random\" as \"forced\"."
      }
     ],
     "sol": [
      {
       "p": "If one group did better, you want only one possible reason. Ask what must be true at the start."
      },
      {
       "w": "Alike at the start, different treatment: a difference at the end points to the treatment",
       "r": "Follow the logic.",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "k": "If the stronger students chose the new method themselves, their strength would be a second reason."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A baker tests a new flour. On Monday $10$ breads are made with the old flour in Oven 1, and on Tuesday $10$ breads with the new flour in Oven 2. What is the biggest problem?",
     "opts": [
      {
       "t": "The baker knows how to bake.",
       "fb": "The same baker makes all breads, which is good.",
       "ok": false,
       "y": "Took a variable that is kept the same as a problem."
      },
      {
       "t": "$10$ breads are not a whole number of dozens.",
       "fb": "This does not matter.",
       "ok": false,
       "y": "Looked at the number in place of the design."
      },
      {
       "t": "There is no comparison.",
       "fb": "Old and new flour are compared.",
       "ok": false,
       "y": "Missed the comparison group."
      },
      {
       "t": "The oven and the day changed together with the flour.",
       "fb": "Other things were not kept the same.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "List everything that differs between the two groups. Only the flour should be on the list."
      },
      {
       "w": "Flour, oven, day",
       "r": "Three things differ, so the reason for a better bread is unclear.",
       "rules": [
        [
         "Control",
         "keep everything else the same for all groups",
         ""
        ]
       ],
       "y": "A variable that is the same for everyone cannot explain a difference between groups."
      },
      {
       "k": "With both flours in the same oven on the same day, only the flour would be left as a reason."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$60$ volunteers will test two kinds of running shoes. How do you make two groups of $30$?",
     "opts": [
      {
       "t": "Put the first $30$ to arrive in one group",
       "fb": "Early and late people may differ.",
       "ok": false,
       "y": "Used the order of arrival as if it were chance."
      },
      {
       "t": "Number the volunteers from $1$ to $60$ and let a generator choose $30$ for the first shoe",
       "fb": "Chance makes the groups.",
       "ok": true
      },
      {
       "t": "Let each volunteer choose a shoe",
       "fb": "Fast runners may prefer one of them.",
       "ok": false,
       "y": "Let the people choose."
      },
      {
       "t": "Put men in one group and women in the other",
       "fb": "Then the shoe and the sex would be mixed.",
       "ok": false,
       "y": "Made groups that differ from the start."
      }
     ],
     "sol": [
      {
       "p": "The groups should differ only by chance. Find the method in which nobody decides."
      },
      {
       "w": "$30$ random numbers for Shoe 1, the other $30$ for Shoe 2",
       "r": "Use random assignment.",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "k": "Fast and slow runners would then be spread over both groups in about equal numbers."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In an experiment, $2$ of $2$ people with a new drink stayed awake, and $1$ of $2$ without it. Why is this weak evidence?",
     "opts": [
      {
       "t": "$100\\%$ is not greater than $50\\%$.",
       "fb": "It is, but it is based on very few people.",
       "ok": false,
       "y": "Rejected the numbers and not the design."
      },
      {
       "t": "There was no comparison group.",
       "fb": "The second pair had no drink.",
       "ok": false,
       "y": "Missed the comparison."
      },
      {
       "t": "Each group has only two people, so one unusual person decides the result.",
       "fb": "More people are needed.",
       "ok": true
      },
      {
       "t": "The result should have been the same in both groups.",
       "fb": "An experiment looks for a difference.",
       "ok": false,
       "y": "Expected equal results."
      }
     ],
     "sol": [
      {
       "p": "Compare the percents, then ask how many people are behind them."
      },
      {
       "w": "$\\dfrac22$ and $\\dfrac12$ differ by a single person",
       "r": "Look at the counts.",
       "rules": [
        [
         "Replication",
         "give each treatment to enough people",
         ""
        ]
       ],
       "y": "In a small group one unusual person can change the result."
      },
      {
       "k": "With $100$ and $50$ of $100$ people awake, the same percents would be very convincing."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Researchers test a pill against headaches. One group gets the pill, and the other gets a sugar pill that looks the same. Why does the second group get a sugar pill and not nothing?",
     "opts": [
      {
       "t": "People may feel better just because they take a pill.",
       "fb": "Now this effect is the same in both groups.",
       "ok": true
      },
      {
       "t": "To make both groups the same size.",
       "fb": "The size does not depend on the pill.",
       "ok": false,
       "y": "Mixed it up with the number of people."
      },
      {
       "t": "To hide the results from the public.",
       "fb": "The results are published later.",
       "ok": false,
       "y": "Mixed up hiding the kind of pill with hiding the result."
      },
      {
       "t": "Sugar is known to help against headaches.",
       "fb": "It is chosen because it has no real effect.",
       "ok": false,
       "y": "Took the fake pill as a treatment."
      }
     ],
     "sol": [
      {
       "p": "Everything except the real treatment should be the same. \"Taking a pill\" is part of what must be the same."
      },
      {
       "w": "Both groups take a pill, and only one kind has the medicine",
       "r": "Compare the groups.",
       "rules": [
        [
         "Control group",
         "a group that gets no treatment, the usual one or a fake one",
         ""
        ]
       ],
       "y": "It shows what would have happened without the new treatment."
      },
      {
       "k": "If both groups improve by the same amount, the medicine itself does not help."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two ways to learn words",
     "stem": "$40$ students will learn new words, some with cards and some with an app. A test at the end shows how many words they know.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe how to assign the students to two equal groups at random.",
       "sol": [
        {
         "p": "Give each student a number and let chance decide."
        },
        {
         "w": "Number the students from $1$ to $40$",
         "r": "Prepare the list.",
         "m": "A1"
        },
        {
         "w": "A generator chooses $20$ different numbers for the cards, and the other $20$ students use the app",
         "r": "Let chance choose.",
         "m": "A1",
         "rules": [
          [
           "Random assignment",
           "chance decides which treatment each person gets",
           ""
          ]
         ],
         "y": "It spreads all other differences between people about evenly over the groups."
        },
        {
         "k": "Each student ends up in exactly one of the groups, $20 + 20 = 40$."
        }
       ],
       "ans": "Numbers $1$ to $40$; $20$ random numbers use cards, the rest use the app"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Name two things that should be the same for both groups.",
       "sol": [
        {
         "p": "Think about what else could change the test score."
        },
        {
         "w": "The words to learn",
         "r": "Name one variable.",
         "m": "A1"
        },
        {
         "w": "The time for learning",
         "r": "Name another.",
         "m": "A1",
         "rules": [
          [
           "Control",
           "keep everything else the same for all groups",
           ""
          ]
         ],
         "y": "A variable that is the same for everyone cannot explain a difference between groups."
        },
        {
         "k": "If one group had twice as much time, a better score could come from the time."
        }
       ],
       "ans": "For example, the same words and the same learning time"
      }
     ],
     "marks": 4
    },
    {
     "id": "s1-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Music for plants",
     "stem": "A student wants to find out if music helps bean plants to grow. There are $24$ young plants of the same kind.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Design an experiment. Use the four principles.",
       "sol": [
        {
         "p": "Go through comparison, random assignment, control and replication, and say what each one means for the plants."
        },
        {
         "w": "Comparison: one group with music, one without",
         "r": "Make two groups.",
         "m": "A1"
        },
        {
         "w": "Random assignment: number the plants from $1$ to $24$ and let a generator choose $12$ for the music",
         "r": "Let chance decide.",
         "m": "A1"
        },
        {
         "w": "Control: the same soil, water, light and temperature",
         "r": "Keep the rest the same.",
         "m": "A1"
        },
        {
         "w": "Replication: $12$ plants in each group",
         "r": "Use many plants.",
         "m": "A1",
         "rules": [
          [
           "Principles of a good experiment",
           "comparison, random assignment, control, replication",
           ""
          ]
         ],
         "y": "Together they leave the treatment as the only likely reason for a large difference."
        },
        {
         "f": "[[flow 24 plants | 12 | Music | 12 | No music | Compare heights]]",
         "c": "Draw the plan."
        },
        {
         "k": "The only difference left between the groups is the music."
        }
       ],
       "ans": "$12$ plants with music and $12$ without, chosen at random, with the same soil, water and light; compare the heights"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The student puts the music group next to the window and the other group in a dark corner. Explain why this spoils the experiment.",
       "sol": [
        {
         "p": "Find what is now mixed with the music."
        },
        {
         "w": "The plants with music also get more light",
         "r": "Name the second difference.",
         "m": "R1"
        },
        {
         "w": "So faster growth could come from the light and not from the music",
         "r": "Say why the result is unclear.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "Light is known to help plants, so this second reason is even the more likely one."
        }
       ],
       "ans": "Light and music are mixed, so the reason for a difference is unclear"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Better sleep",
     "stem": "$90$ adults with poor sleep test three ways to relax before bed: reading, a warm bath, and no change.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the purpose of the group with no change?",
       "sol": [
        {
         "p": "Ask what would happen to sleep over the weeks without any treatment."
        },
        {
         "w": "It shows how sleep changes without a treatment",
         "r": "Name its role.",
         "m": "A1"
        },
        {
         "w": "The other groups can be compared with it",
         "r": "Say what it is used for.",
         "m": "R1",
         "rules": [
          [
           "Control group",
           "a group that gets no treatment, the usual one or a fake one",
           ""
          ]
         ],
         "y": "It shows what would have happened without the new treatment."
        },
        {
         "k": "Sleep might get better in every group because the weather becomes cooler."
        }
       ],
       "ans": "It is the control group, for comparison"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe a random assignment into three equal groups.",
       "sol": [
        {
         "p": "Choose two groups by chance, and the rest is the third group."
        },
        {
         "w": "Number the adults from $1$ to $90$. The first $30$ different random numbers read",
         "r": "Choose the first group.",
         "m": "A1"
        },
        {
         "w": "The next $30$ take a bath, and the other $30$ change nothing",
         "r": "Fill the other groups.",
         "m": "A1",
         "rules": [
          [
           "Random assignment",
           "chance decides which treatment each person gets",
           ""
          ]
         ],
         "y": "It spreads all other differences between people about evenly over the groups."
        },
        {
         "f": "[[flow 90 adults | 30 | Reading | 30 | Warm bath | 30 | No change | Compare sleep]]",
         "c": "Draw the plan."
        },
        {
         "k": "The groups add up to $90$ adults."
        }
       ],
       "ans": "Random numbers from $1$ to $90$: first $30$ read, next $30$ bath, other $30$ no change"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Someone suggests letting the adults choose the way they like best. What would go wrong?",
       "sol": [
        {
         "p": "Think about how people who choose a bath may differ from people who choose no change."
        },
        {
         "w": "The groups could be different from the start, for example in how much they want to sleep better",
         "r": "Name a difference.",
         "m": "R1"
        },
        {
         "w": "Then a better result could come from this difference and not from the bath",
         "r": "Say what it does to the conclusion.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "People who choose \"no change\" may not believe that anything helps."
        }
       ],
       "ans": "The groups would differ from the start, so the cause would be unclear"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Improve the design",
     "stem": "A company tests a new keyboard. All $16$ office workers type a text on the old keyboard in the morning. In the afternoon they type the same text on the new keyboard. The mean speed rises from $48$ to $55$ words a minute.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Give two reasons for the higher speed that have nothing to do with the new keyboard.",
       "sol": [
        {
         "p": "Compare the two tests and list what else is different."
        },
        {
         "w": "The workers type the same text a second time, so they know it",
         "r": "Look at the text.",
         "m": "R1"
        },
        {
         "w": "In the afternoon they may be more awake",
         "r": "Look at the time of day.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "Both reasons would also raise the speed if the keyboard stayed the same."
        }
       ],
       "ans": "They already know the text, and the time of day is different"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Keep the $16$ workers, and let each of them use both keyboards. Describe a better design.",
       "sol": [
        {
         "p": "Each worker can be compared with himself or herself. Use chance to decide the order, so that it does not favor one keyboard."
        },
        {
         "w": "Use chance: $8$ workers begin with the old keyboard and $8$ with the new one",
         "r": "Assign the order at random.",
         "m": "A1",
         "rules": [
          [
           "Random assignment",
           "chance decides which treatment each person gets",
           ""
          ]
         ],
         "y": "It spreads all other differences between people about evenly over the groups."
        },
        {
         "w": "Use two different texts of the same difficulty, at the same time on two days",
         "r": "Keep the other things alike.",
         "m": "A1",
         "rules": [
          [
           "Control",
           "keep everything else the same for all groups",
           ""
          ]
         ],
         "y": "A variable that is the same for everyone cannot explain a difference between groups."
        },
        {
         "w": "Compare the two speeds of each worker",
         "r": "Say what is analyzed.",
         "m": "A1"
        },
        {
         "k": "If practice helps, it now helps both keyboards equally, since each is second for half of the workers."
        }
       ],
       "ans": "Random order for each worker, two similar texts, same time of day; compare the two speeds of each worker"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In the new design the mean gain is $1.5$ words a minute. Compare this with the first result, and explain the difference.",
       "sol": [
        {
         "p": "Find the first gain and ask what it contained."
        },
        {
         "w": "The first gain was $55 - 48 = 7$, much more than $1.5$",
         "r": "Compare the two gains.",
         "m": "A1"
        },
        {
         "w": "Most of the first gain probably came from practice and the time of day",
         "r": "Explain.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "$7 - 1.5 = 5.5$ words a minute were probably not due to the keyboard."
        }
       ],
       "ans": "$7$ compared with $1.5$: most of the first gain was not due to the keyboard"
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
   "title": "What a study lets you conclude",
   "skills": "1.6",
   "topic": "Studies",
   "uses": [
    2,
    5
   ],
   "goal": "Decide if a study allows a conclusion about a population, about cause and effect, about both or about neither.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s1-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which pair is right?",
     "opts": [
      {
       "t": "Random sample: speak about cause and effect. Random assignment: speak about the population.",
       "fb": "The two jobs are swapped.",
       "ok": false,
       "y": "Swapped the two ideas."
      },
      {
       "t": "Both allow a conclusion about the population.",
       "fb": "Random assignment says nothing about where the people came from.",
       "ok": false,
       "y": "Took all kinds of random choice as the same."
      },
      {
       "t": "Random sample: speak about the population. Random assignment: speak about cause and effect.",
       "fb": "Each kind of chance has its own job.",
       "ok": true
      },
      {
       "t": "Both allow a conclusion about cause and effect.",
       "fb": "A random sample does not give treatments.",
       "ok": false,
       "y": "Took all kinds of random choice as the same."
      }
     ],
     "sol": [
      {
       "p": "Ask what each kind of chance makes similar: sample and population, or the groups with each other."
      },
      {
       "w": "Random sample: the sample is like the population",
       "r": "First job.",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "w": "Random assignment: the groups are like each other",
       "r": "Second job.",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "A study can have one of them, both or neither, so they must be checked one at a time."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$120$ volunteers from one university are assigned at random to two diets. The group with the new diet loses significantly more weight. What is the right conclusion?",
     "opts": [
      {
       "t": "The new diet is only linked with weight loss.",
       "fb": "The groups were made by chance, so more can be said.",
       "ok": false,
       "y": "Treated an experiment as an observational study."
      },
      {
       "t": "The new diet causes more weight loss for all adults.",
       "fb": "The volunteers may differ from other adults.",
       "ok": false,
       "y": "Spoke about a population without a random sample."
      },
      {
       "t": "The new diet caused more weight loss for people like these volunteers.",
       "fb": "Random assignment allows the cause, but there was no random sample.",
       "ok": true
      },
      {
       "t": "Nothing can be concluded, because the people were volunteers.",
       "fb": "The comparison of the two groups is still fair.",
       "ok": false,
       "y": "Threw away the whole result."
      }
     ],
     "sol": [
      {
       "p": "Check the two questions one at a time: how were the people chosen, and how were the groups made?"
      },
      {
       "w": "Volunteers: no conclusion about all adults",
       "r": "No random sample.",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "w": "Groups by chance: conclusion about the cause",
       "r": "Random assignment.",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "The careful words \"people like these volunteers\" keep the claim inside what the study can show."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You read a report about a study and want to know if it shows cause and effect. What do you look for first?",
     "opts": [
      {
       "t": "Whether the result was in the newspaper",
       "fb": "This says nothing about the design.",
       "ok": false,
       "y": "Trusted the source, not the method."
      },
      {
       "t": "Whether the treatments were assigned at random",
       "fb": "Only then are the groups alike at the start.",
       "ok": true
      },
      {
       "t": "Whether the sample was chosen at random",
       "fb": "This matters for the population.",
       "ok": false,
       "y": "Checked the wrong kind of chance."
      },
      {
       "t": "Whether the sample was large",
       "fb": "A large observational study is still observational.",
       "ok": false,
       "y": "Trusted the size."
      }
     ],
     "sol": [
      {
       "p": "\"Cause\" needs groups that differ only in the treatment. Look for the step that makes them so."
      },
      {
       "w": "Look for \"assigned at random\"",
       "r": "This is the sign of a good experiment.",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "A survey of a million people without random assignment still leaves confounding possible."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A random sample of $1500$ adults in a country is asked about sleep and work. Adults who work at night sleep less. What can be concluded?",
     "opts": [
      {
       "t": "In this country, night work and less sleep are associated.",
       "fb": "The random sample allows a statement about all adults there.",
       "ok": true
      },
      {
       "t": "Only these $1500$ adults show this link.",
       "fb": "A random sample speaks for the population.",
       "ok": false,
       "y": "Did not use the random sample."
      },
      {
       "t": "In this country, night work causes people to sleep less.",
       "fb": "Nobody was assigned to night work.",
       "ok": false,
       "y": "Took an association as a cause."
      },
      {
       "t": "Adults all over the world who work at night sleep less.",
       "fb": "The sample is from one country.",
       "ok": false,
       "y": "Went beyond the population."
      }
     ],
     "sol": [
      {
       "p": "Random sample: yes. Random assignment: no. Put the two answers together."
      },
      {
       "w": "Population: adults of this country. Claim: association only",
       "r": "Combine both limits.",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "k": "The words \"are associated\" say nothing about the reason, which could be age or the kind of work."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A farmer chooses $50$ of $800$ hens at random. Chance then decides which $25$ of them get a new food. The new food group lays significantly more eggs. What can the farmer conclude?",
     "opts": [
      {
       "t": "The new food causes more eggs, but only for the $50$ hens.",
       "fb": "The $50$ hens are a random sample.",
       "ok": false,
       "y": "Forgot the random sample."
      },
      {
       "t": "The new food is associated with more eggs for all hens in the world.",
       "fb": "The hens come from one farm.",
       "ok": false,
       "y": "Spoke about the wrong population and missed the cause."
      },
      {
       "t": "The new food is associated with more eggs, but only for the $50$ hens.",
       "fb": "Both parts can be made stronger.",
       "ok": false,
       "y": "Used neither kind of chance."
      },
      {
       "t": "The new food causes more eggs for the farmer's $800$ hens.",
       "fb": "Both kinds of chance were used.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look for chance in both places: in the choice of the hens and in the food."
      },
      {
       "w": "Random sample from $800$ hens: speak about all $800$",
       "r": "First kind of chance.",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "w": "Random assignment of the food: speak about a cause",
       "r": "Second kind of chance.",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "Hens on another farm, with another kind of life, are not covered by the sample."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two studies about water",
     "stem": "Study 1: A random sample of $400$ students of a school is asked how much water they drink and how well they concentrate. Study 2: $60$ student volunteers are assigned at random to drink much or little water, and then do a test.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which study allows a conclusion about all students of the school? Why?",
       "sol": [
        {
         "p": "Look for the study in which chance chose the people."
        },
        {
         "w": "Study 1",
         "r": "Name the study.",
         "m": "A1"
        },
        {
         "w": "It uses a random sample of the students",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Generalizing",
           "a random sample lets you speak about the population it came from",
           ""
          ]
         ],
         "y": "Chance choice makes the sample tend to look like the population."
        },
        {
         "k": "The volunteers in Study 2 may be more interested in health than others."
        }
       ],
       "ans": "Study 1, because of the random sample"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which study can show that water improves concentration? Why?",
       "sol": [
        {
         "p": "Look for the study in which chance made the groups."
        },
        {
         "w": "Study 2",
         "r": "Name the study.",
         "m": "A1"
        },
        {
         "w": "The amount of water was assigned at random",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Cause and effect",
           "random assignment and a significant difference allow a claim of cause",
           ""
          ]
         ],
         "y": "The groups were alike at the start, so the treatment is the best explanation."
        },
        {
         "k": "In Study 1, students who drink more may also sleep more, and nobody can separate the two."
        }
       ],
       "ans": "Study 2, because of the random assignment"
      }
     ],
     "marks": 4
    },
    {
     "id": "s1-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Four designs",
     "stem": "Copy the table and write what each study can conclude.\n\n| ¦ Random assignment ¦ No random assignment\n| Random sample ¦ ¦\n| No random sample ¦ ¦",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Fill in the four cells.",
       "sol": [
        {
         "p": "The row decides about the population, and the column decides about the cause."
        },
        {
         "w": "Random sample and assignment: cause and effect, for the population",
         "r": "Both kinds of chance.",
         "m": "A1",
         "rules": [
          [
           "Cause and effect",
           "random assignment and a significant difference allow a claim of cause",
           ""
          ]
         ],
         "y": "The groups were alike at the start, so the treatment is the best explanation."
        },
        {
         "w": "Random sample, no assignment: association, for the population",
         "r": "Only the first kind.",
         "m": "A1",
         "rules": [
          [
           "Generalizing",
           "a random sample lets you speak about the population it came from",
           ""
          ]
         ],
         "y": "Chance choice makes the sample tend to look like the population."
        },
        {
         "w": "No random sample, but assignment: cause and effect, for people like those in the study",
         "r": "Only the second kind.",
         "m": "A1"
        },
        {
         "w": "Neither: association, for people like those in the study",
         "r": "No kind of chance.",
         "m": "A1"
        },
        {
         "f": "| ¦ Random assignment ¦ No random assignment\n| Random sample ¦ cause, population ¦ association, population\n| No random sample ¦ cause, similar people ¦ association, similar people",
         "c": ""
        },
        {
         "k": "Moving down in the table changes only the group, and moving right changes only the kind of claim."
        }
       ],
       "ans": "Top row: population; bottom row: similar people. Left column: cause; right column: association"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Most medical experiments use volunteers. In which cell are they, and why are volunteers used?",
       "sol": [
        {
         "p": "Volunteers are not a random sample, but the treatment is assigned."
        },
        {
         "w": "Random assignment, no random sample",
         "r": "Name the cell.",
         "m": "A1"
        },
        {
         "w": "It would not be right to make a random person take part in a test of a medicine",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Generalizing",
           "a random sample lets you speak about the population it came from",
           ""
          ]
         ],
         "y": "Chance choice makes the sample tend to look like the population."
        },
        {
         "k": "The treatment can still be compared fairly, because chance makes the groups."
        }
       ],
       "ans": "Bottom left cell; people cannot be forced to take part"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p6-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Standing desks",
     "stem": "A company with $700$ workers chooses $80$ of them at random. By chance, $40$ get standing desks and $40$ keep their desks. After $3$ months, the group with standing desks has significantly less back pain.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which group of people can a conclusion be made? Explain.",
       "sol": [
        {
         "p": "Find where the $80$ workers came from and how they were chosen."
        },
        {
         "w": "All $700$ workers of the company",
         "r": "Name the population.",
         "m": "A1"
        },
        {
         "w": "The $80$ workers were a random sample of them",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Generalizing",
           "a random sample lets you speak about the population it came from",
           ""
          ]
         ],
         "y": "Chance choice makes the sample tend to look like the population."
        },
        {
         "k": "Workers of a building company, for example, were not in the list and are not covered."
        }
       ],
       "ans": "All $700$ workers, because of the random sample"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Can the company say that standing desks reduce back pain? Explain.",
       "sol": [
        {
         "p": "\"Reduce\" is a word of cause. Check how the desks were given out."
        },
        {
         "w": "Yes",
         "r": "State the answer.",
         "m": "A1"
        },
        {
         "w": "The desks were assigned at random and the difference is significant",
         "r": "Give both reasons.",
         "m": "R1",
         "rules": [
          [
           "Cause and effect",
           "random assignment and a significant difference allow a claim of cause",
           ""
          ]
         ],
         "y": "The groups were alike at the start, so the treatment is the best explanation."
        },
        {
         "k": "Workers with strong back pain were spread over both groups by chance."
        }
       ],
       "ans": "Yes: random assignment and a significant difference"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How would the conclusion change if the workers had asked for the standing desks themselves?",
       "sol": [
        {
         "p": "Without chance, the groups could differ from the start."
        },
        {
         "w": "Only an association could be claimed",
         "r": "Weaken the claim.",
         "m": "A1"
        },
        {
         "w": "Workers who ask for such a desk may also exercise more, which reduces back pain as well",
         "r": "Name a confounding variable.",
         "m": "R1",
         "rules": [
          [
           "Confounding",
           "another variable is linked with the groups and also affects the result",
           ""
          ]
         ],
         "y": "The effects of the two variables are mixed, and the data cannot separate them."
        },
        {
         "k": "The sample would still be random, so the claim could still be about the company's workers."
        }
       ],
       "ans": "Only an association, since the groups may differ in other ways"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p6-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Checking a headline",
     "stem": "\"Chess makes children smarter, study shows.\" The study: $25$ children from a chess club and $25$ other children of one school took a logic test. The chess children scored higher by $9$ points on average.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Was there a random sample? Was there random assignment? Use the text.",
       "sol": [
        {
         "p": "Look for words such as \"chosen at random\" in the description."
        },
        {
         "w": "No random sample: the children were from one club and one school",
         "r": "Check the choice of children.",
         "m": "A1",
         "rules": [
          [
           "Convenience sample",
           "the people who are easiest to reach",
           ""
          ]
         ],
         "y": "Those people are often alike in some way that matters for the question."
        },
        {
         "w": "No random assignment: the children had joined the club themselves",
         "r": "Check the groups.",
         "m": "A1",
         "rules": [
          [
           "Observational study",
           "the researcher measures or asks, and changes nothing",
           ""
          ]
         ],
         "y": "People choose their own groups, so the groups may differ in many ways."
        },
        {
         "k": "The text never mentions chance at any point."
        }
       ],
       "ans": "Neither"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Rewrite the headline so that it is correct.",
       "sol": [
        {
         "p": "Use a word of association in place of \"makes\", and name the group."
        },
        {
         "w": "\"Children in a chess club do better on a logic test\"",
         "r": "Remove the claim of cause.",
         "m": "A1"
        },
        {
         "w": "\"At one school\"",
         "r": "Limit the group.",
         "m": "A1",
         "rules": [
          [
           "Generalizing",
           "a random sample lets you speak about the population it came from",
           ""
          ]
         ],
         "y": "Chance choice makes the sample tend to look like the population."
        },
        {
         "k": "The new headline would stay true even if clever children simply like chess more."
        }
       ],
       "ans": "\"At one school, children in a chess club do better on a logic test\""
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Design a study that could support the original headline for all $1100$ children of the school.",
       "sol": [
        {
         "p": "The headline claims a cause, for a population. So both kinds of chance are needed."
        },
        {
         "w": "Choose, for example, $100$ of the $1100$ children at random",
         "r": "Use a random sample.",
         "m": "A1",
         "rules": [
          [
           "Generalizing",
           "a random sample lets you speak about the population it came from",
           ""
          ]
         ],
         "y": "Chance choice makes the sample tend to look like the population."
        },
        {
         "w": "Chance decides which $50$ of them get chess lessons for a year, and the others get other lessons",
         "r": "Use random assignment.",
         "m": "A1"
        },
        {
         "w": "Compare the logic scores of the two groups after the year",
         "r": "Say what is compared.",
         "m": "A1",
         "rules": [
          [
           "Cause and effect",
           "random assignment and a significant difference allow a claim of cause",
           ""
          ]
         ],
         "y": "The groups were alike at the start, so the treatment is the best explanation."
        },
        {
         "k": "The other lessons take the same time, so the extra time with a teacher cannot be the reason."
        }
       ],
       "ans": "Random sample of children, random assignment to chess or other lessons, then compare the scores"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Statistical significance",
   "skills": "1.7",
   "topic": "Studies",
   "uses": [
    6
   ],
   "goal": "Use a simulation to decide if a result is statistically significant.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s1-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does it mean that a result is statistically significant?",
     "opts": [
      {
       "t": "It is certain to be true.",
       "fb": "Unlikely results happen from time to time.",
       "ok": false,
       "y": "Took strong evidence as a proof."
      },
      {
       "t": "It happened to more than half of the people.",
       "fb": "The number of people is not the point.",
       "ok": false,
       "y": "Mixed it up with a majority."
      },
      {
       "t": "It is very important for people.",
       "fb": "A tiny effect can be statistically significant.",
       "ok": false,
       "y": "Used the everyday meaning of \"significant\"."
      },
      {
       "t": "It would be unlikely to happen by chance alone.",
       "fb": "The usual limit is less than $5\\%$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two explanations are possible: chance or a real effect. The word is about the first one."
      },
      {
       "w": "Chance alone: less than $5\\%$",
       "r": "Then chance is a poor explanation.",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "k": "Three heads in a row happen by chance $12.5\\%$ of the time, so they are not significant."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In an experiment, the group with a new medicine does better by $6$ points. A simulation shows that chance alone gives a difference of $6$ or more in $23\\%$ of the trials. What is the right conclusion?",
     "opts": [
      {
       "t": "The medicine works for $23\\%$ of the people.",
       "fb": "The percent is about trials with chance alone.",
       "ok": false,
       "y": "Read the simulation as a success rate."
      },
      {
       "t": "The result is not significant. Chance could easily explain it.",
       "fb": "$23\\%$ is more than $5\\%$.",
       "ok": true
      },
      {
       "t": "The medicine works, because its group did better.",
       "fb": "Groups made by chance almost always differ a little.",
       "ok": false,
       "y": "Looked only at the difference."
      },
      {
       "t": "It is proved that the medicine does not work.",
       "fb": "The data do not give enough evidence, which is something else.",
       "ok": false,
       "y": "Took missing evidence as a proof of the opposite."
      }
     ],
     "sol": [
      {
       "p": "Compare the percent from the simulation with $5\\%$."
      },
      {
       "w": "$23\\% > 5\\%$",
       "r": "A difference like this is common even if the medicine does nothing.",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "k": "Almost one trial in four gives such a difference without any medicine."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$20$ people try to taste the difference between two brands of cola, and $14$ are right. You want to know if they were just guessing. What do you simulate?",
     "opts": [
      {
       "t": "$20$ guesses with a $70\\%$ chance each, many times",
       "fb": "$70\\%$ is the result, not the guessing.",
       "ok": false,
       "y": "Used the observed percent as the chance."
      },
      {
       "t": "One guess with a $50\\%$ chance",
       "fb": "One trial says nothing about $20$ people.",
       "ok": false,
       "y": "Simulated only one person."
      },
      {
       "t": "$14$ guesses with a $50\\%$ chance each, many times",
       "fb": "All $20$ people took part.",
       "ok": false,
       "y": "Used the number of right answers as the number of guesses."
      },
      {
       "t": "$20$ guesses with a $50\\%$ chance each, many times",
       "fb": "This shows what guessing can give.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A simulation starts from \"nothing but chance\". Say what chance would do for one person, then for the group."
      },
      {
       "w": "One person: right with probability $0.5$",
       "r": "Two brands, so guessing is like a coin."
      },
      {
       "w": "One trial: $20$ coin tosses. Then repeat",
       "r": "Count the heads each time.",
       "rules": [
        [
         "Simulation",
         "repeat a chance model many times and see which results are common",
         ""
        ]
       ],
       "y": "It shows what can happen by chance alone."
      },
      {
       "k": "On average the trials should give $10$ right answers, not $14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A simulation of $200$ trials shows how often chance alone gives a result at least as large as the one in a study: $4$ trials. What do you conclude?",
     "opts": [
      {
       "t": "There is no evidence, because $4$ is more than $0$.",
       "fb": "The limit is $5\\%$, not $0\\%$.",
       "ok": false,
       "y": "Asked for an impossible event."
      },
      {
       "t": "There is convincing evidence that the result is not due to chance alone.",
       "fb": "$4$ of $200$ is $2\\%$.",
       "ok": true
      },
      {
       "t": "The study was wrong in $2\\%$ of the cases.",
       "fb": "The percent is about the simulation.",
       "ok": false,
       "y": "Read the percent as an error rate of the study."
      },
      {
       "t": "The result is due to chance, because it happened $4$ times.",
       "fb": "It happened only rarely.",
       "ok": false,
       "y": "Took \"possible\" as \"likely\"."
      }
     ],
     "sol": [
      {
       "p": "Turn the count into a percent of the trials, then compare with $5\\%$."
      },
      {
       "w": "$\\dfrac{4}{200} = 2\\% < 5\\%$",
       "r": "The result is statistically significant.",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "k": "The limit would be $10$ trials out of $200$, and $4$ is well below it."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p7-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A coin is tossed $10$ times. The graph shows the number of heads in $100$ simulated trials with a fair coin.\n\n[[bars 1 5 11 21 25 20 12 4 1 | 1 2 3 4 5 6 7 8 9 | xl Heads in 10 tosses | yl Trials | vals]]\n\nA coin gives $8$ heads in $10$ tosses. Is this convincing evidence that the coin is not fair?",
     "opts": [
      {
       "t": "Yes, because $8$ is more than $5$.",
       "fb": "Chance often gives more than $5$ heads.",
       "ok": false,
       "y": "Compared only with the expected number."
      },
      {
       "t": "No, because a fair coin always gives $5$ heads.",
       "fb": "Only $25$ of the $100$ trials gave $5$.",
       "ok": false,
       "y": "Expected the average every time."
      },
      {
       "t": "No, because $8$ or more heads happened in $5\\%$ of the trials, which is not less than $5\\%$.",
       "fb": "$4 + 1 = 5$ of $100$.",
       "ok": true
      },
      {
       "t": "Yes, because exactly $8$ heads happened in only $4\\%$ of the trials.",
       "fb": "Count $9$ and more as well.",
       "ok": false,
       "y": "Counted only the exact result."
      }
     ],
     "sol": [
      {
       "p": "Count the trials that are at least as extreme as the result, $8$ or more heads."
      },
      {
       "w": "$\\dfrac{4 + 1}{100} = 5\\%$",
       "r": "Add the bars at $8$ and $9$.",
       "rules": [
        [
         "Simulation",
         "repeat a chance model many times and see which results are common",
         ""
        ]
       ],
       "y": "It shows what can happen by chance alone."
      },
      {
       "w": "$5\\%$ is not less than $5\\%$",
       "r": "Compare with the limit.",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "k": "With $9$ heads, only $1\\%$ of the trials would be as extreme, and the answer would be yes."
      }
     ],
     "marks": 1
    },
    {
     "id": "s1-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Rolling sixes",
     "stem": "A game player rolls a die $12$ times and gets $5$ sixes. In $500$ simulated trials with a fair die, $18$ trials gave $5$ or more sixes.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the percent of the trials with $5$ or more sixes.",
       "sol": [
        {
         "p": "Divide the number of such trials by all the trials."
        },
        {
         "w": "$\\dfrac{18}{500} = 3.6\\%$",
         "r": "Change to a percent.",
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
         "k": "$1\\%$ of $500$ is $5$ trials, and $18$ is between $3$ and $4$ times as many."
        }
       ],
       "ans": "$3.6\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is the result statistically significant? Explain.",
       "sol": [
        {
         "p": "Compare with the limit of $5\\%$."
        },
        {
         "w": "Yes, because $3.6\\% < 5\\%$",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "w": "With a fair die, $5$ or more sixes in $12$ rolls would be unlikely",
         "r": "Say what this means.",
         "m": "R1",
         "rules": [
          [
           "Statistically significant",
           "a result that would happen by chance alone less than $5\\%$ of the time",
           ""
          ]
         ],
         "y": "When chance is a poor explanation, there is convincing evidence of something else."
        },
        {
         "k": "The expected number of sixes is only $12 \\times \\dfrac16 = 2$."
        }
       ],
       "ans": "Yes, since $3.6\\% < 5\\%$"
      }
     ],
     "marks": 3
    },
    {
     "id": "s1-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Can they feel the difference?",
     "stem": "A sports shop says that players can feel the difference between two tennis rackets with closed eyes. In a test, $15$ of $20$ players are right.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe one trial of a simulation of guessing, with a coin.",
       "sol": [
        {
         "p": "Say what one toss stands for and how many tosses are needed."
        },
        {
         "w": "Toss a coin for each player: heads means \"right\"",
         "r": "One toss is one guess.",
         "m": "A1"
        },
        {
         "w": "Toss it $20$ times and count the heads",
         "r": "One trial is the whole group.",
         "m": "A1",
         "rules": [
          [
           "Simulation",
           "repeat a chance model many times and see which results are common",
           ""
          ]
         ],
         "y": "It shows what can happen by chance alone."
        },
        {
         "k": "A guess between two rackets is right half of the time, like heads on a fair coin."
        }
       ],
       "ans": "$20$ tosses, heads means right; count the heads"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The graph shows $200$ trials. Find the percent of trials with $15$ or more right answers.\n\n[[bars 1 3 8 14 24 32 36 31 25 14 8 3 1 | 4 5 6 7 8 9 10 11 12 13 14 15 16 | xl Right answers out of 20 | yl Trials | vals]]",
       "sol": [
        {
         "p": "Add the bars from $15$ on, then divide by the number of trials."
        },
        {
         "w": "$3 + 1 = 4$",
         "r": "Add the bars at $15$ and $16$.",
         "m": "M1",
         "rules": [
          [
           "Simulation",
           "repeat a chance model many times and see which results are common",
           ""
          ]
         ],
         "y": "It shows what can happen by chance alone."
        },
        {
         "w": "$\\dfrac{4}{200} = 2\\%$",
         "r": "Divide by $200$.",
         "m": "A1"
        },
        {
         "k": "The other side of the graph has $1 + 3 = 4$ trials with $5$ or fewer, which fits its symmetry."
        }
       ],
       "ans": "$2\\%$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is there convincing evidence that the players can feel the difference?",
       "sol": [
        {
         "p": "Compare the percent with $5\\%$ and answer in context."
        },
        {
         "w": "$2\\% < 5\\%$, so the result is statistically significant",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "w": "Yes, there is convincing evidence that the players do better than guessing",
         "r": "Answer in context.",
         "m": "A1",
         "rules": [
          [
           "Statistically significant",
           "a result that would happen by chance alone less than $5\\%$ of the time",
           ""
          ]
         ],
         "y": "When chance is a poor explanation, there is convincing evidence of something else."
        },
        {
         "k": "With $13$ right answers the percent would be $\\dfrac{14 + 8 + 3 + 1}{200} = 13\\%$, and the answer would be no."
        }
       ],
       "ans": "Yes: $2\\% < 5\\%$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p7-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Reminders for patients",
     "stem": "A clinic wants to know if a text message helps patients to come on time. $60$ patients are assigned at random to two groups of $30$. With a message, $26$ come on time. Without it, $19$ do.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the difference between the percents who come on time, to $1$ decimal place.",
       "sol": [
        {
         "p": "Find the percent for each group and subtract."
        },
        {
         "w": "$\\dfrac{26}{30} - \\dfrac{19}{30} = \\dfrac{7}{30}$",
         "r": "Subtract the two shares.",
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
         "w": "$= 23.3\\%$ $(23.3333\\ldots)$",
         "r": "Change to a percent.",
         "m": "A1"
        },
        {
         "k": "The percents are $86.7\\%$ and $63.3\\%$."
        }
       ],
       "ans": "$23.3$ percentage points"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In a simulation, the $60$ results are written on cards, mixed and dealt into two groups of $30$. What does this show?",
       "sol": [
        {
         "p": "When the cards are mixed, the message plays no role any more."
        },
        {
         "w": "The differences that chance alone can give",
         "r": "Say what is left.",
         "m": "A1"
        },
        {
         "w": "As if the message had no effect on anyone",
         "r": "Say what is assumed.",
         "m": "R1",
         "rules": [
          [
           "Simulation",
           "repeat a chance model many times and see which results are common",
           ""
          ]
         ],
         "y": "It shows what can happen by chance alone."
        },
        {
         "k": "Dealing the cards copies the random assignment of the real experiment."
        }
       ],
       "ans": "The differences that random assignment alone gives when the message has no effect"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In $1000$ trials, $36$ gave a difference of $23.3$ percentage points or more. What can the clinic conclude?",
       "sol": [
        {
         "p": "Compare with $5\\%$, and remember how the groups were made."
        },
        {
         "w": "$\\dfrac{36}{1000} = 3.6\\% < 5\\%$, so the difference is significant",
         "r": "Compare.",
         "m": "A1",
         "rules": [
          [
           "Statistically significant",
           "a result that would happen by chance alone less than $5\\%$ of the time",
           ""
          ]
         ],
         "y": "When chance is a poor explanation, there is convincing evidence of something else."
        },
        {
         "w": "The groups were made at random, so the message probably causes more patients to come on time",
         "r": "Use the design.",
         "m": "A1",
         "rules": [
          [
           "Cause and effect",
           "random assignment and a significant difference allow a claim of cause",
           ""
          ]
         ],
         "y": "The groups were alike at the start, so the treatment is the best explanation."
        },
        {
         "k": "The limit would be $50$ trials out of $1000$."
        }
       ],
       "ans": "Significant: there is convincing evidence that the message helps"
      }
     ],
     "marks": 6
    },
    {
     "id": "s1-p7-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Same difference, different size",
     "stem": "A teacher compares two ways of teaching. In a small study with $10$ students in each group, the new way is better by $4$ points. In a large study with $100$ in each group, it is also better by $4$ points. In simulations with chance alone, a difference of $4$ or more happened in $17\\%$ of the trials for the small study and in $0.6\\%$ for the large one.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Decide for each study if the result is significant.",
       "sol": [
        {
         "p": "Compare each percent with $5\\%$."
        },
        {
         "w": "Small study: no, $17\\% > 5\\%$",
         "r": "Compare the first percent.",
         "m": "A1"
        },
        {
         "w": "Large study: yes, $0.6\\% < 5\\%$",
         "r": "Compare the second percent.",
         "m": "A1",
         "rules": [
          [
           "Statistically significant",
           "a result that would happen by chance alone less than $5\\%$ of the time",
           ""
          ]
         ],
         "y": "When chance is a poor explanation, there is convincing evidence of something else."
        },
        {
         "k": "The limit lies between the two percents, so the answers must differ."
        }
       ],
       "ans": "Small: not significant; large: significant"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why the same difference can lead to two answers.",
       "sol": [
        {
         "p": "Think about how much a mean jumps around by chance in small and in large groups."
        },
        {
         "w": "In small groups one or two unusual students change the mean a lot, so chance gives large differences often",
         "r": "Think of $10$ students.",
         "m": "R1"
        },
        {
         "w": "In large groups the chance differences are small, so $4$ points stand out",
         "r": "Think of $100$ students.",
         "m": "R1",
         "rules": [
          [
           "Replication",
           "give each treatment to enough people",
           ""
          ]
         ],
         "y": "In a small group one unusual person can change the result."
        },
        {
         "k": "Moving one student's score by $40$ points changes the mean of $10$ students by $4$, but the mean of $100$ by only $0.4$."
        }
       ],
       "ans": "Chance alone gives much larger differences in small groups"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The new way costs a school a lot of money, and $4$ points are little on a test out of $200$. What would you tell the principal? Use the words \"significant\" and \"useful\".",
       "sol": [
        {
         "p": "Separate two questions: is the effect real, and is it large enough to matter?"
        },
        {
         "w": "The large study is significant, so there is convincing evidence of a real effect",
         "r": "Answer the first question.",
         "m": "A1",
         "rules": [
          [
           "Statistically significant",
           "a result that would happen by chance alone less than $5\\%$ of the time",
           ""
          ]
         ],
         "y": "When chance is a poor explanation, there is convincing evidence of something else."
        },
        {
         "w": "$4$ points of $200$ are only $2\\%$",
         "r": "Find the size of the effect.",
         "m": "M1"
        },
        {
         "w": "The effect may be too small to be useful for so much money",
         "r": "Answer the second question.",
         "m": "R1"
        },
        {
         "k": "With a very large study, even $0.1$ points could be significant, though nobody would notice it."
        }
       ],
       "ans": "Significant, so probably real, but at $2\\%$ of the test it may not be useful enough for the cost"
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
   "id": "s1-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A teacher asks, \"What percent of the $1400$ students at our school have a pet cat?\" and gets answers from $70$ students. Which sentence is right?",
   "opts": [
    {
     "t": "The population is the $1400$ students and the sample is the $70$ students.",
     "fb": "The question is about the whole school.",
     "ok": true
    },
    {
     "t": "The population is the $70$ students and the sample is the $1400$ students.",
     "fb": "A sample is a part of the population.",
     "ok": false,
     "y": "Swapped the two words."
    },
    {
     "t": "The population is all cats and the sample is the students.",
     "fb": "The question is about students.",
     "ok": false,
     "y": "Named the topic and not the group."
    },
    {
     "t": "The population is the percent and the sample is the answer.",
     "fb": "A population is a group, not a number.",
     "ok": false,
     "y": "Took a result as a group."
    }
   ],
   "sol": [
    {
     "p": "Find the group in the question first, then the group that answered."
    },
    {
     "w": "\"Students at our school\": population. \"Got answers from\": sample",
     "r": "Match the words.",
     "rules": [
      [
       "Population and sample",
       "population: everyone the question is about; sample: the part that gives data",
       ""
      ]
     ],
     "y": "A whole population is often too large to ask, so a part of it must speak for all."
    },
    {
     "k": "The sample is $\\dfrac{70}{1400} = 5\\%$ of the population."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-m2",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "Which method gives a simple random sample of $12$ of the $96$ members of a choir?",
   "opts": [
    {
     "t": "Write $96$ names on equal cards, mix them well and draw $12$.",
     "fb": "All groups of $12$ are equally likely.",
     "ok": true
    },
    {
     "t": "Ask who would like to take part and use the first $12$.",
     "fb": "The members choose themselves.",
     "ok": false,
     "y": "Chose a voluntary response sample."
    },
    {
     "t": "Take the $12$ members who stand in the front row.",
     "fb": "They are easy to reach.",
     "ok": false,
     "y": "Chose a convenience sample."
    },
    {
     "t": "Let the conductor pick $12$ members without looking at a list.",
     "fb": "A person is not a chance process.",
     "ok": false,
     "y": "Took a person's choice as random."
    }
   ],
   "sol": [
    {
     "p": "Look for a real chance process that treats all members alike."
    },
    {
     "w": "Mixed cards of equal size",
     "r": "Only this method leaves the choice to chance.",
     "rules": [
      [
       "Simple random sample",
       "every group of $n$ members has the same chance of being chosen",
       ""
      ]
     ],
     "y": "Chance alone picks the sample, so no kind of person is favored."
    },
    {
     "k": "With the cards, even the $12$ tallest members could be the sample. With the front row they never could."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In a survey, workers ask people on the street, \"Do you agree that our beautiful old market must be saved?\" What is the main problem?",
   "opts": [
    {
     "t": "The sample is too large.",
     "fb": "Nothing is said about the size.",
     "ok": false,
     "y": "Looked for a problem in the number."
    },
    {
     "t": "There is no problem, because everyone can say no.",
     "fb": "The words still make \"yes\" more likely.",
     "ok": false,
     "y": "Thought that freedom to answer removes bias."
    },
    {
     "t": "Nonresponse, because some people walk on",
     "fb": "This may happen, but the question itself has a clear problem.",
     "ok": false,
     "y": "Chose a possible problem in place of the visible one."
    },
    {
     "t": "Response bias from the wording",
     "fb": "\"Beautiful\" and \"must be saved\" push toward yes.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Read the question as if you had no opinion. Does it tell you what to say?"
    },
    {
     "w": "\"Beautiful old market must be saved\" praises one side",
     "r": "Find the words that are not neutral.",
     "rules": [
      [
       "Response bias",
       "something in the way of asking leads to untrue answers",
       ""
      ]
     ],
     "y": "Wording, an interviewer or a private topic can push answers in one direction."
    },
    {
     "k": "A neutral version: \"Should the old market be kept or replaced?\""
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "A study finds that people with large kitchens cook at home more often. You want to know if a large kitchen is the cause. What do you do first?",
   "opts": [
    {
     "t": "Think of another variable that goes with both, such as income",
     "fb": "It could explain the link.",
     "ok": true
    },
    {
     "t": "Count how many people have a kitchen",
     "fb": "This does not help with the cause.",
     "ok": false,
     "y": "Asked for a detail."
    },
    {
     "t": "Conclude that a large kitchen makes people cook",
     "fb": "The study only observed people.",
     "ok": false,
     "y": "Took an association as a cause."
    },
    {
     "t": "Conclude that there is no link",
     "fb": "The link was found.",
     "ok": false,
     "y": "Rejected the data."
    }
   ],
   "sol": [
    {
     "p": "Nobody gave kitchens to people by chance. Look for differences between the groups."
    },
    {
     "w": "Income or family size could affect the kitchen and the cooking",
     "r": "Name a possible confounding variable.",
     "rules": [
      [
       "Confounding",
       "another variable is linked with the groups and also affects the result",
       ""
      ]
     ],
     "y": "The effects of the two variables are mixed, and the data cannot separate them."
    },
    {
     "k": "A family of six needs a larger kitchen and also saves more by cooking at home."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "To test a new shampoo, a company gives it to $50$ people. After a month, $41$ of them say that their hair looks better. What is missing in this experiment?",
   "opts": [
    {
     "t": "Nothing, because most people are happy",
     "fb": "Hopes can change opinions.",
     "ok": false,
     "y": "Took a high percent as evidence."
    },
    {
     "t": "A larger percent",
     "fb": "$82\\%$ is large, but it cannot be compared with anything.",
     "ok": false,
     "y": "Judged the result, not the design."
    },
    {
     "t": "A comparison group",
     "fb": "Nobody knows what would happen with the old shampoo.",
     "ok": true
    },
    {
     "t": "A random sample of hair",
     "fb": "This is not the main problem.",
     "ok": false,
     "y": "Looked for the word \"random\" in the wrong place."
    }
   ],
   "sol": [
    {
     "p": "Go through the four principles and look for the first one that is not there."
    },
    {
     "w": "Comparison is missing",
     "r": "Without it, $82\\%$ has no meaning.",
     "rules": [
      [
       "Principles of a good experiment",
       "comparison, random assignment, control, replication",
       ""
      ]
     ],
     "y": "Together they leave the treatment as the only likely reason for a large difference."
    },
    {
     "k": "If $80\\%$ of the people with the old shampoo had said the same, the new one would hardly be better."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Chance chose $300$ of the adults in a town. They were asked if they garden and how happy they feel. People who garden felt happier. What can be said?",
   "opts": [
    {
     "t": "Gardening makes these $300$ adults happier, but nothing is known about the others.",
     "fb": "Both parts are wrong.",
     "ok": false,
     "y": "Mixed up the two jobs of chance."
    },
    {
     "t": "For adults in this town, gardening and feeling happy are associated.",
     "fb": "Random sample, but no random assignment.",
     "ok": true
    },
    {
     "t": "Only for these $300$ adults are gardening and happiness associated.",
     "fb": "They are a random sample of the town.",
     "ok": false,
     "y": "Did not use the random sample."
    },
    {
     "t": "Gardening makes adults in this town happier.",
     "fb": "Nobody was told to garden.",
     "ok": false,
     "y": "Claimed a cause without random assignment."
    }
   ],
   "sol": [
    {
     "p": "Two checks: were the people chosen by chance, and were the activities given by chance?"
    },
    {
     "w": "Chosen by chance: speak about the town",
     "r": "First check.",
     "rules": [
      [
       "Generalizing",
       "a random sample lets you speak about the population it came from",
       ""
      ]
     ],
     "y": "Chance choice makes the sample tend to look like the population."
    },
    {
     "w": "Activities not given by chance: speak only of an association",
     "r": "Second check.",
     "rules": [
      [
       "Observational study",
       "the researcher measures or asks, and changes nothing",
       ""
      ]
     ],
     "y": "People choose their own groups, so the groups may differ in many ways."
    },
    {
     "k": "Retired people may have more time to garden and may also feel less stress."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-m7",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "$18$ people taste two kinds of rice and say which one is organic. $12$ are right. In $400$ simulated trials of guessing, $12$ or more were right in $48$ trials. What is the best conclusion?",
   "opts": [
    {
     "t": "There is not enough evidence that people can tell the difference.",
     "fb": "$12\\%$ is more than $5\\%$.",
     "ok": true
    },
    {
     "t": "People can tell the difference, because $48$ is more than $5$.",
     "fb": "Compare percents: $12\\%$ and $5\\%$.",
     "ok": false,
     "y": "Compared a count with a percent."
    },
    {
     "t": "People can tell the difference, because $12$ is more than half.",
     "fb": "Guessing gives $12$ or more quite often.",
     "ok": false,
     "y": "Compared only with the expected number."
    },
    {
     "t": "It is proved that nobody can tell the difference.",
     "fb": "Weak evidence is no proof of the opposite.",
     "ok": false,
     "y": "Took \"not significant\" as a proof."
    }
   ],
   "sol": [
    {
     "p": "Change the $48$ trials into a percent and compare it with the limit."
    },
    {
     "w": "$\\dfrac{48}{400} = 12\\% > 5\\%$",
     "r": "The result is not significant.",
     "rules": [
      [
       "Statistically significant",
       "a result that would happen by chance alone less than $5\\%$ of the time",
       ""
      ]
     ],
     "y": "When chance is a poor explanation, there is convincing evidence of something else."
    },
    {
     "k": "The limit would be $20$ trials out of $400$, and $48$ is more than twice as many."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Cleaner beaches",
   "stem": "A group wants to know how much plastic lies on the beaches of an island. The island has $36$ beaches. The group counts the pieces of plastic on $8$ of them.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Name the population and the sample.",
     "sol": [
      {
       "p": "What is counted on? The individuals here are beaches, not people."
      },
      {
       "w": "Population: all $36$ beaches of the island",
       "r": "The question is about the island's beaches.",
       "m": "A1"
      },
      {
       "w": "Sample: the $8$ beaches where plastic is counted",
       "r": "They give the data.",
       "m": "A1",
       "rules": [
        [
         "Population and sample",
         "population: everyone the question is about; sample: the part that gives data",
         ""
        ]
       ],
       "y": "A whole population is often too large to ask, so a part of it must speak for all."
      },
      {
       "k": "Individuals in a study can be things or places as well as people."
      }
     ],
     "ans": "Population: the $36$ beaches; sample: the $8$ beaches"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Name the variable, say if it is quantitative, and suggest a graph.",
     "sol": [
      {
       "p": "Ask what is written down for each beach."
      },
      {
       "w": "The number of pieces of plastic, which is quantitative",
       "r": "Name the variable and its type.",
       "m": "A1"
      },
      {
       "w": "A dotplot",
       "r": "Eight numbers fit well into a dotplot.",
       "m": "A1",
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
       "k": "A bar graph with one bar for each beach would show the data, but not their distribution."
      }
     ],
     "ans": "Number of pieces of plastic, quantitative; a dotplot"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The group chose the $8$ beaches next to hotels. How could this affect the conclusion?",
     "sol": [
      {
       "p": "Compare beaches next to hotels with the others."
      },
      {
       "w": "Hotels may clean their beaches every day",
       "r": "Say how they may differ.",
       "m": "R1"
      },
      {
       "w": "So the conclusion for the island could give too little plastic",
       "r": "Give the direction.",
       "m": "R1",
       "rules": [
        [
         "Convenience sample",
         "the people who are easiest to reach",
         ""
        ]
       ],
       "y": "Those people are often alike in some way that matters for the question."
      },
      {
       "k": "With $8$ beaches chosen at random, some would be far from any hotel."
      }
     ],
     "ans": "Hotel beaches may be cleaner, so the result may be too low"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Choosing houses",
   "stem": "A village has $275$ houses, numbered from $1$ to $275$. A nurse wants to visit a simple random sample of $15$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe how the nurse can choose the houses.",
     "sol": [
      {
       "p": "The numbers exist already. Say how chance picks different ones and when to stop."
      },
      {
       "w": "Use a generator for whole numbers from $1$ to $275$",
       "r": "Fit the range to the houses.",
       "m": "A1"
      },
      {
       "w": "Leave out repeated numbers",
       "r": "One house is visited only once.",
       "m": "A1"
      },
      {
       "w": "Continue until there are $15$ different numbers, and visit these houses",
       "r": "Say when to stop.",
       "m": "A1",
       "rules": [
        [
         "Random numbers",
         "number every member, let a generator choose, skip repeats, stop at $n$",
         ""
        ]
       ],
       "y": "Each number is equally likely, so each member is as well."
      },
      {
       "k": "No house number is outside the range, so every number that comes up belongs to a house."
      }
     ],
     "ans": "Random whole numbers from $1$ to $275$, without repeats, until there are $15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The numbers begin with $41, \\; 203, \\; 41, \\; 8, \\; 266$. Which houses are the first four?",
     "sol": [
      {
       "p": "Read from left to right and skip any number that is already in the sample."
      },
      {
       "w": "Keep $41$ and $203$, and skip the second $41$",
       "r": "It is a repeat.",
       "m": "M1"
      },
      {
       "w": "$41, \\; 203, \\; 8, \\; 266$",
       "r": "Go on until there are four.",
       "m": "A1",
       "rules": [
        [
         "Random numbers",
         "number every member, let a generator choose, skip repeats, stop at $n$",
         ""
        ]
       ],
       "y": "Each number is equally likely, so each member is as well."
      },
      {
       "k": "Four different numbers, each from $1$ to $275$."
      }
     ],
     "ans": "Houses $41$, $203$, $8$ and $266$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The nurse is tired and visits the first $15$ houses on the main road. Name this kind of sample and one possible problem.",
     "sol": [
      {
       "p": "Ask why these houses were taken."
      },
      {
       "w": "Convenience sample",
       "r": "They are easy to reach.",
       "m": "A1",
       "rules": [
        [
         "Convenience sample",
         "the people who are easiest to reach",
         ""
        ]
       ],
       "y": "Those people are often alike in some way that matters for the question."
      },
      {
       "w": "Families on the main road may live nearer to a doctor, so they may be healthier than others",
       "r": "Say how they may differ.",
       "m": "R1"
      },
      {
       "k": "Houses far up in the hills would have no chance to be visited."
      }
     ],
     "ans": "Convenience sample; houses on the main road may differ from the rest"
    }
   ],
   "marks": 7,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Library survey",
   "stem": "A library sends a questionnaire to $800$ of its members, chosen at random. $176$ send it back. One question is, \"How many books did you finish last year?\"",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the percent of members who did not answer, and name the possible bias.",
     "sol": [
      {
       "p": "Find how many are missing, then give their share of all members who were chosen."
      },
      {
       "w": "$\\dfrac{800 - 176}{800} = \\dfrac{624}{800} = 78\\%$",
       "r": "Divide the missing answers by the forms sent.",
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
       "w": "Nonresponse bias",
       "r": "They were chosen but gave no data.",
       "m": "A1",
       "rules": [
        [
         "Nonresponse bias",
         "chosen people cannot be reached or do not answer",
         ""
        ]
       ],
       "y": "Those who do not answer may differ from those who do."
      },
      {
       "k": "$\\dfrac{176}{800} = 22\\%$ answered, and $22\\% + 78\\% = 100\\%$."
      }
     ],
     "ans": "$78\\%$; nonresponse bias"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the mean number of books in the answers probably too high or too low for all members? Explain.",
     "sol": [
      {
       "p": "Think about which members are happy to answer a question about books."
      },
      {
       "w": "Too high",
       "r": "Give the direction.",
       "m": "A1"
      },
      {
       "w": "Members who read a lot are more likely to send the form back",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Bias",
         "a method that tends to give results on one side of the truth",
         ""
        ]
       ],
       "y": "A larger sample taken in the same way repeats the same error."
      },
      {
       "k": "A member who has not finished any book might feel bad and throw the form away."
      }
     ],
     "ans": "Too high: keen readers answer more often"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Give a reason for response bias in this question.",
     "sol": [
      {
       "p": "Now think only about the members who do answer. Are their numbers true?"
      },
      {
       "w": "People may not remember how many books they finished in a whole year",
       "r": "Think about memory.",
       "m": "R1"
      },
      {
       "w": "Or they may name a higher number to look good, so the answers are not exact",
       "r": "Think about pride.",
       "m": "R1",
       "rules": [
        [
         "Response bias",
         "something in the way of asking leads to untrue answers",
         ""
        ]
       ],
       "y": "Wording, an interviewer or a private topic can push answers in one direction."
      },
      {
       "k": "The library could compare the answers with its own list of borrowed books."
      }
     ],
     "ans": "They may not remember, or may say a higher number to look good"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Early start, late start",
   "stem": "A researcher compares $15$ schools that start at $8{:}00$ with $15$ schools that start at $8{:}45$. Students at the later schools have better grades on average.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is this an experiment? Explain.",
     "sol": [
      {
       "p": "Ask who decided on the starting times."
      },
      {
       "w": "No, it is an observational study",
       "r": "Name the design.",
       "m": "A1"
      },
      {
       "w": "The schools chose their own starting times",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Observational study",
         "the researcher measures or asks, and changes nothing",
         ""
        ]
       ],
       "y": "People choose their own groups, so the groups may differ in many ways."
      },
      {
       "k": "The researcher found the starting times as they were and changed nothing."
      }
     ],
     "ans": "No: the schools chose the times themselves"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Name a confounding variable, and explain both of its links.",
     "sol": [
      {
       "p": "Find something that goes with a later start and that also affects grades."
      },
      {
       "w": "The money that a school has",
       "r": "Name the variable.",
       "m": "A1"
      },
      {
       "w": "Richer schools may have more buses and can choose a later start",
       "r": "Link it with the starting time.",
       "m": "R1"
      },
      {
       "w": "They may also have smaller classes, which helps the grades",
       "r": "Link it with the result.",
       "m": "R1",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "If all schools had the same money, this variable could not explain the difference."
      }
     ],
     "ans": "For example, the school's money: linked with later starts and with better grades"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe an experiment that could test the effect of the starting time.",
     "sol": [
      {
       "p": "The researcher must decide, by chance, which school starts when."
      },
      {
       "w": "Choose at random $15$ of the $30$ schools to start at $8{:}45$, and let the others start at $8{:}00$",
       "r": "Use random assignment.",
       "m": "A1",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "w": "After a year, compare the mean grades of the two groups",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "Rich and poor schools would then be in both groups in about equal numbers."
      }
     ],
     "ans": "Assign starting times to the $30$ schools at random, then compare the grades"
    }
   ],
   "marks": 7,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f5",
   "type": "frq",
   "level": "Advanced",
   "title": "Two creams",
   "stem": "$36$ people have dry skin on both hands. A company wants to compare Cream P and Cream Q.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Plan 1 uses two groups of $18$. Describe the plan with random assignment, control and a comparison.",
     "sol": [
      {
       "p": "Divide the people by chance, treat them alike, and say what is compared."
      },
      {
       "w": "Number the people from $1$ to $36$. A generator chooses $18$ for Cream P, and the others get Cream Q",
       "r": "Assign at random.",
       "m": "A1",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "w": "Everyone uses the same amount, at the same times, for $4$ weeks",
       "r": "Keep the rest the same.",
       "m": "A1",
       "rules": [
        [
         "Control",
         "keep everything else the same for all groups",
         ""
        ]
       ],
       "y": "A variable that is the same for everyone cannot explain a difference between groups."
      },
      {
       "w": "Compare how much the skin has improved in the two groups",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "f": "[[flow 36 people | 18 | Cream P | 18 | Cream Q | Compare the skin]]",
       "c": "Draw the plan."
      },
      {
       "k": "The people are in one group only, so no one uses both creams in this plan."
      }
     ],
     "ans": "$18$ people at random get P and $18$ get Q, same amount and time; compare the improvement"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Plan 2: each person uses P on one hand and Q on the other. A coin decides which hand gets P. What is the advantage of this plan?",
     "sol": [
      {
       "p": "Compare what is different between the two treated hands in Plan 2 with what is different between two groups in Plan 1."
      },
      {
       "w": "Both creams are tested on the same person",
       "r": "Name the difference in design.",
       "m": "A1"
      },
      {
       "w": "So age, food and work are the same for both creams, and a small effect is easier to see",
       "r": "Say why it helps.",
       "m": "R1",
       "rules": [
        [
         "Control",
         "keep everything else the same for all groups",
         ""
        ]
       ],
       "y": "A variable that is the same for everyone cannot explain a difference between groups."
      },
      {
       "k": "Each person then gives one direct comparison, $36$ in all, and not $18$ against $18$."
      }
     ],
     "ans": "Both hands belong to the same person, so other differences between people do not matter"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Why does a coin decide and not \"P always on the right hand\"?",
     "sol": [
      {
       "p": "Most people use one hand more than the other."
      },
      {
       "w": "Most people work more with the right hand, which affects the skin",
       "r": "Name the difference between the hands.",
       "m": "R1"
      },
      {
       "w": "Then the hand and the cream would be confounded",
       "r": "Name the problem.",
       "m": "R1",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "With the coin, about half of the right hands get each cream."
      }
     ],
     "ans": "The right hand is usually used more, so hand and cream would be mixed"
    }
   ],
   "marks": 7,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Learning with videos",
   "stem": "$90$ volunteers from an evening school are assigned at random to learn with videos or with a book. The video group does significantly better on a test.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Can the difference be due to the videos? Explain.",
     "sol": [
      {
       "p": "Check how the two groups were made."
      },
      {
       "w": "Yes, the videos probably caused the better results",
       "r": "State the claim.",
       "m": "A1"
      },
      {
       "w": "The groups were made at random, so they were alike at the start, and the difference is significant",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "People who like videos were spread over both groups by chance."
      }
     ],
     "ans": "Yes, because of the random assignment and the significant difference"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Can the result be used for all adults in the country? Explain.",
     "sol": [
      {
       "p": "Check how the $90$ people were chosen."
      },
      {
       "w": "No",
       "r": "State the answer.",
       "m": "A1"
      },
      {
       "w": "They are volunteers from one evening school, not a random sample of adults",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "k": "Adults at an evening school may be used to learning after work, unlike many others."
      }
     ],
     "ans": "No, there was no random sample"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "What would have to change so that both conclusions are possible?",
     "sol": [
      {
       "p": "One part of the design is already good. Name only the part that is missing."
      },
      {
       "w": "Choose the $90$ people at random from all adults in the country",
       "r": "Add a random sample.",
       "m": "A1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "w": "Keep the random assignment to video or book",
       "r": "Do not lose the good part.",
       "m": "A1",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "In practice this is hard, since adults who are chosen can say no."
      }
     ],
     "ans": "Take a random sample of adults and keep the random assignment"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Which door?",
   "stem": "A mouse can choose between a red door and a blue door $16$ times. It takes the red door $13$ times. A scientist asks if the mouse prefers red.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe a simulation of a mouse with no preference.",
     "sol": [
      {
       "p": "With no preference, each choice is like a coin."
      },
      {
       "w": "Toss a coin $16$ times. Heads means the red door",
       "r": "Model one mouse.",
       "m": "A1"
      },
      {
       "w": "Count the heads, and repeat this many times",
       "r": "Collect the results of chance.",
       "m": "A1",
       "rules": [
        [
         "Simulation",
         "repeat a chance model many times and see which results are common",
         ""
        ]
       ],
       "y": "It shows what can happen by chance alone."
      },
      {
       "k": "A mouse with no preference would take the red door about $8$ times."
      }
     ],
     "ans": "$16$ coin tosses, count the heads, repeat many times"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The graph shows $300$ trials. Find the percent with $13$ or more red doors, to $1$ decimal place.\n\n[[bars 2 8 20 37 53 59 52 37 20 8 3 1 | 3 4 5 6 7 8 9 10 11 12 13 14 | xl Red doors out of 16 | yl Trials | vals]]",
     "sol": [
      {
       "p": "Add the bars from $13$ on."
      },
      {
       "w": "$\\dfrac{3 + 1}{300}$",
       "r": "Divide the number of trials by $300$.",
       "m": "M1",
       "rules": [
        [
         "Simulation",
         "repeat a chance model many times and see which results are common",
         ""
        ]
       ],
       "y": "It shows what can happen by chance alone."
      },
      {
       "w": "$= 1.3\\%$ $(1.3333\\ldots)$",
       "r": "Round.",
       "m": "A1"
      },
      {
       "k": "$1\\%$ of $300$ is $3$ trials, and here there are $4$."
      }
     ],
     "ans": "$1.3\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "What should the scientist conclude?",
     "sol": [
      {
       "p": "Compare the percent with the limit, then answer the question about the mouse."
      },
      {
       "w": "$1.3\\% < 5\\%$, so the result is statistically significant",
       "r": "Compare.",
       "m": "A1",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "w": "There is convincing evidence that the mouse prefers the red door",
       "r": "Answer in context.",
       "m": "A1"
      },
      {
       "k": "With $11$ red doors the percent would be $\\dfrac{32}{300} = 10.7\\%$, too much for such a conclusion."
      }
     ],
     "ans": "Convincing evidence that the mouse prefers red"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "The new menu",
   "stem": "A company with $1600$ workers has a cafeteria. The manager wants to know what percent of the workers like the new menu.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Name the population.",
     "sol": [
      {
       "p": "Look at the group in the manager's question."
      },
      {
       "w": "All $1600$ workers of the company",
       "r": "\"The workers\" has no other limit.",
       "m": "A1",
       "rules": [
        [
         "Population and sample",
         "population: everyone the question is about; sample: the part that gives data",
         ""
        ]
       ],
       "y": "A whole population is often too large to ask, so a part of it must speak for all."
      },
      {
       "k": "Visitors who eat in the cafeteria do not belong to it, because they are not workers."
      }
     ],
     "ans": "All $1600$ workers"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Assistant A asks the first $80$ people in the lunch line. Name this kind of sample, and explain why the percent is probably too high.",
     "sol": [
      {
       "p": "Ask who stands in the lunch line and who does not."
      },
      {
       "w": "Convenience sample",
       "r": "Name the kind.",
       "m": "A1",
       "rules": [
        [
         "Convenience sample",
         "the people who are easiest to reach",
         ""
        ]
       ],
       "y": "Those people are often alike in some way that matters for the question."
      },
      {
       "w": "Workers who dislike the menu bring their own food and are not in the line",
       "r": "Explain the direction.",
       "m": "R1"
      },
      {
       "k": "The line has only people who decided to eat there today."
      }
     ],
     "ans": "Convenience sample; people who dislike the menu are not in the line"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Assistant B sends an email to a simple random sample of $200$ workers. $90$ answer. Name a possible problem and suggest a way to reduce it.",
     "sol": [
      {
       "p": "The choice is fair. Look at what happens after it."
      },
      {
       "w": "Nonresponse: $110$ of the $200$ did not answer",
       "r": "Name the problem.",
       "m": "A1",
       "rules": [
        [
         "Nonresponse bias",
         "chosen people cannot be reached or do not answer",
         ""
        ]
       ],
       "y": "Those who do not answer may differ from those who do."
      },
      {
       "w": "Send a reminder, or ask these workers in person",
       "r": "Suggest a way.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{110}{200} = 55\\%$ are missing, more than half."
      }
     ],
     "ans": "Nonresponse; send a reminder or ask in person"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Among the $90$ answers, $63$ like the menu. The manager writes, \"$70\\%$ of our workers like the menu.\" Is this sentence correct? Write a better one.",
     "sol": [
      {
       "p": "Check the number, then ask who it can speak for."
      },
      {
       "w": "$\\dfrac{63}{90} = 70\\%$ is right only for the workers who answered",
       "r": "Check the claim.",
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
       "w": "\"Of the $90$ workers who answered, $70\\%$ like the menu\"",
       "r": "Say exactly who is meant.",
       "m": "A1"
      },
      {
       "k": "If none of the other $110$ liked it, the percent for the sample would be only $\\dfrac{63}{200} = 31.5\\%$."
      }
     ],
     "ans": "Only for those who answered: \"Of the $90$ workers who answered, $70\\%$ like the menu\""
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Coffee and memory",
   "stem": "Researchers want to know if coffee improves memory.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "First they ask $500$ people how much coffee they drink and test their memory. Coffee drinkers do better. Why does this not show that coffee is the cause?",
     "sol": [
      {
       "p": "Nobody told people to drink coffee. Find something else that goes with it."
      },
      {
       "w": "This is an observational study",
       "r": "Name the design.",
       "m": "R1",
       "rules": [
        [
         "Observational study",
         "the researcher measures or asks, and changes nothing",
         ""
        ]
       ],
       "y": "People choose their own groups, so the groups may differ in many ways."
      },
      {
       "w": "Coffee drinkers may be people who work a lot with their minds, which also trains memory",
       "r": "Give a confounding variable.",
       "m": "R1",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "Such people would do better on the test even without a cup of coffee."
      }
     ],
     "ans": "Observational study; for example, the kind of work may be the reason"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Next they have $80$ student volunteers. Describe a good experiment. Use coffee without caffeine for one group.",
     "sol": [
      {
       "p": "Two groups by chance, everything alike except the caffeine, then the same test."
      },
      {
       "w": "Number the students from $1$ to $80$. A generator chooses $40$ for normal coffee",
       "r": "Assign at random.",
       "m": "A1",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "w": "The other $40$ get coffee without caffeine that looks and tastes the same, in the same amount",
       "r": "Keep the rest the same.",
       "m": "A1",
       "rules": [
        [
         "Control group",
         "a group that gets no treatment, the usual one or a fake one",
         ""
        ]
       ],
       "y": "It shows what would have happened without the new treatment."
      },
      {
       "w": "All do the same memory test, and the mean scores are compared",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "f": "[[flow 80 students | 40 | Coffee | 40 | No caffeine | Compare memory]]",
       "c": "Draw the plan."
      },
      {
       "k": "The students cannot tell which drink they have, so their hopes are the same in both groups."
      }
     ],
     "ans": "Random groups of $40$: coffee, or coffee without caffeine; same test; compare the means"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The coffee group does significantly better. What can the researchers conclude, and for whom?",
     "sol": [
      {
       "p": "Answer two questions: cause or not, and which people."
      },
      {
       "w": "Coffee with caffeine improves memory on this test",
       "r": "Random assignment and a significant result.",
       "m": "A1",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "w": "For students like these volunteers, not for all adults",
       "r": "There was no random sample.",
       "m": "A1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "k": "Older people may react to caffeine in another way than students do."
      }
     ],
     "ans": "Caffeine improves the results, for students like these volunteers"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A critic says, \"With only $80$ students, chance could be the reason.\" How do you answer?",
     "sol": [
      {
       "p": "The critic asks about chance. This is what the word \"significant\" is for."
      },
      {
       "w": "The difference is statistically significant",
       "r": "Use the result.",
       "m": "R1"
      },
      {
       "w": "So it would happen by chance alone in less than $5\\%$ of the cases",
       "r": "Say what this means.",
       "m": "R1",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "k": "It is still possible that chance was the reason, but it is not a good explanation."
      }
     ],
     "ans": "The result is significant: chance alone gives it less than $5\\%$ of the time"
    }
   ],
   "marks": 9,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "s1-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A quieter classroom",
   "stem": "A school tests if plants on the wall make a room feel quieter. $48$ students are assigned at random to two rooms, $24$ in each. The rooms are the same except for the plants. $17$ students in the room with plants say \"quiet\", and $9$ in the other room.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which principles of a good experiment can you find in this text? Name two and show where.",
     "sol": [
      {
       "p": "Go through the four principles and look for the words that belong to them."
      },
      {
       "w": "Random assignment: the students were \"assigned at random\"",
       "r": "Quote the text.",
       "m": "A1",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "w": "Control: \"the rooms are the same except for the plants\"",
       "r": "Quote the text.",
       "m": "A1",
       "rules": [
        [
         "Control",
         "keep everything else the same for all groups",
         ""
        ]
       ],
       "y": "A variable that is the same for everyone cannot explain a difference between groups."
      },
      {
       "k": "Comparison (two rooms) and replication ($24$ students in each) are there too."
      }
     ],
     "ans": "For example, random assignment and control"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the difference between the percents who say \"quiet\", to $1$ decimal place.",
     "sol": [
      {
       "p": "Both groups have $24$ students, so subtract the counts first."
      },
      {
       "w": "$\\dfrac{17}{24} - \\dfrac{9}{24} = \\dfrac{8}{24}$",
       "r": "Subtract the shares.",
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
       "w": "$= 33.3\\%$ $(33.3333\\ldots)$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "The percents are $70.8\\%$ and $37.5\\%$."
      }
     ],
     "ans": "$33.3$ percentage points"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe how to use $48$ cards to simulate what chance alone would do.",
     "sol": [
      {
       "p": "Keep the answers as they are and let chance form the two rooms again."
      },
      {
       "w": "Write \"quiet\" on $17 + 9 = 26$ cards and \"not quiet\" on $22$",
       "r": "Prepare the cards.",
       "m": "A1"
      },
      {
       "w": "Mix them, deal $24$ to each room and find the difference. Repeat many times",
       "r": "Run the simulation.",
       "m": "A1",
       "rules": [
        [
         "Simulation",
         "repeat a chance model many times and see which results are common",
         ""
        ]
       ],
       "y": "It shows what can happen by chance alone."
      },
      {
       "k": "$26 + 22 = 48$ cards, one for each student."
      }
     ],
     "ans": "$26$ \"quiet\" and $22$ \"not quiet\" cards, mixed and dealt into two groups of $24$, many times"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "In $500$ trials, $11$ gave a difference of at least $33.3$ percentage points. Write a full conclusion.",
     "sol": [
      {
       "p": "Find the percent of trials, compare it with $5\\%$, and use the design for the claim."
      },
      {
       "w": "$\\dfrac{11}{500} = 2.2\\%$",
       "r": "Find the percent.",
       "m": "A1"
      },
      {
       "w": "$2.2\\% < 5\\%$, so the difference is statistically significant",
       "r": "Compare.",
       "m": "A1",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "w": "There is convincing evidence that the plants cause students like these to feel that the room is quieter",
       "r": "Conclude in context.",
       "m": "A1",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "The random assignment allows the word \"cause\"."
      }
     ],
     "ans": "$2.2\\% < 5\\%$: convincing evidence that the plants make the room feel quieter"
    }
   ],
   "marks": 9,
   "pages": [
    5,
    7
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "s1-b-s-m1",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "Which question can be answered with the statistical process?",
   "opts": [
    {
     "t": "How much does a taxi with $4$ seats cost at this dealer?",
     "fb": "One price tag answers it.",
     "ok": false,
     "y": "Chose a question with a fixed number."
    },
    {
     "t": "Is a taxi faster than walking for $20$ km?",
     "fb": "Common sense answers it without data.",
     "ok": false,
     "y": "Chose a question that needs no data."
    },
    {
     "t": "How many minutes do people in this city wait for a taxi in the evening?",
     "fb": "The waiting times vary.",
     "ok": true
    },
    {
     "t": "Which taxi was the first one to arrive today?",
     "fb": "This has a single answer.",
     "ok": false,
     "y": "Chose a question about one event."
    }
   ],
   "sol": [
    {
     "p": "Look for a question whose answers differ from one person or moment to the next."
    },
    {
     "w": "Waiting times differ, so many values are needed",
     "r": "Look for variability.",
     "rules": [
      [
       "Statistical question",
       "a question answered by collecting data that varies",
       ""
      ]
     ],
     "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
    },
    {
     "k": "The answer would be a distribution with a center, for example \"about $7$ minutes\"."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A website with $2$ million visitors gets $40\\,000$ answers to the question \"Do you trust online shops?\" A friend says, \"So many answers must give the right result.\" What do you reply?",
   "opts": [
    {
     "t": "You are wrong, because all $2$ million must answer.",
     "fb": "A good sample would be enough.",
     "ok": false,
     "y": "Rejected all samples."
    },
    {
     "t": "You are right, because $40\\,000$ is more than enough.",
     "fb": "The method matters more than the size.",
     "ok": false,
     "y": "Trusted the number."
    },
    {
     "t": "You are right, because the question is short.",
     "fb": "A short question can still go to the wrong people.",
     "ok": false,
     "y": "Looked at the question, not at the sample."
    },
    {
     "t": "The visitors chose themselves to answer, and a large number does not repair this.",
     "fb": "This is a voluntary response sample.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Ask how these $40\\,000$ people got into the sample."
    },
    {
     "w": "They saw the question and decided to answer",
     "r": "No chance process was used.",
     "rules": [
      [
       "Voluntary response sample",
       "people decide for themselves to answer",
       ""
      ]
     ],
     "y": "People with strong opinions answer more often, so they are counted too much."
    },
    {
     "k": "People who do not trust anything online would probably not answer on a website."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "A survey about night buses is done by phone between $9$ p.m. and midnight, with numbers chosen at random from a list of all adults. You look for bias. What do you think about first?",
   "opts": [
    {
     "t": "Whether random numbers are fair",
     "fb": "Chance is the strong part of this plan.",
     "ok": false,
     "y": "Doubted the random choice."
    },
    {
     "t": "Who is unable to answer at this time, such as people on a night bus",
     "fb": "They were chosen but will be missing.",
     "ok": true
    },
    {
     "t": "Whether the numbers are odd or even",
     "fb": "This has nothing to do with buses.",
     "ok": false,
     "y": "Looked at a detail."
    },
    {
     "t": "Whether the list has too many names",
     "fb": "The list has all adults, as it should.",
     "ok": false,
     "y": "Looked for a problem in a good part of the plan."
    }
   ],
   "sol": [
    {
     "p": "The choice is random and the list is complete. So look at the moment of the call."
    },
    {
     "w": "People who travel or work at night do not answer",
     "r": "Find who is missing.",
     "rules": [
      [
       "Nonresponse bias",
       "chosen people cannot be reached or do not answer",
       ""
      ]
     ],
     "y": "Those who do not answer may differ from those who do."
    },
    {
     "k": "These are exactly the people who use night buses most, so the result would be too low."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Children with larger feet read better. This is true for a group of $300$ children from $5$ to $12$ years old. What is the best explanation?",
   "opts": [
    {
     "t": "Older children have larger feet and also read better.",
     "fb": "Age is behind both.",
     "ok": true
    },
    {
     "t": "The data must be wrong.",
     "fb": "The link is real because of age.",
     "ok": false,
     "y": "Rejected a true association."
    },
    {
     "t": "Reading makes the feet grow.",
     "fb": "This is no better.",
     "ok": false,
     "y": "Turned the cause around."
    },
    {
     "t": "Large feet help children to read.",
     "fb": "There is no reason for this.",
     "ok": false,
     "y": "Took an association as a cause."
    }
   ],
   "sol": [
    {
     "p": "The children have very different ages. Ask what grows with age."
    },
    {
     "w": "Age goes up: feet grow, reading gets better",
     "r": "Name the confounding variable.",
     "rules": [
      [
       "Confounding",
       "another variable is linked with the groups and also affects the result",
       ""
      ]
     ],
     "y": "The effects of the two variables are mixed, and the data cannot separate them."
    },
    {
     "k": "Among children of exactly $8$ years, the size of the feet should say nothing about reading."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "An experiment uses $200$ plants in place of $10$. Which principle is this, and what does it do?",
   "opts": [
    {
     "t": "Random assignment: with many plants, the groups are made by chance.",
     "fb": "The number alone does not make groups by chance.",
     "ok": false,
     "y": "Mixed up size and method."
    },
    {
     "t": "Control: with many plants, all get the same light.",
     "fb": "This depends on where they stand.",
     "ok": false,
     "y": "Mixed up size and equal conditions."
    },
    {
     "t": "Replication: with many plants, one unusual plant has little effect.",
     "fb": "Chance differences get smaller.",
     "ok": true
    },
    {
     "t": "Comparison: with many plants, there are two groups.",
     "fb": "Even $10$ plants can form two groups.",
     "ok": false,
     "y": "Mixed up size and comparison."
    }
   ],
   "sol": [
    {
     "p": "Only the number of plants changes. Name the principle that is about numbers."
    },
    {
     "w": "More plants for each treatment",
     "r": "This is replication.",
     "rules": [
      [
       "Replication",
       "give each treatment to enough people",
       ""
      ]
     ],
     "y": "In a small group one unusual person can change the result."
    },
    {
     "k": "If one plant dies, the share changes by $20$ percentage points in a group of $5$, but by only $1$ in a group of $100$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "$64$ patients of one hospital agree to test a new tea against colds. Chance decides who gets the tea and who gets warm water. The tea group is ill for significantly fewer days. Which conclusion is allowed?",
   "opts": [
    {
     "t": "There is no conclusion about the tea, because the patients agreed to take part.",
     "fb": "They did not choose the drink.",
     "ok": false,
     "y": "Mixed up agreeing to a study with choosing a treatment."
    },
    {
     "t": "The tea shortens colds for patients like these.",
     "fb": "Random assignment, but no random sample.",
     "ok": true
    },
    {
     "t": "The tea shortens colds for all people in the country.",
     "fb": "The patients are volunteers from one hospital.",
     "ok": false,
     "y": "Spoke about a population without a random sample."
    },
    {
     "t": "The tea and shorter colds are associated for all people in the country.",
     "fb": "The population is still too wide.",
     "ok": false,
     "y": "Corrected the wrong part of the claim."
    }
   ],
   "sol": [
    {
     "p": "Check the cause and the population one after the other."
    },
    {
     "w": "Drink given by chance: a cause is allowed",
     "r": "First check.",
     "rules": [
      [
       "Cause and effect",
       "random assignment and a significant difference allow a claim of cause",
       ""
      ]
     ],
     "y": "The groups were alike at the start, so the treatment is the best explanation."
    },
    {
     "w": "Volunteers from one hospital: only people like them",
     "r": "Second check.",
     "rules": [
      [
       "Generalizing",
       "a random sample lets you speak about the population it came from",
       ""
      ]
     ],
     "y": "Chance choice makes the sample tend to look like the population."
    },
    {
     "k": "The group with warm water makes sure that a warm drink alone is not the reason."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "In a study, the difference between two groups is $0.8$ points. In $1000$ simulated trials with chance alone, $9$ gave a difference of $0.8$ or more. A student says, \"$0.8$ is so small that it is surely just chance.\" What is right?",
   "opts": [
    {
     "t": "The student is right, because $9$ is more than $5$.",
     "fb": "$9$ of $1000$ is $0.9\\%$.",
     "ok": false,
     "y": "Compared a count with a percent."
    },
    {
     "t": "Nothing can be said without the names of the groups.",
     "fb": "The simulation gives enough information.",
     "ok": false,
     "y": "Did not use the given results."
    },
    {
     "t": "The difference is significant, because chance alone gives it in only $0.9\\%$ of the trials.",
     "fb": "The simulation decides, not the size.",
     "ok": true
    },
    {
     "t": "The student is right, because $0.8$ is less than $5$.",
     "fb": "The $5\\%$ is compared with the trials, not with the points.",
     "ok": false,
     "y": "Compared the difference with $5$."
    }
   ],
   "sol": [
    {
     "p": "\"Small\" and \"due to chance\" are two different things. Use the result of the simulation for the second."
    },
    {
     "w": "$\\dfrac{9}{1000} = 0.9\\% < 5\\%$",
     "r": "Compare the percent with the limit.",
     "rules": [
      [
       "Statistically significant",
       "a result that would happen by chance alone less than $5\\%$ of the time",
       ""
      ]
     ],
     "y": "When chance is a poor explanation, there is convincing evidence of something else."
    },
    {
     "k": "The difference is real, but it may still be too small to matter in daily life."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A question for a town",
   "stem": "The mayor of a town asks, \"Are people happy here?\"",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Give two reasons why this is not a good statistical question.",
     "sol": [
      {
       "p": "Check if it is clear who is asked and what is measured."
      },
      {
       "w": "\"People\" is not clear: all adults, or children and visitors too?",
       "r": "Look for the population.",
       "m": "R1"
      },
      {
       "w": "\"Happy\" is not something that can be measured directly",
       "r": "Look for the variable.",
       "m": "R1",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         ""
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "Two workers of the mayor could collect very different data for this question."
      }
     ],
     "ans": "Neither the population nor the variable is clear"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a better question.",
     "sol": [
      {
       "p": "Name the population and a variable with clear values."
      },
      {
       "w": "\"On a scale from $1$ to $10$, how happy are adults who live in this town with their life?\"",
       "r": "Write the question.",
       "m": "A1"
      },
      {
       "w": "Population: adults of the town. Variable: a number from $1$ to $10$",
       "r": "Check that both are clear.",
       "m": "A1",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         ""
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "The answers are numbers that vary, so a mean or a histogram makes sense."
      }
     ],
     "ans": "For example: \"On a scale from $1$ to $10$, how happy are the adults of this town with their life?\""
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Of $240$ adults chosen at random, $150$ give an answer of $7$ or more. Write a conclusion for the town.",
     "sol": [
      {
       "p": "Find the percent, then speak carefully about the population."
      },
      {
       "w": "$\\dfrac{150}{240} = 62.5\\%$",
       "r": "Find the percent in the sample.",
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
       "w": "About $62.5\\%$ of the adults in this town would probably give an answer of $7$ or more",
       "r": "Speak about the population with \"about\".",
       "m": "A1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "k": "Another sample of $240$ adults would give a slightly different percent."
      }
     ],
     "ans": "About $62.5\\%$ of the town's adults would probably answer $7$ or more"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Prizes at a concert",
   "stem": "At a concert with $5000$ visitors, $20$ will win a prize. Three methods are suggested.\n\n- Method 1: the first $20$ visitors at the gate\n- Method 2: the $20$ visitors who shout the loudest\n- Method 3: $20$ different random numbers from $1$ to $5000$ that are printed on the tickets",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Name the kind of sample in each method.",
     "sol": [
      {
       "p": "For each method, ask who or what decides."
      },
      {
       "w": "Method 1: convenience",
       "r": "The first ones are easy to find.",
       "m": "A1",
       "rules": [
        [
         "Convenience sample",
         "the people who are easiest to reach",
         ""
        ]
       ],
       "y": "Those people are often alike in some way that matters for the question."
      },
      {
       "w": "Method 2: voluntary response",
       "r": "They decide to shout.",
       "m": "A1",
       "rules": [
        [
         "Voluntary response sample",
         "people decide for themselves to answer",
         ""
        ]
       ],
       "y": "People with strong opinions answer more often, so they are counted too much."
      },
      {
       "w": "Method 3: simple random sample",
       "r": "Chance decides.",
       "m": "A1",
       "rules": [
        [
         "Simple random sample",
         "every group of $n$ members has the same chance of being chosen",
         ""
        ]
       ],
       "y": "Chance alone picks the sample, so no kind of person is favored."
      },
      {
       "k": "Only in Method 3 can a quiet visitor who comes late win as easily as anyone else."
      }
     ],
     "ans": "Convenience; voluntary response; simple random sample"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the chance of one visitor in Method 3?",
     "sol": [
      {
       "p": "$20$ of the $5000$ tickets win, and all tickets are alike."
      },
      {
       "w": "$\\dfrac{20}{5000} = 0.004$",
       "r": "Divide the prizes by the tickets.",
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
       "k": "This is one prize for every $250$ visitors."
      }
     ],
     "ans": "$0.004$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A visitor complains, \"The $20$ winners all have numbers above $1000$, so the choice was not random.\" Reply.",
     "sol": [
      {
       "p": "Ask what a random choice promises and what it does not."
      },
      {
       "w": "Chance does not promise an even mix in every sample",
       "r": "Explain.",
       "m": "R1"
      },
      {
       "w": "$80\\%$ of the tickets have such numbers, so this can happen, although it is rare",
       "r": "Use the numbers.",
       "m": "R1",
       "rules": [
        [
         "Simple random sample",
         "every group of $n$ members has the same chance of being chosen",
         ""
        ]
       ],
       "y": "Chance alone picks the sample, so no kind of person is favored."
      },
      {
       "k": "The probability of $20$ winners above $1000$ is about $0.8^{20} = 0.0115$, small but not $0$."
      }
     ],
     "ans": "A random sample need not be evenly spread; $80\\%$ of the numbers are above $1000$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "Three polls before a vote",
   "stem": "A town votes on a new airport. Before the vote there are three polls.\n\n| ¦ How ¦ Answers ¦ For\n| Poll 1 ¦ Online, open to all ¦ $9000$ ¦ $31\\%$\n| Poll 2 ¦ At the business center ¦ $400$ ¦ $74\\%$\n| Poll 3 ¦ Random sample of voters, by phone ¦ $600$ ¦ $52\\%$\n\nIn the vote, $54\\%$ are for the airport.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Name the problem of Poll 1 and of Poll 2, and explain the direction of each error.",
     "sol": [
      {
       "p": "Compare each poll with $54\\%$, then ask who took part."
      },
      {
       "w": "Poll 1: voluntary response. People against the airport are angry and answer more often, so $31\\%$ is too low",
       "r": "Explain Poll 1.",
       "m": "A1",
       "rules": [
        [
         "Voluntary response sample",
         "people decide for themselves to answer",
         ""
        ]
       ],
       "y": "People with strong opinions answer more often, so they are counted too much."
      },
      {
       "w": "Poll 2: convenience sample",
       "r": "Name the problem.",
       "m": "A1",
       "rules": [
        [
         "Convenience sample",
         "the people who are easiest to reach",
         ""
        ]
       ],
       "y": "Those people are often alike in some way that matters for the question."
      },
      {
       "w": "People at a business center gain more from an airport, so $74\\%$ is too high",
       "r": "Explain the direction.",
       "m": "R1"
      },
      {
       "k": "The errors go in opposite directions, $23$ points down and $20$ points up."
      }
     ],
     "ans": "Poll 1: voluntary response, too low; Poll 2: convenience sample, too high"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Poll 3 was not exactly right either. Was it a bad poll?",
     "sol": [
      {
       "p": "Think about what a random sample can promise."
      },
      {
       "w": "No, $52\\%$ is close to $54\\%$",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "w": "Every random sample differs a little from the population by chance",
       "r": "Explain.",
       "m": "R1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "k": "An error of $2$ points is far smaller than those of the other two polls."
      }
     ],
     "ans": "No, small differences by chance are normal"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "In Poll 3 the question was, \"Do you support the new airport, which will bring $3000$ jobs?\" What could this do, and how do you explain that the poll was still close?",
     "sol": [
      {
       "p": "Look at the words, then remember that this is only one of many things that can affect a result."
      },
      {
       "w": "The words about jobs push people toward \"yes\"",
       "r": "Name the response bias.",
       "m": "A1",
       "rules": [
        [
         "Response bias",
         "something in the way of asking leads to untrue answers",
         ""
        ]
       ],
       "y": "Wording, an interviewer or a private topic can push answers in one direction."
      },
      {
       "w": "Another error may have pushed the other way, for example people for the airport not answering the phone",
       "r": "Two errors can cancel.",
       "m": "R1"
      },
      {
       "k": "A poll with two errors that cancel is luck and cannot be trusted the next time."
      }
     ],
     "ans": "It pushes toward \"yes\"; another error may have canceled it by luck"
    }
   ],
   "marks": 7,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Gardens and age",
   "stem": "A doctor notices that people who work in a garden live longer.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe an observational study about this.",
     "sol": [
      {
       "p": "Watch and compare, without changing what people do."
      },
      {
       "w": "Ask many people if they work in a garden",
       "r": "Find the groups as they are.",
       "m": "A1"
      },
      {
       "w": "Write down how old they get, and compare the groups",
       "r": "Compare the result.",
       "m": "A1",
       "rules": [
        [
         "Observational study",
         "the researcher measures or asks, and changes nothing",
         ""
        ]
       ],
       "y": "People choose their own groups, so the groups may differ in many ways."
      },
      {
       "k": "The doctor tells nobody to start or stop, so it is not an experiment."
      }
     ],
     "ans": "Ask who gardens, follow the people, and compare how long they live"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Name a confounding variable with its two links.",
     "sol": [
      {
       "p": "Find something that makes gardening more likely and life longer."
      },
      {
       "w": "Good health: healthy people are able to work in a garden",
       "r": "Link it with gardening.",
       "m": "R1"
      },
      {
       "w": "And healthy people live longer anyway",
       "r": "Link it with the length of life.",
       "m": "R1",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "People who are already very ill cannot garden, so they are all in the other group."
      }
     ],
     "ans": "Health: it makes gardening possible and life longer"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Why is an experiment hardly possible?",
     "sol": [
      {
       "p": "Imagine the treatment and how long it would take."
      },
      {
       "w": "People would have to garden, or not garden, for many years because a researcher says so",
       "r": "Describe the treatment.",
       "m": "R1"
      },
      {
       "w": "Few would agree, and the result would come only after decades",
       "r": "Give the practical problem.",
       "m": "R1",
       "rules": [
        [
         "Experiment",
         "the researcher decides who gets which treatment",
         ""
        ]
       ],
       "y": "Only then can everything except the treatment be kept alike."
      },
      {
       "k": "A shorter experiment could measure something else, such as blood pressure after $3$ months."
      }
     ],
     "ans": "Nobody can tell people to garden or not for their whole life"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A faster way to school",
   "stem": "A bus company tests a new route with $20$ trips on the old route and $20$ on the new one.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The company drives the old route in the rainy season and the new route in the dry season. What is the problem?",
     "sol": [
      {
       "p": "Look for something that changes together with the route."
      },
      {
       "w": "The season changes together with the route",
       "r": "Name the second variable.",
       "m": "A1"
      },
      {
       "w": "Rain slows traffic, so a faster trip may come from dry roads and not from the route",
       "r": "Explain.",
       "m": "R1",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "Even the old route would be faster in the dry season."
      }
     ],
     "ans": "Route and season are confounded"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Design a better experiment with the same $40$ trips.",
     "sol": [
      {
       "p": "Let chance decide on which day each route is used, and keep the rest alike."
      },
      {
       "w": "Choose $40$ school days in the same season",
       "r": "Keep the season the same.",
       "m": "A1",
       "rules": [
        [
         "Control",
         "keep everything else the same for all groups",
         ""
        ]
       ],
       "y": "A variable that is the same for everyone cannot explain a difference between groups."
      },
      {
       "w": "Let chance choose $20$ of the days for the new route, and use the old route on the others",
       "r": "Assign at random.",
       "m": "A1",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "w": "Same driver, bus and starting time. Compare the mean times",
       "r": "Control and compare.",
       "m": "A1"
      },
      {
       "f": "[[flow 40 days | 20 | Old route | 20 | New route | Compare times]]",
       "c": "Draw the plan."
      },
      {
       "k": "Rainy and dry days, busy Mondays and quiet Fridays are now spread over both routes by chance."
      }
     ],
     "ans": "$40$ days in one season, $20$ chosen at random for each route, same bus and time; compare the means"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Why not use just one trip on each route?",
     "sol": [
      {
       "p": "Think about one accident on the road."
      },
      {
       "w": "One unusual trip would decide the result, so many trips are needed",
       "r": "Name the principle, replication.",
       "m": "R1",
       "rules": [
        [
         "Replication",
         "give each treatment to enough people",
         ""
        ]
       ],
       "y": "In a small group one unusual person can change the result."
      },
      {
       "k": "With $20$ trips, one trip that is $20$ minutes late changes the mean by only $1$ minute."
      }
     ],
     "ans": "One unusual trip would have too much influence"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Homework by hand",
   "stem": "Study 1: A random sample of $250$ of a school's students is asked if they write homework by hand or on a computer. Those who write by hand have better grades. Study 2: $70$ volunteers are assigned at random to one of the two ways for a term. There is no significant difference in their grades.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What can be concluded from Study 1?",
     "sol": [
      {
       "p": "Random sample, but the students had chosen their own way."
      },
      {
       "w": "At this school, writing by hand and better grades are associated",
       "r": "Claim an association for the school.",
       "m": "A1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "w": "It does not show that writing by hand is the cause",
       "r": "Limit the claim.",
       "m": "A1",
       "rules": [
        [
         "Observational study",
         "the researcher measures or asks, and changes nothing",
         ""
        ]
       ],
       "y": "People choose their own groups, so the groups may differ in many ways."
      },
      {
       "k": "Careful students may like to write by hand and may also learn more."
      }
     ],
     "ans": "An association for the students of this school, not a cause"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What can be concluded from Study 2?",
     "sol": [
      {
       "p": "Chance made the groups, but the result was not significant."
      },
      {
       "w": "There is no convincing evidence that the way of writing changes the grades",
       "r": "Use the result.",
       "m": "A1",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "w": "For students like these volunteers",
       "r": "Limit the group.",
       "m": "A1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "k": "This is not a proof that there is no effect at all. A larger study might find a small one."
      }
     ],
     "ans": "No convincing evidence of an effect, for students like these"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How can both results be true at the same time?",
     "sol": [
      {
       "p": "Ask what differs between the groups in Study 1 but not in Study 2."
      },
      {
       "w": "In Study 1, students who write by hand may differ in other ways, such as being more careful",
       "r": "Name a confounding variable.",
       "m": "R1",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "w": "In Study 2, chance spreads careful students over both groups, so this difference disappears",
       "r": "Use the random assignment.",
       "m": "R1",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "k": "So the better grades in Study 1 probably come from the students and not from the pen."
      }
     ],
     "ans": "Study 1 mixes the way of writing with the kind of student; Study 2 does not"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Better aim with music?",
   "stem": "$40$ basketball players are assigned at random to shoot with music or in silence, $20$ in each group. Each player shoots once. With music $14$ hit, and without music $11$ hit.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find the difference between the percents.",
     "sol": [
      {
       "p": "Both groups have $20$ players."
      },
      {
       "w": "$\\dfrac{14}{20} - \\dfrac{11}{20} = \\dfrac{3}{20} = 15\\%$",
       "r": "Subtract the shares.",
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
       "k": "One player is $5\\%$ of a group, and the counts differ by three players."
      }
     ],
     "ans": "$15$ percentage points"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "In $250$ trials with mixed cards, the difference was $15$ percentage points or more in $65$ trials. Find the percent.",
     "sol": [
      {
       "p": "Divide by the number of trials."
      },
      {
       "w": "$\\dfrac{65}{250}$",
       "r": "Use the trials that are at least as extreme.",
       "m": "M1",
       "rules": [
        [
         "Simulation",
         "repeat a chance model many times and see which results are common",
         ""
        ]
       ],
       "y": "It shows what can happen by chance alone."
      },
      {
       "w": "$= 26\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "A quarter of $250$ is $62.5$, so a little more than $25\\%$ is right."
      }
     ],
     "ans": "$26\\%$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A coach says, \"Music helps, so we will always play it.\" Write a reply that uses the result.",
     "sol": [
      {
       "p": "Compare with $5\\%$, then say what this means for the coach's claim."
      },
      {
       "w": "$26\\% > 5\\%$, so the difference is not significant",
       "r": "Compare.",
       "m": "A1",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "w": "Chance alone gives such a difference in about one trial in four",
       "r": "Explain in plain words.",
       "m": "R1"
      },
      {
       "w": "So there is no convincing evidence that music helps, but it is also not proved that it does not",
       "r": "Give a careful conclusion.",
       "m": "A1"
      },
      {
       "k": "With more players or more shots for each player, a real effect would be easier to see."
      }
     ],
     "ans": "Not significant ($26\\% > 5\\%$): no convincing evidence that music helps"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "How far do they live?",
   "stem": "A university has $12\\,000$ students. A group wants to find how far students live from the campus.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Name the variable, and explain why the question is statistical.",
     "sol": [
      {
       "p": "Say what is written down for each student and if it varies."
      },
      {
       "w": "The distance from home to the campus",
       "r": "Name the variable.",
       "m": "A1"
      },
      {
       "w": "The distance varies from student to student",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         ""
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "Distances can be shown in a histogram, probably with a tail to the right."
      }
     ],
     "ans": "Distance from home to campus; it varies"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Mint suggests asking $100$ students in the campus dormitory. What would go wrong?",
     "sol": [
      {
       "p": "Ask where these students live."
      },
      {
       "w": "They all live on the campus, so the distances would be much too short",
       "r": "Give the direction.",
       "m": "R1"
      },
      {
       "w": "It is a convenience sample, and students who live elsewhere have no chance",
       "r": "Name the problem.",
       "m": "A1",
       "rules": [
        [
         "Undercoverage",
         "some of the population cannot be chosen",
         ""
        ]
       ],
       "y": "A group that is left out may differ from the others, and its answers are missing."
      },
      {
       "k": "The mean of these answers would be close to $0$ km."
      }
     ],
     "ans": "Convenience sample; the distances would be far too short"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Describe how to choose a simple random sample of $100$ students.",
     "sol": [
      {
       "p": "Use a complete list and a generator."
      },
      {
       "w": "Get the list of all students and number them from $1$ to $12\\,000$",
       "r": "Prepare the list.",
       "m": "A1"
      },
      {
       "w": "Let a generator choose numbers from $1$ to $12\\,000$ and skip repeats",
       "r": "Let chance choose.",
       "m": "A1"
      },
      {
       "w": "Stop at $100$ different numbers, and contact these students",
       "r": "Finish the sample.",
       "m": "A1",
       "rules": [
        [
         "Random numbers",
         "number every member, let a generator choose, skip repeats, stop at $n$",
         ""
        ]
       ],
       "y": "Each number is equally likely, so each member is as well."
      },
      {
       "k": "Each student has the chance $\\dfrac{100}{12\\,000}$, less than $1\\%$, and it is the same for all."
      }
     ],
     "ans": "Number the full list, use random numbers without repeats, stop at $100$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Of the $100$, only $58$ answer. The question was sent as \"How far do you live from the campus? (Answer in our app.)\" Why could the mean be wrong in spite of the random sample?",
     "sol": [
      {
       "p": "The choice was fair. Think about the students who did not answer."
      },
      {
       "w": "Nonresponse: $42$ students are missing",
       "r": "Name the problem.",
       "m": "A1",
       "rules": [
        [
         "Nonresponse bias",
         "chosen people cannot be reached or do not answer",
         ""
        ]
       ],
       "y": "Those who do not answer may differ from those who do."
      },
      {
       "w": "Students who live far away may use the app less, so their long distances are missing",
       "r": "Say how they may differ.",
       "m": "R1"
      },
      {
       "k": "If the $42$ lived just as far away as the others, the mean would still be fine."
      }
     ],
     "ans": "$42$ did not answer, and they may live farther away than the others"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Blue light in the evening",
   "stem": "Many people use a screen before they sleep. A researcher thinks that glasses that block blue light help people fall asleep faster.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The researcher asks $150$ people who already own such glasses. They fall asleep faster than $150$ people without them. Name the kind of study and a confounding variable.",
     "sol": [
      {
       "p": "The people bought the glasses themselves. Ask who buys such glasses."
      },
      {
       "w": "Observational study",
       "r": "Name the design.",
       "m": "A1",
       "rules": [
        [
         "Observational study",
         "the researcher measures or asks, and changes nothing",
         ""
        ]
       ],
       "y": "People choose their own groups, so the groups may differ in many ways."
      },
      {
       "w": "People who buy the glasses care more about sleep, so they may also go to bed at regular times",
       "r": "Name the variable and its links.",
       "m": "R1",
       "rules": [
        [
         "Confounding",
         "another variable is linked with the groups and also affects the result",
         ""
        ]
       ],
       "y": "The effects of the two variables are mixed, and the data cannot separate them."
      },
      {
       "k": "Regular times help people to fall asleep with or without glasses."
      }
     ],
     "ans": "Observational study; for example, regular sleep times"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Now $60$ volunteers take part in an experiment. Describe it. Include glasses with clear lenses.",
     "sol": [
      {
       "p": "Both groups should wear glasses, so that only the lenses differ."
      },
      {
       "w": "Number the volunteers. A generator chooses $30$ for the glasses that block blue light",
       "r": "Assign at random.",
       "m": "A1",
       "rules": [
        [
         "Random assignment",
         "chance decides which treatment each person gets",
         ""
        ]
       ],
       "y": "It spreads all other differences between people about evenly over the groups."
      },
      {
       "w": "The other $30$ wear glasses with clear lenses for the same time each evening",
       "r": "Use a control group.",
       "m": "A1",
       "rules": [
        [
         "Control group",
         "a group that gets no treatment, the usual one or a fake one",
         ""
        ]
       ],
       "y": "It shows what would have happened without the new treatment."
      },
      {
       "w": "Compare the mean time to fall asleep after two weeks",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "f": "[[flow 60 volunteers | 30 | Block blue light | 30 | Clear lenses | Compare times]]",
       "c": "Draw the plan."
      },
      {
       "k": "Wearing glasses at all could change how people behave in the evening. Now it does so in both groups."
      }
     ],
     "ans": "Random groups of $30$: blocking or clear lenses, same time each evening; compare the times"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Why are the volunteers not told which glasses they have?",
     "sol": [
      {
       "p": "Think about what people do when they believe in a treatment."
      },
      {
       "w": "People who think that they have the real glasses may relax and fall asleep faster",
       "r": "Name the effect of hope.",
       "m": "R1"
      },
      {
       "w": "If nobody knows, this effect is the same in both groups",
       "r": "Say why it helps.",
       "m": "R1",
       "rules": [
        [
         "Control",
         "keep everything else the same for all groups",
         ""
        ]
       ],
       "y": "A variable that is the same for everyone cannot explain a difference between groups."
      },
      {
       "k": "If they were told, belief and lenses would be mixed."
      }
     ],
     "ans": "Belief could change the result; now it is the same in both groups"
    },
    {
     "label": "d",
     "marks": 1,
     "text": "Three volunteers in one group stop after a day. Which principle makes the experiment still useful?",
     "sol": [
      {
       "p": "Think about how many people are left."
      },
      {
       "w": "Replication, because $27$ people are left in this group",
       "r": "Name the principle.",
       "m": "A1",
       "rules": [
        [
         "Replication",
         "give each treatment to enough people",
         ""
        ]
       ],
       "y": "In a small group one unusual person can change the result."
      },
      {
       "k": "In a group of only $4$ people, the loss of $3$ would end the experiment."
      }
     ],
     "ans": "Replication"
    }
   ],
   "marks": 8,
   "pages": [
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "s1-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Smaller plates",
   "stem": "A hotel wants to waste less food. Chance decides for each of $50$ breakfast days if small or large plates are used, $25$ days each. The mean waste is $6.2$ kg with small plates and $8.0$ kg with large plates.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find the difference between the means.",
     "sol": [
      {
       "p": "Subtract the smaller mean from the larger one."
      },
      {
       "w": "$8.0 - 6.2 = 1.8$ kg",
       "r": "Subtract.",
       "m": "A1",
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
       "k": "Small plates save a bit more than a fifth of $8$ kg, since $\\dfrac15 \\times 8 = 1.6$."
      }
     ],
     "ans": "$1.8$ kg"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The graph shows the difference in $100$ simulated trials with chance alone. Is the real difference significant?\n\n[[bars 2 7 16 24 23 17 8 3 0 | -2 -1.5 -1 -0.5 0 0.5 1 1.5 2 | xl Difference (kg), to the nearest 0.5 | yl Trials | vals]]",
     "sol": [
      {
       "p": "Look for trials that are at least as far out as $1.8$ kg."
      },
      {
       "w": "$1.8$ rounds to $2$, and the bar at $2$ has $0$ trials",
       "r": "Find the right bar.",
       "m": "M1",
       "rules": [
        [
         "Simulation",
         "repeat a chance model many times and see which results are common",
         ""
        ]
       ],
       "y": "It shows what can happen by chance alone."
      },
      {
       "w": "$\\dfrac{0}{100} = 0\\% < 5\\%$",
       "r": "Compare with the limit.",
       "m": "A1",
       "rules": [
        [
         "Statistically significant",
         "a result that would happen by chance alone less than $5\\%$ of the time",
         ""
        ]
       ],
       "y": "When chance is a poor explanation, there is convincing evidence of something else."
      },
      {
       "w": "Yes, the difference is significant",
       "r": "State the result.",
       "m": "A1"
      },
      {
       "k": "Even the bar at $1.5$ has only $3$ trials, so $3\\%$ of the trials reached about $1.5$ kg or more."
      }
     ],
     "ans": "Yes: none of the $100$ trials reached it"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Can the hotel say that small plates cause less waste? Explain.",
     "sol": [
      {
       "p": "Check how the days were given to the plates."
      },
      {
       "w": "Yes",
       "r": "State the answer.",
       "m": "A1"
      },
      {
       "w": "The plates were assigned to the days at random, and the difference is significant",
       "r": "Give both reasons.",
       "m": "R1",
       "rules": [
        [
         "Cause and effect",
         "random assignment and a significant difference allow a claim of cause",
         ""
        ]
       ],
       "y": "The groups were alike at the start, so the treatment is the best explanation."
      },
      {
       "k": "Days with many guests were spread over both kinds of plates by chance."
      }
     ],
     "ans": "Yes: random assignment and a significant difference"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The hotel's owner has $30$ other hotels in many countries. Can the result be used for them?",
     "sol": [
      {
       "p": "Ask where the data come from."
      },
      {
       "w": "Not directly, because the $50$ days were all in one hotel",
       "r": "Check the sample.",
       "m": "A1"
      },
      {
       "w": "Guests and food in other hotels may be different, so the test should be repeated there",
       "r": "Say what may differ.",
       "m": "R1",
       "rules": [
        [
         "Generalizing",
         "a random sample lets you speak about the population it came from",
         ""
        ]
       ],
       "y": "Chance choice makes the sample tend to look like the population."
      },
      {
       "k": "A hotel without a buffet, for example, would have no plates that guests fill themselves."
      }
     ],
     "ans": "Not directly; the data are from one hotel only"
    }
   ],
   "marks": 8,
   "pages": [
    6,
    7
   ],
   "calc": true
  }
 ]
};
