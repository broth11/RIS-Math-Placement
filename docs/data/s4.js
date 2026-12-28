window.UNITS=window.UNITS||{};
window.UNITS.s4={
 "id": "s4",
 "no": 4,
 "title": "Exploring Data for Two Variables",
 "pages": [
  {
   "n": 1,
   "title": "Two-way tables",
   "skills": "4.1",
   "topic": "Two categorical variables",
   "uses": [],
   "goal": "Find joint, marginal and conditional relative frequencies in a two-way table.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s4-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A two-way table shows year level and lunch choice for all students in a school. Which question asks for a conditional relative frequency?",
     "opts": [
      {
       "t": "What percent of the Grade 12 students bring lunch from home?",
       "fb": "Only one group, Grade 12, is counted.",
       "ok": true
      },
      {
       "t": "What percent of the students are in Grade 12 and bring lunch from home?",
       "fb": "Everyone in the school is counted.",
       "ok": false,
       "y": "Took \"and\" as a condition."
      },
      {
       "t": "What percent of the students bring lunch from home?",
       "fb": "The year level is not used.",
       "ok": false,
       "y": "Chose a percent from the margin of the table."
      },
      {
       "t": "How many Grade 12 students bring lunch from home?",
       "fb": "This asks for a count.",
       "ok": false,
       "y": "Chose a frequency, not a relative frequency."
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
     "id": "s4-p1-m2",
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
       "t": "$41\\%$",
       "fb": "This is for all students.",
       "ok": false,
       "y": "Used the total for the bus instead of one row."
      },
      {
       "t": "$35\\%$",
       "fb": "Use the $80$ students in Grade 11.",
       "ok": true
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
     "id": "s4-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A two-way table has rows for \"has a part-time job\" and \"no job\", and columns for \"sleeps under $7$ hours\" and \"$7$ hours or more\". You are asked, \"Given that a student sleeps under $7$ hours, what is the relative frequency of having a job?\" What do you find first?",
     "opts": [
      {
       "t": "The number of students with no job",
       "fb": "They are only part of the group.",
       "ok": false,
       "y": "Started with a cell that is not needed on top."
      },
      {
       "t": "The total of the column \"under $7$ hours\"",
       "fb": "This is the group you are given.",
       "ok": true
      },
      {
       "t": "The grand total",
       "fb": "You already know something about the student.",
       "ok": false,
       "y": "Ignored the condition."
      },
      {
       "t": "The total of the row \"has a part-time job\"",
       "fb": "The job is what you want to find out.",
       "ok": false,
       "y": "Took the wanted event as the condition."
      }
     ],
     "sol": [
      {
       "p": "The word \"given\" names the group that is already known. Its total goes on the bottom."
      },
      {
       "w": "$\\dfrac{\\text{job and under } 7 \\text{ hours}}{\\text{all under } 7 \\text{ hours}}$",
       "r": "Put the given group's total in the denominator.",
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
       "k": "Turning the question around, \"given a job\", would need the row total instead."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a survey, $30\\%$ of the adults who own a dog and $30\\%$ of the adults who do not own a dog run every week. Which conclusion is right?",
     "opts": [
      {
       "t": "The same number of dog owners and other adults run.",
       "fb": "The groups may have different sizes.",
       "ok": false,
       "y": "Read equal percents as equal counts."
      },
      {
       "t": "$60\\%$ of all the adults run every week.",
       "fb": "Percents of different groups cannot be added.",
       "ok": false,
       "y": "Added two conditional percents."
      },
      {
       "t": "$30\\%$ of the runners own a dog.",
       "fb": "This turns the condition around.",
       "ok": false,
       "y": "Swapped the group and the percent that was found."
      },
      {
       "t": "In this sample, owning a dog and running are not associated.",
       "fb": "Knowing about the dog does not change the percent.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the percent who run in the two groups. Ask if knowing the group changes it."
      },
      {
       "w": "$30\\% = 30\\%$, so the group makes no difference",
       "r": "Compare the conditional percents.",
       "rules": [
        [
         "Association of categories",
         "the variables are associated when the conditional percents differ from group to group",
         ""
        ]
       ],
       "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
      },
      {
       "k": "With $50$ owners and $200$ others, $15$ and $60$ run: different counts, but $\\dfrac{75}{250}$ is $30\\%$ again."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p1-m5",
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
     "id": "s4-p1-f1",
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
     "id": "s4-p1-f2",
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
     "id": "s4-p1-f3",
     "type": "frq",
     "level": "On-level",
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
    },
    {
     "id": "s4-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Filling a table from percents",
     "stem": "A cinema records $500$ tickets. $40\\%$ are student tickets. Of the student tickets, $75\\%$ are for an evening show. Of all the evening tickets, $50\\%$ are student tickets.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the number of tickets that are not student tickets and not for an evening show.",
       "sol": [
        {
         "p": "Turn each percent into a count, always asking which group it is a percent of. The table fills up one step at a time."
        },
        {
         "w": "Student tickets: $0.40 \\times 500 = 200$",
         "r": "This percent is of all tickets.",
         "m": "M1",
         "rules": [
          [
           "Marginal relative frequency",
           "$\\dfrac{\\text{row or column total}}{\\text{grand total}}$",
           ""
          ]
         ],
         "y": "It uses only the margins of the table, so the other variable is ignored."
        },
        {
         "w": "Student and evening: $0.75 \\times 200 = 150$",
         "r": "This percent is of the student tickets.",
         "m": "M1",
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
         "w": "All evening tickets: $150 \\div 0.50 = 300$",
         "r": "The $150$ are half of the evening tickets.",
         "m": "M1"
        },
        {
         "w": "Not student: $500 - 200 = 300$, of which $300 - 150 = 150$ are for the evening, so $150$ are not",
         "r": "Subtract to reach the last cell.",
         "m": "A1"
        },
        {
         "f": "| ¦ Evening ¦ Not evening ¦ Total\n| Student ¦ $150$ ¦ $50$ ¦ $200$\n| Not student ¦ $150$ ¦ $150$ ¦ $300$\n| Total ¦ $300$ ¦ $200$ ¦ $500$",
         "c": ""
        },
        {
         "k": "The \"not evening\" column gives $50 + 150 = 200$, and $500 - 300$ is also $200$."
        }
       ],
       "ans": "$150$ tickets"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A manager says, \"Students and other customers are equally likely to choose the evening, because each group bought $150$ evening tickets.\" Explain the mistake.",
       "sol": [
        {
         "p": "Equal counts mean little when the groups are not the same size, so compare percents."
        },
        {
         "w": "$75\\%$ of the student tickets are for the evening, but only $\\dfrac{150}{300} = 50\\%$ of the others",
         "r": "Find the percent within each group.",
         "m": "M1",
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
         "w": "The groups have different sizes, so students are more likely to choose the evening",
         "r": "State the correct comparison.",
         "m": "R1"
        },
        {
         "k": "If the others behaved like students, they would have $0.75 \\times 300 = 225$ evening tickets."
        }
       ],
       "ans": "The counts are equal but the group sizes are not: $75\\%$ compared with $50\\%$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Suppose ticket type and time of show were not associated, with the same row and column totals. How many student tickets would be for the evening?",
       "sol": [
        {
         "p": "With no association, the percent of evening tickets is the same in every row, so it equals the percent for the whole table."
        },
        {
         "w": "$\\dfrac{300}{500} = 60\\%$ of all tickets are for the evening",
         "r": "Find the percent for everyone.",
         "m": "M1",
         "rules": [
          [
           "Association of categories",
           "the variables are associated when the conditional percents differ from group to group",
           ""
          ]
         ],
         "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
        },
        {
         "w": "$0.60 \\times 200 = 120$",
         "r": "Use the same percent for the student row.",
         "m": "A1"
        },
        {
         "k": "The other row would have $0.60 \\times 300 = 180$, and $120 + 180 = 300$ fits the column total."
        }
       ],
       "ans": "$120$ tickets"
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
   "title": "Segmented bar graphs and association",
   "skills": "4.2",
   "topic": "Two categorical variables",
   "uses": [
    1
   ],
   "goal": "Read a segmented bar graph and decide if two categorical variables are associated.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s4-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does a segmented bar graph show best?",
     "opts": [
      {
       "t": "The mean of each group",
       "fb": "Categories have no mean.",
       "ok": false,
       "y": "Treated categories as numbers."
      },
      {
       "t": "The number of people in each group",
       "fb": "All the bars reach $100\\%$.",
       "ok": false,
       "y": "Read the bar height as a group size."
      },
      {
       "t": "The conditional distribution of one variable in each group",
       "fb": "Every bar is split into the percents of its own group.",
       "ok": true
      },
      {
       "t": "The change of one variable over time",
       "fb": "Nothing here is ordered by time.",
       "ok": false,
       "y": "Mixed it up with a line graph."
      }
     ],
     "sol": [
      {
       "p": "Think about what the parts of one bar add up to."
      },
      {
       "w": "Each bar is one group, and its parts add to $100\\%$ of that group",
       "r": "Read a single bar.",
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
       "f": "[[segbar Tea Coffee | Morning 30 70 | Evening 80 20 | xl Percent]]",
       "c": "Here $30\\%$ of the morning customers and $80\\%$ of the evening customers choose tea."
      },
      {
       "k": "A shop with $20$ customers and one with $2000$ can have exactly the same bar."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The graph shows which snack the students in two grades prefer.\n\n[[segbar Fruit Chips Nuts | Grade_7 45 40 15 | Grade_10 30 40 30 | xl Percent]]\n\nWhich statement must be true?",
     "opts": [
      {
       "t": "The same number of students in each grade prefer chips.",
       "fb": "The percents are the same, but the grades may have different sizes.",
       "ok": false,
       "y": "Read equal percents as equal counts."
      },
      {
       "t": "More Grade 7 students than Grade 10 students prefer fruit.",
       "fb": "Without the group sizes, counts are unknown.",
       "ok": false,
       "y": "Compared numbers of students from percents alone."
      },
      {
       "t": "A smaller percent of Grade 10 students than Grade 7 students prefer fruit.",
       "fb": "$30\\%$ is less than $45\\%$.",
       "ok": true
      },
      {
       "t": "$37.5\\%$ of all these students prefer fruit.",
       "fb": "This works only for grades of the same size.",
       "ok": false,
       "y": "Averaged two percents from groups of unknown size."
      }
     ],
     "sol": [
      {
       "p": "The graph has no counts in it. Only statements about percents within a grade can be certain."
      },
      {
       "w": "Grade 7: $45\\%$, Grade 10: $30\\%$",
       "r": "Read the \"Fruit\" part of each bar.",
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
       "k": "With $100$ students in Grade 7 and $200$ in Grade 10, fruit has $45$ and $60$ students, so the statement about counts can fail."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A two-way table gives the number of boys and girls who chose each of three trips. You want a segmented bar graph with one bar for boys and one for girls. What do you do first?",
     "opts": [
      {
       "t": "Divide each count by the total for that trip",
       "fb": "That would give one bar for each trip.",
       "ok": false,
       "y": "Used the wrong condition."
      },
      {
       "t": "Divide each count by the total number of students",
       "fb": "Then the bars would not reach $100\\%$.",
       "ok": false,
       "y": "Used joint relative frequencies."
      },
      {
       "t": "Draw the counts as the heights of the parts",
       "fb": "Groups of different sizes would be hard to compare.",
       "ok": false,
       "y": "Skipped the change to percents."
      },
      {
       "t": "Divide each count for boys by the total number of boys, and do the same for girls",
       "fb": "Each bar shows the percents of one group.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "One bar stands for one group, so ask what makes that bar up to $100\\%$."
      },
      {
       "w": "$\\dfrac{\\text{boys who chose the trip}}{\\text{all boys}}$ for each trip",
       "r": "Use the total of the group that the bar stands for.",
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
       "k": "The three results for boys add to $1$, because each boy chose one of the trips."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A segmented bar graph has a bar for each of four cities, and each bar shows how people travel to work. All four bars are split in almost the same way. What do you conclude?",
     "opts": [
      {
       "t": "There is a strong association between city and way of travel.",
       "fb": "Association needs differences between the bars.",
       "ok": false,
       "y": "Took \"the same\" as a sign of a link."
      },
      {
       "t": "Each way of travel is equally common.",
       "fb": "The parts inside one bar may be very different.",
       "ok": false,
       "y": "Compared parts inside a bar with parts across bars."
      },
      {
       "t": "There is little or no association between city and way of travel.",
       "fb": "The city hardly changes the percents.",
       "ok": true
      },
      {
       "t": "The four cities have almost the same number of workers.",
       "fb": "The bars show no counts.",
       "ok": false,
       "y": "Read bar length as population."
      }
     ],
     "sol": [
      {
       "p": "Knowing the city either changes the percents or it does not. Compare the bars with each other."
      },
      {
       "w": "The splits match, so the city gives almost no information about travel",
       "r": "Compare the conditional distributions.",
       "rules": [
        [
         "Association of categories",
         "the variables are associated when the conditional percents differ from group to group",
         ""
        ]
       ],
       "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
      },
      {
       "k": "If one city had far more people on trains than the others, the bars would look different."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The table shows how $300$ adults follow the news.\n\n| ¦ Online ¦ Television ¦ Total\n| Under $40$ ¦ $112$ ¦ $28$ ¦ $140$\n| $40$ or older ¦ $72$ ¦ $88$ ¦ $160$\n\nWhich segmented bar graph matches the table?",
     "opts": [
      {
       "t": "Under $40$: $37.3\\%$ online, $9.3\\%$ television. $40$ or older: $24\\%$ online, $29.3\\%$ television.",
       "fb": "The parts of a bar must add to $100\\%$.",
       "ok": false,
       "y": "Divided every cell by $300$."
      },
      {
       "t": "Under $40$: $80\\%$ online, $20\\%$ television. $40$ or older: $45\\%$ online, $55\\%$ television.",
       "fb": "Each row is divided by its own total.",
       "ok": true
      },
      {
       "t": "Under $40$: $60.9\\%$ online, $24.1\\%$ television. $40$ or older: $39.1\\%$ online, $75.9\\%$ television.",
       "fb": "These are percents of the columns.",
       "ok": false,
       "y": "Divided by the totals for online and television."
      },
      {
       "t": "Under $40$: $20\\%$ online, $80\\%$ television. $40$ or older: $55\\%$ online, $45\\%$ television.",
       "fb": "Check which part belongs to which kind of news.",
       "ok": false,
       "y": "Swapped the two parts in each bar."
      }
     ],
     "sol": [
      {
       "p": "Each age group is one bar, so divide the counts in a row by the total of that row."
      },
      {
       "w": "$\\dfrac{112}{140} = 80\\%$ and $\\dfrac{72}{160} = 45\\%$",
       "r": "Find the percent online in each group.",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "$112$ out of $140$, then $72$ out of $160$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "f": "[[segbar Online Television | Under_40 80 20 | 40_or_older 45 55 | xl Percent]]",
       "c": "The rest of each bar is television."
      },
      {
       "k": "The television cells give $\\dfrac{28}{140} = 20\\%$ and $\\dfrac{88}{160} = 55\\%$, which fill the bars."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Recycling",
     "stem": "The graph shows whether people in two areas recycle glass.\n\n[[segbar Recycles Does_not | City 64 36 | Village 48 52 | xl Percent]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What percent of the village people do not recycle glass?",
       "sol": [
        {
         "p": "Find the bar for the village and read the part for \"Does not\"."
        },
        {
         "w": "$52\\%$",
         "r": "Read the second part of the village bar.",
         "m": "A1",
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
         "k": "The two parts fill the bar: $48\\% + 52\\% = 100\\%$."
        }
       ],
       "ans": "$52\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "In the survey, $250$ people were from the city. How many of them recycle glass?",
       "sol": [
        {
         "p": "The percent in the city bar is a percent of the city people only."
        },
        {
         "w": "$0.64 \\times 250 = 160$",
         "r": "Multiply the percent by the group size.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 64$, $w = 250$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "$160$ out of $250$ is $\\dfrac{640}{1000}$."
        }
       ],
       "ans": "$160$ people"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is there an association between area and recycling glass? Explain.",
       "sol": [
        {
         "p": "Compare the same part of the two bars."
        },
        {
         "w": "$64\\%$ of the city people recycle glass, but only $48\\%$ of the village people",
         "r": "Compare the conditional percents.",
         "m": "M1"
        },
        {
         "w": "Yes, there is an association, because the percents are different",
         "r": "State the conclusion with its reason.",
         "m": "A1",
         "rules": [
          [
           "Association of categories",
           "the variables are associated when the conditional percents differ from group to group",
           ""
          ]
         ],
         "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
        },
        {
         "k": "With no association, both bars would be cut at the same place."
        }
       ],
       "ans": "Yes, because $64\\%$ and $48\\%$ are different"
      }
     ],
     "marks": 4
    },
    {
     "id": "s4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Phone and homework",
     "stem": "A school asks students where their phone is during homework, and if they finish on time.\n\n| ¦ On time ¦ Late ¦ Total\n| Phone on the desk ¦ $63$ ¦ $77$ ¦ $140$\n| Phone in another room ¦ $81$ ¦ $27$ ¦ $108$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the percent of each group that finishes on time and use the percents to describe a segmented bar graph.",
       "sol": [
        {
         "p": "Each place for the phone is one group and so one bar. Divide by the total of that row."
        },
        {
         "w": "Desk: $\\dfrac{63}{140} = 45\\%$",
         "r": "Find the percent for the first group.",
         "m": "M1",
         "rules": [
          [
           "Conditional relative frequency",
           "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
           "$63$ out of $140$, then $81$ out of $108$"
          ]
         ],
         "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
        },
        {
         "w": "Another room: $\\dfrac{81}{108} = 75\\%$",
         "r": "Find the percent for the second group.",
         "m": "A1"
        },
        {
         "w": "[[segbar On_time Late | On_the_desk 45 55 | Another_room 75 25 | xl Percent]]",
         "r": "Cut one bar at $45\\%$ and the other at $75\\%$.",
         "m": "A1"
        },
        {
         "k": "The late parts are $\\dfrac{77}{140} = 55\\%$ and $\\dfrac{27}{108} = 25\\%$, as the bars need."
        }
       ],
       "ans": "Desk $45\\%$ on time and $55\\%$ late; another room $75\\%$ and $25\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the association in context.",
       "sol": [
        {
         "p": "Name both groups, the outcome and the direction of the difference."
        },
        {
         "w": "Students with the phone in another room are more likely to finish on time, $75\\%$",
         "r": "Name the group with the greater percent.",
         "m": "A1"
        },
        {
         "w": "With the phone on the desk, only $45\\%$ finish on time",
         "r": "Compare with the other group.",
         "m": "A1",
         "rules": [
          [
           "Association of categories",
           "the variables are associated when the conditional percents differ from group to group",
           ""
          ]
         ],
         "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
        },
        {
         "k": "The gap is $30$ percentage points, too large to miss on the graph."
        }
       ],
       "ans": "Phone in another room goes with a greater percent on time ($75\\%$ compared with $45\\%$)"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Does this show that moving the phone makes a student finish on time? Explain.",
       "sol": [
        {
         "p": "Ask if the students were put into the groups or chose their own."
        },
        {
         "w": "No, the students chose where to keep the phone",
         "r": "Say how the groups were formed.",
         "m": "R1"
        },
        {
         "w": "Students who are more careful about work may do both things",
         "r": "Give another possible reason for the link.",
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
         "k": "A fair test would choose at random who puts the phone away."
        }
       ],
       "ans": "No, this is a survey, so another reason such as good habits is possible"
      }
     ],
     "marks": 7
    },
    {
     "id": "s4-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Will they come back?",
     "stem": "A hotel asks guests about their stay. The segmented bar graph shows who would come back, by the length of the stay.\n\n[[segbar Yes Unsure No | 1_night 40 35 25 | 2_nights 52 30 18 | 3_or_more 70 22 8 | xl Percent]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe what happens to the percent of \"Yes\" as stays get longer.",
       "sol": [
        {
         "p": "Follow the first part of each bar from the shortest stay to the longest."
        },
        {
         "w": "It rises from $40\\%$ to $52\\%$ to $70\\%$",
         "r": "Read the three \"Yes\" parts.",
         "m": "M1"
        },
        {
         "w": "Guests with longer stays are more likely to say they would come back",
         "r": "Put the pattern in context.",
         "m": "A1",
         "rules": [
          [
           "Association of categories",
           "the variables are associated when the conditional percents differ from group to group",
           ""
          ]
         ],
         "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
        },
        {
         "k": "The \"No\" parts fall at the same time, $25\\%$, $18\\%$, $8\\%$, which fits."
        }
       ],
       "ans": "It increases: $40\\%$, $52\\%$, $70\\%$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "There were $120$ guests with $1$ night, $150$ with $2$ nights and $80$ with $3$ or more. Find the percent of all these guests who said \"Yes\". Give the answer to $1$ decimal place.",
       "sol": [
        {
         "p": "The groups have different sizes, so the percents cannot simply be averaged. Change them to counts first."
        },
        {
         "w": "$0.40(120) + 0.52(150) + 0.70(80) = 48 + 78 + 56 = 182$",
         "r": "Find the number of \"Yes\" guests in each group.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{182}{120 + 150 + 80} = \\dfrac{182}{350}$",
         "r": "Divide by all the guests.",
         "m": "M1",
         "rules": [
          [
           "Marginal relative frequency",
           "$\\dfrac{\\text{row or column total}}{\\text{grand total}}$",
           "$182$ out of $350$"
          ]
         ],
         "y": "It uses only the margins of the table, so the other variable is ignored."
        },
        {
         "w": "$= 52.0\\%$",
         "r": "Change to a percent.",
         "m": "A1"
        },
        {
         "k": "The plain average of the three percents is $54\\%$. The real value is lower because the group with $70\\%$ is the smallest."
        }
       ],
       "ans": "$52.0\\%$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Why would a graph of counts make these three groups harder to compare?",
       "sol": [
        {
         "p": "Think about what the group sizes do to the counts."
        },
        {
         "w": "The groups have different sizes, so a longer bar part could just mean more guests",
         "r": "Explain the effect of size.",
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
         "k": "The counts of \"Yes\" are $48$, $78$, $56$, which go up and then down and hide the pattern."
        }
       ],
       "ans": "The group sizes are different"
      }
     ],
     "marks": 6
    },
    {
     "id": "s4-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two swimming schools",
     "stem": "Two schools teach beginners to swim. The tables show how many pass the test, for children and for adults. Give answers as percents.\n\n| Children ¦ Pass ¦ Fail ¦ Total\n| School A ¦ $18$ ¦ $2$ ¦ $20$\n| School B ¦ $64$ ¦ $16$ ¦ $80$\n\n| Adults ¦ Pass ¦ Fail ¦ Total\n| School A ¦ $40$ ¦ $40$ ¦ $80$\n| School B ¦ $8$ ¦ $12$ ¦ $20$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Compare the pass percents of the two schools for children, and then for adults.",
       "sol": [
        {
         "p": "Work out four percents, each out of its own row."
        },
        {
         "w": "Children: A $\\dfrac{18}{20} = 90\\%$, B $\\dfrac{64}{80} = 80\\%$",
         "r": "Compare the schools for children.",
         "m": "A1",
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
         "w": "Adults: A $\\dfrac{40}{80} = 50\\%$, B $\\dfrac{8}{20} = 40\\%$",
         "r": "Compare the schools for adults.",
         "m": "A1"
        },
        {
         "k": "In both tables, School A is $10$ percentage points higher."
        }
       ],
       "ans": "A is higher for both: $90\\%$ to $80\\%$, and $50\\%$ to $40\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Now put children and adults together. Compare the pass percents of the two schools.",
       "sol": [
        {
         "p": "Add the counts, not the percents, and then divide by the $100$ learners of each school."
        },
        {
         "w": "A: $\\dfrac{18 + 40}{100} = 58\\%$",
         "r": "Join the two rows for School A.",
         "m": "M1",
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
         "w": "B: $\\dfrac{64 + 8}{100} = 72\\%$",
         "r": "Join the two rows for School B.",
         "m": "A1"
        },
        {
         "k": "The averages lean toward the bigger group: A is near its adult value, B is near its value for children."
        }
       ],
       "ans": "A $58\\%$, B $72\\%$, so now B is higher"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Explain how School B can be higher overall although School A is higher in both groups. Which school would you choose for an adult beginner?",
       "sol": [
        {
         "p": "Look for what is different about the learners in the two schools."
        },
        {
         "w": "Children pass more often than adults in both schools",
         "r": "Notice which group is easier to teach.",
         "m": "R1"
        },
        {
         "w": "$80$ of B's $100$ learners are children, but only $20$ of A's",
         "r": "Compare the mix of learners.",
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
         "w": "For an adult, School A, since $50\\%$ is greater than $40\\%$",
         "r": "Use the percent for the right group.",
         "m": "A1"
        },
        {
         "k": "If both schools had $50$ children and $50$ adults, A would have $70\\%$ and B only $60\\%$."
        }
       ],
       "ans": "B teaches mostly children, who pass more often; choose School A for an adult"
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
   "title": "Scatterplots",
   "skills": "4.3",
   "topic": "Two quantitative variables",
   "uses": [],
   "goal": "Make a scatterplot and describe its direction, form, strength and unusual features in context.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which question is best answered with a scatterplot?",
     "opts": [
      {
       "t": "Do taller trees have thicker trunks?",
       "fb": "Height and thickness are both numbers, measured on each tree.",
       "ok": true
      },
      {
       "t": "Do students in Grade 9 and Grade 12 prefer different sports?",
       "fb": "Both variables are categories.",
       "ok": false,
       "y": "Chose a question for a two-way table."
      },
      {
       "t": "How are the masses of $80$ mangoes spread out?",
       "fb": "There is only one variable.",
       "ok": false,
       "y": "Chose a question for a histogram."
      },
      {
       "t": "What percent of cars are white?",
       "fb": "Color is a category.",
       "ok": false,
       "y": "Chose a question for a bar graph."
      }
     ],
     "sol": [
      {
       "p": "A scatterplot needs two numbers for each individual, one for each axis."
      },
      {
       "w": "Each tree gives one point (height, thickness)",
       "r": "Name the individual and its two numbers.",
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
       "k": "Try to give one point for a car's color: there is no number for either axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The scatterplot shows the age and the price of some used laptops.\n\n[[scatter 0 7 1 0 32 8 | dots 0.5,28 1,26 1.5,24 2,23 2.5,20 3,18 3.5,17 4,14 5,11 6,8 | xl Age (years) | yl Price (thousand baht)]]\n\nWhich description is best?",
     "opts": [
      {
       "t": "No relationship, because no two laptops have the same price.",
       "fb": "A pattern does not need repeated values.",
       "ok": false,
       "y": "Looked for equal values, not for a trend."
      },
      {
       "t": "A weak relationship, because the points go down.",
       "fb": "Direction and strength are different things.",
       "ok": false,
       "y": "Took a negative direction as a weak link."
      },
      {
       "t": "A strong, negative, linear relationship: older laptops tend to have lower prices.",
       "fb": "The points fall close to one straight line.",
       "ok": true
      },
      {
       "t": "A strong, positive, linear relationship: newer laptops cost more.",
       "fb": "Read the points from left to right.",
       "ok": false,
       "y": "Mixed up the direction of the pattern with the word \"more\"."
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
     "id": "s4-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A biologist wants to use the length of a leaf to predict its area. What is the first thing to decide when drawing the scatterplot?",
     "opts": [
      {
       "t": "Put area on the $x$-axis, because it is the result of interest",
       "fb": "The variable to be predicted goes up the side.",
       "ok": false,
       "y": "Swapped the roles of the variables."
      },
      {
       "t": "Work out the mean area",
       "fb": "The mean of one variable does not show a relationship.",
       "ok": false,
       "y": "Studied one variable alone."
      },
      {
       "t": "Put length on the $x$-axis, because it is used to make the prediction",
       "fb": "The explanatory variable goes across.",
       "ok": true
      },
      {
       "t": "Draw the line of best fit",
       "fb": "A line needs the points first.",
       "ok": false,
       "y": "Started with the last step."
      }
     ],
     "sol": [
      {
       "p": "Decide which variable explains and which one responds. The question says \"use the length to predict the area\"."
      },
      {
       "w": "$x$: length, $y$: area",
       "r": "Put the explanatory variable on the horizontal axis.",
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
       "k": "Reading the graph in the usual way, you start from a length on the $x$-axis and look up an area."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "[[scatter 0 10 2 0 50 10 | dots 1,44 2,41 3,36 4,34 5,28 6,25 7,20 8,17 | open 8.5,42 | xl Practice (weeks) | yl Time for a puzzle (s)]]\n\nThe open point stands for one person, Kit. What is unusual about Kit?",
     "opts": [
      {
       "t": "Kit practiced the least.",
       "fb": "The point is on the far right.",
       "ok": false,
       "y": "Mixed up the two axes."
      },
      {
       "t": "Kit has the best result, because the point is high.",
       "fb": "A high point is a long time.",
       "ok": false,
       "y": "Read a large time as a good result."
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
     "marks": 1
    },
    {
     "id": "s4-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which scatterplot shows a moderate, positive relationship between $x$ and $y$?\n\n[[scatter 0 10 2 0 10 2 | dots 1,2 2,4.5 3,2.5 3.5,5 4,3.5 5,6.5 6,4.5 6.5,7.5 7,5.5 8,8.5 9,6.5 | xl Graph P]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,1 2,2.1 3,2.9 4,4.2 5,5 6,6.1 7,6.9 8,8.1 9,9 | xl Graph Q]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,8 2,5.5 3,8 3.5,5 4,7 5,4 6,5.5 6.5,3 7,4.5 8,2 9,3.5 | xl Graph R]]",
     "opts": [
      {
       "t": "Graph R",
       "fb": "The points fall from left to right.",
       "ok": false,
       "y": "Matched the scatter but not the direction."
      },
      {
       "t": "Graph Q",
       "fb": "The points almost lie on a line.",
       "ok": false,
       "y": "Chose a strong relationship."
      },
      {
       "t": "Graph P",
       "fb": "The points rise but are quite spread out.",
       "ok": true
      },
      {
       "t": "Graphs P and Q",
       "fb": "They have the same direction but not the same strength.",
       "ok": false,
       "y": "Looked only at the direction."
      }
     ],
     "sol": [
      {
       "p": "\"Positive\" is about direction and \"moderate\" is about how closely the points follow a pattern. Check both."
      },
      {
       "w": "Rising: P and Q",
       "r": "Use the direction first."
      },
      {
       "w": "P has clear scatter around its trend, while Q has almost none",
       "r": "Then use the strength.",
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
       "k": "At $x = 6$ to $7$ in Graph P, $y$ goes from $4.5$ to $7.5$, a gap that Graph Q never shows."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p3-f1",
     "type": "frq",
     "level": "Basic",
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
     "id": "s4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Speed and fuel",
     "stem": "A test driver measures how far a car goes on one liter of fuel at different speeds.\n\n[[scatter 0 120 20 0 20 4 | dots 10,6 20,9.5 30,12.5 40,14.8 50,16 60,16.5 70,16.2 80,15 90,13 100,10.6 110,7.5 | xl Speed (km/h) | yl Distance (km)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the form and the direction of the relationship.",
       "sol": [
        {
         "p": "Check if one direction holds for the whole graph. Here it changes on the way."
        },
        {
         "w": "The form is curved, not linear",
         "r": "Look at the path of the points.",
         "m": "A1"
        },
        {
         "w": "The distance rises up to about $60$ km/h and then falls",
         "r": "Describe the direction in two parts.",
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
         "k": "At $30$ and at $90$ km/h the distances are almost equal, which no line that rises or falls could give."
        }
       ],
       "ans": "Curved: it increases up to about $60$ km/h, then decreases"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A friend says, \"The points do not go up or down overall, so speed and distance are not related.\" Is the friend right?",
       "sol": [
        {
         "p": "\"Related\" means that knowing $x$ helps you to say something about $y$."
        },
        {
         "w": "No, the relationship is strong, because the points lie very close to a smooth curve",
         "r": "Judge the strength around the curve.",
         "m": "A1"
        },
        {
         "w": "Knowing the speed gives a good idea of the distance",
         "r": "Say what the relationship tells you.",
         "m": "R1",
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
         "k": "At $40$ km/h you would confidently expect about $15$ km."
        }
       ],
       "ans": "No, there is a strong relationship, but it is curved"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "At about which speed does the car use the least fuel for a trip?",
       "sol": [
        {
         "p": "The least fuel for a trip means the most kilometers from each liter."
        },
        {
         "w": "About $60$ km/h",
         "r": "Read the $x$-value of the highest point.",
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
         "k": "The points on both sides, at $50$ and $70$ km/h, are lower."
        }
       ],
       "ans": "About $60$ km/h"
      }
     ],
     "marks": 5
    },
    {
     "id": "s4-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two kinds of phone",
     "stem": "The scatterplot shows the screen size and the price of $14$ phones. Filled points are brand A and open points are brand B.\n\n[[scatter 5 7 0.5 0 40 10 | dots 5.2,14 5.4,17 5.6,19 5.8,23 6.1,26 6.4,31 6.7,35 | open 5.3,6 5.5,8 5.8,10 6,11 6.2,13 6.5,15 6.8,18 | xl Screen size (inches) | yl Price (thousand baht)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the relationship between screen size and price for brand A.",
       "sol": [
        {
         "p": "Look at the filled points only, and go through direction, form and strength."
        },
        {
         "w": "Strong, positive and linear",
         "r": "Name the three features.",
         "m": "A1"
        },
        {
         "w": "Brand A phones with larger screens tend to have higher prices",
         "r": "Say this in context.",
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
         "k": "From $5.2$ to $6.7$ inches the price rises at every point, from $14$ to $35$ thousand baht."
        }
       ],
       "ans": "Strong, positive, linear: larger screens go with higher prices"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Compare the two brands.",
       "sol": [
        {
         "p": "Compare the height of the two groups at the same screen size, and then the steepness."
        },
        {
         "w": "For the same screen size, a brand A phone costs more",
         "r": "Compare prices at one screen size.",
         "m": "A1"
        },
        {
         "w": "The price of brand A also rises faster with screen size",
         "r": "Compare how steep the two groups are.",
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
         "k": "At $5.8$ inches the prices are $23$ and $10$ thousand baht. Near $6.7$ inches the gap has grown to about $17$ thousand."
        }
       ],
       "ans": "Brand A costs more at each size, and its price rises faster"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "If the brands were not marked, how would the strength look for all $14$ phones together?",
       "sol": [
        {
         "p": "Imagine all the points in one color and ask how close they are to a single line."
        },
        {
         "w": "Weaker",
         "r": "One line has to pass between the two groups.",
         "m": "A1"
        },
        {
         "w": "At one screen size there are two very different prices, so the points are far from any single line",
         "r": "Give the reason.",
         "m": "R1",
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
         "k": "Near $5.8$ inches the prices go from $10$ to $23$ thousand baht, a wide gap for almost the same screen."
        }
       ],
       "ans": "Weaker, because the two brands form separate lines"
      }
     ],
     "marks": 6
    },
    {
     "id": "s4-p3-f4",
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
   "n": 4,
   "title": "Correlation",
   "skills": "4.4",
   "topic": "Two quantitative variables",
   "uses": [
    3
   ],
   "goal": "Interpret the correlation $r$, find it with a calculator, and explain why it does not show causation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s4-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $30$ towns, the correlation between distance from the sea and average rainfall is $r = -0.91$. What does this mean?",
     "opts": [
      {
       "t": "$91\\%$ of the towns have less rain than average.",
       "fb": "$r$ is not a percent of anything.",
       "ok": false,
       "y": "Read $r$ as a percent."
      },
      {
       "t": "Towns farther from the sea tend to have less rain, and the points are close to a line.",
       "fb": "The sign gives the direction and the size gives the strength.",
       "ok": true
      },
      {
       "t": "The relationship is weak, because $r$ is negative.",
       "fb": "Strength depends on the distance from $0$.",
       "ok": false,
       "y": "Read a negative value as \"little\"."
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
     "id": "s4-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds $r = 0$ for these points and writes, \"$x$ and $y$ are not related.\" What is wrong?\n\n[[scatter 0 9 1 0 10 2 | dots 1,8 2,5 3,3 4,2 5,2 6,3 7,5 8,8 | xl $x$ | yl $y$]]",
     "opts": [
      {
       "t": "$r$ must have been worked out wrongly.",
       "fb": "The falling and rising halves balance exactly.",
       "ok": false,
       "y": "Trusted the picture but not the meaning of $r$."
      },
      {
       "t": "$r$ measures only linear relationships, and this one is curved.",
       "fb": "The points follow a clear curve.",
       "ok": true
      },
      {
       "t": "There are too few points to find $r$.",
       "fb": "Eight points are enough to find a value.",
       "ok": false,
       "y": "Looked for a reason in the size of the data."
      },
      {
       "t": "$r = 0$ means a perfect relationship.",
       "fb": "Perfect is $1$ or $-1$.",
       "ok": false,
       "y": "Mixed up the ends and the middle of the scale."
      }
     ],
     "sol": [
      {
       "p": "Compare what the number says with what the graph shows. The number answers only one narrow question."
      },
      {
       "w": "$r = 0$ says that there is no linear pattern",
       "r": "Say exactly what $r$ measures.",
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
       "w": "The points lie on a smooth U-shaped curve, so there is a strong relationship",
       "r": "Look at the graph."
      },
      {
       "k": "Knowing $x$ helps a lot here: at $x = 4$ you would expect a $y$ near $2$, and at $x = 8$ one near $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You have the masses and the prices of $12$ fish at a market. What should you do before you use $r$ to describe the relationship?",
     "opts": [
      {
       "t": "Remove the largest fish",
       "fb": "A real value should not be removed without a reason.",
       "ok": false,
       "y": "Deleted data before looking at it."
      },
      {
       "t": "Look at the scatterplot",
       "fb": "It shows if the pattern is linear and if there are outliers.",
       "ok": true
      },
      {
       "t": "Decide which variable goes on the $x$-axis",
       "fb": "$r$ is the same both ways around.",
       "ok": false,
       "y": "Thought that $r$ changes when $x$ and $y$ swap."
      },
      {
       "t": "Change all masses to kilograms",
       "fb": "The units do not affect $r$.",
       "ok": false,
       "y": "Thought that $r$ depends on units."
      }
     ],
     "sol": [
      {
       "p": "One number can hide a curve or an outlier. Ask what you need to see to trust it."
      },
      {
       "w": "Check for a linear pattern with no far-off points",
       "r": "Make the scatterplot first.",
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
       "k": "The U-shaped pattern of a parabola can have $r = 0$, and only the graph reveals it."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a seaside town, the daily number of ice creams sold and the daily number of swimmers who need help have correlation $r = 0.84$. What is the best explanation?",
     "opts": [
      {
       "t": "The value must be a mistake, because ice cream has nothing to do with swimming.",
       "fb": "A strong correlation without a direct link is possible.",
       "ok": false,
       "y": "Thought that correlation always needs a cause."
      },
      {
       "t": "Swimmers who need help buy more ice cream.",
       "fb": "This is also a claim of cause.",
       "ok": false,
       "y": "Turned the cause around."
      },
      {
       "t": "Hot days bring more people to the beach, so both numbers rise.",
       "fb": "A third variable is behind both.",
       "ok": true
      },
      {
       "t": "Eating ice cream makes swimming dangerous.",
       "fb": "The data show only that the two rise together.",
       "ok": false,
       "y": "Read a strong correlation as a cause."
      }
     ],
     "sol": [
      {
       "p": "Ask what else changes from day to day and could push both numbers up."
      },
      {
       "w": "High temperature gives more ice cream sales and more swimmers",
       "r": "Name a variable that affects both.",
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
       "k": "If you compare only days with the same temperature, most of the link should disappear."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Match the graphs with the correlations $0.77$, $-0.39$ and $-0.997$.\n\n[[scatter 0 10 2 0 10 2 | dots 1,9 2,7.8 3,7.4 4,6 5,5.2 6,4.5 7,3.1 8,2.4 9,1.2 | xl Graph P]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,6 2,8 3,3.5 4,7 5,4.5 6,7 7,3 8,6 9,4 | xl Graph Q]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,3 2,2 3,4.5 4,3 5,6 6,4 7,7.5 8,5 9,7 | xl Graph R]]",
     "opts": [
      {
       "t": "P: $0.77$, Q: $-0.39$, R: $-0.997$",
       "fb": "P falls from left to right.",
       "ok": false,
       "y": "Mixed up the direction of P and R."
      },
      {
       "t": "P: $-0.997$, Q: $-0.39$, R: $0.77$",
       "fb": "P is almost a line, and R is the only one that rises.",
       "ok": true
      },
      {
       "t": "P: $-0.39$, Q: $-0.997$, R: $0.77$",
       "fb": "P is much closer to a line than Q.",
       "ok": false,
       "y": "Took the largest scatter for the largest value."
      },
      {
       "t": "P: $-0.997$, Q: $0.77$, R: $-0.39$",
       "fb": "Q drifts down and R goes up.",
       "ok": false,
       "y": "Checked only the strongest graph."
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
     "id": "s4-p4-f1",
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
     "id": "s4-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Going up a mountain",
     "stem": "A walker writes down the height above sea level and the temperature.\n\n| Height (m) ¦ $0$ ¦ $500$ ¦ $1000$ ¦ $1500$ ¦ $2000$ ¦ $2500$\n| Temperature ($^\\circ$C) ¦ $31$ ¦ $28.2$ ¦ $24.9$ ¦ $22.3$ ¦ $18.8$ ¦ $16.4$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use your calculator to find the correlation $r$, to $3$ decimal places.",
       "sol": [
        {
         "p": "Enter the two rows as two lists. The regression screen gives $r$ together with the line."
        },
        {
         "w": "List 1: heights, List 2: temperatures",
         "r": "In the Statistics menu, use CALC, REG, X, ax+b.",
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
         "w": "$r = -0.999$ $(-0.99916\\ldots)$",
         "r": "Read $r$ on the screen and round.",
         "m": "A1"
        },
        {
         "k": "The temperature falls at every step, by about $3$ degrees each time, so a value very close to $-1$ makes sense."
        }
       ],
       "ans": "$r = -0.999$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the relationship in context.",
       "sol": [
        {
         "p": "Turn the sign and the size of $r$ into words about height and temperature."
        },
        {
         "w": "Very strong, negative and linear",
         "r": "Read the value of $r$.",
         "m": "A1"
        },
        {
         "w": "At greater heights the temperature tends to be lower",
         "r": "Put it into context.",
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
         "k": "Sea level is the warmest place and $2500$ m the coldest."
        }
       ],
       "ans": "Very strong, negative, linear: higher places are cooler"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The walker enters the lists the other way around, with temperature first. What happens to $r$?",
       "sol": [
        {
         "p": "Think about whether $r$ treats the two variables differently."
        },
        {
         "w": "It does not change",
         "r": "Swapping $x$ and $y$ only reflects the graph.",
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
         "k": "The points stay just as close to a line when the axes are swapped."
        }
       ],
       "ans": "It stays $-0.999$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s4-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Books at home",
     "stem": "A study of $900$ children finds a correlation of $r = 0.71$ between the number of books at home and the score on a reading test.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Interpret the sign of $r$ in context.",
       "sol": [
        {
         "p": "The sign gives the direction only."
        },
        {
         "w": "Children with more books at home tend to have higher reading scores",
         "r": "A positive sign means that both rise together.",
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
         "k": "A negative sign would say the opposite: more books, lower scores."
        }
       ],
       "ans": "More books at home go with higher scores"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A newspaper writes, \"Give your child $50$ more books and the reading score will go up.\" Explain why the study does not show this.",
       "sol": [
        {
         "p": "Look at how the data were collected. Nobody chose at random who gets books."
        },
        {
         "w": "The study only observed the children, and correlation does not show causation",
         "r": "Name the problem.",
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
         "w": "Families with many books may also read together more often, which could raise the scores",
         "r": "Give another variable that fits both.",
         "m": "R1"
        },
        {
         "k": "In such a family, taking the books away would not end the habit of reading together."
        }
       ],
       "ans": "It is an observational study; another variable such as reading together may explain both"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Describe a study that could show if books cause higher scores.",
       "sol": [
        {
         "p": "To show a cause, the researcher must decide who gets the books, by chance."
        },
        {
         "w": "Choose at random half of a group of children, and give each of them $50$ books",
         "r": "Use random assignment.",
         "m": "M1",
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
         "w": "After a year, compare the mean reading scores of the two halves",
         "r": "Compare the groups.",
         "m": "A1"
        },
        {
         "k": "Random groups are alike in family habits, so a clear difference would be due to the books."
        }
       ],
       "ans": "An experiment: assign the books at random, then compare the mean scores"
      }
     ],
     "marks": 5
    },
    {
     "id": "s4-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "One point changes everything",
     "stem": "A researcher studies $7$ stores: the number of staff $x$ and the number of customers served in an hour $y$.\n\n| $x$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$ ¦ $7$ ¦ $14$\n| $y$ ¦ $14$ ¦ $17$ ¦ $16$ ¦ $20$ ¦ $21$ ¦ $24$ ¦ $8$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use your calculator to find $r$ for all $7$ stores, and again without the store with $14$ staff. Give rounded answers to $3$ significant figures.",
       "sol": [
        {
         "p": "Run the calculator twice, once with the full lists and once with the last pair deleted."
        },
        {
         "f": "[[scatter 0 16 2 0 28 4 | dots 2,14 3,17 4,16 5,20 6,21 7,24 | open 14,8 | xl Number of staff | yl Customers in an hour]]",
         "c": "The open point is the store with $14$ staff."
        },
        {
         "w": "All stores: $r = -0.431$ $(-0.430680\\ldots)$",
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
         "w": "Without it: $r = 0.961$ $(0.961346\\ldots)$",
         "r": "Delete the last pair and repeat.",
         "m": "A1"
        },
        {
         "k": "The six filled points rise in a narrow band, which fits a value close to $1$."
        }
       ],
       "ans": "$-0.431$ with all stores, $0.961$ without the last one"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why a single store has such a large effect on $r$.",
       "sol": [
        {
         "p": "Compare the position of the last store with the center of the others, in both directions."
        },
        {
         "w": "Its $x$-value, $14$, is far to the right of the others",
         "r": "Look at the $x$-direction.",
         "m": "R1"
        },
        {
         "w": "Its $y$-value is the lowest, although the pattern would suggest a very high one, so it pulls the line down",
         "r": "Look at the $y$-direction.",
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
         "k": "Following the pattern of the six, $14$ staff would serve about $37$ customers, not $8$."
        }
       ],
       "ans": "It is far from the others in $x$ and far below the pattern in $y$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The researcher reports only \"$r = -0.431$, so stores with more staff serve fewer customers.\" Give a better report.",
       "sol": [
        {
         "p": "A fair report shows the main pattern and the unusual store, not one number that describes neither."
        },
        {
         "w": "For the six stores with $2$ to $7$ staff, there is a strong positive relationship, $r = 0.961$",
         "r": "Report the main pattern.",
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
         "w": "One store with $14$ staff is an outlier with only $8$ customers, and it should be looked at separately",
         "r": "Report the outlier too.",
         "m": "A1"
        },
        {
         "k": "This statement agrees with the graph, while the first report is wrong for six stores out of seven."
        }
       ],
       "ans": "Strong positive for six stores ($r = 0.961$), with one outlier that needs its own explanation"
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
   "title": "Regression lines",
   "skills": "4.5",
   "topic": "Two quantitative variables",
   "uses": [],
   "goal": "Find a regression line with a calculator, use it to predict, and interpret its slope, its intercept and its residuals.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s4-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The regression line for the mass of a puppy is predicted mass $= 1.2 + 0.45(\\text{age})$, with mass in kilograms and age in weeks. What does $0.45$ mean?",
     "opts": [
      {
       "t": "The correlation between age and mass is $0.45$.",
       "fb": "The slope has units and $r$ does not.",
       "ok": false,
       "y": "Took the slope as the correlation."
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
       "t": "The predicted mass increases by $0.45$ kg for each extra week of age.",
       "fb": "The slope is a change per unit of $x$.",
       "ok": true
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
     "id": "s4-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A regression line gives $\\hat{y} = 20 + 3x$. One of the data points is $(8, 41)$. What is its residual?",
     "opts": [
      {
       "t": "$3$",
       "fb": "Check the order of the subtraction.",
       "ok": false,
       "y": "Subtracted actual from predicted."
      },
      {
       "t": "$44$",
       "fb": "This is the predicted value.",
       "ok": false,
       "y": "Stopped after the prediction."
      },
      {
       "t": "$41$",
       "fb": "This is the actual value.",
       "ok": false,
       "y": "Gave $y$ in place of the gap to the line."
      },
      {
       "t": "$-3$",
       "fb": "Actual minus predicted is $41 - 44$.",
       "ok": true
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
     "id": "s4-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You have the ages and the values of $10$ motorbikes. You want to predict the value of a motorbike from its age. What do you do first on the calculator?",
     "opts": [
      {
       "t": "Sort both lists from small to large",
       "fb": "Sorting each list alone breaks the pairs.",
       "ok": false,
       "y": "Used a step from finding a median."
      },
      {
       "t": "Enter the ages in List 1 as $x$ and the values in List 2 as $y$",
       "fb": "The variable you predict from is $x$.",
       "ok": true
      },
      {
       "t": "Enter all $20$ numbers in one list",
       "fb": "Each motorbike needs its own pair.",
       "ok": false,
       "y": "Lost the link between age and value."
      },
      {
       "t": "Enter the values in List 1 as $x$ and the ages in List 2 as $y$",
       "fb": "This line would predict age from value.",
       "ok": false,
       "y": "Swapped the two variables."
      }
     ],
     "sol": [
      {
       "p": "The line has the form \"predicted $y$ from $x$\", so match your variables with those two roles."
      },
      {
       "w": "$x$: age, $y$: value",
       "r": "The question predicts value from age."
      },
      {
       "w": "Statistics menu: CALC, REG, X, ax+b",
       "r": "Then run the linear regression.",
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
       "k": "The answer on the screen should have a negative slope, since older motorbikes are worth less."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line is fitted to the heights of children from $2$ to $10$ years old: predicted height $= 77 + 6.2(\\text{age})$, in centimeters. It gives $201$ cm for a person of $20$. What should you conclude?",
     "opts": [
      {
       "t": "The arithmetic must be wrong.",
       "fb": "$77 + 6.2(20) = 201$.",
       "ok": false,
       "y": "Looked for a mistake in the calculation instead of in the use."
      },
      {
       "t": "The prediction cannot be trusted, because $20$ is far outside the ages in the data.",
       "fb": "Children stop growing, so the pattern changes.",
       "ok": true
      },
      {
       "t": "The line is wrong for children too.",
       "fb": "It may be very good between $2$ and $10$ years.",
       "ok": false,
       "y": "Threw away the model because of a bad use of it."
      },
      {
       "t": "People of $20$ are about $201$ cm tall.",
       "fb": "This is far above a usual adult height.",
       "ok": false,
       "y": "Used the line without checking the range."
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
     "id": "s4-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A stall records the temperature and the number of iced teas sold.\n\n| Temperature ($^\\circ$C) ¦ $26$ ¦ $28$ ¦ $30$ ¦ $31$ ¦ $33$ ¦ $35$\n| Iced teas ¦ $52$ ¦ $60$ ¦ $71$ ¦ $74$ ¦ $85$ ¦ $90$\n\nWhich is the least-squares line that predicts sales from temperature?",
     "opts": [
      {
       "t": "$\\hat{y} = 4.39x - 62.0$",
       "fb": "The slope is positive and the line passes close to all the points.",
       "ok": true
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
       "t": "$\\hat{y} = -62.0x + 4.39$",
       "fb": "The sales rise with temperature.",
       "ok": false,
       "y": "Swapped slope and intercept."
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
     "id": "s4-p5-f1",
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
     "id": "s4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Used motorbikes",
     "stem": "A dealer lists the age and the price of $6$ motorbikes of the same model.\n\n| Age (years) ¦ $1$ ¦ $2$ ¦ $3$ ¦ $5$ ¦ $6$ ¦ $8$\n| Price (thousand baht) ¦ $46$ ¦ $41$ ¦ $37$ ¦ $30$ ¦ $25$ ¦ $18$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the regression line that predicts price from age. Give the slope and the intercept to $2$ decimal places.",
       "sol": [
        {
         "p": "Price is predicted from age, so the ages are $x$ and the prices are $y$."
        },
        {
         "w": "Slope $-3.95694\\ldots$, intercept $49.3206\\ldots$",
         "r": "Use CALC, REG, X, ax+b with the two lists.",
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
         "w": "$\\hat{y} = 49.32 - 3.96x$",
         "r": "Let $x$ be the age and $\\hat{y}$ the predicted price.",
         "m": "A1"
        },
        {
         "k": "At $x = 5$ the line gives $29.52$, close to the real price of $30$."
        }
       ],
       "ans": "$\\hat{y} = 49.32 - 3.96x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Interpret the slope in context.",
       "sol": [
        {
         "p": "Name the change in age, the change in price with its units, and use the word \"predicted\"."
        },
        {
         "w": "For each extra year of age",
         "r": "Say what changes by $1$.",
         "m": "M1",
         "rules": [
          [
           "Slope of a regression line",
           "the predicted change in $y$ for each increase of $1$ in $x$",
           "$b = -3.96$"
          ]
         ],
         "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
        },
        {
         "w": "The predicted price falls by $3.96$ thousand baht, about $3960$ baht",
         "r": "Give the change with its units.",
         "m": "A1"
        },
        {
         "k": "From $1$ to $8$ years the price drops $28$ thousand in $7$ years, which is $4$ thousand a year."
        }
       ],
       "ans": "Each extra year lowers the predicted price by about $3.96$ thousand baht"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Predict the price of a motorbike that is $4$ years old. Is this prediction reliable?",
       "sol": [
        {
         "p": "Use the line, then compare $4$ with the ages in the data."
        },
        {
         "w": "$49.32 - 3.96(4) = 33.48$",
         "r": "Put $x = 4$ into the line.",
         "m": "A1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "$a = 49.32$, $b = -3.96$, $x = 4$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "f": "[[scatter 0 9 1 0 50 10 | dots 1,46 2,41 3,37 5,30 6,25 8,18 | line -3.95694,49.3206 | open 4,33.49 | tag 4,33.49 ne prediction | xl Age (years) | yl Price (thousand baht)]]",
         "c": "The prediction is inside the data."
        },
        {
         "w": "Yes: $4$ is between $1$ and $8$ years, and the points are very close to the line",
         "r": "Give both reasons.",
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
         "k": "The prices for $3$ and $5$ years are $37$ and $30$, and $33.48$ is about halfway."
        }
       ],
       "ans": "About $33.48$ thousand baht; reliable, since $4$ is inside the range of the data"
      }
     ],
     "marks": 6
    },
    {
     "id": "s4-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Taxi rides",
     "stem": "For $6$ taxi rides, a student records the distance $x$ in kilometers and the price $y$ in baht. The regression line is $\\hat{y} = 41.2 + 6.99x$. The distances go from $2$ to $12$ km.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Interpret the intercept in context. Does it make sense?",
       "sol": [
        {
         "p": "The intercept is the prediction for $x = 0$. Ask what a ride of $0$ km would be."
        },
        {
         "w": "A ride of $0$ km has a predicted price of $41.2$ baht",
         "r": "Put $x = 0$ into the line.",
         "m": "A1",
         "rules": [
          [
           "Intercept of a regression line",
           "the predicted $y$ when $x = 0$",
           "$a = 41.2$"
          ]
         ],
         "y": "The term $bx$ is $0$ there, so only $a$ is left."
        },
        {
         "w": "It makes sense as the price for starting the ride",
         "r": "Judge it in context.",
         "m": "R1"
        },
        {
         "k": "Taxis charge a starting price before they move, so a value above $0$ is expected."
        }
       ],
       "ans": "$41.2$ baht for $0$ km: the starting price"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One ride was $7$ km long and cost $92$ baht. Find its residual to $2$ decimal places.",
       "sol": [
        {
         "p": "Find what the line predicts for $7$ km, then subtract it from the real price."
        },
        {
         "w": "$\\hat{y} = 41.2 + 6.99(7) = 90.13$",
         "r": "Predict the price.",
         "m": "M1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "$a = 41.2$, $b = 6.99$, $x = 7$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "w": "$92 - 90.13 = 1.87$",
         "r": "Take actual minus predicted.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "actual $92$, predicted $90.13$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "k": "The ride costs more than predicted, so a positive value is right."
        }
       ],
       "ans": "$1.87$ baht"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student uses the line to predict the price of a ride of $180$ km to another city. Comment on this.",
       "sol": [
        {
         "p": "Compare $180$ km with the distances in the data."
        },
        {
         "w": "$180$ km is far outside the range of $2$ to $12$ km",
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
         "w": "The price per kilometer may be different for long trips, so the prediction is not reliable",
         "r": "Say why the pattern may change.",
         "m": "R1"
        },
        {
         "k": "The line would give about $1300$ baht, but drivers often agree on a fixed price for such a trip."
        }
       ],
       "ans": "Not reliable: $180$ km is far beyond the data"
      }
     ],
     "marks": 6
    },
    {
     "id": "s4-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Finding the line from its predictions",
     "stem": "A regression line predicts the mass of a fish, in grams, from its length, in centimeters. It predicts $310$ g for a length of $24$ cm and $430$ g for a length of $30$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the equation of the line.",
       "sol": [
        {
         "p": "Two predictions are two points on the line. Find the slope first and then the intercept."
        },
        {
         "w": "$b = \\dfrac{430 - 310}{30 - 24} = 20$",
         "r": "Divide the change in mass by the change in length.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(24, 310)$ and $(30, 430)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$310 = a + 20(24)$, so $a = -170$",
         "r": "Put one point into $\\hat{y} = a + bx$.",
         "m": "M1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "$b = 20$, $x = 24$, $\\hat{y} = 310$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "w": "$\\hat{y} = -170 + 20x$",
         "r": "Let $x$ be the length and $\\hat{y}$ the predicted mass.",
         "m": "A1"
        },
        {
         "k": "The other point fits as well: $-170 + 20(30) = 430$."
        }
       ],
       "ans": "$\\hat{y} = -170 + 20x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A fish of length $27$ cm has a residual of $-15$ g. Find its mass.",
       "sol": [
        {
         "p": "The residual links the actual and the predicted mass. Work backward from the prediction."
        },
        {
         "w": "$\\hat{y} = -170 + 20(27) = 370$",
         "r": "Predict the mass.",
         "m": "M1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "$a = -170$, $b = 20$, $x = 27$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "w": "$y = 370 + (-15) = 355$",
         "r": "Actual is predicted plus residual.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "predicted $370$, residual $-15$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "k": "$27$ cm is halfway between $24$ and $30$ cm, and $370$ is halfway between $310$ and $430$."
        }
       ],
       "ans": "$355$ g"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Interpret the intercept, and explain why it has no useful meaning here.",
       "sol": [
        {
         "p": "Put the length $0$ into the line and ask if such a fish exists."
        },
        {
         "w": "A fish of length $0$ cm has a predicted mass of $-170$ g",
         "r": "Say what the number means.",
         "m": "A1",
         "rules": [
          [
           "Intercept of a regression line",
           "the predicted $y$ when $x = 0$",
           "$a = -170$"
          ]
         ],
         "y": "The term $bx$ is $0$ there, so only $a$ is left."
        },
        {
         "w": "No fish has length $0$ or a negative mass, and $0$ is far outside the data",
         "r": "Say why it is not useful.",
         "m": "R1"
        },
        {
         "k": "The line reaches a mass of $0$ already at a length of $8.5$ cm, so it cannot hold for very small fish."
        }
       ],
       "ans": "Predicted mass $-170$ g at length $0$, which is impossible"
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
   "title": "Residual plots and exponential models",
   "skills": "4.6",
   "topic": "Two quantitative variables",
   "uses": [
    5
   ],
   "goal": "Use a residual plot to judge a model, and choose between a linear and an exponential model.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s4-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which residual plot shows that a line is a suitable model?\n\n[[scatter 0 10 2 -4 4 2 | zero | dots 1,1.5 2,-2 3,0.5 4,2.2 5,-1.2 6,-2.4 7,1.8 8,-0.6 9,1 | xl Plot P]]\n\n[[scatter 0 10 2 -4 4 2 | zero | dots 1,3 2,1.2 3,-0.4 4,-1.8 5,-2.4 6,-1.9 7,-0.5 8,1 9,2.8 | xl Plot Q]]\n\n[[scatter 0 10 2 -4 4 2 | zero | dots 1,-2.6 2,-1 3,0.6 4,1.8 5,2.3 6,1.7 7,0.5 8,-1.1 9,-2.4 | xl Plot R]]",
     "opts": [
      {
       "t": "Plot Q only",
       "fb": "The points make a U shape.",
       "ok": false,
       "y": "Looked for a clear shape in place of no shape."
      },
      {
       "t": "Plots Q and R",
       "fb": "Both are curved.",
       "ok": false,
       "y": "Thought that a neat pattern means a good model."
      },
      {
       "t": "Plot P only",
       "fb": "The points are scattered with no pattern.",
       "ok": true
      },
      {
       "t": "None of them, because no residual is $0$",
       "fb": "Real data almost never lie exactly on a line.",
       "ok": false,
       "y": "Expected a perfect fit."
      }
     ],
     "sol": [
      {
       "p": "Residuals are what the line leaves behind. If the line has caught the whole pattern, nothing with a shape should remain."
      },
      {
       "w": "Q and R have a curve left over, P does not",
       "r": "Look for a leftover pattern.",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "In Q the line is too low at both ends and too high in the middle, which happens when the data curve upward."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line is fitted to some data, and $r = 0.96$. The residual plot has a clear U shape. What should you conclude?",
     "opts": [
      {
       "t": "A curved model would fit better than the line.",
       "fb": "The leftover curve shows what the line has missed.",
       "ok": true
      },
      {
       "t": "The data have no relationship.",
       "fb": "The relationship is strong, but not linear.",
       "ok": false,
       "y": "Took a pattern in the residuals as a sign of no link."
      },
      {
       "t": "$r$ was worked out wrongly.",
       "fb": "Both facts can be true together.",
       "ok": false,
       "y": "Thought that a high $r$ and a curve cannot go together."
      },
      {
       "t": "The line is the right model, because $r$ is close to $1$.",
       "fb": "$r$ can be large for a curve that keeps rising.",
       "ok": false,
       "y": "Trusted $r$ without the residual plot."
      }
     ],
     "sol": [
      {
       "p": "$r$ says how close the points are to a line. The residual plot says if a line is the right shape. Use the second for the choice of model."
      },
      {
       "w": "A U shape is a pattern, so the line is not suitable",
       "r": "Read the residual plot.",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "For $1, 2, 4, 8, 16$ at $x = 1$ to $5$, $r$ is $0.933$, but the numbers double each time and are not linear."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The number of downloads of an app each week is $30$, $48$, $70$, $115$, $170$, $265$. You must choose between a linear and an exponential model. Without a graph, what do you check first?",
     "opts": [
      {
       "t": "If all the values are even",
       "fb": "This has nothing to do with growth.",
       "ok": false,
       "y": "Looked at the kind of number, not at the change."
      },
      {
       "t": "The mean of the six values",
       "fb": "The mean says nothing about the shape.",
       "ok": false,
       "y": "Used a measure of center."
      },
      {
       "t": "The largest value",
       "fb": "One value cannot show a pattern.",
       "ok": false,
       "y": "Looked at a single number."
      },
      {
       "t": "The differences and the ratios of neighboring values",
       "fb": "Equal differences suggest a line, and equal ratios suggest an exponential model.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A line adds about the same amount each step. An exponential model multiplies by about the same number."
      },
      {
       "w": "Differences: $18, 22, 45, 55, 95$",
       "r": "Subtract neighbors. They keep growing."
      },
      {
       "w": "Ratios: about $1.6, 1.5, 1.6, 1.5, 1.6$",
       "r": "Divide neighbors. They stay close to one value.",
       "rules": [
        [
         "Exponential model",
         "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
         ""
        ]
       ],
       "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
      },
      {
       "k": "Starting at $30$ and multiplying by $1.55$ five times gives about $268$, close to $265$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The value of a laptop is modeled by $\\hat{y} = 32(0.78)^x$, in thousand baht, where $x$ is the age in years. What does $0.78$ mean?",
     "opts": [
      {
       "t": "A new laptop has a value of $0.78$ thousand baht.",
       "fb": "The starting value is $32$ thousand.",
       "ok": false,
       "y": "Swapped the two numbers of the model."
      },
      {
       "t": "The predicted value falls by $22\\%$ each year.",
       "fb": "Each year $78\\%$ of the value is left.",
       "ok": true
      },
      {
       "t": "The predicted value falls by $78\\%$ each year.",
       "fb": "$78\\%$ is what stays.",
       "ok": false,
       "y": "Took the multiplier as the loss."
      },
      {
       "t": "The predicted value falls by $0.78$ thousand baht each year.",
       "fb": "An exponential model multiplies; it does not subtract.",
       "ok": false,
       "y": "Read the multiplier as a slope."
      }
     ],
     "sol": [
      {
       "p": "Compare the predictions for two years next to each other. The second is $0.78$ times the first."
      },
      {
       "w": "$1 - 0.78 = 0.22$",
       "r": "Find the part that is lost.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$1 - r = 0.78$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "New: $32$. After a year: $32 \\times 0.78 = 24.96$, a loss of $7.04$, and $\\dfrac{7.04}{32} = 22\\%$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The number of bacteria in a dish is counted each hour.\n\n| Hour ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Bacteria ¦ $40$ ¦ $62$ ¦ $95$ ¦ $150$ ¦ $228$ ¦ $350$\n\nA calculator gives two models. Which is better, and what does it predict for hour $6$?\n\n- Linear: $\\hat{y} = 3.95 + 60.1x$\n- Exponential: $\\hat{y} = 40.1(1.54)^x$",
     "opts": [
      {
       "t": "The linear model, about $365$",
       "fb": "The increases grow from $22$ to $122$.",
       "ok": false,
       "y": "Chose a line although the differences are not equal."
      },
      {
       "t": "The exponential model, about $535$",
       "fb": "The counts are multiplied by about $1.5$ each hour.",
       "ok": true
      },
      {
       "t": "The exponential model, about $371$",
       "fb": "The hour is an exponent.",
       "ok": false,
       "y": "Worked out $40.1 \\times 1.54 \\times 6$."
      },
      {
       "t": "The linear model, about $384$",
       "fb": "A line is not suitable here.",
       "ok": false,
       "y": "Added the two numbers before multiplying by $6$."
      }
     ],
     "sol": [
      {
       "p": "Decide on the shape first, using ratios. Then put $x = 6$ into the right model."
      },
      {
       "w": "$\\dfrac{62}{40} = 1.55$, $\\dfrac{95}{62} \\approx 1.53$, $\\dfrac{150}{95} \\approx 1.58$",
       "r": "The ratios are almost constant.",
       "rules": [
        [
         "Exponential model",
         "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
         ""
        ]
       ],
       "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
      },
      {
       "f": "[[scatter 0 6 1 0 600 100 | dots 0,40 1,62 2,95 3,150 4,228 5,350 | exp 40.1,1.54 | open 6,535 | xl Hour | yl Bacteria]]",
       "c": "The curve goes through the points."
      },
      {
       "w": "$40.1(1.54)^6 \\approx 535$",
       "r": "Put $x = 6$ into the exponential model."
      },
      {
       "k": "Multiplying the last count by the hourly factor gives $350 \\times 1.54 = 539$, close to $535$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reading a residual plot",
     "stem": "A line predicts the height of a tomato plant from its age. The graph shows the residuals.\n\n[[scatter 0 40 5 -6 6 2 | zero | dots 5,2 10,-3 15,1 20,4 25,-1 30,-4 35,1 | xl Age (days) | yl Residual (cm)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "At which age is the plant's actual height farthest above the predicted height?",
       "sol": [
        {
         "p": "\"Above the prediction\" means a positive residual, so look for the highest point."
        },
        {
         "w": "$20$ days",
         "r": "Read the age of the highest point.",
         "m": "A1",
         "rules": [
          [
           "Over and under estimates",
           "a positive residual means the model is too low, and a negative residual means it is too high",
           ""
          ]
         ],
         "y": "The residual is actual minus predicted."
        },
        {
         "k": "Its residual is $4$ cm, and no other point is higher than $2$ cm."
        }
       ],
       "ans": "$20$ days"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The line predicts $62$ cm at $30$ days. Find the actual height.",
       "sol": [
        {
         "p": "Read the residual at $30$ days and add it to the prediction."
        },
        {
         "w": "The residual at $30$ days is $-4$",
         "r": "Read the graph.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "predicted $62$, residual $-4$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$62 + (-4) = 58$",
         "r": "Actual is predicted plus residual.",
         "m": "A1"
        },
        {
         "k": "The point lies below $0$, so the actual height must be smaller than $62$ cm."
        }
       ],
       "ans": "$58$ cm"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Is a linear model suitable? Give a reason.",
       "sol": [
        {
         "p": "Look for a pattern in the residuals."
        },
        {
         "w": "Yes, the points are scattered above and below $0$ with no curve",
         "r": "Give the reason from the plot.",
         "m": "R1",
         "rules": [
          [
           "Residual plot",
           "a model is suitable when its residuals show no pattern",
           ""
          ]
         ],
         "y": "A curve left in the residuals is structure that the model missed."
        },
        {
         "k": "Three points are clearly above $0$ and three below, in mixed order."
        }
       ],
       "ans": "Yes, because the residual plot shows no pattern"
      }
     ],
     "marks": 4
    },
    {
     "id": "s4-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Cooling tea",
     "stem": "A cup of tea cools in a room. The table shows how many degrees it is above the room temperature.\n\n| Time (min) ¦ $0$ ¦ $5$ ¦ $10$ ¦ $15$ ¦ $20$\n| Degrees above room ¦ $62$ ¦ $45$ ¦ $33$ ¦ $24$ ¦ $18$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The linear model is $\\hat{y} = 58.2 - 2.18x$. Find the residuals at $0$, $10$ and $20$ minutes to $1$ decimal place, and say what they show.",
       "sol": [
        {
         "p": "Predict each value with the line, subtract, and look at the signs from left to right."
        },
        {
         "w": "$62 - 58.2 = 3.8$ and $33 - 36.4 = -3.4$",
         "r": "Find the residuals at $0$ and $10$ minutes.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           ""
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$18 - 14.6 = 3.4$",
         "r": "Find the residual at $20$ minutes.",
         "m": "A1"
        },
        {
         "w": "The signs go $+$, $-$, $+$, which is a U shape, so a line is not suitable",
         "r": "Read the pattern.",
         "m": "R1",
         "rules": [
          [
           "Residual plot",
           "a model is suitable when its residuals show no pattern",
           ""
          ]
         ],
         "y": "A curve left in the residuals is structure that the model missed."
        },
        {
         "f": "[[scatter 0 24 4 -6 6 2 | zero | dots 0,3.8 5,-2.3 10,-3.4 15,-1.5 20,3.4 | xl Time (min) | yl Residual]]",
         "c": "All five residuals together show the U shape."
        },
        {
         "k": "The drops in the table are $17$, $12$, $9$, $6$. A line would need equal drops."
        }
       ],
       "ans": "$3.8$, $-3.4$, $3.4$: a U-shaped pattern, so a line is not suitable"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use your calculator to find an exponential model $\\hat{y} = ab^x$. Give $a$ and $b$ to $3$ decimal places.",
       "sol": [
        {
         "p": "Keep the same two lists and choose the exponential regression."
        },
        {
         "w": "CALC, REG, EXP, $ab^x$",
         "r": "Run the exponential regression.",
         "m": "M1",
         "rules": [
          [
           "Exponential model",
           "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
           ""
          ]
         ],
         "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
        },
        {
         "w": "$\\hat{y} = 61.570(0.940)^x$",
         "r": "Round both values.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ the model gives $61.570$, close to the real value of $62$."
        }
       ],
       "ans": "$a = 61.570$, $b = 0.940$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Interpret the value of $b$ in context.",
       "sol": [
        {
         "p": "Compare $b$ with $1$. The difference is the part lost in each minute."
        },
        {
         "w": "$1 - 0.940 = 0.060$",
         "r": "Find the decrease as a decimal.",
         "m": "M1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           "$1 - r = 0.940$"
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "w": "The predicted temperature above the room falls by about $6\\%$ each minute",
         "r": "Put it into context.",
         "m": "A1"
        },
        {
         "k": "Five minutes give $0.940^5 = 0.734$, and in the table $\\dfrac{45}{62} = 0.726$."
        }
       ],
       "ans": "The difference from room temperature falls by about $6\\%$ each minute"
      }
     ],
     "marks": 7
    },
    {
     "id": "s4-p6-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Subscribers",
     "stem": "A video channel counts its subscribers each month.\n\n| Month ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Subscribers ¦ $120$ ¦ $150$ ¦ $190$ ¦ $236$ ¦ $295$ ¦ $372$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that an exponential model is reasonable.",
       "sol": [
        {
         "p": "An exponential pattern has almost equal ratios, so divide each value by the one before it."
        },
        {
         "w": "$1.25$, $1.27$, $1.24$, $1.25$, $1.26$",
         "r": "Divide neighbors and round to $2$ decimal places.",
         "m": "M1",
         "rules": [
          [
           "Exponential model",
           "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
           ""
          ]
         ],
         "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
        },
        {
         "w": "The ratios are almost equal, so the number is multiplied by about the same value each month",
         "r": "State the reason.",
         "m": "R1"
        },
        {
         "k": "The differences are $30$, $40$, $46$, $59$, $77$. They keep growing, so a line does not fit."
        }
       ],
       "ans": "The ratios are all close to $1.25$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the exponential model $\\hat{y} = ab^x$ with your calculator. Give $a$ and $b$ to $3$ significant figures.",
       "sol": [
        {
         "p": "The months are $x$ and the subscribers are $y$. Use the exponential regression."
        },
        {
         "w": "$a = 120.059\\ldots$ and $b = 1.25331\\ldots$",
         "r": "Use CALC, REG, EXP, $ab^x$.",
         "m": "M1",
         "rules": [
          [
           "Exponential model",
           "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
           ""
          ]
         ],
         "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
        },
        {
         "w": "$\\hat{y} = 120(1.25)^x$",
         "r": "Round to $3$ significant figures.",
         "m": "A1"
        },
        {
         "k": "After $2$ months this gives $187.5$, near the $190$ in the table."
        }
       ],
       "ans": "$\\hat{y} = 120(1.25)^x$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The channel plans its work for month $36$ with this model. Explain why this is risky.",
       "sol": [
        {
         "p": "Ask how far month $36$ is from the data and whether such growth can last."
        },
        {
         "w": "Month $36$ is far outside the data, which end at month $5$",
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
         "w": "Growth of $25\\%$ each month cannot go on for three years, because the number of interested people is limited",
         "r": "Say why the pattern will change.",
         "m": "R1"
        },
        {
         "k": "The model gives about $370\\,000$ subscribers, a thousand times the number at month $5$."
        }
       ],
       "ans": "Month $36$ is far beyond the data, and such growth will not last"
      }
     ],
     "marks": 6
    },
    {
     "id": "s4-p6-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Braking distance",
     "stem": "A driving school measures the braking distance of a car at different speeds.\n\n| Speed (km/h) ¦ $10$ ¦ $20$ ¦ $30$ ¦ $40$ ¦ $50$ ¦ $60$\n| Distance (m) ¦ $4$ ¦ $9$ ¦ $17$ ¦ $27$ ¦ $40$ ¦ $55$\n\nThe regression line is $\\hat{y} = -10.5 + 1.02x$ with $r = 0.984$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The residuals, to $1$ decimal place, are $4.2$, $-1.0$, $-3.2$, $-3.4$, $-0.7$, $4.1$. Draw the residual plot and use it to judge the line.",
       "sol": [
        {
         "p": "Put speed on the $x$-axis and the residuals on the $y$-axis, with a line at $0$. Then look for a shape."
        },
        {
         "w": "[[scatter 0 70 10 -6 6 2 | zero | dots 10,4.2 20,-1 30,-3.2 40,-3.4 50,-0.7 60,4.1 | xl Speed (km/h) | yl Residual (m)]]",
         "r": "Plot one point for each speed.",
         "m": "M1",
         "rules": [
          [
           "Residual plot",
           "a model is suitable when its residuals show no pattern",
           ""
          ]
         ],
         "y": "A curve left in the residuals is structure that the model missed."
        },
        {
         "w": "The points make a clear U shape",
         "r": "Describe the pattern.",
         "m": "A1"
        },
        {
         "w": "The line is not suitable, although $r = 0.984$ is close to $1$",
         "r": "Judge the model by the residuals, not by $r$.",
         "m": "R1"
        },
        {
         "k": "The distance grows by $5$, $8$, $10$, $13$ and $15$ m, so the data bend upward."
        }
       ],
       "ans": "A U-shaped residual plot, so the line is not suitable"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the line predict too much or too little at $80$ km/h? Explain without a calculation of the real distance.",
       "sol": [
        {
         "p": "Follow the residuals on the right side of the plot and imagine what comes after $60$ km/h."
        },
        {
         "w": "The residuals rise at the right end, from $-3.4$ to $4.1$, and would go on rising",
         "r": "Continue the pattern.",
         "m": "M1",
         "rules": [
          [
           "Over and under estimates",
           "a positive residual means the model is too low, and a negative residual means it is too high",
           ""
          ]
         ],
         "y": "The residual is actual minus predicted."
        },
        {
         "w": "The real distance would be greater, so the line predicts too little",
         "r": "Positive residual: actual is above predicted.",
         "m": "A1"
        },
        {
         "k": "The line gives $71.1$ m. Continuing the growing steps of the table, about $18$ and $20$ m, gives about $93$ m."
        }
       ],
       "ans": "Too little, because the residuals there would be positive and growing"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is an exponential model a good choice for these data? Use ratios.",
       "sol": [
        {
         "p": "Divide neighboring distances and see if the ratios are about equal."
        },
        {
         "w": "$\\dfrac94 = 2.25$, $\\dfrac{17}{9} = 1.89$, $\\dfrac{27}{17} = 1.59$, $\\dfrac{40}{27} = 1.48$, $\\dfrac{55}{40} = 1.38$",
         "r": "Find the ratios to $2$ decimal places.",
         "m": "M1",
         "rules": [
          [
           "Exponential model",
           "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
           ""
          ]
         ],
         "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
        },
        {
         "w": "No, the ratios fall steadily, so the growth is slower than exponential",
         "r": "Compare the ratios.",
         "m": "A1"
        },
        {
         "k": "A table of squares behaves in this way too: $1, 4, 9, 16$ has ratios $4$, $2.25$, $1.78$."
        }
       ],
       "ans": "No, the ratios fall from $2.25$ to $1.38$"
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
   "title": "Multiple regression",
   "skills": "4.7",
   "topic": "Several variables",
   "uses": [
    5
   ],
   "goal": "Use a regression model with two explanatory variables to predict, and interpret its coefficients.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s4-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A model for the monthly rent of an apartment, in baht, is predicted rent $= 3000 + 250(\\text{area}) - 400(\\text{distance})$, with area in square meters and distance to the train in kilometers. What does $-400$ mean?",
     "opts": [
      {
       "t": "$400$ apartments are far from the train.",
       "fb": "The number is in baht per kilometer.",
       "ok": false,
       "y": "Read a coefficient as a count."
      },
      {
       "t": "An apartment $1$ km away has a predicted rent of $-400$ baht.",
       "fb": "The other parts of the model count too.",
       "ok": false,
       "y": "Read a coefficient as a whole prediction."
      },
      {
       "t": "For apartments of the same area, each extra kilometer lowers the predicted rent by $400$ baht.",
       "fb": "The other variable is kept the same.",
       "ok": true
      },
      {
       "t": "Each extra kilometer lowers the predicted rent by $400$ baht, whatever happens to the area.",
       "fb": "A change in area also changes the rent.",
       "ok": false,
       "y": "Forgot to keep the other variable the same."
      }
     ],
     "sol": [
      {
       "p": "Change only the distance by $1$ and watch what happens to the prediction."
      },
      {
       "w": "$-400(\\text{distance} + 1) = -400(\\text{distance}) - 400$",
       "r": "Only this part changes.",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         "$b_2 = -400$"
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "k": "For $40$ square meters: $2$ km gives $12\\,200$ baht and $3$ km gives $11\\,800$ baht, a drop of $400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Predicted cooking time $= 12 + 9(\\text{mass}) + 0.5(\\text{water})$, in minutes, with mass in kilograms and water in liters. What is the predicted time for $2$ kg and $4$ liters?",
     "opts": [
      {
       "t": "$49$ minutes",
       "fb": "Mass goes with $9$ and water with $0.5$.",
       "ok": false,
       "y": "Swapped the two variables."
      },
      {
       "t": "$32$ minutes",
       "fb": "$12 + 18 + 2$.",
       "ok": true
      },
      {
       "t": "$20$ minutes",
       "fb": "The constant is part of the prediction.",
       "ok": false,
       "y": "Left out the $12$."
      },
      {
       "t": "$69$ minutes",
       "fb": "Each number belongs to its own variable.",
       "ok": false,
       "y": "Added the values first and then used the sum with a coefficient."
      }
     ],
     "sol": [
      {
       "p": "Match each value with its own coefficient, then add all three parts."
      },
      {
       "w": "$12 + 9(2) + 0.5(4)$",
       "r": "Put mass $2$ and water $4$ into the model.",
       "rules": [
        [
         "Multiple regression model",
         "$\\hat{y} = a + b_1x_1 + b_2x_2$",
         "$x_1 = 2$, $x_2 = 4$"
        ]
       ],
       "y": "Each variable adds its own part to the prediction."
      },
      {
       "w": "$= 12 + 18 + 2 = 32$",
       "r": "Work out each part and add."
      },
      {
       "k": "The mass matters most here: its part is $18$ of the $32$ minutes."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A coach has a model that predicts a runner's time from age and weekly training. The coach wants to know how much one extra hour of training changes the prediction for a runner. What should the coach look at first?",
     "opts": [
      {
       "t": "The coefficient of training, with age kept the same",
       "fb": "It is the change for one extra hour.",
       "ok": true
      },
      {
       "t": "The sum of the two coefficients",
       "fb": "This would change both variables at once.",
       "ok": false,
       "y": "Mixed the effects of two variables."
      },
      {
       "t": "The constant term",
       "fb": "It is the same for every runner.",
       "ok": false,
       "y": "Chose the part that never changes."
      },
      {
       "t": "The coefficient of age",
       "fb": "Age does not change here.",
       "ok": false,
       "y": "Chose the wrong variable."
      }
     ],
     "sol": [
      {
       "p": "The runner stays the same person, so only one variable moves."
      },
      {
       "w": "Find the number that multiplies \"training\"",
       "r": "It gives the change in the prediction for one more hour.",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         ""
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "k": "In the difference of two predictions for the same runner, the constant and the age part cancel."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Model 1 uses only the outside temperature to predict a school's electricity use. Model 2 uses the temperature and the number of students present. The residuals of Model 2 are much smaller. What do you conclude?",
     "opts": [
      {
       "t": "More students cause higher electricity use for certain.",
       "fb": "Better predictions do not prove a cause.",
       "ok": false,
       "y": "Read a better model as a proof of cause."
      },
      {
       "t": "Temperature does not matter.",
       "fb": "It is still in Model 2.",
       "ok": false,
       "y": "Thought that a new variable replaces the old one."
      },
      {
       "t": "Model 1 has a mistake in its arithmetic.",
       "fb": "It simply uses less information.",
       "ok": false,
       "y": "Took larger residuals as an error."
      },
      {
       "t": "The number of students helps to predict the electricity use.",
       "fb": "The second variable explains part of what was left over.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Residuals are the part of the data that a model does not explain. Ask what the second variable did to that part."
      },
      {
       "w": "Smaller residuals mean predictions closer to the actual values",
       "r": "Compare the two models.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         ""
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "On a school holiday, Model 1 would predict far too much, and Model 2 would see that nobody is there."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p7-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Predicted test score $= 38 + 4(\\text{practice sets}) + 6(\\text{joined review})$. \"Joined review\" is $1$ for a student who came to the review class and $0$ for one who did not. Which statement is right?",
     "opts": [
      {
       "t": "Of two students with the same number of practice sets, the one who came to the review has a predicted score $6$ points higher.",
       "fb": "The term adds $6$ or $0$.",
       "ok": true
      },
      {
       "t": "Each review class adds $6$ points, so two classes add $12$.",
       "fb": "The variable is only $0$ or $1$.",
       "ok": false,
       "y": "Treated a yes or no variable as a count."
      },
      {
       "t": "Students who came to the review have a predicted score of $44$.",
       "fb": "This is true only with $0$ practice sets.",
       "ok": false,
       "y": "Left out the practice sets."
      },
      {
       "t": "The review class is worth $6$ practice sets.",
       "fb": "$6$ points are $1.5$ practice sets.",
       "ok": false,
       "y": "Read points as practice sets."
      }
     ],
     "sol": [
      {
       "p": "Write the model twice, once with $1$ and once with $0$, and compare."
      },
      {
       "w": "With review: $44 + 4(\\text{practice sets})$. Without: $38 + 4(\\text{practice sets})$",
       "r": "Put in $1$ and then $0$.",
       "rules": [
        [
         "Multiple regression model",
         "$\\hat{y} = a + b_1x_1 + b_2x_2$",
         ""
        ]
       ],
       "y": "Each variable adds its own part to the prediction."
      },
      {
       "f": "[[plot 0 8 0 80 | fn 44+4x | fn 38+4x | step 1 10 | xl practice sets | yl predicted score]]",
       "c": "Two parallel lines, $6$ points apart."
      },
      {
       "w": "$44 - 38 = 6$",
       "r": "Compare for the same number of practice sets.",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         "$b_2 = 6$"
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "k": "With $5$ practice sets, the predictions are $64$ and $58$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s4-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Delivery time",
     "stem": "A restaurant predicts its delivery time, in minutes: predicted time $= 11 + 2.5(\\text{distance}) + 1.8(\\text{orders waiting})$, with distance in kilometers.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Predict the time for a distance of $6$ km with $5$ orders waiting.",
       "sol": [
        {
         "p": "Put each value with its own coefficient and add the three parts."
        },
        {
         "w": "$11 + 2.5(6) + 1.8(5)$",
         "r": "Replace the two variables.",
         "m": "M1",
         "rules": [
          [
           "Multiple regression model",
           "$\\hat{y} = a + b_1x_1 + b_2x_2$",
           "$x_1 = 6$, $x_2 = 5$"
          ]
         ],
         "y": "Each variable adds its own part to the prediction."
        },
        {
         "w": "$= 35$",
         "r": "Work out $11 + 15 + 9$.",
         "m": "A1"
        },
        {
         "k": "With no distance and no orders, the time would be $11$ minutes, and the $24$ minutes on top come from the two variables."
        }
       ],
       "ans": "$35$ minutes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Interpret the coefficient $1.8$ in context.",
       "sol": [
        {
         "p": "Say which variable goes up by $1$, what stays the same and how the prediction changes."
        },
        {
         "w": "For deliveries of the same distance, each extra order waiting",
         "r": "Name the change and what is kept the same.",
         "m": "M1",
         "rules": [
          [
           "Coefficient in multiple regression",
           "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
           "$b_2 = 1.8$"
          ]
         ],
         "y": "The other terms do not move, so only this one changes the total."
        },
        {
         "w": "Adds $1.8$ minutes to the predicted time",
         "r": "Give the change with its units.",
         "m": "A1"
        },
        {
         "k": "For $6$ km with $6$ orders the prediction is $36.8$ minutes, which is $1.8$ more than in part (a)."
        }
       ],
       "ans": "For the same distance, each extra order adds $1.8$ minutes to the predicted time"
      }
     ],
     "marks": 4
    },
    {
     "id": "s4-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rice harvest",
     "stem": "A farm uses this model for its harvest, in kilograms per plot: predicted harvest $= 210 + 1.4(\\text{rain}) + 35(\\text{fertilizer})$, with rain in millimeters and fertilizer in bags.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Plot A had $120$ mm of rain and $3$ bags of fertilizer. The harvest was $470$ kg. Find the residual.",
       "sol": [
        {
         "p": "Predict the harvest first, then take actual minus predicted."
        },
        {
         "w": "$210 + 1.4(120) + 35(3) = 483$",
         "r": "Put in the values for Plot A.",
         "m": "M1",
         "rules": [
          [
           "Multiple regression model",
           "$\\hat{y} = a + b_1x_1 + b_2x_2$",
           "$x_1 = 120$, $x_2 = 3$"
          ]
         ],
         "y": "Each variable adds its own part to the prediction."
        },
        {
         "w": "$470 - 483 = -13$",
         "r": "Subtract the prediction.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "actual $470$, predicted $483$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "k": "The harvest was smaller than predicted, so the negative sign fits."
        }
       ],
       "ans": "$-13$ kg"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Plot B had the same rain as Plot A but $5$ bags. How much greater is its predicted harvest?",
       "sol": [
        {
         "p": "The rain and the constant are the same for both plots, so only the fertilizer part matters."
        },
        {
         "w": "$35 \\times (5 - 3)$",
         "r": "Multiply the coefficient by the extra bags.",
         "m": "M1",
         "rules": [
          [
           "Coefficient in multiple regression",
           "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
           "$b_2 = 35$"
          ]
         ],
         "y": "The other terms do not move, so only this one changes the total."
        },
        {
         "w": "$= 70$",
         "r": "Two bags more.",
         "m": "A1"
        },
        {
         "k": "The full prediction for Plot B is $553$ kg, and $553 - 483 = 70$."
        }
       ],
       "ans": "$70$ kg"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The data come from plots with $0$ to $6$ bags. The farmer thinks about $30$ bags. Comment on using the model.",
       "sol": [
        {
         "p": "Compare $30$ bags with the range of the data, and think about real plants."
        },
        {
         "w": "$30$ bags is far outside $0$ to $6$ bags",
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
         "w": "Too much fertilizer can harm plants, so the harvest may fall in place of rising",
         "r": "Say why the pattern may change.",
         "m": "R1"
        },
        {
         "k": "The model would add $35 \\times 30 = 1050$ kg, several times the whole harvest of Plot A."
        }
       ],
       "ans": "Not reliable: $30$ bags is far beyond the data"
      }
     ],
     "marks": 6
    },
    {
     "id": "s4-p7-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Pay in a company",
     "stem": "A company models monthly pay in thousand baht: predicted pay $= 22 + 1.5(\\text{years}) + 7(\\text{manager})$, where \"manager\" is $1$ for a manager and $0$ for other staff.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the model as two lines, one for managers and one for other staff.",
       "sol": [
        {
         "p": "Put in $1$ and then $0$ for the yes or no variable, and collect the constants."
        },
        {
         "w": "Managers: $22 + 7 + 1.5(\\text{years}) = 29 + 1.5(\\text{years})$",
         "r": "Use $1$.",
         "m": "A1",
         "rules": [
          [
           "Multiple regression model",
           "$\\hat{y} = a + b_1x_1 + b_2x_2$",
           "manager $= 1$, then $0$"
          ]
         ],
         "y": "Each variable adds its own part to the prediction."
        },
        {
         "w": "Other staff: $22 + 1.5(\\text{years})$",
         "r": "Use $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 50 | fn 29+1.5x | fn 22+1.5x | step 2 10 | xl years | yl predicted pay]]",
         "c": "The upper line is for managers."
        },
        {
         "k": "Both lines have slope $1.5$, so the gap between them is always $7$."
        }
       ],
       "ans": "Managers $29 + 1.5(\\text{years})$; others $22 + 1.5(\\text{years})$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Interpret the coefficient $7$ in context.",
       "sol": [
        {
         "p": "Compare a manager with another person who has the same number of years."
        },
        {
         "w": "For people with the same number of years in the company",
         "r": "Keep the other variable the same.",
         "m": "M1",
         "rules": [
          [
           "Coefficient in multiple regression",
           "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
           "$b_2 = 7$"
          ]
         ],
         "y": "The other terms do not move, so only this one changes the total."
        },
        {
         "w": "A manager's predicted pay is $7$ thousand baht higher",
         "r": "Give the difference with its units.",
         "m": "A1"
        },
        {
         "k": "With $4$ years, the predictions are $35$ and $28$ thousand baht."
        }
       ],
       "ans": "For the same years, a manager's predicted pay is $7$ thousand baht higher"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many years must a person who is not a manager have to match the predicted pay of a manager with $2$ years?",
       "sol": [
        {
         "p": "Find the manager's predicted pay, then solve the other line for the years."
        },
        {
         "w": "$29 + 1.5(2) = 32$",
         "r": "Predict the manager's pay.",
         "m": "M1",
         "rules": [
          [
           "Multiple regression model",
           "$\\hat{y} = a + b_1x_1 + b_2x_2$",
           "years $= 2$, manager $= 1$"
          ]
         ],
         "y": "Each variable adds its own part to the prediction."
        },
        {
         "w": "$22 + 1.5t = 32$, so $t = 6.67$ years",
         "r": "Let $t$ be the years, and round to $2$ decimal places.",
         "m": "A1"
        },
        {
         "k": "The gap of $7$ takes $\\dfrac{7}{1.5} = 4.67$ years to make up, and $2 + 4.67 = 6.67$."
        }
       ],
       "ans": "About $6.67$ years"
      }
     ],
     "marks": 6
    },
    {
     "id": "s4-p7-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two models for the price of a car",
     "stem": "For $40$ used cars, a website gives two models of the price in thousand baht.\n\n- Model 1: predicted price $= 640 - 38(\\text{age})$\n- Model 2: predicted price $= 700 - 21(\\text{age}) - 1.6(\\text{distance})$\n\nAge is in years, and distance is the total distance driven in thousand kilometers.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A car is $5$ years old, has been driven $90\\,000$ km and costs $465$ thousand baht. Which model has the smaller residual for this car?",
       "sol": [
        {
         "p": "Find both predictions, then compare the sizes of the two residuals. Mind the unit of distance."
        },
        {
         "w": "Model 1: $640 - 38(5) = 450$, residual $465 - 450 = 15$",
         "r": "Use the age only.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "actual $465$, predicted $450$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "Model 2: $700 - 21(5) - 1.6(90) = 451$, residual $465 - 451 = 14$",
         "r": "$90\\,000$ km is $90$ thousand kilometers.",
         "m": "M1",
         "rules": [
          [
           "Multiple regression model",
           "$\\hat{y} = a + b_1x_1 + b_2x_2$",
           "$x_1 = 5$, $x_2 = 90$"
          ]
         ],
         "y": "Each variable adds its own part to the prediction."
        },
        {
         "w": "Model 2, by a little",
         "r": "Compare $14$ with $15$.",
         "m": "A1"
        },
        {
         "k": "Both predictions are below $465$, so both residuals must be positive."
        }
       ],
       "ans": "Model 2 ($14$ compared with $15$)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The coefficient of age is $-38$ in Model 1 but only $-21$ in Model 2. Explain why.",
       "sol": [
        {
         "p": "Ask what older cars usually have more of, and which model can see it."
        },
        {
         "w": "Older cars have usually been driven farther, so in Model 1 the age also stands for the distance",
         "r": "Say what Model 1 mixes together.",
         "m": "R1",
         "rules": [
          [
           "Coefficient in multiple regression",
           "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
           ""
          ]
         ],
         "y": "The other terms do not move, so only this one changes the total."
        },
        {
         "w": "In Model 2 the distance is kept the same, so $-21$ is for the age alone",
         "r": "Say what Model 2 separates.",
         "m": "R1"
        },
        {
         "k": "If a car is driven about $10.6$ thousand km a year, then $21 + 1.6(10.6) = 38$, which joins the two models."
        }
       ],
       "ans": "In Model 1 age also carries the effect of the distance driven"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Two cars have the same predicted price in Model 2. The second is $4$ years older. How much less has it been driven?",
       "sol": [
        {
         "p": "The price lost through age must be won back through a shorter distance."
        },
        {
         "w": "$21 \\times 4 = 84$",
         "r": "Find the loss from $4$ more years.",
         "m": "M1",
         "rules": [
          [
           "Coefficient in multiple regression",
           "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
           "$b_1 = -21$"
          ]
         ],
         "y": "The other terms do not move, so only this one changes the total."
        },
        {
         "w": "$\\dfrac{84}{1.6} = 52.5$",
         "r": "Divide by the price of each thousand kilometers.",
         "m": "A1"
        },
        {
         "k": "With $2$ years and $100$ thousand km the price is $498$, and with $6$ years and $47.5$ thousand km it is $498$ as well."
        }
       ],
       "ans": "$52.5$ thousand km less"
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
   "id": "s4-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A dentist asks $160$ patients if they floss and if they had a problem this year.\n\n| ¦ Problem ¦ No problem ¦ Total\n| Flosses ¦ $16$ ¦ $64$ ¦ $80$\n| Does not floss ¦ $32$ ¦ $48$ ¦ $80$\n| Total ¦ $48$ ¦ $112$ ¦ $160$\n\nWhat percent of the patients with a problem floss?",
   "opts": [
    {
     "t": "$30\\%$",
     "fb": "This is the percent of patients with a problem.",
     "ok": false,
     "y": "Used a total in place of a cell."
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
     "t": "$10\\%$",
     "fb": "This is the percent of all patients.",
     "ok": false,
     "y": "Divided by the grand total."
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
    1
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-m2",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The graph shows how three age groups pay in a store.\n\n[[segbar Cash Card Phone | Under_30 10 25 65 | 30_to_59 25 45 30 | 60_or_over 60 30 10 | xl Percent]]\n\nWhich conclusion is best supported?",
   "opts": [
    {
     "t": "Getting older makes people pay in cash.",
     "fb": "The graph shows a link, not its cause.",
     "ok": false,
     "y": "Read an association as a cause."
    },
    {
     "t": "There is no association, because every bar reaches $100\\%$.",
     "fb": "Every such graph has bars of $100\\%$.",
     "ok": false,
     "y": "Looked at the length of the bars, not at their parts."
    },
    {
     "t": "Age and way of paying are associated: the percent paying by phone falls as age rises.",
     "fb": "$65\\%$, $30\\%$, $10\\%$.",
     "ok": true
    },
    {
     "t": "More people under $30$ than over $60$ use the store.",
     "fb": "The graph has no counts.",
     "ok": false,
     "y": "Read percents as numbers of people."
    }
   ],
   "sol": [
    {
     "p": "Compare the same part across the three bars. If it changes, there is an association."
    },
    {
     "w": "Phone: $65\\%$, then $30\\%$, then $10\\%$",
     "r": "Follow one part from group to group.",
     "rules": [
      [
       "Association of categories",
       "the variables are associated when the conditional percents differ from group to group",
       ""
      ]
     ],
     "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
    },
    {
     "k": "Cash changes in the opposite direction, $10\\%$, $25\\%$, $60\\%$, which confirms the link."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The scatterplot shows $9$ days at a farm: hours of sun and kilograms of fruit dried.\n\n[[scatter 0 12 2 0 60 10 | dots 1,6 2,13 3,14 4,22 5,24 6,33 7,34 8,43 9,45 | xl Sun (hours) | yl Dried fruit (kg)]]\n\nWhich description is best?",
   "opts": [
    {
     "t": "Strong, positive and linear",
     "fb": "The points rise close to a line.",
     "ok": true
    },
    {
     "t": "Weak, positive and linear",
     "fb": "The points are close to a line.",
     "ok": false,
     "y": "Judged the strength by the direction."
    },
    {
     "t": "Strong, positive and curved",
     "fb": "The rise is about the same everywhere.",
     "ok": false,
     "y": "Took small ups and downs as a curve."
    },
    {
     "t": "Strong, negative and linear",
     "fb": "The points rise from left to right.",
     "ok": false,
     "y": "Mixed up the direction."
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
    3
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "For $50$ countries, the number of televisions per person and the average length of life have $r = 0.80$. Which statement is right?",
   "opts": [
    {
     "t": "Countries with more televisions per person tend to have longer lives, but televisions need not be the cause.",
     "fb": "Income could explain both.",
     "ok": true
    },
    {
     "t": "Sending televisions to a country would make people live longer.",
     "fb": "This is a claim of cause.",
     "ok": false,
     "y": "Read correlation as causation."
    },
    {
     "t": "There is no real relationship, because televisions cannot affect health.",
     "fb": "The numbers do move together.",
     "ok": false,
     "y": "Denied a correlation because no direct cause is known."
    },
    {
     "t": "People live longer in $80\\%$ of the countries.",
     "fb": "$r$ is not a percent.",
     "ok": false,
     "y": "Read $r$ as a percent of the countries."
    }
   ],
   "sol": [
    {
     "p": "Separate two questions: do the numbers move together, and does one of them cause the other?"
    },
    {
     "w": "$r = 0.80$: a fairly strong, positive, linear relationship",
     "r": "Answer the first question.",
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
     "w": "Richer countries can afford both televisions and better hospitals",
     "r": "Give another variable for the second question.",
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
     "k": "Think of two equally rich countries: a difference in televisions would hardly change health."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "A regression line predicts the mass of a melon in kilograms from its width in centimeters. A melon has a residual of $0.4$ kg, and its predicted mass is $2.9$ kg. How do you find its actual mass?",
   "opts": [
    {
     "t": "$2.9 \\times 0.4$",
     "fb": "The residual is a difference, not a factor.",
     "ok": false,
     "y": "Multiplied in place of adding."
    },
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
    5
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The residual plot belongs to a line fitted to the population of a town over $8$ decades.\n\n[[scatter 0 9 1 -6 6 2 | zero | dots 1,4.5 2,1.6 3,-1.3 4,-3.1 5,-3.6 6,-2.2 7,0.7 8,4.3 | xl Decade | yl Residual (thousand)]]\n\nWhat does the plot tell you?",
   "opts": [
    {
     "t": "The population falls and then rises.",
     "fb": "The plot shows residuals, not populations.",
     "ok": false,
     "y": "Read residuals as the data."
    },
    {
     "t": "The line is not suitable, and a curved model should be tried.",
     "fb": "The residuals form a U shape.",
     "ok": true
    },
    {
     "t": "The line is suitable, because the residuals add to about $0$.",
     "fb": "They do so for every least-squares line.",
     "ok": false,
     "y": "Used a fact that is always true."
    },
    {
     "t": "The line is suitable, because the points form a clear pattern.",
     "fb": "A pattern means that something was missed.",
     "ok": false,
     "y": "Wanted a pattern in the residuals."
    }
   ],
   "sol": [
    {
     "p": "A good model leaves residuals with no pattern. Look at the signs from left to right."
    },
    {
     "w": "Positive, then negative, then positive: a U shape",
     "r": "Read the plot.",
     "rules": [
      [
       "Residual plot",
       "a model is suitable when its residuals show no pattern",
       ""
      ]
     ],
     "y": "A curve left in the residuals is structure that the model missed."
    },
    {
     "k": "An exponential growth of a town would bend upward and give exactly this kind of leftover."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Predicted number of visitors $= 240 + 30(\\text{sunny hours}) - 55(\\text{weekday})$, where \"weekday\" is $1$ from Monday to Friday and $0$ on the weekend. What is the prediction for a Sunday with $6$ sunny hours?",
   "opts": [
    {
     "t": "$420$",
     "fb": "The weekday part is $0$.",
     "ok": true
    },
    {
     "t": "$365$",
     "fb": "Sunday is on the weekend.",
     "ok": false,
     "y": "Used $1$ for a day of the weekend."
    },
    {
     "t": "$180$",
     "fb": "The constant belongs to the prediction.",
     "ok": false,
     "y": "Left out the $240$."
    },
    {
     "t": "$1290$",
     "fb": "The two coefficients work on different variables.",
     "ok": false,
     "y": "Added $240$ and $30$ and then subtracted $55$ before multiplying by $6$."
    }
   ],
   "sol": [
    {
     "p": "First turn \"Sunday\" into the right number for the yes or no variable."
    },
    {
     "w": "$240 + 30(6) - 55(0)$",
     "r": "Sunday is not a weekday, so use $0$.",
     "rules": [
      [
       "Multiple regression model",
       "$\\hat{y} = a + b_1x_1 + b_2x_2$",
       "$x_1 = 6$, $x_2 = 0$"
      ]
     ],
     "y": "Each variable adds its own part to the prediction."
    },
    {
     "w": "$= 420$",
     "r": "Add the parts."
    },
    {
     "k": "A Tuesday with the same sun would give $365$, and the school day should bring fewer visitors."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f1",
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
    1
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Transport in three areas",
   "stem": "The segmented bar graph shows how people in three areas of a city go to work.\n\n[[segbar Train Car Motorbike | Center 60 10 30 | North 35 40 25 | South 15 45 40 | xl Percent]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is there an association between area and way of travel? Use values from the graph.",
     "sol": [
      {
       "p": "Choose one way of travel and compare its percent in the three areas."
      },
      {
       "w": "Train: $60\\%$ in the center, $35\\%$ in the north and $15\\%$ in the south",
       "r": "Read the first part of each bar.",
       "m": "M1"
      },
      {
       "w": "Yes, there is an association, because the percents differ from area to area",
       "r": "State the conclusion.",
       "m": "A1",
       "rules": [
        [
         "Association of categories",
         "the variables are associated when the conditional percents differ from group to group",
         ""
        ]
       ],
       "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
      },
      {
       "k": "With no association, the three bars would be split at the same places."
      }
     ],
     "ans": "Yes: for example, $60\\%$, $35\\%$ and $15\\%$ take the train"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The survey had $200$ people from the north and $240$ from the south. In which of these areas did more people come by motorbike, and how many more?",
     "sol": [
      {
       "p": "Change the percents into numbers of people, since the areas have different totals."
      },
      {
       "w": "$0.25 \\times 200 = 50$ and $0.40 \\times 240 = 96$",
       "r": "Find the number in each area.",
       "m": "M1",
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
       "w": "The south, by $46$ people",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "The south has both the larger percent and the larger group, so it must have more."
      }
     ],
     "ans": "The south, by $46$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "A person says, \"In the center and the south together, $35\\%$ use a motorbike.\" When is this true?",
     "sol": [
      {
       "p": "$35\\%$ is the plain average of $30\\%$ and $40\\%$. Ask when a plain average is allowed."
      },
      {
       "w": "Only if the same number of people were asked in both areas",
       "r": "Equal groups have equal weight.",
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
       "k": "With $100$ people in the center and $300$ in the south, it would be $\\dfrac{30 + 120}{400} = 37.5\\%$."
      }
     ],
     "ans": "When both groups have the same size"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Rows of rice",
   "stem": "A farmer records the space between rice plants and the mean height of the plants.\n\n| Space (cm) ¦ $10$ ¦ $15$ ¦ $20$ ¦ $25$ ¦ $30$ ¦ $40$\n| Height (cm) ¦ $31$ ¦ $36$ ¦ $44$ ¦ $49$ ¦ $57$ ¦ $69$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the correlation $r$ to $4$ decimal places.",
     "sol": [
      {
       "p": "Enter the rows as List 1 and List 2, and read $r$ on the regression screen."
      },
      {
       "w": "CALC, REG, X, ax+b",
       "r": "Run the linear regression.",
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
       "w": "$r = 0.9986$ $(0.998580\\ldots)$",
       "r": "Round to $4$ decimal places.",
       "m": "A1"
      },
      {
       "k": "The heights rise at every step, so $r$ has to be positive."
      }
     ],
     "ans": "$r = 0.9986$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Interpret $r$ in context.",
     "sol": [
      {
       "p": "Say what the sign and the size tell you about space and height."
      },
      {
       "w": "Very strong, positive and linear",
       "r": "Read the value.",
       "m": "A1"
      },
      {
       "w": "Plants with more space tend to be taller",
       "r": "Put it into context.",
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
       "k": "The widest space goes with the tallest plants, $69$ cm."
      }
     ],
     "ans": "Very strong, positive, linear: more space goes with taller plants"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The farmer changes both rows to meters. A friend says that $r$ will be $100$ times smaller. Is the friend right?",
     "sol": [
      {
       "p": "Ask if $r$ has units."
      },
      {
       "w": "No, $r$ stays $0.9986$",
       "r": "State the value.",
       "m": "A1"
      },
      {
       "w": "$r$ has no units, so a change of units has no effect",
       "r": "Give the reason.",
       "m": "R1",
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
       "k": "A value of $0.009986$ would mean almost no linear pattern, although the points have the same picture."
      }
     ],
     "ans": "No, $r$ does not change"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Phone battery",
   "stem": "A student writes down the battery level of a phone while a video plays.\n\n| Hours ¦ $1$ ¦ $3$ ¦ $4$ ¦ $6$ ¦ $7$ ¦ $9$\n| Level (%) ¦ $94$ ¦ $85$ ¦ $82$ ¦ $70$ ¦ $66$ ¦ $55$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the regression line that predicts the level from the hours. Give both values to $3$ significant figures.",
     "sol": [
      {
       "p": "The hours are $x$ and the level is $y$. The calculator gives slope and intercept."
      },
      {
       "w": "Slope $-4.90476\\ldots$, intercept $99.8571\\ldots$",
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
       "w": "$\\hat{y} = 99.9 - 4.90x$",
       "r": "Let $x$ be the hours and $\\hat{y}$ the predicted level.",
       "m": "A1"
      },
      {
       "k": "At $4$ hours it gives $80.3$, and the table has $82$."
      }
     ],
     "ans": "$\\hat{y} = 99.9 - 4.90x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Interpret the slope in context.",
     "sol": [
      {
       "p": "Use one extra hour, the word \"predicted\" and the units of the level."
      },
      {
       "w": "For each extra hour of video",
       "r": "Name the change in $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$b = -4.90$"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "w": "The predicted battery level falls by $4.90$ percentage points",
       "r": "Give the change in $y$.",
       "m": "A1"
      },
      {
       "k": "From $1$ to $9$ hours the level drops by $39$ points in $8$ hours, about $4.9$ an hour."
      }
     ],
     "ans": "The predicted level falls by about $4.90$ percentage points for each extra hour"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the residual at $4$ hours and say what it means. Use your line from (a).",
     "sol": [
      {
       "p": "Predict the level at $4$ hours and compare it with the table."
      },
      {
       "w": "$82 - 80.3 = 1.7$",
       "r": "Take actual minus predicted.",
       "m": "M1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $82$, predicted $80.3$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "The real level is $1.7$ points higher than predicted",
       "r": "Read the sign.",
       "m": "A1"
      },
      {
       "k": "The point $(4, 82)$ lies slightly above the line, as it should."
      }
     ],
     "ans": "$1.7$: the level is $1.7$ points above the prediction"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f6",
   "type": "frq",
   "level": "Advanced",
   "title": "Value of a phone",
   "stem": "A website lists the mean price of one phone model, in thousand baht, by its age.\n\n| Age (years) ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Price ¦ $30.0$ ¦ $21.6$ ¦ $15.9$ ¦ $11.2$ ¦ $8.1$ ¦ $5.9$\n\nGive rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The linear model is $\\hat{y} = 27.3 - 4.73x$. Use a prediction for $6$ years to show that it is not a good model for older phones.",
     "sol": [
      {
       "p": "Put $6$ into the line and ask if the result is possible for a price."
      },
      {
       "w": "$27.3 - 4.73(6) = -1.08$",
       "r": "Predict the price.",
       "m": "M1",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$a = 27.3$, $b = -4.73$, $x = 6$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "A price cannot be negative",
       "r": "Compare with the context.",
       "m": "R1"
      },
      {
       "k": "The prices in the table fall by less and less, so a phone of $6$ years should still have a small positive price."
      }
     ],
     "ans": "It predicts $-1.08$ thousand baht, which is impossible"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find an exponential model with your calculator, and use it to predict the price at $6$ years.",
     "sol": [
      {
       "p": "Equal ratios suggest $\\hat{y} = ab^x$. Run the exponential regression, then keep the full values for the prediction."
      },
      {
       "w": "$30.0590\\ldots$ and $0.721514\\ldots$",
       "r": "Use CALC, REG, EXP, $ab^x$.",
       "m": "M1",
       "rules": [
        [
         "Exponential model",
         "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
         ""
        ]
       ],
       "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
      },
      {
       "w": "$\\hat{y} = 30.1(0.722)^x$",
       "r": "Round both values.",
       "m": "A1"
      },
      {
       "w": "$30.0590\\ldots \\times (0.721514\\ldots)^6 = 4.24$ $(4.24076\\ldots)$",
       "r": "Put in $x = 6$.",
       "m": "A1"
      },
      {
       "k": "The last price times the multiplier is $5.9 \\times 0.722 = 4.26$, very close."
      }
     ],
     "ans": "$\\hat{y} = 30.1(0.722)^x$; about $4.24$ thousand baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "By what percent does the predicted price fall each year?",
     "sol": [
      {
       "p": "The multiplier says what part of the price is kept."
      },
      {
       "w": "$1 - 0.722 = 0.278$",
       "r": "Subtract from $1$.",
       "m": "M1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$1 - r = 0.722$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "w": "$27.8\\%$",
       "r": "Write it as a percent.",
       "m": "A1"
      },
      {
       "k": "From new to $1$ year the real price falls by $\\dfrac{8.4}{30} = 28\\%$."
      }
     ],
     "ans": "$27.8\\%$ each year"
    }
   ],
   "marks": 7,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Energy at home",
   "stem": "A power company predicts the energy a home uses in a month, in units: predicted energy $= 65 + 48(\\text{people}) + 2.1(\\text{hours of air conditioning})$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Predict the energy for a home with $4$ people and $90$ hours of air conditioning.",
     "sol": [
      {
       "p": "Give each number its own coefficient. Add the constant."
      },
      {
       "w": "$65 + 48(4) + 2.1(90)$",
       "r": "Replace both variables.",
       "m": "M1",
       "rules": [
        [
         "Multiple regression model",
         "$\\hat{y} = a + b_1x_1 + b_2x_2$",
         "$x_1 = 4$, $x_2 = 90$"
        ]
       ],
       "y": "Each variable adds its own part to the prediction."
      },
      {
       "w": "$= 446$",
       "r": "Work out $65 + 192 + 189$.",
       "m": "A1"
      },
      {
       "k": "People and air conditioning give almost equal parts here, $192$ and $189$ units."
      }
     ],
     "ans": "$446$ units"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Interpret the coefficient $2.1$ in context.",
     "sol": [
      {
       "p": "One variable grows by $1$, and the other must not change."
      },
      {
       "w": "For homes with the same number of people, each extra hour of air conditioning",
       "r": "Name the change and what stays the same.",
       "m": "M1",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         "$b_2 = 2.1$"
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "w": "Raises the predicted energy by $2.1$ units",
       "r": "Give the size of the change.",
       "m": "A1"
      },
      {
       "k": "With $91$ hours the prediction in (a) becomes $448.1$ units."
      }
     ],
     "ans": "For the same number of people, each extra hour adds $2.1$ units to the predicted energy"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The home in (a) really used $402$ units. Find the residual and interpret it.",
     "sol": [
      {
       "p": "Compare the real use with the prediction from (a)."
      },
      {
       "w": "$402 - 446 = -44$",
       "r": "Take actual minus predicted.",
       "m": "M1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $402$, predicted $446$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "The home used $44$ units less than predicted",
       "r": "Read the negative sign.",
       "m": "A1"
      },
      {
       "k": "Going back from the prediction, $446 - 44 = 402$."
      }
     ],
     "ans": "$-44$: it used $44$ units less than predicted"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A new school timetable",
   "stem": "A school asks $320$ students from two levels if they want lessons to start later.\n\n| ¦ Yes ¦ No ¦ Total\n| Middle school ¦ $78$ ¦ $42$ ¦ $120$\n| High school ¦ $150$ ¦ $50$ ¦ $200$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the percent of all the students who said \"Yes\".",
     "sol": [
      {
       "p": "Both levels count, so add the two \"Yes\" cells first."
      },
      {
       "w": "$\\dfrac{78 + 150}{320} = \\dfrac{228}{320}$",
       "r": "Divide all \"Yes\" answers by all students.",
       "m": "M1",
       "rules": [
        [
         "Marginal relative frequency",
         "$\\dfrac{\\text{row or column total}}{\\text{grand total}}$",
         "$228$ out of $320$"
        ]
       ],
       "y": "It uses only the margins of the table, so the other variable is ignored."
      },
      {
       "w": "$= 71.25\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "$92$ students said \"No\", and $\\dfrac{92}{320} = 28.75\\%$."
      }
     ],
     "ans": "$71.25\\%$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the percents for a segmented bar graph with one bar for each level.",
     "sol": [
      {
       "p": "Each level is one bar, so its own row total is the denominator."
      },
      {
       "w": "Middle school: $\\dfrac{78}{120} = 65\\%$ \"Yes\"",
       "r": "Use the first row.",
       "m": "M1",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "$78$ out of $120$, then $150$ out of $200$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "w": "High school: $\\dfrac{150}{200} = 75\\%$ \"Yes\"",
       "r": "Use the second row.",
       "m": "A1"
      },
      {
       "w": "[[segbar Yes No | Middle_school 65 35 | High_school 75 25 | xl Percent]]",
       "r": "Fill each bar up to $100\\%$ with \"No\".",
       "m": "A1"
      },
      {
       "k": "The value for the whole school, $71.25\\%$, is between $65\\%$ and $75\\%$."
      }
     ],
     "ans": "Middle school $65\\%$ and $35\\%$; high school $75\\%$ and $25\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe the association between level and answer.",
     "sol": [
      {
       "p": "Say which level has the greater percent and by how much."
      },
      {
       "w": "High school students are more likely to say \"Yes\" than middle school students",
       "r": "Name the direction.",
       "m": "A1"
      },
      {
       "w": "$75\\%$ is greater than $65\\%$, a difference of $10$ percentage points",
       "r": "Support it with values.",
       "m": "A1",
       "rules": [
        [
         "Association of categories",
         "the variables are associated when the conditional percents differ from group to group",
         ""
        ]
       ],
       "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
      },
      {
       "k": "The bars are cut at different places, but not far apart, so the association is not very strong."
      }
     ],
     "ans": "High school students say \"Yes\" more often: $75\\%$ compared with $65\\%$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "How many middle school students would have to say \"Yes\" for there to be no association, if the high school answers stay the same?",
     "sol": [
      {
       "p": "No association means equal percents in both rows."
      },
      {
       "w": "$75\\%$ of $120$",
       "r": "Use the high school percent for the middle school.",
       "m": "M1",
       "rules": [
        [
         "Association of categories",
         "the variables are associated when the conditional percents differ from group to group",
         ""
        ]
       ],
       "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
      },
      {
       "w": "$= 90$",
       "r": "Multiply $0.75$ by $120$.",
       "m": "A1"
      },
      {
       "k": "That is $12$ more than now, and $\\dfrac{90}{120}$ is three quarters."
      }
     ],
     "ans": "$90$ students"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f9",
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
    3,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "s4-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Predicting sales of a game",
   "stem": "A company sells a new game. The table shows the number sold each week, in hundreds.\n\n| Week ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| Sold ¦ $3$ ¦ $5$ ¦ $9$ ¦ $16$ ¦ $27$ ¦ $45$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For these data $r = 0.943$. An employee says, \"So a line is the right model.\" Explain why this is not enough.",
     "sol": [
      {
       "p": "$r$ measures closeness to a line, but it does not check the shape."
      },
      {
       "w": "A value of $r$ near $1$ can also come from a curve that always rises",
       "r": "Say what $r$ cannot show.",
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
       "w": "The residual plot should be checked for a pattern",
       "r": "Name the right tool.",
       "m": "R1",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "The weekly increases are $2$, $4$, $7$, $11$, $18$, which is not the steady growth of a line."
      }
     ],
     "ans": "$r$ does not test the shape; a residual plot does"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The line is $\\hat{y} = -10.8 + 8.09x$. Find the residuals for weeks $1$, $4$ and $6$ to $2$ decimal places, and say what they suggest.",
     "sol": [
      {
       "p": "Predict, subtract and read the signs in order."
      },
      {
       "w": "Week $1$: $3 - (-2.71) = 5.71$",
       "r": "Take actual minus predicted.",
       "m": "M1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         ""
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "Week $4$: $16 - 21.56 = -5.56$, week $6$: $45 - 37.74 = 7.26$",
       "r": "Do the same for the others.",
       "m": "A1"
      },
      {
       "w": "The signs are $+$, $-$, $+$, a curved pattern, so a line is not suitable",
       "r": "Read the pattern.",
       "m": "R1",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "f": "[[scatter 0 7 1 -8 8 2 | zero | dots 1,5.71 2,-0.38 3,-4.47 4,-5.56 5,-2.65 6,7.26 | xl Week | yl Residual (hundreds)]]",
       "c": "All six residuals show the curve."
      },
      {
       "k": "A negative number of games in week $1$ is another sign that the line is wrong."
      }
     ],
     "ans": "$5.71$, $-5.56$, $7.26$: a curved pattern, so not suitable"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find an exponential model with your calculator, with both values to $2$ decimal places.",
     "sol": [
      {
       "p": "The same lists work. Change the type of regression."
      },
      {
       "w": "CALC, REG, EXP, $ab^x$",
       "r": "Run the exponential regression.",
       "m": "M1",
       "rules": [
        [
         "Exponential model",
         "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
         ""
        ]
       ],
       "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
      },
      {
       "w": "$\\hat{y} = 1.73(1.73)^x$",
       "r": "Both values happen to round to $1.73$.",
       "m": "A1"
      },
      {
       "k": "For week $4$ it gives $15.5$, near the real value of $16$."
      }
     ],
     "ans": "$\\hat{y} = 1.73(1.73)^x$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "For all its games, the company uses predicted sales $= 4 + 0.9(\\text{reviews}) + 12(\\text{sale price})$, in hundreds a week. \"Sale price\" is $1$ if the game is reduced and $0$ if not. Interpret $12$, and find how many more reviews have the same effect as a reduced price.",
     "sol": [
      {
       "p": "Keep the number of reviews the same to interpret $12$. Then ask how many reviews add $12$."
      },
      {
       "w": "For games with the same number of reviews, a reduced price adds $12$ hundred to the predicted weekly sales",
       "r": "Interpret in context.",
       "m": "A1",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         "$b_2 = 12$"
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "w": "$0.9n = 12$",
       "r": "Let $n$ be the number of extra reviews.",
       "m": "M1"
      },
      {
       "w": "$n = 13.33$, so $14$ reviews",
       "r": "Round up to reach the full effect.",
       "m": "A1"
      },
      {
       "k": "$13$ reviews add $11.7$, just short of $12$, and $14$ add $12.6$."
      }
     ],
     "ans": "For the same reviews, a reduced price adds $1200$ games a week; $14$ more reviews"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    6,
    7
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "s4-b-s-m1",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A library records its $500$ visitors on one day.\n\n| ¦ Borrowed ¦ Did not borrow\n| Adult ¦ $135$ ¦ $165$\n| Child ¦ $140$ ¦ $60$\n\nWhich question has the answer $70\\%$?",
   "opts": [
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
     "t": "What percent of the borrowers were children?",
     "fb": "That is $\\dfrac{140}{275} = 50.9\\%$.",
     "ok": false,
     "y": "Turned the condition around."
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
    1
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Two bars of a segmented bar graph are split in exactly the same places. What does this say about the two variables?",
   "opts": [
    {
     "t": "The categories are all equally common.",
     "fb": "The parts inside a bar may still differ.",
     "ok": false,
     "y": "Compared inside a bar in place of between bars."
    },
    {
     "t": "The two groups have the same number of people.",
     "fb": "The bars show only percents.",
     "ok": false,
     "y": "Read bars as counts."
    },
    {
     "t": "There is no association between them in this sample.",
     "fb": "The group makes no difference to the percents.",
     "ok": true
    },
    {
     "t": "There is a perfect association between them.",
     "fb": "That would need very different bars.",
     "ok": false,
     "y": "Took \"exactly the same\" as a strong link."
    }
   ],
   "sol": [
    {
     "p": "Imagine that you are told the group of one person. Ask if your guess about the other variable changes."
    },
    {
     "w": "Same splits, same percents, so the group gives no information",
     "r": "Compare bar with bar.",
     "rules": [
      [
       "Association of categories",
       "the variables are associated when the conditional percents differ from group to group",
       ""
      ]
     ],
     "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
    },
    {
     "k": "For example, $30\\%$ and $70\\%$ in both bars: your guess for either group is the same."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "You are given a scatterplot of the number of pages and the price of $25$ books, and asked to describe the relationship. What do you do first?",
   "opts": [
    {
     "t": "Join the points in order",
     "fb": "A scatterplot is not a line graph.",
     "ok": false,
     "y": "Treated separate books as one path."
    },
    {
     "t": "Look at the overall pattern from left to right for its direction and form",
     "fb": "Start with the whole cloud of points.",
     "ok": true
    },
    {
     "t": "Find the mean price",
     "fb": "This uses one variable only.",
     "ok": false,
     "y": "Studied one variable in place of the relationship."
    },
    {
     "t": "Find the most expensive book",
     "fb": "One point is not the pattern.",
     "ok": false,
     "y": "Started with a single value."
    }
   ],
   "sol": [
    {
     "p": "A description moves from the big picture to the details: pattern first, unusual points after."
    },
    {
     "w": "Direction, form, strength, then unusual features",
     "r": "Go through the list in this order.",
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
     "k": "An outlier can be named only when you know the pattern that it leaves, so it cannot come first."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "For $20$ students, the correlation between height in centimeters and arm length in centimeters is $r = 0.88$. The heights are changed to inches by dividing by $2.54$. What is $r$ now?",
   "opts": [
    {
     "t": "$0.346$",
     "fb": "Only values with units are divided.",
     "ok": false,
     "y": "Divided $r$ by $2.54$."
    },
    {
     "t": "It cannot be found without the data.",
     "fb": "The change of units has no effect at all.",
     "ok": false,
     "y": "Did not use the properties of $r$."
    },
    {
     "t": "$2.24$",
     "fb": "$r$ can never be greater than $1$.",
     "ok": false,
     "y": "Multiplied $r$ by $2.54$."
    },
    {
     "t": "$0.88$",
     "fb": "$r$ does not depend on units.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Ask whether the picture changes when the numbers on one axis are replaced by other units."
    },
    {
     "w": "The points keep their places, so $r = 0.88$",
     "r": "Only the labels on the axis change.",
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
     "k": "$r$ is built from $z$-scores, and a person has the same $z$-score for height in both units."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A line that predicts the monthly water bill $y$, in baht, from the number of people $x$ in a home is $\\hat{y} = 85 + 62x$. Which statement is right?",
   "opts": [
    {
     "t": "Each extra person raises the predicted bill by $85$ baht.",
     "fb": "$85$ is the prediction for $0$ people.",
     "ok": false,
     "y": "Swapped slope and intercept."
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
     "t": "A home with $1$ person has a predicted bill of $62$ baht.",
     "fb": "It is $85 + 62 = 147$ baht.",
     "ok": false,
     "y": "Left out the intercept."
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
    5
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The table shows the mass of a crystal each day.\n\n| Day ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Mass (g) ¦ $5.0$ ¦ $6.1$ ¦ $7.1$ ¦ $8.0$ ¦ $9.1$\n\nWhich model fits best, and why?",
   "opts": [
    {
     "t": "Neither, because the differences are not all exactly $1$",
     "fb": "Real data vary a little.",
     "ok": false,
     "y": "Expected a perfect pattern."
    },
    {
     "t": "Exponential, because the ratios are all equal",
     "fb": "The ratios fall from $1.22$ to $1.14$.",
     "ok": false,
     "y": "Did not check the ratios."
    },
    {
     "t": "Exponential, because the mass always grows",
     "fb": "Lines can grow as well.",
     "ok": false,
     "y": "Thought that growth means exponential."
    },
    {
     "t": "Linear, because the mass grows by about $1$ g each day",
     "fb": "The differences are $1.1$, $1.0$, $0.9$, $1.1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Test both patterns: equal differences for a line, equal ratios for an exponential model."
    },
    {
     "w": "$1.1$, $1.0$, $0.9$, $1.1$",
     "r": "Subtract neighbors. They stay near $1$.",
     "rules": [
      [
       "Linear function",
       "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
       ""
      ]
     ],
     "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
    },
    {
     "w": "$1.22$, $1.16$, $1.13$, $1.14$",
     "r": "Divide neighbors. They get smaller.",
     "rules": [
      [
       "Exponential model",
       "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
       ""
      ]
     ],
     "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
    },
    {
     "k": "Starting at $5$ g and adding $1$ g a day gives $9$ g on day $5$, close to $9.1$ g."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "Predicted electric bill $= 150 + 9(\\text{fan hours}) + 32(\\text{cooling hours})$. Two homes have the same number of fan hours. How do you find the difference in their predicted bills most quickly?",
   "opts": [
    {
     "t": "Multiply $9$ by the difference in cooling hours",
     "fb": "$9$ belongs to the fan.",
     "ok": false,
     "y": "Used the wrong coefficient."
    },
    {
     "t": "Work out $150 + 9 + 32$",
     "fb": "This is the bill for $1$ hour of each.",
     "ok": false,
     "y": "Added the numbers of the model."
    },
    {
     "t": "Multiply $32$ by the difference in cooling hours",
     "fb": "The other parts are the same and cancel.",
     "ok": true
    },
    {
     "t": "Add $150$ to the difference in cooling hours",
     "fb": "The constant is the same for both homes.",
     "ok": false,
     "y": "Counted a part that cancels."
    }
   ],
   "sol": [
    {
     "p": "Write the two predictions under each other and cross out the parts that are equal."
    },
    {
     "w": "$32 \\times (\\text{difference in cooling hours})$",
     "r": "Only this part is left.",
     "rules": [
      [
       "Coefficient in multiple regression",
       "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
       "$b_2 = 32$"
      ]
     ],
     "y": "The other terms do not move, so only this one changes the total."
    },
    {
     "k": "With $10$ fan hours and $3$ or $5$ cooling hours the bills are $336$ and $400$ baht, and $32 \\times 2 = 64$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f1",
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
    1
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Choosing a language",
   "stem": "In a school, $90$ students in Grade 6 and $60$ students in Grade 11 choose a language class.\n\n| ¦ Chinese ¦ Japanese ¦ French\n| Grade 6 ¦ $45$ ¦ $27$ ¦ $18$\n| Grade 11 ¦ $18$ ¦ $27$ ¦ $15$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the percents that a segmented bar graph would show for each grade.",
     "sol": [
      {
       "p": "One bar for each grade. Divide the three counts by the size of the grade."
      },
      {
       "w": "Grade 6: $\\dfrac{45}{90} = 50\\%$, $\\dfrac{27}{90} = 30\\%$, $\\dfrac{18}{90} = 20\\%$",
       "r": "Use $90$ as the total.",
       "m": "A1",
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
       "w": "Grade 11: $\\dfrac{18}{60} = 30\\%$, $\\dfrac{27}{60} = 45\\%$, $\\dfrac{15}{60} = 25\\%$",
       "r": "Use $60$ as the total.",
       "m": "A1"
      },
      {
       "w": "[[segbar Chinese Japanese French | Grade_6 50 30 20 | Grade_11 30 45 25 | xl Percent]]",
       "r": "Draw the bars from these percents.",
       "m": "A1"
      },
      {
       "k": "Each list of three adds up to a full bar of $100\\%$."
      }
     ],
     "ans": "Grade 6: $50\\%$, $30\\%$, $20\\%$; Grade 11: $30\\%$, $45\\%$, $25\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A student says, \"Japanese is equally popular in both grades, because $27$ students choose it in each.\" Correct the statement.",
     "sol": [
      {
       "p": "The grades have $90$ and $60$ students, so equal counts are different percents."
      },
      {
       "w": "$30\\%$ of Grade 6 but $45\\%$ of Grade 11 choose Japanese",
       "r": "Use the percents from (a).",
       "m": "M1",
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
       "w": "Japanese is more popular in Grade 11",
       "r": "State the correct comparison.",
       "m": "A1"
      },
      {
       "k": "If Grade 6 liked it as much as Grade 11 does, $0.45 \\times 90 \\approx 41$ students would choose it, not $27$."
      }
     ],
     "ans": "Japanese is more popular in Grade 11: $45\\%$ compared with $30\\%$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Is there an association between grade and language in this school?",
     "sol": [
      {
       "p": "Look at the two bars once more: are the splits alike or not?"
      },
      {
       "w": "Yes, the percents for the languages change from Grade 6 to Grade 11",
       "r": "Give the reason.",
       "m": "A1",
       "rules": [
        [
         "Association of categories",
         "the variables are associated when the conditional percents differ from group to group",
         ""
        ]
       ],
       "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
      },
      {
       "k": "Chinese goes from the most popular language in Grade 6 to the second place in Grade 11."
      }
     ],
     "ans": "Yes, the percents differ between the grades"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f4",
   "type": "frq",
   "level": "Advanced",
   "title": "Chocolate and prizes",
   "stem": "For $12$ countries, a student finds $r = 0.79$ between the chocolate eaten per person and the number of science prizes per million people.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Interpret $r$ in context.",
     "sol": [
      {
       "p": "Turn the sign and the size into words about countries."
      },
      {
       "w": "A fairly strong, positive, linear relationship",
       "r": "Read the value.",
       "m": "A1"
      },
      {
       "w": "Countries that eat more chocolate per person tend to have more prizes per million people",
       "r": "Use both variables.",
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
       "k": "The value is well above $0$ but not close to $1$, so some countries lie far from the line."
      }
     ],
     "ans": "Fairly strong, positive, linear: more chocolate goes with more prizes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The student writes, \"Eating chocolate makes people better at science.\" Explain why this does not follow, with another variable that could explain the link.",
     "sol": [
      {
       "p": "Look for something that helps both chocolate sales and science."
      },
      {
       "w": "Correlation does not show causation",
       "r": "Name the problem.",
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
       "w": "Richer countries can buy more chocolate and also spend more on schools and research",
       "r": "Say how one variable affects both.",
       "m": "R1"
      },
      {
       "k": "The data describe whole countries, so they do not even say if the prize winners eat chocolate."
      }
     ],
     "ans": "Correlation is not causation; the wealth of a country may explain both"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "One country with much chocolate and very few prizes is removed. The points left lie closer to a rising line. How does $r$ change? Another student changes \"per million people\" to \"per $100\\,000$ people\". How does that change $r$?",
     "sol": [
      {
       "p": "Treat the two changes separately. One removes a point from the pattern, the other changes a unit."
      },
      {
       "w": "Removing the point makes $r$ larger, closer to $1$",
       "r": "The points left are closer to a rising line.",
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
       "w": "The new unit does not change $r$",
       "r": "Units have no effect.",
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
       "k": "Dividing every $y$-value by $10$ only gives the axis new numbers."
      }
     ],
     "ans": "$r$ moves closer to $1$; the change of unit has no effect"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Medicine in the blood",
   "stem": "A nurse measures the amount of a medicine in the blood each hour.\n\n| Hour ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Amount (mg) ¦ $50$ ¦ $41$ ¦ $33$ ¦ $27$ ¦ $22.5$ ¦ $18$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The residual plot is for the regression line. What does it show about the line?\n\n[[scatter 0 6 1 -4 4 1 | zero | dots 0,2.26 1,-0.41 2,-2.08 3,-1.75 4,0.08 5,1.9 | xl Hour | yl Residual (mg)]]",
     "sol": [
      {
       "p": "Go from left to right and ask if the residuals follow a shape."
      },
      {
       "w": "The residuals fall and then rise, like a U",
       "r": "Describe the shape.",
       "m": "A1"
      },
      {
       "w": "The line is not a suitable model",
       "r": "Draw the conclusion.",
       "m": "A1",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "The hourly drops are $9$, $8$, $6$, $4.5$ and $4.5$ mg, so the data flatten out while a line cannot."
      }
     ],
     "ans": "A curved pattern, so a line is not suitable"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find an exponential model with your calculator and predict the amount after $7$ hours. Give the amount to $1$ decimal place.",
     "sol": [
      {
       "p": "Use the exponential regression, then put $x = 7$ into the model with its full values."
      },
      {
       "w": "$49.9703\\ldots$ and $0.816183\\ldots$",
       "r": "Use CALC, REG, EXP, $ab^x$.",
       "m": "M1",
       "rules": [
        [
         "Exponential model",
         "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
         ""
        ]
       ],
       "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
      },
      {
       "w": "$\\hat{y} = 50.0(0.816)^x$",
       "r": "Round both to $3$ significant figures.",
       "m": "A1"
      },
      {
       "w": "$49.9703\\ldots \\times (0.816183\\ldots)^7 = 12.1$ $(12.0565\\ldots)$",
       "r": "Use $x = 7$.",
       "m": "A1"
      },
      {
       "k": "Two more steps from $18$ mg give $18 \\times 0.816^2 = 12.0$."
      }
     ],
     "ans": "$\\hat{y} = 50.0(0.816)^x$; about $12.1$ mg"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What percent of the medicine leaves the blood each hour, by the model?",
     "sol": [
      {
       "p": "The multiplier $0.816$ is the part that stays."
      },
      {
       "w": "$1 - 0.816 = 0.184$, so $18.4\\%$",
       "r": "Find the part that is lost.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$1 - r = 0.816$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "In the first hour, $\\dfrac{9}{50} = 18\\%$ left the blood."
      }
     ],
     "ans": "$18.4\\%$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Hotel rooms",
   "stem": "A travel website predicts the price of a hotel room in baht: predicted price $= 900 + 420(\\text{stars}) - 35(\\text{distance})$, with the distance to the beach in kilometers.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Hotel P has $4$ stars and is $6$ km from the beach. It costs $2550$ baht. Find its residual.",
     "sol": [
      {
       "p": "Find the predicted price, then compare it with the real one."
      },
      {
       "w": "$900 + 420(4) - 35(6) = 2370$",
       "r": "Put in the values.",
       "m": "M1",
       "rules": [
        [
         "Multiple regression model",
         "$\\hat{y} = a + b_1x_1 + b_2x_2$",
         "$x_1 = 4$, $x_2 = 6$"
        ]
       ],
       "y": "Each variable adds its own part to the prediction."
      },
      {
       "w": "$2550 - 2370 = 180$",
       "r": "Take actual minus predicted.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $2550$, predicted $2370$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "The room is more expensive than the model expects, which fits a residual above $0$."
      }
     ],
     "ans": "$180$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Interpret the coefficient $-35$ in context.",
     "sol": [
      {
       "p": "Move a hotel $1$ km farther from the beach and keep its stars."
      },
      {
       "w": "For hotels with the same number of stars, each extra kilometer from the beach",
       "r": "Name the change and what stays the same.",
       "m": "M1",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         "$b_2 = -35$"
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "w": "Lowers the predicted price by $35$ baht",
       "r": "Give the size and direction.",
       "m": "A1"
      },
      {
       "k": "Hotel P at $7$ km would have a predicted price of $2335$ baht, $35$ less than before."
      }
     ],
     "ans": "For the same stars, each extra kilometer lowers the predicted price by $35$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Hotel Q has $1$ star more than Hotel P but the same predicted price. How far is it from the beach?",
     "sol": [
      {
       "p": "The extra star adds $420$ baht. The extra distance must take away the same amount."
      },
      {
       "w": "$35d = 420$, so $d = 12$",
       "r": "Let $d$ be the extra distance in kilometers.",
       "m": "M1",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         ""
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "w": "$6 + 12 = 18$ km",
       "r": "Add the distance of Hotel P.",
       "m": "A1"
      },
      {
       "k": "For $5$ stars and $18$ km the model gives $900 + 2100 - 630 = 2370$ baht."
      }
     ],
     "ans": "$18$ km"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Help after school",
   "stem": "A school offers help after class. The table shows $280$ students, with their level and whether they come.\n\n| ¦ Comes ¦ Does not come ¦ Total\n| Beginner ¦ $63$ ¦ $27$ ¦ $90$\n| Middle ¦ $60$ ¦ $60$ ¦ $120$\n| Advanced ¦ $21$ ¦ $49$ ¦ $70$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percent of the students who come are beginners?",
     "sol": [
      {
       "p": "The group is \"students who come\", so add up that column first."
      },
      {
       "w": "$\\dfrac{63}{63 + 60 + 21} = \\dfrac{63}{144}$",
       "r": "Divide by the column total.",
       "m": "M1",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "$63$ out of $144$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "w": "$= 43.75\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "Beginners are the largest of the three numbers in the column, but less than half of $144$."
      }
     ],
     "ans": "$43.75\\%$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the percent that comes for each level, and sketch a segmented bar graph.",
     "sol": [
      {
       "p": "Now each level is a group and gets its own bar."
      },
      {
       "w": "$\\dfrac{63}{90} = 70\\%$, $\\dfrac{60}{120} = 50\\%$, $\\dfrac{21}{70} = 30\\%$",
       "r": "Divide by each row total.",
       "m": "M1",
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
       "w": "The parts that do not come are $30\\%$, $50\\%$ and $70\\%$",
       "r": "Fill up to $100\\%$.",
       "m": "A1"
      },
      {
       "w": "[[segbar Comes Does_not | Beginner 70 30 | Middle 50 50 | Advanced 30 70 | xl Percent]]",
       "r": "Draw one bar for each level.",
       "m": "A1"
      },
      {
       "k": "The table gives $\\dfrac{49}{70}$ for advanced students who do not come, which is $70\\%$ too."
      }
     ],
     "ans": "Beginner $70\\%$, middle $50\\%$, advanced $30\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe the association.",
     "sol": [
      {
       "p": "Follow the first part of the bars from beginner to advanced."
      },
      {
       "w": "The higher the level, the smaller the percent that comes",
       "r": "State the direction.",
       "m": "A1"
      },
      {
       "w": "It falls from $70\\%$ to $50\\%$ to $30\\%$",
       "r": "Support it with values.",
       "m": "A1",
       "rules": [
        [
         "Association of categories",
         "the variables are associated when the conditional percents differ from group to group",
         ""
        ]
       ],
       "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
      },
      {
       "k": "Each step up in level lowers the percent by the same $20$ points."
      }
     ],
     "ans": "Higher levels come less often: $70\\%$, $50\\%$, $30\\%$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A teacher finds that students who come have lower test scores than students who do not, and says, \"The help lowers scores.\" Give a better explanation.",
     "sol": [
      {
       "p": "Use part (c) to see who comes."
      },
      {
       "w": "Beginners come more often, and they had lower scores before the help",
       "r": "Name the other variable.",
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
       "w": "To judge the help, compare students of the same level, or assign the help at random",
       "r": "Suggest a fair comparison.",
       "m": "R1"
      },
      {
       "k": "A hospital works the same way: people inside are less healthy than people outside, but the hospital is not the reason."
      }
     ],
     "ans": "The level explains it: beginners come more and already have lower scores"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Bicycle stations",
   "stem": "A city records how many docks each bicycle station has, $x$, and how many bicycles are taken in an hour, $y$.\n\n| $x$ ¦ $6$ ¦ $10$ ¦ $12$ ¦ $15$ ¦ $18$ ¦ $20$\n| $y$ ¦ $9$ ¦ $14$ ¦ $17$ ¦ $24$ ¦ $29$ ¦ $31$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a scatterplot of the data.",
     "sol": [
      {
       "p": "The number of docks explains the number of bicycles taken, so it goes across."
      },
      {
       "w": "Plot $(6, 9)$, $(10, 14)$, $(12, 17)$, $(15, 24)$, $(18, 29)$, $(20, 31)$",
       "r": "One point for each station.",
       "m": "M1"
      },
      {
       "w": "[[scatter 0 24 4 0 40 10 | dots 6,9 10,14 12,17 15,24 18,29 20,31 | xl Number of docks | yl Bicycles in an hour]]",
       "r": "Label the axes.",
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
       "k": "Six columns in the table and six points on the graph."
      }
     ],
     "ans": "Six points rising from $(6, 9)$ to $(20, 31)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $r$ to $3$ decimal places and interpret it.",
     "sol": [
      {
       "p": "Let the calculator find $r$, then say what it means for stations."
      },
      {
       "w": "$r = 0.994$ $(0.994229\\ldots)$",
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
       "w": "Strong, positive and linear: stations with more docks tend to have more bicycles taken",
       "r": "Interpret in context.",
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
       "k": "Every station with more docks also has more bicycles taken, which supports a high positive value."
      }
     ],
     "ans": "$r = 0.994$: a strong, positive, linear relationship"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the regression line, with values to $3$ significant figures, and predict $y$ for a station with $14$ docks.",
     "sol": [
      {
       "p": "Read slope and intercept from the same screen, then use $x = 14$."
      },
      {
       "w": "$\\hat{y} = -1.85 + 1.67x$",
       "r": "Round the two values.",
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
       "w": "$-1.85 + 1.67(14)$",
       "r": "Put $x = 14$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$a = -1.85$, $b = 1.67$, $x = 14$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$= 21.5$ $(21.53)$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "It is between the values for $12$ and $15$ docks, $17$ and $24$."
      }
     ],
     "ans": "$\\hat{y} = -1.85 + 1.67x$; about $21.5$ bicycles"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The city plans to add $10$ docks to a quiet station and expects about $17$ more bicycles taken each hour. Where does $17$ come from, and why may it not happen?",
     "sol": [
      {
       "p": "Connect $17$ with the slope. Then ask if building docks causes people to ride."
      },
      {
       "w": "$1.67 \\times 10 = 16.7$",
       "r": "Use the slope for $10$ more docks.",
       "m": "M1",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$b = 1.67$"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "w": "The line describes the difference between stations, and it does not show that docks cause more riding",
       "r": "Separate association and cause.",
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
       "w": "Large stations were probably built in busy places, so the place may be the reason",
       "r": "Give another variable.",
       "m": "R1"
      },
      {
       "k": "In a quiet street, $10$ empty docks would not bring any new riders."
      }
     ],
     "ans": "$17 \\approx 1.67 \\times 10$; the stations were not chosen at random, so a busy place may be the real reason"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "s4-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Visitors to a new website",
   "stem": "A new website counts its visitors in thousands each month.\n\n| Month ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| Visitors ¦ $20$ ¦ $26$ ¦ $35$ ¦ $45$ ¦ $60$ ¦ $79$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The regression line is $\\hat{y} = 3.47 + 11.6x$. Find the residual for month $3$ to $2$ decimal places and interpret it.",
     "sol": [
      {
       "p": "Predict month $3$ with the line and compare with the table."
      },
      {
       "w": "$35 - (3.47 + 11.6(3)) = 35 - 38.27 = -3.27$",
       "r": "Take actual minus predicted.",
       "m": "M1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $35$, predicted $38.27$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "There were $3.27$ thousand fewer visitors than the line predicts",
       "r": "Read the sign and the units.",
       "m": "A1"
      },
      {
       "k": "The line lies above the point in month $3$, which agrees with a negative residual."
      }
     ],
     "ans": "$-3.27$: $3.27$ thousand fewer visitors than predicted"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "All six residuals are $4.93$, $-0.67$, $-3.27$, $-4.87$, $-1.47$, $5.93$. Plot them and say if the line is suitable.",
     "sol": [
      {
       "p": "Put the months across and the residuals up, with a line at $0$."
      },
      {
       "w": "[[scatter 0 7 1 -6 6 2 | zero | dots 1,4.93 2,-0.67 3,-3.27 4,-4.87 5,-1.47 6,5.93 | xl Month | yl Residual (thousand)]]",
       "r": "Plot the six points.",
       "m": "M1"
      },
      {
       "w": "They form a U shape, so the line is not suitable",
       "r": "Read the pattern.",
       "m": "A1",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "The monthly increases $6$, $9$, $10$, $15$, $19$ keep growing, as a curve that bends upward does."
      }
     ],
     "ans": "A U shape, so the line is not suitable"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find an exponential model, with both values to $3$ significant figures, and use the rounded model to predict month $8$. Is this prediction reliable?",
     "sol": [
      {
       "p": "Use the exponential regression. Then compare month $8$ with the months in the data."
      },
      {
       "w": "$\\hat{y} = 15.1(1.32)^x$",
       "r": "Use CALC, REG, EXP, $ab^x$.",
       "m": "A1",
       "rules": [
        [
         "Exponential model",
         "$\\hat{y} = ab^x$: start at $a$, then multiply by $b$ for each step of $1$",
         ""
        ]
       ],
       "y": "A curve that grows by the same percent each step has a constant multiplier in place of a constant difference."
      },
      {
       "w": "$15.1(1.32)^8 = 139$ $(139.17\\ldots)$",
       "r": "Put $x = 8$ into the model.",
       "m": "A1"
      },
      {
       "w": "Not fully, because month $8$ is outside the data, and growth may slow down",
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
       "k": "Two more steps from month $6$: $79 \\times 1.32^2 = 138$."
      }
     ],
     "ans": "$\\hat{y} = 15.1(1.32)^x$; about $139$ thousand, but outside the data"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Another model for many websites is predicted visitors $= 2 + 0.6(\\text{articles}) + 8(\\text{app})$, in thousands, where \"app\" is $1$ if the site has an app and $0$ if not. Interpret the coefficient of \"app\".",
     "sol": [
      {
       "p": "Compare two sites with the same number of articles, one with an app and one without."
      },
      {
       "w": "For websites with the same number of articles",
       "r": "Keep the other variable the same.",
       "m": "M1",
       "rules": [
        [
         "Coefficient in multiple regression",
         "the predicted change in $y$ for an increase of $1$ in that variable, with the others kept the same",
         "$b_2 = 8$"
        ]
       ],
       "y": "The other terms do not move, so only this one changes the total."
      },
      {
       "w": "A site with an app has $8$ thousand more predicted visitors",
       "r": "Give the difference with its units.",
       "m": "A1"
      },
      {
       "k": "With $50$ articles, the predictions are $40$ and $32$ thousand visitors."
      }
     ],
     "ans": "For the same number of articles, an app goes with $8$ thousand more predicted visitors"
    }
   ],
   "marks": 9,
   "pages": [
    5,
    6,
    7
   ],
   "calc": true
  }
 ]
};
