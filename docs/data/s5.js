window.UNITS=window.UNITS||{};
window.UNITS.s5={
 "id": "s5",
 "no": 5,
 "title": "Understanding Probability",
 "pages": [
  {
   "n": 1,
   "title": "Probability as a long-run proportion",
   "skills": "5.1",
   "topic": "What probability means",
   "uses": [],
   "goal": "Interpret a probability as a long-run proportion, and estimate one from many trials.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The probability of rain on a day in October is $0.4$ in a town. What does this mean?",
     "opts": [
      {
       "t": "It rains for $40\\%$ of each day.",
       "fb": "The event is \"rain on a day\".",
       "ok": false,
       "y": "Read the probability as a part of the day."
      },
      {
       "t": "It will not rain tomorrow, because $0.4$ is less than $0.5$.",
       "fb": "Rain is still possible.",
       "ok": false,
       "y": "Turned a probability into a yes or no."
      },
      {
       "t": "It rains on exactly $4$ of the next $10$ October days.",
       "fb": "Short runs can differ.",
       "ok": false,
       "y": "Took the long run for a promise about $10$ days."
      },
      {
       "t": "Over many, many October days, about $40\\%$ have rain.",
       "fb": "Probability speaks about the long run.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of a very large number of October days and not of one day."
      },
      {
       "w": "Proportion of days with rain: close to $0.4$",
       "r": "Say what settles down in the long run.",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "In $1000$ such days you would expect about $400$ days with rain, but hardly ever exactly $400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A fair coin has landed on heads $6$ times in a row. What is the probability of tails on the next toss?",
     "opts": [
      {
       "t": "$0.5$",
       "fb": "The coin has no memory.",
       "ok": true
      },
      {
       "t": "$0$, because this coin always lands on heads",
       "fb": "The question says that the coin is fair.",
       "ok": false,
       "y": "Ignored that the coin is fair."
      },
      {
       "t": "Less than $0.5$, because heads is on a streak",
       "fb": "The streak has no effect on the next toss.",
       "ok": false,
       "y": "Thought that a streak continues."
      },
      {
       "t": "More than $0.5$, because tails is due",
       "fb": "Earlier results do not change the coin.",
       "ok": false,
       "y": "Expected the coin to balance the results soon."
      }
     ],
     "sol": [
      {
       "p": "Ask what could tell the coin about its earlier results."
      },
      {
       "w": "Each toss is independent of the ones before",
       "r": "The probability stays the same.",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "In the long run the $6$ extra heads do not disappear. After $10\\,000$ tosses they are just a tiny part."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to estimate the probability that a paper cup lands on its side when it is dropped. What do you do?",
     "opts": [
      {
       "t": "Drop it many times and count how often it lands on its side",
       "fb": "The proportion in many trials is a good estimate.",
       "ok": true
      },
      {
       "t": "Ask people what they think",
       "fb": "Opinions are not results.",
       "ok": false,
       "y": "Asked for guesses in place of data."
      },
      {
       "t": "Use $\\dfrac13$, because it can land on its side, its top or its bottom",
       "fb": "The three results are not equally likely.",
       "ok": false,
       "y": "Took three outcomes as equally likely."
      },
      {
       "t": "Drop it once",
       "fb": "One trial gives only yes or no.",
       "ok": false,
       "y": "Used a single trial."
      }
     ],
     "sol": [
      {
       "p": "The shape of a cup gives no equally likely outcomes, so counting outcomes does not work. Use data."
      },
      {
       "w": "$\\dfrac{\\text{times on its side}}{\\text{all drops}}$",
       "r": "Find the proportion in many drops.",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "For a fair die, both methods work: count the $6$ faces, or roll many times."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "[[scatter 0 500 100 0.3 0.8 0.1 | dots 10,0.7 20,0.55 40,0.63 60,0.6 100,0.55 150,0.58 200,0.56 250,0.57 300,0.565 350,0.56 400,0.562 450,0.56 500,0.561 | xl Number of tosses | yl Proportion landing up]]\n\nA thumbtack is tossed $500$ times. The graph shows the proportion of \"point up\" after some of the tosses. What is the best estimate of the probability of \"point up\"?",
     "opts": [
      {
       "t": "$0.5$",
       "fb": "Two outcomes need not be equally likely.",
       "ok": false,
       "y": "Assumed that two outcomes have equal chances."
      },
      {
       "t": "$0.6$, the middle of the highest and lowest points",
       "fb": "Early points jump and should not count as much.",
       "ok": false,
       "y": "Averaged the extremes."
      },
      {
       "t": "About $0.56$",
       "fb": "The proportion settles near this value.",
       "ok": true
      },
      {
       "t": "$0.7$",
       "fb": "This is the result after only $10$ tosses.",
       "ok": false,
       "y": "Used the first value."
      }
     ],
     "sol": [
      {
       "p": "Look at the right side of the graph, where many tosses are behind each point."
      },
      {
       "w": "After $300$ tosses, all points are close to $0.56$",
       "r": "Read the level where the points settle.",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "The last value, $0.561$, is based on all $500$ tosses, so it is the most reliable single point."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A website shows an advertisement $20\\,000$ times. People click on it $340$ times. About how many clicks do you expect in the next $50\\,000$ times?",
     "opts": [
      {
       "t": "$8500$",
       "fb": "Check the decimal places of $0.017$.",
       "ok": false,
       "y": "Used $0.17$ as the probability."
      },
      {
       "t": "$340$",
       "fb": "The number of clicks grows with the number of times.",
       "ok": false,
       "y": "Kept the count and not the proportion."
      },
      {
       "t": "$850$",
       "fb": "The estimated probability is $0.017$.",
       "ok": true
      },
      {
       "t": "$30\\,340$",
       "fb": "The extra times are not all clicks.",
       "ok": false,
       "y": "Added the difference of the two totals."
      }
     ],
     "sol": [
      {
       "p": "Estimate the probability first, then use it for the new number of trials."
      },
      {
       "w": "$\\dfrac{340}{20\\,000} = 0.017$",
       "r": "Find the proportion of clicks.",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "$0.017 \\times 50\\,000 = 850$",
       "r": "Multiply by the new number."
      },
      {
       "k": "$50\\,000$ is $2.5$ times $20\\,000$, and $2.5 \\times 340 = 850$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Basket of balls",
     "stem": "A machine throws a ball at a basket. It scores in $184$ of $250$ throws.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Estimate the probability that it scores.",
       "sol": [
        {
         "p": "Use the proportion in the $250$ throws."
        },
        {
         "w": "$\\dfrac{184}{250} = 0.736$",
         "r": "Divide the scores by the throws.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "k": "It misses $66$ times, and $\\dfrac{66}{250} = 0.264$."
        }
       ],
       "ans": "$0.736$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Interpret this value in context.",
       "sol": [
        {
         "p": "Say what happens in the long run, and what the number is a proportion of."
        },
        {
         "w": "Over many, many throws",
         "r": "Say that it is about the long run.",
         "m": "A1"
        },
        {
         "w": "The machine scores in about $73.6\\%$ of them",
         "r": "Give the proportion in context.",
         "m": "A1",
         "rules": [
          [
           "Long-run proportion",
           "a probability is the proportion of times an event happens over many, many trials",
           ""
          ]
         ],
         "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
        },
        {
         "k": "The sentence does not say anything certain about the next single throw."
        }
       ],
       "ans": "Over many, many throws, the machine scores about $73.6\\%$ of the time"
      }
     ],
     "marks": 3
    },
    {
     "id": "s5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two students, one coin",
     "stem": "Pim tosses a coin $20$ times and gets $13$ heads. Oat tosses the same coin $2000$ times and gets $1012$ heads.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the proportion of heads for each of them.",
       "sol": [
        {
         "p": "Divide the heads by the number of tosses."
        },
        {
         "w": "Pim: $\\dfrac{13}{20} = 0.65$",
         "r": "Use Pim's results.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "Oat: $\\dfrac{1012}{2000} = 0.506$",
         "r": "Use Oat's results.",
         "m": "A1"
        },
        {
         "k": "Half of the tosses would be $10$ and $1000$ heads."
        }
       ],
       "ans": "$0.65$ and $0.506$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Pim says that the coin is not fair. Use Oat's result to reply.",
       "sol": [
        {
         "p": "Compare how many tosses are behind each proportion."
        },
        {
         "w": "Oat's proportion is close to $0.5$ and comes from many more tosses",
         "r": "Compare the evidence.",
         "m": "R1"
        },
        {
         "w": "With only $20$ tosses, a proportion such as $0.65$ can happen by chance with a fair coin",
         "r": "Explain Pim's result.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "$13$ heads are only $3$ more than the $10$ that you expect."
        }
       ],
       "ans": "Many tosses give about $0.5$; $20$ tosses can easily give $0.65$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Oat has $12$ heads more than $1000$. Pim has $3$ more than $10$. Why is Oat's result still closer to a fair coin?",
       "sol": [
        {
         "p": "Compare differences with the number of tosses."
        },
        {
         "w": "$\\dfrac{12}{2000} = 0.006$ and $\\dfrac{3}{20} = 0.15$",
         "r": "Change the differences to proportions.",
         "m": "A1"
        },
        {
         "w": "The proportion counts, not the number of extra heads",
         "r": "Say what gets closer to $0.5$.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "These are the distances from $0.5$: $0.506 - 0.5$ and $0.65 - 0.5$."
        }
       ],
       "ans": "As proportions, the differences are $0.006$ and $0.15$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A claim about seeds",
     "stem": "A packet says, \"$90\\%$ of these seeds grow.\" A gardener plants $400$ seeds, and $332$ grow.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Estimate the probability that a seed grows, and compare it with the claim.",
       "sol": [
        {
         "p": "Find the proportion for the $400$ seeds."
        },
        {
         "w": "$\\dfrac{332}{400} = 0.83$",
         "r": "Divide the top by the bottom.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "It is less than $0.90$",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "k": "$90\\%$ of $400$ would be $360$ seeds, $28$ more than the gardener got."
        }
       ],
       "ans": "$0.83$, less than $0.90$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In $500$ simulated trials with $400$ seeds and a probability of $0.90$, no trial had $332$ or fewer. What does this suggest?",
       "sol": [
        {
         "p": "The simulation shows what would happen if the claim were true."
        },
        {
         "w": "If the claim were true, such a low result would hardly ever happen",
         "r": "Read the simulation.",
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
         "w": "So there is convincing evidence that fewer than $90\\%$ of the seeds grow for this gardener",
         "r": "Conclude.",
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
         "k": "$0$ of $500$ trials is less than $5\\%$."
        }
       ],
       "ans": "Convincing evidence that the probability is lower than $0.90$ here"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Give another reason for the low number, apart from bad seeds.",
       "sol": [
        {
         "p": "Think about what a seed needs."
        },
        {
         "w": "The soil may have been too dry",
         "r": "Name another condition.",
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
         "k": "The company may have tested the seeds with perfect water and warmth."
        }
       ],
       "ans": "For example, the soil was too dry"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "What the law does not say",
     "stem": "A spinner has a probability of $0.25$ for red. After $80$ spins, red has come $28$ times.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the proportion of red so far, and the number of reds that you expect in $80$ spins.",
       "sol": [
        {
         "p": "Compare the real count with the count that the probability gives."
        },
        {
         "w": "$\\dfrac{28}{80} = 0.35$",
         "r": "Find the proportion.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "$0.25 \\times 80 = 20$",
         "r": "Find the expected number.",
         "m": "A1"
        },
        {
         "k": "There are $8$ reds more than expected."
        }
       ],
       "ans": "$0.35$; $20$ reds expected"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The spinner is spun $920$ more times, and red comes $230$ times, exactly as expected. Find the new proportion of red for all $1000$ spins. What happened to the $8$ extra reds?",
       "sol": [
        {
         "p": "Add up all the reds and all the spins."
        },
        {
         "w": "$\\dfrac{28 + 230}{1000} = 0.258$",
         "r": "Find the proportion for all spins.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "The $8$ extra reds are still there: $258$ and not $250$",
         "r": "Compare the counts.",
         "m": "A1"
        },
        {
         "w": "Among $1000$ spins they change the proportion by only $0.008$",
         "r": "Compare the proportions.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "$\\dfrac{8}{80} = 0.1$ at first, and $\\dfrac{8}{1000} = 0.008$ now."
        }
       ],
       "ans": "$0.258$; the extra reds stay but matter less and less"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A player says, \"Red came too often, so now I bet against red.\" Is this a good idea?",
       "sol": [
        {
         "p": "Ask what the first $80$ spins do to the next spin."
        },
        {
         "w": "No, the probability of red is still $0.25$ on each spin",
         "r": "State the probability.",
         "m": "A1"
        },
        {
         "w": "The proportion gets closer to $0.25$ because of many new spins, not because red comes less often",
         "r": "Explain.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "In part (b), red came at its usual rate of $\\dfrac{230}{920} = 0.25$, and the proportion still fell."
        }
       ],
       "ans": "No, the spins do not make up for earlier results"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Sample spaces and basic rules",
   "skills": "5.2",
   "topic": "Rules",
   "uses": [
    1
   ],
   "goal": "List a sample space, find probabilities of equally likely outcomes, and use the complement rule and the addition rule for mutually exclusive events.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two events are mutually exclusive. What does this mean?",
     "opts": [
      {
       "t": "One does not affect the other.",
       "fb": "This describes independent events.",
       "ok": false,
       "y": "Mixed it up with independence."
      },
      {
       "t": "They have the same probability.",
       "fb": "Their probabilities can differ.",
       "ok": false,
       "y": "Read \"exclusive\" as \"equal\"."
      },
      {
       "t": "They cannot happen at the same time.",
       "fb": "They have no outcome in common.",
       "ok": true
      },
      {
       "t": "One of them must happen.",
       "fb": "There can be other outcomes.",
       "ok": false,
       "y": "Mixed it up with events that cover everything."
      }
     ],
     "sol": [
      {
       "p": "\"Exclusive\" means that one excludes the other."
      },
      {
       "w": "If one happens, the other cannot",
       "r": "Say it in plain words.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "On one roll of a die, \"$2$\" and \"odd\" are mutually exclusive, and \"$4$\" belongs to neither."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Two fair coins are tossed. What is the probability of one head and one tail?",
     "opts": [
      {
       "t": "$1$",
       "fb": "Both coins can show the same side.",
       "ok": false,
       "y": "Expected the coins to differ."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "The three results are not equally likely.",
       "ok": false,
       "y": "Used \"two heads\", \"two tails\" and \"one of each\" as equally likely."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Two of the four outcomes, HT and TH.",
       "ok": true
      },
      {
       "t": "$\\dfrac14$",
       "fb": "Both orders count.",
       "ok": false,
       "y": "Counted HT but not TH."
      }
     ],
     "sol": [
      {
       "p": "Write the result of each coin, first and second, so that all outcomes are equally likely."
      },
      {
       "w": "HH, HT, TH, TT",
       "r": "List the sample space."
      },
      {
       "w": "$\\dfrac24 = \\dfrac12$",
       "r": "Count the outcomes with one head.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The other outcomes, HH and TT, have the other half."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A box has red, blue, green and white pens. $P(\\text{red}) = 0.2$, $P(\\text{blue}) = 0.35$ and $P(\\text{green}) = 0.3$. What is the fastest way to find the probability that a pen is not white?",
     "opts": [
      {
       "t": "Find how many pens there are",
       "fb": "The probabilities are enough.",
       "ok": false,
       "y": "Looked for counts that are not needed."
      },
      {
       "t": "Add the three given probabilities",
       "fb": "\"Not white\" means red, blue or green.",
       "ok": true
      },
      {
       "t": "Multiply the three probabilities",
       "fb": "One pen cannot have three colors.",
       "ok": false,
       "y": "Used the rule for \"and\"."
      },
      {
       "t": "Subtract the three probabilities from $1$",
       "fb": "This gives $P(\\text{white})$.",
       "ok": false,
       "y": "Found the opposite event."
      }
     ],
     "sol": [
      {
       "p": "Turn \"not white\" into the colors that remain. One pen has one color, so these events do not overlap."
      },
      {
       "w": "$0.2 + 0.35 + 0.3 = 0.85$",
       "r": "Add the probabilities.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "$P(\\text{white}) = 1 - 0.85 = 0.15$, so all four add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student finds $P(A) = 0.7$ and $P(B) = 0.5$ for two events of the same experiment. What must be true?",
     "opts": [
      {
       "t": "There is a mistake, because the sum is $1.2$.",
       "fb": "Events that overlap may have such a sum.",
       "ok": false,
       "y": "Expected all probabilities to add to $1$."
      },
      {
       "t": "$P(A \\text{ or } B) = 1.2$.",
       "fb": "No probability is greater than $1$.",
       "ok": false,
       "y": "Used the rule without the condition."
      },
      {
       "t": "$A$ and $B$ are mutually exclusive.",
       "fb": "Then $P(A \\text{ or } B)$ would be $1.2$.",
       "ok": false,
       "y": "Added without checking the total."
      },
      {
       "t": "$A$ and $B$ can happen together.",
       "fb": "The sum is more than $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Suppose the events had no overlap, and see what follows."
      },
      {
       "w": "$0.7 + 0.5 = 1.2 > 1$",
       "r": "Without an overlap this would be a probability.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "This is impossible, so they overlap",
       "r": "Draw the conclusion."
      },
      {
       "k": "The overlap must be at least $0.2$, since $1.2 - 1 = 0.2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Two fair dice are rolled. What is the probability that the sum is $9$ or more?",
     "opts": [
      {
       "t": "$\\dfrac{4}{11}$",
       "fb": "The $11$ sums are not equally likely.",
       "ok": false,
       "y": "Counted the sums $9, 10, 11, 12$ among $11$ possible sums."
      },
      {
       "t": "$\\dfrac16$",
       "fb": "Include the sum $9$.",
       "ok": false,
       "y": "Used \"more than $9$\"."
      },
      {
       "t": "$\\dfrac19$",
       "fb": "This is only the sum $9$.",
       "ok": false,
       "y": "Found the probability of exactly $9$."
      },
      {
       "t": "$\\dfrac{5}{18}$",
       "fb": "$10$ of the $36$ outcomes.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "There are $6 \\times 6 = 36$ equally likely pairs. Count the pairs for each sum from $9$ to $12$."
      },
      {
       "w": "$4 + 3 + 2 + 1 = 10$",
       "r": "Sum $9$: $4$ pairs, $10$: $3$, $11$: $2$, $12$: $1$."
      },
      {
       "w": "$\\dfrac{10}{36} = \\dfrac{5}{18}$",
       "r": "Divide by all the pairs.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The sums $2$ to $5$ also have $1 + 2 + 3 + 4 = 10$ pairs, because the sums are symmetric around $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Tickets in a box",
     "stem": "A box has $25$ tickets with the numbers $1$ to $25$. One ticket is drawn.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the number is a multiple of $4$.",
       "sol": [
        {
         "p": "List the multiples of $4$ up to $25$ and divide by all tickets."
        },
        {
         "w": "$4, 8, 12, 16, 20, 24$: $6$ tickets",
         "r": "List the outcomes that count.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{6}{25} = 0.24$",
         "r": "Divide by $25$.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "Every fourth number is a multiple of $4$, so a value close to $0.25$ is right."
        }
       ],
       "ans": "$0.24$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the probability that it is not a multiple of $4$.",
       "sol": [
        {
         "p": "This is the opposite of the event in part (a)."
        },
        {
         "w": "$1 - 0.24 = 0.76$",
         "r": "Subtract from $1$.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "k": "$19$ tickets are left, and $\\dfrac{19}{25} = 0.76$."
        }
       ],
       "ans": "$0.76$"
      }
     ],
     "marks": 3
    },
    {
     "id": "s5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Color of a car",
     "stem": "The table shows the probability of each color for a car that passes a school.\n\n| Color ¦ White ¦ Black ¦ Gray ¦ Red ¦ Other\n| Probability ¦ $0.34$ ¦ $0.22$ ¦ $0.19$ ¦ $k$ ¦ $0.15$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "Every car has exactly one of these colors, so the five probabilities add to $1$."
        },
        {
         "w": "$0.34 + 0.22 + 0.19 + k + 0.15 = 1$",
         "r": "Set the sum equal to $1$.",
         "m": "M1",
         "rules": [
          [
           "Probability distribution",
           "every probability is from $0$ to $1$, and all of them add to $1$",
           ""
          ]
         ],
         "y": "Exactly one of the listed values happens each time, so the chances share out the whole."
        },
        {
         "w": "$k = 0.10$",
         "r": "Subtract $0.90$ from $1$.",
         "m": "A1"
        },
        {
         "k": "All five values lie between $0$ and $1$, as probabilities must."
        }
       ],
       "ans": "$k = 0.10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a car is black or red.",
       "sol": [
        {
         "p": "One car cannot have both colors, so simply add."
        },
        {
         "w": "$0.22 + 0.10$",
         "r": "Add the two probabilities.",
         "m": "M1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "$= 0.32$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The other three colors have $0.34 + 0.19 + 0.15 = 0.68$."
        }
       ],
       "ans": "$0.32$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$400$ cars pass. How many of them do you expect to be gray?",
       "sol": [
        {
         "p": "Take the long-run proportion of $400$."
        },
        {
         "w": "$0.19 \\times 400 = 76$",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Long-run proportion",
           "a probability is the proportion of times an event happens over many, many trials",
           ""
          ]
         ],
         "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
        },
        {
         "k": "One fifth of $400$ is $80$, a little more."
        }
       ],
       "ans": "$76$ cars"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two spinners",
     "stem": "Spinner 1 has the equal parts $1$, $2$, $3$. Spinner 2 has the equal parts $1$, $2$, $3$, $4$. Both are spun and the two numbers are added.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show all the sums in a table.",
       "sol": [
        {
         "p": "Use one row for each number of Spinner 1 and one column for each number of Spinner 2."
        },
        {
         "w": "$3 \\times 4 = 12$ outcomes, all equally likely",
         "r": "Count the cells first.",
         "m": "M1"
        },
        {
         "f": "| $+$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| $3$ ¦ $4$ ¦ $5$ ¦ $6$ ¦ $7$",
         "c": ""
        },
        {
         "w": "The sums go from $2$ to $7$",
         "r": "Fill in the cells.",
         "m": "A1"
        },
        {
         "k": "Each step to the right or down makes the sum $1$ greater."
        }
       ],
       "ans": "A table with $12$ sums from $2$ to $7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that the sum is $5$.",
       "sol": [
        {
         "p": "Count the cells with $5$ among the $12$."
        },
        {
         "w": "$3$ cells: $1 + 4$, $2 + 3$, $3 + 2$",
         "r": "Count the outcomes.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3}{12} = 0.25$",
         "r": "Divide the top by the bottom.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "The three cells lie on a diagonal of the table."
        }
       ],
       "ans": "$0.25$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that the sum is at least $3$.",
       "sol": [
        {
         "p": "Only one outcome is left out, so use the opposite event."
        },
        {
         "w": "$1 - P(\\text{sum is } 2) = 1 - \\dfrac{1}{12}$",
         "r": "Only $1 + 1$ gives $2$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= \\dfrac{11}{12}$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "Counting directly gives $11$ of the $12$ cells."
        }
       ],
       "ans": "$\\dfrac{11}{12}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "An unfair die",
     "stem": "A die is made so that each even number is twice as likely as each odd number.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the probability of each number.",
       "sol": [
        {
         "p": "Use one letter for the smallest probability and write the others with it. The total must be $1$."
        },
        {
         "w": "Odd: $p$, even: $2p$",
         "r": "Let $p$ be the probability of each odd number.",
         "m": "M1"
        },
        {
         "w": "$3p + 3(2p) = 1$, so $9p = 1$",
         "r": "There are three odd and three even numbers.",
         "m": "M1",
         "rules": [
          [
           "Probability distribution",
           "every probability is from $0$ to $1$, and all of them add to $1$",
           ""
          ]
         ],
         "y": "Exactly one of the listed values happens each time, so the chances share out the whole."
        },
        {
         "w": "$p = \\dfrac19$, so each odd number has $\\dfrac19$ and each even number $\\dfrac29$",
         "r": "Solve for $p$.",
         "m": "A1"
        },
        {
         "k": "$3 \\times \\dfrac19 + 3 \\times \\dfrac29 = \\dfrac39 + \\dfrac69$, which is the whole."
        }
       ],
       "ans": "Odd numbers $\\dfrac19$, even numbers $\\dfrac29$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of a number greater than $3$.",
       "sol": [
        {
         "p": "The numbers are $4$, $5$ and $6$. They are not equally likely, so add their probabilities."
        },
        {
         "w": "$\\dfrac29 + \\dfrac19 + \\dfrac29$",
         "r": "Use the values from (a).",
         "m": "M1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "$= \\dfrac59$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "k": "For a fair die it would be $\\dfrac12$. Two of the three numbers are even here, so a larger value makes sense."
        }
       ],
       "ans": "$\\dfrac59$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In a game you win with an even number. Your friend wins with a number of $4$ or less. Who has the better chance?",
       "sol": [
        {
         "p": "Find both probabilities with the values for this die."
        },
        {
         "w": "You: $3 \\times \\dfrac29 = \\dfrac69$",
         "r": "Add the three even numbers.",
         "m": "A1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "Friend: $\\dfrac19 + \\dfrac29 + \\dfrac19 + \\dfrac29 = \\dfrac69$, so the chances are equal",
         "r": "Add $1$, $2$, $3$ and $4$.",
         "m": "A1"
        },
        {
         "k": "With a fair die, the friend would be ahead with $\\dfrac46$ to $\\dfrac36$."
        }
       ],
       "ans": "Equal chances, $\\dfrac23$ each"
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
   "title": "Venn diagrams and the general addition rule",
   "skills": "5.3",
   "topic": "Rules",
   "uses": [
    2
   ],
   "goal": "Use a Venn diagram, a two-way table and the general addition rule for events that overlap.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does the general addition rule subtract $P(A \\text{ and } B)$?",
     "opts": [
      {
       "t": "The overlap is counted twice when $P(A)$ and $P(B)$ are added.",
       "fb": "Once in each circle.",
       "ok": true
      },
      {
       "t": "The overlap is always $0$.",
       "fb": "Then nothing would need to be subtracted.",
       "ok": false,
       "y": "Mixed it up with mutually exclusive events."
      },
      {
       "t": "The answer must be smaller than $P(A)$.",
       "fb": "$P(A \\text{ or } B)$ is never smaller than $P(A)$.",
       "ok": false,
       "y": "Mixed up \"or\" and \"and\"."
      },
      {
       "t": "The overlap does not belong to \"$A$ or $B$\".",
       "fb": "It does belong; it must be counted once.",
       "ok": false,
       "y": "Read \"or\" as \"one but not both\"."
      }
     ],
     "sol": [
      {
       "p": "Shade the first circle, then the second. Look at the part that is shaded two times."
      },
      {
       "w": "$P(A) + P(B)$ counts the middle part two times",
       "r": "The overlap is part of both circles.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "f": "[[venn $A$ $B$ | once | twice | once | none]]",
       "c": "Each word says how often a region is counted in the sum."
      },
      {
       "k": "With $10$ people in each circle and $4$ in both, there are $16$ different people, not $20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a class of $30$ students, $18$ play a sport, $12$ play an instrument and $7$ do both. How many play a sport only?",
     "opts": [
      {
       "t": "$11$",
       "fb": "Take the $7$ who do both away from the $18$.",
       "ok": true
      },
      {
       "t": "$18$",
       "fb": "Some of these also play an instrument.",
       "ok": false,
       "y": "Used the whole circle."
      },
      {
       "t": "$5$",
       "fb": "These play an instrument only.",
       "ok": false,
       "y": "Found the other region."
      },
      {
       "t": "$6$",
       "fb": "Those who do both must be subtracted, not all $12$.",
       "ok": false,
       "y": "Subtracted the whole second group."
      }
     ],
     "sol": [
      {
       "p": "Put the overlap into the diagram first. Then work outward."
      },
      {
       "w": "$18 - 7 = 11$",
       "r": "Remove the overlap from the sport circle.",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "f": "[[venn Sport Music | 11 | 7 | 5 | 7]]",
       "c": "Fill in the other regions in the same way."
      },
      {
       "k": "The regions add to $11 + 7 + 5 + 7 = 30$ students."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(A) = 0.55$, $P(B) = 0.3$ and $P(A \\text{ or } B) = 0.7$. How do you find $P(A \\text{ and } B)$?",
     "opts": [
      {
       "t": "Subtract $0.3$ from $0.55$",
       "fb": "This has no meaning for the overlap.",
       "ok": false,
       "y": "Subtracted one circle from the other."
      },
      {
       "t": "Put the three values into the general addition rule and solve",
       "fb": "Only one value is unknown.",
       "ok": true
      },
      {
       "t": "Multiply $0.55$ by $0.3$",
       "fb": "This needs independent events.",
       "ok": false,
       "y": "Assumed independence."
      },
      {
       "t": "Subtract $0.7$ from $1$",
       "fb": "This gives the region outside both circles.",
       "ok": false,
       "y": "Found \"neither\"."
      }
     ],
     "sol": [
      {
       "p": "Look for one equation that contains all three given values and the unknown one."
      },
      {
       "w": "$0.7 = 0.55 + 0.3 - P(A \\text{ and } B)$",
       "r": "Write the rule with the given values.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$P(A \\text{ and } B) = 0.85 - 0.7 = 0.15$",
       "r": "Solve for the overlap."
      },
      {
       "k": "The regions are $0.4$, $0.15$, $0.15$ and $0.3$, which add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "[[venn Tea Coffee | 0.25 | 0 | 0.6 | 0.15]]\n\nThe diagram shows the probability that a guest orders tea or coffee at breakfast. What can you say?",
     "opts": [
      {
       "t": "$60\\%$ of the guests do not order tea.",
       "fb": "It is $0.6 + 0.15 = 75\\%$.",
       "ok": false,
       "y": "Forgot those who order neither."
      },
      {
       "t": "\"Tea\" and \"coffee\" are mutually exclusive for these guests.",
       "fb": "Nobody orders both.",
       "ok": true
      },
      {
       "t": "A guest who orders tea is likely to order coffee too.",
       "fb": "The overlap is empty.",
       "ok": false,
       "y": "Read two circles as \"both\"."
      },
      {
       "t": "Every guest orders tea or coffee.",
       "fb": "$15\\%$ order neither.",
       "ok": false,
       "y": "Missed the region outside."
      }
     ],
     "sol": [
      {
       "p": "Read the four regions one at a time, beginning with the overlap."
      },
      {
       "w": "$P(\\text{tea and coffee}) = 0$",
       "r": "Read the overlap.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "$P(\\text{tea or coffee}) = 0.25 + 0.6 = 0.85$, and $1 - 0.85 = 0.15$ order neither."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The table shows $80$ films in a list.\n\n| ¦ Long ¦ Short ¦ Total\n| Comedy ¦ $9$ ¦ $23$ ¦ $32$\n| Drama ¦ $27$ ¦ $21$ ¦ $48$\n| Total ¦ $36$ ¦ $44$ ¦ $80$\n\nOne film is chosen at random. What is the probability that it is long or a comedy?",
     "opts": [
      {
       "t": "$0.7375$",
       "fb": "$59$ of the $80$ films.",
       "ok": true
      },
      {
       "t": "$0.85$",
       "fb": "Nine films are counted twice.",
       "ok": false,
       "y": "Added the two totals without subtracting the overlap."
      },
      {
       "t": "$0.45$",
       "fb": "These are all the long films.",
       "ok": false,
       "y": "Used only one of the two events."
      },
      {
       "t": "$0.1125$",
       "fb": "These films are long comedies.",
       "ok": false,
       "y": "Found \"and\" in place of \"or\"."
      }
     ],
     "sol": [
      {
       "p": "\"Or\" includes long films, comedies and long comedies, each film once."
      },
      {
       "w": "$\\dfrac{36}{80} + \\dfrac{32}{80} - \\dfrac{9}{80} = \\dfrac{59}{80} = 0.7375$",
       "r": "Add the totals and subtract the overlap.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "k": "The only films left out are short dramas, and $1 - \\dfrac{21}{80} = \\dfrac{59}{80}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two languages",
     "stem": "In a group of $50$ travelers, $32$ speak English, $21$ speak Chinese and $11$ speak both.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Draw a Venn diagram.",
       "sol": [
        {
         "p": "Begin with those who speak both languages, and work outward."
        },
        {
         "w": "English only: $32 - 11 = 21$, Chinese only: $21 - 11 = 10$",
         "r": "Remove the overlap from each circle.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "Neither: $50 - (21 + 11 + 10) = 8$",
         "r": "Subtract the three regions from the total.",
         "m": "A1"
        },
        {
         "w": "[[venn English Chinese | 21 | 11 | 10 | 8]]",
         "r": "Write each number into its region.",
         "m": "A1"
        },
        {
         "k": "All four regions together have $50$ travelers, and the English circle has $21 + 11 = 32$."
        }
       ],
       "ans": "Regions $21$, $11$, $10$ and $8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One traveler is chosen at random. Find the probability that this person speaks at least one of the two languages.",
       "sol": [
        {
         "p": "\"At least one\" means everything inside the circles."
        },
        {
         "w": "$\\dfrac{21 + 11 + 10}{50} = \\dfrac{42}{50}$",
         "r": "Add the three regions.",
         "m": "M1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$= 0.84$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "By the opposite event: $1 - \\dfrac{8}{50} = 0.84$."
        }
       ],
       "ans": "$0.84$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Streaming services",
     "stem": "In a city, $58\\%$ of the homes have Service A, $37\\%$ have Service B and $22\\%$ have both.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a home chosen at random has at least one of them.",
       "sol": [
        {
         "p": "The events overlap, so use the general rule."
        },
        {
         "w": "$0.58 + 0.37 - 0.22$",
         "r": "Put the values into the rule.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           "$0.58$, $0.37$ and $0.22$"
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "$= 0.73$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[venn $A$ $B$ | 0.36 | 0.22 | 0.15 | 0.27]]",
         "c": "The diagram shows the four regions."
        },
        {
         "k": "The three regions inside the circles add to $0.36 + 0.22 + 0.15 = 0.73$."
        }
       ],
       "ans": "$0.73$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a home has exactly one of the two services.",
       "sol": [
        {
         "p": "\"Exactly one\" leaves out the overlap."
        },
        {
         "w": "$(0.58 - 0.22) + (0.37 - 0.22)$",
         "r": "Add the two outer parts of the circles.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$= 0.36 + 0.15 = 0.51$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "From part (a): $0.73 - 0.22 = 0.51$."
        }
       ],
       "ans": "$0.51$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Are \"has A\" and \"has B\" mutually exclusive? Explain.",
       "sol": [
        {
         "p": "Look at the overlap."
        },
        {
         "w": "No, because $P(A \\text{ and } B) = 0.22$ is not $0$",
         "r": "Use the given value.",
         "m": "R1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "k": "If they were, the answer to (a) would be $0.95$."
        }
       ],
       "ans": "No, $22\\%$ of the homes have both"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Bags at an airport",
     "stem": "An airport checks $200$ bags.\n\n| ¦ Too heavy ¦ Not too heavy ¦ Total\n| Late ¦ $6$ ¦ $18$ ¦ $24$\n| On time ¦ $34$ ¦ $142$ ¦ $176$\n| Total ¦ $40$ ¦ $160$ ¦ $200$\n\nOne bag is chosen at random.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that it is late or too heavy.",
       "sol": [
        {
         "p": "Use the two totals and take away the bags that are in both."
        },
        {
         "w": "$\\dfrac{24 + 40 - 6}{200} = \\dfrac{58}{200}$",
         "r": "Count each bag once.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           ""
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "$= 0.29$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "The bags with no problem are $142$ of $200$, which is $0.71$."
        }
       ],
       "ans": "$0.29$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw a Venn diagram with \"Late\" and \"Heavy\".",
       "sol": [
        {
         "p": "Each cell of the table is one region of the diagram."
        },
        {
         "w": "Both: $6$, late only: $18$, heavy only: $34$, neither: $142$",
         "r": "Match cells and regions.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "[[venn Late Heavy | 18 | 6 | 34 | 142]]",
         "r": "Write in the numbers.",
         "m": "A1"
        },
        {
         "k": "The circles have $18 + 6 = 24$ and $6 + 34 = 40$ bags, the totals of the table."
        }
       ],
       "ans": "Regions $18$, $6$, $34$ and $142$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What does the table show more easily than the diagram?",
       "sol": [
        {
         "p": "Compare what you can read without any calculation."
        },
        {
         "w": "The totals for each event, such as $176$ bags on time",
         "r": "Name something from the margins.",
         "m": "R1",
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
         "k": "In the diagram you would have to add $34 + 142$ to find the bags on time."
        }
       ],
       "ans": "The totals, for example $176$ on time"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Limits for the overlap",
     "stem": "For a visitor to a park, $P(\\text{map}) = 0.6$ and $P(\\text{hat}) = 0.7$, where the events are \"carries a map\" and \"wears a hat\".",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why the events cannot be mutually exclusive.",
       "sol": [
        {
         "p": "Suppose that they are, and look at the sum."
        },
        {
         "w": "Without an overlap, $P(\\text{map or hat}) = 0.6 + 0.7 = 1.3$",
         "r": "Use the rule for events with no overlap.",
         "m": "M1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "A probability cannot be greater than $1$",
         "r": "Find the contradiction.",
         "m": "R1"
        },
        {
         "k": "Of $10$ visitors, $6$ have maps and $7$ have hats, so some must have both."
        }
       ],
       "ans": "The sum would be $1.3$, more than $1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the smallest and the largest possible value of $P(\\text{map and hat})$.",
       "sol": [
        {
         "p": "The overlap is smallest when the circles cover everything, and largest when the smaller one lies inside the larger one."
        },
        {
         "w": "$0.6 + 0.7 - P(\\text{map and hat}) \\le 1$",
         "r": "\"Map or hat\" is at most $1$.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           ""
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "Smallest: $0.3$",
         "r": "Solve for the overlap.",
         "m": "A1"
        },
        {
         "w": "Largest: $0.6$",
         "r": "All visitors with a map also wear a hat.",
         "m": "A1"
        },
        {
         "k": "With the overlap $0.6$, \"map or hat\" is $0.6 + 0.7 - 0.6 = 0.7$, just the hats."
        }
       ],
       "ans": "From $0.3$ to $0.6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In fact $15\\%$ of the visitors have neither. Find $P(\\text{map and hat})$.",
       "sol": [
        {
         "p": "\"Neither\" is the opposite of \"map or hat\"."
        },
        {
         "w": "$P(\\text{map or hat}) = 1 - 0.15 = 0.85$",
         "r": "Use the opposite event.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$0.6 + 0.7 - 0.85 = 0.45$",
         "r": "Solve the rule for the overlap.",
         "m": "A1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           ""
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "k": "$0.45$ lies between the limits $0.3$ and $0.6$."
        }
       ],
       "ans": "$0.45$"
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
   "title": "Conditional probability",
   "skills": "5.4",
   "topic": "Conditions",
   "uses": [],
   "goal": "Find conditional probabilities from a table, a Venn diagram or the rule.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does $P(\\text{late} \\mid \\text{rain})$ mean for a bus?",
     "opts": [
      {
       "t": "The probability that it rains and the bus is late",
       "fb": "This is a joint probability.",
       "ok": false,
       "y": "Read the bar as \"and\"."
      },
      {
       "t": "The probability that it rains if the bus is late",
       "fb": "The two events are swapped.",
       "ok": false,
       "y": "Read the bar in the wrong direction."
      },
      {
       "t": "The probability that the bus is late, divided by the probability of rain",
       "fb": "The bar is not a division sign.",
       "ok": false,
       "y": "Read the bar as a fraction."
      },
      {
       "t": "The probability that the bus is late if it rains",
       "fb": "The condition comes after the bar.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the bar as \"given that\". What stands after it is already known."
      },
      {
       "w": "Known: rain. Wanted: late",
       "r": "Look only at days with rain.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "If it rains on $50$ days and the bus is late on $20$ of them, the value is $\\dfrac{20}{50} = 0.4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box has $12$ chocolates: $5$ with nuts and $7$ without. Of the $5$ with nuts, $2$ are dark. Of the $7$ without, $4$ are dark. A chocolate is dark. What is the probability that it has nuts?",
     "opts": [
      {
       "t": "$\\dfrac{5}{12}$",
       "fb": "The new information was not used.",
       "ok": false,
       "y": "Ignored that the chocolate is dark."
      },
      {
       "t": "$\\dfrac25$",
       "fb": "This is the probability of dark if it has nuts.",
       "ok": false,
       "y": "Turned the condition around."
      },
      {
       "t": "$\\dfrac16$",
       "fb": "This is the probability of dark and nuts.",
       "ok": false,
       "y": "Divided by all $12$ chocolates."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "$2$ of the $6$ dark ones.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "It is known that the chocolate is dark. Count only the dark ones."
      },
      {
       "w": "Dark: $2 + 4 = 6$",
       "r": "Find the size of the new group."
      },
      {
       "w": "$\\dfrac26 = \\dfrac13$",
       "r": "Count those with nuts among them.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "The other $4$ dark ones have no nuts, and $\\dfrac46$ and $\\dfrac26$ make the whole."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\text{ and } B) = 0.1$. You need $P(A \\mid B)$. What goes into the denominator?",
     "opts": [
      {
       "t": "$P(B) = 0.4$",
       "fb": "$B$ is the condition.",
       "ok": true
      },
      {
       "t": "$P(A) = 0.5$",
       "fb": "This would give $P(B \\mid A)$.",
       "ok": false,
       "y": "Divided by the probability of the wrong event."
      },
      {
       "t": "$1$",
       "fb": "The whole has become smaller.",
       "ok": false,
       "y": "Used the whole sample space."
      },
      {
       "t": "$P(A \\text{ or } B) = 0.8$",
       "fb": "Only $B$ is known to have happened.",
       "ok": false,
       "y": "Used both circles as the new whole."
      }
     ],
     "sol": [
      {
       "p": "The event after the bar becomes the new whole."
      },
      {
       "w": "$P(A \\mid B) = \\dfrac{0.1}{0.4} = 0.25$",
       "r": "Divide the overlap by $P(B)$.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         "overlap $0.1$, $P(B) = 0.4$"
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "A quarter of the circle for $B$ lies inside $A$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For a test, $P(\\text{pass} \\mid \\text{went to class}) = 0.9$ and $P(\\text{pass} \\mid \\text{did not go}) = 0.5$. What is the best conclusion?",
     "opts": [
      {
       "t": "$90\\%$ of all students passed.",
       "fb": "This is true only for those who went to class.",
       "ok": false,
       "y": "Left out the condition."
      },
      {
       "t": "Going to class causes students to pass.",
       "fb": "The students chose for themselves.",
       "ok": false,
       "y": "Took an association as a cause."
      },
      {
       "t": "Students who went to class were more likely to pass.",
       "fb": "$0.9$ is greater than $0.5$.",
       "ok": true
      },
      {
       "t": "$90\\%$ of the students who passed went to class.",
       "fb": "This turns the condition around.",
       "ok": false,
       "y": "Read $P(\\text{pass} \\mid \\text{class})$ as $P(\\text{class} \\mid \\text{pass})$."
      }
     ],
     "sol": [
      {
       "p": "Say each value in words, starting with \"Of the students who...\"."
      },
      {
       "w": "Of those who went, $90\\%$ passed. Of those who did not, $50\\%$ passed",
       "r": "Compare two groups.",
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
       "k": "With $20$ who went and $80$ who did not, $18$ and $40$ passed. Then only $\\dfrac{18}{58}$ of those who passed went to class."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "[[venn Gym Pool | 48 | 24 | 16 | 32]]\n\nThe diagram shows how many of $120$ hotel guests used the gym and the pool. A guest used the pool. What is the probability that this guest also used the gym?",
     "opts": [
      {
       "t": "$1.5$",
       "fb": "A probability cannot be more than $1$.",
       "ok": false,
       "y": "Divided by the $16$ guests who used only the pool."
      },
      {
       "t": "$0.333$",
       "fb": "This is the probability of the pool for a guest who used the gym.",
       "ok": false,
       "y": "Divided by the $72$ gym guests."
      },
      {
       "t": "$0.2$",
       "fb": "This is the probability of both for any guest.",
       "ok": false,
       "y": "Divided by all $120$ guests."
      },
      {
       "t": "$0.6$",
       "fb": "$24$ of the $40$ pool guests.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Take the whole circle \"Pool\" as the new total."
      },
      {
       "w": "$24 + 16 = 40$",
       "r": "Count all the pool guests.",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "$\\dfrac{24}{40} = 0.6$",
       "r": "Count the gym guests among them.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "More of the pool circle lies inside the gym circle than outside, so a value above $0.5$ is right."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Books in a store",
     "stem": "A store has these $90$ books.\n\n| ¦ New ¦ Used ¦ Total\n| Fiction ¦ $30$ ¦ $24$ ¦ $54$\n| Other ¦ $15$ ¦ $21$ ¦ $36$\n| Total ¦ $45$ ¦ $45$ ¦ $90$\n\nA book is chosen at random. Give rounded answers to $3$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $P(\\text{fiction})$.",
       "sol": [
        {
         "p": "No condition is given, so use all $90$ books."
        },
        {
         "w": "$\\dfrac{54}{90} = 0.6$",
         "r": "Divide the row total by the grand total.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "$36$ books are not fiction, and $\\dfrac{36}{90} = 0.4$."
        }
       ],
       "ans": "$0.6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(\\text{fiction} \\mid \\text{used})$.",
       "sol": [
        {
         "p": "The book is known to be used, so only the \"Used\" column counts."
        },
        {
         "w": "$\\dfrac{24}{45}$",
         "r": "Use the total of the column.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.533$ $(0.53333\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Half of $45$ is $22.5$, so $24$ books are a little more than half."
        }
       ],
       "ans": "$0.533$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $P(\\text{used} \\mid \\text{fiction})$.",
       "sol": [
        {
         "p": "Now the row \"Fiction\" is the new whole."
        },
        {
         "w": "$\\dfrac{24}{54}$",
         "r": "Use the total of the row.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.444$ $(0.44444\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "The same $24$ books are divided by a larger group than in (b), so the value is smaller."
        }
       ],
       "ans": "$0.444$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Umbrellas",
     "stem": "On a day in the rainy season, the probability of rain is $0.6$. The probability that it rains and Nok has an umbrella is $0.45$. The probability that Nok has an umbrella is $0.5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that Nok has an umbrella on a day with rain.",
       "sol": [
        {
         "p": "\"On a day with rain\" is the condition, so divide by $P(\\text{rain})$."
        },
        {
         "w": "$\\dfrac{0.45}{0.6}$",
         "r": "Divide the joint probability by the probability of the condition.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           "both $0.45$, rain $0.6$"
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.75$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$0.75$ of $0.6$ is $0.45$ again."
        }
       ],
       "ans": "$0.75$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Nok has an umbrella today. Find the probability that it rains.",
       "sol": [
        {
         "p": "Now the umbrella is known, so the denominator changes."
        },
        {
         "w": "$\\dfrac{0.45}{0.5}$",
         "r": "Divide by $P(\\text{umbrella})$.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           "both $0.45$, umbrella $0.5$"
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.9$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Nok has an umbrella without rain on only $0.5 - 0.45 = 0.05$ of the days."
        }
       ],
       "ans": "$0.9$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that it rains and Nok has no umbrella.",
       "sol": [
        {
         "p": "Split the rainy days into those with and those without an umbrella."
        },
        {
         "w": "$0.6 - 0.45$",
         "r": "Take the days with an umbrella away.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$= 0.15$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[venn Rain Umbrella | 0.15 | 0.45 | 0.05 | 0.35]]",
         "c": "The value is the part of \"Rain\" outside the overlap."
        },
        {
         "k": "Without an umbrella on rainy days: $0.25 \\times 0.6 = 0.15$."
        }
       ],
       "ans": "$0.15$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Who won the prize?",
     "stem": "A shop gives $150$ customers a card. The table shows who won something.\n\n| ¦ Won ¦ Did not win ¦ Total\n| Member ¦ $21$ ¦ $49$ ¦ $70$\n| Not a member ¦ $8$ ¦ $72$ ¦ $80$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a member won.",
       "sol": [
        {
         "p": "\"A member\" is the condition."
        },
        {
         "w": "$\\dfrac{21}{70}$",
         "r": "Use the row for members.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.3$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "$0.7$ of the members did not win, and $\\dfrac{49}{70} = 0.7$."
        }
       ],
       "ans": "$0.3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A customer won. Find the probability that this person is a member, to $3$ significant figures.",
       "sol": [
        {
         "p": "\"Won\" is now the condition. The total of its column is not in the table, so find it first."
        },
        {
         "w": "$21 + 8 = 29$",
         "r": "Add the column.",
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
         "w": "$\\dfrac{21}{29} = 0.724$ $(0.724137\\ldots)$",
         "r": "Divide the members who won by all who won.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "k": "Members are less than half of the customers but about three quarters of those who won."
        }
       ],
       "ans": "$0.724$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Were members more likely to win than other customers? Use probabilities.",
       "sol": [
        {
         "p": "Compare the same event under two conditions."
        },
        {
         "w": "$P(\\text{won} \\mid \\text{not a member}) = \\dfrac{8}{80} = 0.1$",
         "r": "Find the second probability.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "Yes, $0.3$ is $3$ times $0.1$",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "k": "At the rate of the others, only $7$ of the $70$ members would have won."
        }
       ],
       "ans": "Yes: $0.3$ compared with $0.1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "From two conditions",
     "stem": "For the workers of a company, $P(\\text{car}) = 0.4$, $P(\\text{lives far} \\mid \\text{car}) = 0.7$ and $P(\\text{car} \\mid \\text{lives far}) = 0.8$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(\\text{car and lives far})$.",
       "sol": [
        {
         "p": "One condition comes with the probability of its event. Use this pair."
        },
        {
         "w": "$0.4 \\times 0.7$",
         "r": "Take $70\\%$ of the workers with a car.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           ""
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$= 0.28$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Of $100$ workers, $40$ have a car, and $28$ of these live far away."
        }
       ],
       "ans": "$0.28$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(\\text{lives far})$.",
       "sol": [
        {
         "p": "Use the other condition with the joint probability from (a)."
        },
        {
         "w": "$0.8 = \\dfrac{0.28}{P(\\text{lives far})}$",
         "r": "Write the rule for the second condition.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$P(\\text{lives far}) = \\dfrac{0.28}{0.8} = 0.35$",
         "r": "Solve for $P(\\text{lives far})$.",
         "m": "A1"
        },
        {
         "k": "$80\\%$ of $35$ workers is $28$ workers."
        }
       ],
       "ans": "$0.35$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that a worker without a car lives far away, to $4$ decimal places.",
       "sol": [
        {
         "p": "Find how many live far without a car, then divide by those without a car."
        },
        {
         "w": "$0.35 - 0.28 = 0.07$",
         "r": "Take away the workers with a car.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$\\dfrac{0.07}{1 - 0.4}$",
         "r": "The condition is \"no car\".",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.1167$ $(0.116666\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Workers without a car live far away much less often than workers with a car, $0.1167$ to $0.7$."
        }
       ],
       "ans": "$0.1167$"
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
   "title": "Independent events",
   "skills": "5.5",
   "topic": "Conditions",
   "uses": [
    4
   ],
   "goal": "Decide if two events are independent, and use the multiplication rule for independent events.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Events $A$ and $B$ are independent. Which statement is true?",
     "opts": [
      {
       "t": "$P(A \\mid B) = P(A)$",
       "fb": "Knowing $B$ does not change the chance of $A$.",
       "ok": true
      },
      {
       "t": "$P(A \\text{ and } B) = 0$",
       "fb": "This describes mutually exclusive events.",
       "ok": false,
       "y": "Mixed up two different ideas."
      },
      {
       "t": "$P(A) = P(B)$",
       "fb": "Independent events can have different probabilities.",
       "ok": false,
       "y": "Read \"independent\" as \"equal\"."
      },
      {
       "t": "$P(A \\text{ or } B) = P(A) + P(B)$",
       "fb": "This also describes mutually exclusive events.",
       "ok": false,
       "y": "Used the rule for events with no overlap."
      }
     ],
     "sol": [
      {
       "p": "\"Independent\" means that one event gives no information about the other. Say this with a condition."
      },
      {
       "w": "The chance of $A$ is the same with and without $B$",
       "r": "Compare the two chances.",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "k": "Two coins: the second lands on heads with probability $0.5$, whatever the first one shows."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$P(A) = 0.3$, $P(B) = 0.6$, and the events are mutually exclusive. Are they independent?",
     "opts": [
      {
       "t": "Yes, because they have nothing in common.",
       "fb": "This is why they are not independent.",
       "ok": false,
       "y": "Read \"nothing in common\" as \"no effect\"."
      },
      {
       "t": "Yes, because $0.3 + 0.6$ is less than $1$.",
       "fb": "The sum does not decide this.",
       "ok": false,
       "y": "Used a test that does not exist."
      },
      {
       "t": "It cannot be decided without the joint probability.",
       "fb": "The joint probability is $0$.",
       "ok": false,
       "y": "Did not use the meaning of mutually exclusive."
      },
      {
       "t": "No. If $B$ happens, $A$ cannot happen, so $P(A \\mid B) = 0$.",
       "fb": "Knowing $B$ changes the chance of $A$ from $0.3$ to $0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Use the information: they never happen together. Ask what you know about $A$ once $B$ has happened."
      },
      {
       "w": "$P(A \\mid B) = 0$, but $P(A) = 0.3$",
       "r": "Compare the two values.",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "k": "For independent events the overlap would be $0.3 \\times 0.6 = 0.18$, not $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(\\text{plays chess}) = 0.2$, $P(\\text{wears glasses}) = 0.35$ and $P(\\text{both}) = 0.07$. How do you test if the events are independent?",
     "opts": [
      {
       "t": "Compare $0.2$ with $0.35$",
       "fb": "The two probabilities need not be equal.",
       "ok": false,
       "y": "Read \"independent\" as \"equal\"."
      },
      {
       "t": "Compare $0.2 \\times 0.35$ with $0.07$",
       "fb": "For independent events they are equal.",
       "ok": true
      },
      {
       "t": "Check if $0.07$ is $0$",
       "fb": "This tests for mutually exclusive events.",
       "ok": false,
       "y": "Used the test for another property."
      },
      {
       "t": "Compare $0.2 + 0.35$ with $0.07$",
       "fb": "Adding is for \"or\".",
       "ok": false,
       "y": "Used the wrong operation."
      }
     ],
     "sol": [
      {
       "p": "Independent events have a special product. See if the given joint probability fits."
      },
      {
       "w": "$0.2 \\times 0.35 = 0.07$",
       "r": "The product is equal to $P(\\text{both})$, so the events are independent.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "$\\dfrac{0.07}{0.35} = 0.2$: chess players are as common among people with glasses as among all."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a school, $P(\\text{takes the bus}) = 0.4$ and $P(\\text{takes the bus} \\mid \\text{Grade 6}) = 0.7$. What do you conclude?",
     "opts": [
      {
       "t": "They are independent, because both probabilities are less than $1$.",
       "fb": "All probabilities are at most $1$.",
       "ok": false,
       "y": "Used a fact that is always true."
      },
      {
       "t": "\"Takes the bus\" and \"Grade 6\" are not independent.",
       "fb": "The grade changes the probability.",
       "ok": true
      },
      {
       "t": "$28\\%$ of the students are in Grade 6 and take the bus.",
       "fb": "$P(\\text{Grade 6})$ is needed for this.",
       "ok": false,
       "y": "Multiplied two numbers that do not belong together."
      },
      {
       "t": "$70\\%$ of the students on the bus are in Grade 6.",
       "fb": "This turns the condition around.",
       "ok": false,
       "y": "Swapped the event and the condition."
      }
     ],
     "sol": [
      {
       "p": "Compare the probability with and without the condition."
      },
      {
       "w": "$0.7 \\ne 0.4$",
       "r": "Knowing the grade changes the chance.",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "k": "If the events were independent, $40\\%$ of the Grade 6 students would take the bus."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A machine makes screws. Each screw is faulty with probability $0.02$, independently of the others. What is the probability that a box of $30$ screws has no faulty one, to $4$ decimal places?",
     "opts": [
      {
       "t": "$0.5455$",
       "fb": "$0.98^{30}$.",
       "ok": true
      },
      {
       "t": "$0.9800$",
       "fb": "This is for one screw.",
       "ok": false,
       "y": "Used only one screw."
      },
      {
       "t": "$0.4000$",
       "fb": "$30 \\times 0.02 = 0.6$ is the expected number of faulty screws.",
       "ok": false,
       "y": "Subtracted the expected number from $1$."
      },
      {
       "t": "$0.4545$",
       "fb": "This is the probability of at least one faulty screw.",
       "ok": false,
       "y": "Found the opposite event."
      }
     ],
     "sol": [
      {
       "p": "All $30$ screws must be good. Multiply the probability of a good screw $30$ times."
      },
      {
       "w": "$1 - 0.02 = 0.98$",
       "r": "Find the probability of a good screw.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$0.98^{30} = 0.5455$ $(0.545484\\ldots)$",
       "r": "Multiply for $30$ independent screws.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "The expected number of faulty screws is only $0.6$, so a box without any should be quite common."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two alarms",
     "stem": "Kai sets two alarms. Each one works with probability $0.95$, independently of the other.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both alarms work.",
       "sol": [
        {
         "p": "\"Both\" means the first and the second. They are independent, so multiply."
        },
        {
         "w": "$0.95 \\times 0.95$",
         "r": "Multiply the two probabilities.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$= 0.9025$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The value is smaller than $0.95$, because two things must go right."
        }
       ],
       "ans": "$0.9025$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that at least one alarm works.",
       "sol": [
        {
         "p": "The opposite is that both fail."
        },
        {
         "w": "$1 - 0.05 \\times 0.05$",
         "r": "Each alarm fails with probability $0.05$.",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.9975$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Both work, or exactly one works: $0.9025 + 2(0.95)(0.05) = 0.9975$."
        }
       ],
       "ans": "$0.9975$"
      }
     ],
     "marks": 4
    },
    {
     "id": "s5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Is it independent?",
     "stem": "The table shows $200$ people in a gym.\n\n| ¦ Under $40$ ¦ $40$ or older ¦ Total\n| Uses the sauna ¦ $42$ ¦ $28$ ¦ $70$\n| Does not ¦ $78$ ¦ $52$ ¦ $130$\n| Total ¦ $120$ ¦ $80$ ¦ $200$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Test if \"uses the sauna\" and \"under $40$\" are independent.",
       "sol": [
        {
         "p": "Compare the chance of using the sauna for everyone with the chance for people under $40$."
        },
        {
         "w": "$P(\\text{sauna}) = \\dfrac{70}{200} = 0.35$",
         "r": "Use all $200$ people.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$P(\\text{sauna} \\mid \\text{under } 40) = \\dfrac{42}{120} = 0.35$",
         "r": "Use only those under $40$.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "The values are equal, so the events are independent",
         "r": "Compare.",
         "m": "A1",
         "rules": [
          [
           "Test for independence",
           "$P(A \\mid B) = P(A)$",
           ""
          ]
         ],
         "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
        },
        {
         "k": "For people of $40$ or older it is also $\\dfrac{28}{80} = 0.35$."
        }
       ],
       "ans": "Independent, since both values are $0.35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Check your answer with the multiplication rule.",
       "sol": [
        {
         "p": "Compare the product of the two probabilities with the joint probability from the table."
        },
        {
         "w": "$0.35 \\times \\dfrac{120}{200} = 0.21$",
         "r": "Multiply $P(\\text{sauna})$ by $P(\\text{under } 40)$.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$\\dfrac{42}{200} = 0.21$, the same value",
         "r": "Read the joint probability.",
         "m": "A1"
        },
        {
         "k": "Both ways use the same four numbers, $42$, $70$, $120$ and $200$."
        }
       ],
       "ans": "$0.21 = 0.21$, so they are independent"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What would a segmented bar graph of these data look like?",
       "sol": [
        {
         "p": "Use the percents for the two age groups."
        },
        {
         "w": "Both bars would be cut at $35\\%$",
         "r": "Equal percents give equal bars.",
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
         "f": "[[segbar Sauna No_sauna | Under_40 35 65 | 40_or_older 35 65 | xl Percent]]",
         "c": "The bars show no association."
        },
        {
         "k": "Independent events and \"no association\" describe the same situation."
        }
       ],
       "ans": "Two bars with the same split, $35\\%$ and $65\\%$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Three penalty shots",
     "stem": "A handball player scores a penalty shot with probability $0.8$. The shots are independent.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the player scores three times in a row.",
       "sol": [
        {
         "p": "Three independent scores: multiply three times."
        },
        {
         "w": "$0.8^3$",
         "r": "Multiply the probabilities.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$= 0.512$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each shot keeps $80\\%$ of the cases: $0.8$, $0.64$, $0.512$."
        }
       ],
       "ans": "$0.512$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of at least one miss in three shots.",
       "sol": [
        {
         "p": "\"At least one miss\" is the opposite of \"no miss\"."
        },
        {
         "w": "$1 - 0.512$",
         "r": "Use part (a).",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.488$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "A miss is not likely in one shot, but almost as likely as not in three."
        }
       ],
       "ans": "$0.488$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The player missed the first two shots. A fan says, \"The third shot will surely go in.\" Is this right? What did you assume?",
       "sol": [
        {
         "p": "Go back to the word \"independent\"."
        },
        {
         "w": "No, the probability is still $0.8$",
         "r": "State the probability.",
         "m": "A1"
        },
        {
         "w": "The shots are independent, so earlier misses do not change it. In real life a player may get nervous",
         "r": "Name the assumption.",
         "m": "R1",
         "rules": [
          [
           "Test for independence",
           "$P(A \\mid B) = P(A)$",
           ""
          ]
         ],
         "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
        },
        {
         "k": "Even at $0.8$, one shot in five misses."
        }
       ],
       "ans": "No, it is $0.8$; the shots are assumed to be independent"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Backup systems",
     "stem": "A computer center has pumps that work independently. Each pump fails on a given day with probability $0.1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The center needs at least one working pump. It has $2$ pumps. Find the probability that the center has no problem on a given day.",
       "sol": [
        {
         "p": "There is a problem only if both pumps fail."
        },
        {
         "w": "$1 - 0.1^2$",
         "r": "Subtract the chance that both fail.",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.99$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "With one pump it would be only $0.9$."
        }
       ],
       "ans": "$0.99$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many pumps are needed so that this probability is at least $0.9999$?",
       "sol": [
        {
         "p": "Each new pump multiplies the chance of a problem by $0.1$."
        },
        {
         "w": "$1 - 0.1^n \\ge 0.9999$",
         "r": "Let $n$ be the number of pumps.",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$0.1^n \\le 0.0001$",
         "r": "Isolate the power.",
         "m": "M1"
        },
        {
         "w": "$n = 4$",
         "r": "$0.1^4 = 0.0001$.",
         "m": "A1"
        },
        {
         "k": "Three pumps give $0.999$, which is not enough."
        }
       ],
       "ans": "$4$ pumps"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In a storm the power fails, and all pumps stop together. What does this do to the calculation?",
       "sol": [
        {
         "p": "Look for the assumption that the storm breaks."
        },
        {
         "w": "The pumps are then not independent, because one cause stops all of them",
         "r": "Name the assumption.",
         "m": "R1"
        },
        {
         "w": "So the real chance of a problem is greater than $0.0001$",
         "r": "Say what follows.",
         "m": "A1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "k": "If a storm comes on $1$ day in $1000$, this alone gives a chance of $0.001$, ten times $0.0001$."
        }
       ],
       "ans": "Independence fails, and the real risk is greater"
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
   "title": "Tree diagrams and the general multiplication rule",
   "skills": "5.6",
   "topic": "Conditions",
   "uses": [
    "4 5"
   ],
   "goal": "Use a tree diagram and the general multiplication rule for events that happen in steps, and find a conditional probability from the tree.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In a tree diagram, what kind of probability is written on a second branch?",
     "opts": [
      {
       "t": "A conditional probability, given the first branch",
       "fb": "It says what happens after the first step.",
       "ok": true
      },
      {
       "t": "The probability of the second event without any condition",
       "fb": "It can differ from branch to branch.",
       "ok": false,
       "y": "Used the same value for all branches."
      },
      {
       "t": "The probability of the whole path",
       "fb": "This stands at the end of the path.",
       "ok": false,
       "y": "Mixed up a branch and a path."
      },
      {
       "t": "The probability of the first event",
       "fb": "This stands on the first branch.",
       "ok": false,
       "y": "Mixed up the two steps."
      }
     ],
     "sol": [
      {
       "p": "Follow one path. When you reach the second branch, the first step has already happened."
      },
      {
       "w": "The second branch after $A$ is $P(B \\mid A)$",
       "r": "It already knows that $A$ happened.",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "f": "[[tree $A$ 0.7 > $B$ 0.2, not_$B$ 0.8 | not_$A$ 0.3 > $B$ 0.6, not_$B$ 0.4]]",
       "c": "An example. Here $P(B \\mid A) = 0.2$, but $P(B \\mid \\text{not } A) = 0.6$."
      },
      {
       "k": "The branches that start at one point always add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box has $6$ blue and $4$ red markers. Two markers are taken without putting the first one back. What is the probability that both are blue?",
     "opts": [
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{10}$",
       "fb": "Only $9$ markers are left.",
       "ok": false,
       "y": "Changed the top of the fraction but not the bottom."
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{6}{10}$",
       "fb": "This is correct if the first marker goes back.",
       "ok": false,
       "y": "Did not change the second fraction."
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{9}$",
       "fb": "One blue marker is gone.",
       "ok": true
      },
      {
       "t": "$\\dfrac{6}{10} + \\dfrac{5}{9}$",
       "fb": "This is more than $1$.",
       "ok": false,
       "y": "Added along the path."
      }
     ],
     "sol": [
      {
       "p": "The second marker comes from a box that has changed. Say what is left in it."
      },
      {
       "w": "First blue: $\\dfrac{6}{10}$, then $5$ blue among $9$: $\\dfrac59$",
       "r": "Find both probabilities."
      },
      {
       "w": "$\\dfrac{6}{10} \\times \\dfrac59 = \\dfrac13$",
       "r": "Multiply along the path.",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "k": "By counting pairs: $\\dfrac{6 \\times 5}{10 \\times 9} = \\dfrac{30}{90}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$70\\%$ of the flights of an airline leave in the morning. Of these, $10\\%$ are late. Of the other flights, $25\\%$ are late. You want the probability that a flight is late. What do you do?",
     "opts": [
      {
       "t": "Find the mean of $10\\%$ and $25\\%$",
       "fb": "The groups do not have the same size.",
       "ok": false,
       "y": "Gave both groups the same weight."
      },
      {
       "t": "Find both paths that end in \"late\" and add them",
       "fb": "A late flight belongs to one of two groups.",
       "ok": true
      },
      {
       "t": "Add $10\\%$ and $25\\%$",
       "fb": "These are percents of different groups.",
       "ok": false,
       "y": "Added conditional probabilities."
      },
      {
       "t": "Multiply $10\\%$ by $25\\%$",
       "fb": "One flight cannot be in both groups.",
       "ok": false,
       "y": "Multiplied across two paths."
      }
     ],
     "sol": [
      {
       "p": "Split the late flights by the time they leave."
      },
      {
       "f": "[[tree Morning 0.7 > Late 0.1, On_time 0.9 | Later 0.3 > Late 0.25, On_time 0.75 | ends 0.07 0.63 0.075 0.225]]",
       "c": "Draw the tree and multiply along each path."
      },
      {
       "w": "$0.07 + 0.075 = 0.145$",
       "r": "Add the two paths to \"late\".",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "k": "The result lies between $10\\%$ and $25\\%$, nearer to $10\\%$, because more flights leave in the morning."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A disease affects $1\\%$ of a population. A test is positive for $95\\%$ of the people with the disease and for $5\\%$ of those without it. A person tests positive. Which statement is right?",
     "opts": [
      {
       "t": "The probability of the disease is $1\\%$.",
       "fb": "The positive result makes it greater.",
       "ok": false,
       "y": "Ignored the test."
      },
      {
       "t": "The person has the disease for sure.",
       "fb": "The test makes mistakes.",
       "ok": false,
       "y": "Took the test as perfect."
      },
      {
       "t": "It is more likely that the person does not have the disease.",
       "fb": "Most positive results come from the large healthy group.",
       "ok": true
      },
      {
       "t": "The probability of the disease is $95\\%$.",
       "fb": "This is $P(\\text{positive} \\mid \\text{disease})$.",
       "ok": false,
       "y": "Turned the condition around."
      }
     ],
     "sol": [
      {
       "p": "Imagine $10\\,000$ people and count the positive results in each group."
      },
      {
       "w": "With the disease: $0.95 \\times 100 = 95$",
       "r": "$1\\%$ of the people have it."
      },
      {
       "w": "Without it: $0.05 \\times 9900 = 495$",
       "r": "The other $9900$ people are healthy."
      },
      {
       "w": "$\\dfrac{95}{95 + 495} \\approx 0.16$",
       "r": "Find the share with the disease.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "The test still helps: the chance rose from $1\\%$ to about $16\\%$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "[[tree Bus 0.6 > Late 0.2, On_time 0.8 | Walk 0.4 > Late 0.05, On_time 0.95]]\n\nThe tree shows how Ana goes to school. She is late today. What is the probability that she took the bus, to $3$ significant figures?",
     "opts": [
      {
       "t": "$0.857$",
       "fb": "$0.12$ of $0.14$.",
       "ok": true
      },
      {
       "t": "$0.800$",
       "fb": "The two groups do not have the same size.",
       "ok": false,
       "y": "Compared $0.2$ with $0.25$ and left out how often she takes the bus."
      },
      {
       "t": "$0.120$",
       "fb": "This is the probability of the bus and being late.",
       "ok": false,
       "y": "Did not divide by $P(\\text{late})$."
      },
      {
       "t": "$0.200$",
       "fb": "This is the probability of being late if she takes the bus.",
       "ok": false,
       "y": "Turned the condition around."
      }
     ],
     "sol": [
      {
       "p": "\"She is late\" is the condition. Find both ways to be late, then the share of the bus."
      },
      {
       "w": "$0.6 \\times 0.2 = 0.12$ and $0.4 \\times 0.05 = 0.02$",
       "r": "Multiply along the two paths to \"late\".",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$\\dfrac{0.12}{0.12 + 0.02} = 0.857$ $(0.857142\\ldots)$",
       "r": "Divide by the total for \"late\".",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "Of $100$ days she is late on $14$, and $12$ of these are bus days."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Practice and a concert",
     "stem": "The probability that Mei practices today is $0.8$. If she practices, she plays a piece without a mistake with probability $0.6$. If not, this probability is $0.3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a tree diagram.",
       "sol": [
        {
         "p": "First step: does she practice? Second step: does she play without a mistake?"
        },
        {
         "w": "No practice: $1 - 0.8 = 0.2$. Mistake: $0.4$ and $0.7$",
         "r": "Each pair of branches adds to $1$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "[[tree Practice 0.8 > No_mistake 0.6, Mistake 0.4 | No_practice 0.2 > No_mistake 0.3, Mistake 0.7]]",
         "r": "Write the probabilities on the branches.",
         "m": "A1"
        },
        {
         "k": "The three pairs are $0.8 + 0.2$, $0.6 + 0.4$ and $0.3 + 0.7$."
        }
       ],
       "ans": "A tree with $0.8, 0.2$, then $0.6, 0.4$ and $0.3, 0.7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that she plays without a mistake.",
       "sol": [
        {
         "p": "Two paths end in \"no mistake\"."
        },
        {
         "w": "$0.8 \\times 0.6 + 0.2 \\times 0.3$",
         "r": "Multiply along each path.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$= 0.48 + 0.06 = 0.54$",
         "r": "Add the paths.",
         "m": "A1"
        },
        {
         "k": "The two paths with a mistake have $0.32 + 0.14 = 0.46$, the rest."
        }
       ],
       "ans": "$0.54$"
      }
     ],
     "marks": 4
    },
    {
     "id": "s5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two winners",
     "stem": "A club has $9$ girls and $6$ boys. Two different members are chosen at random for a trip.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both are girls. Give the answer to $4$ decimal places.",
       "sol": [
        {
         "p": "After one girl is chosen, $8$ girls are left among $14$ members."
        },
        {
         "w": "$\\dfrac{9}{15} \\times \\dfrac{8}{14}$",
         "r": "Change both numbers in the second fraction.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           ""
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$= 0.3429$ $(0.342857\\ldots)$",
         "r": "Multiply and round.",
         "m": "A1"
        },
        {
         "k": "If the first girl could be chosen again, it would be $0.6^2 = 0.36$, a little more."
        }
       ],
       "ans": "$0.3429$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that one girl and one boy are chosen, to $4$ decimal places.",
       "sol": [
        {
         "p": "The girl can be first or second, so two paths count."
        },
        {
         "w": "$\\dfrac{9}{15} \\times \\dfrac{6}{14}$ and $\\dfrac{6}{15} \\times \\dfrac{9}{14}$",
         "r": "Write both paths.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$\\dfrac{54}{210} + \\dfrac{54}{210}$",
         "r": "Both paths have the same value.",
         "m": "M1"
        },
        {
         "w": "$= 0.5143$ $(0.514285\\ldots)$",
         "r": "Add and round.",
         "m": "A1"
        },
        {
         "k": "Two boys: $\\dfrac{6}{15} \\times \\dfrac{5}{14} = 0.1429$, and $0.3429 + 0.5143 + 0.1429 \\approx 1$."
        }
       ],
       "ans": "$0.5143$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p6-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Spam filter",
     "stem": "Of the emails that a company gets, $35\\%$ are spam. The word \"prize\" is in $24\\%$ of the spam emails and in $2\\%$ of the others.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that an email has the word \"prize\".",
       "sol": [
        {
         "p": "The word can come from spam or from other emails."
        },
        {
         "w": "$0.35 \\times 0.24 + 0.65 \\times 0.02$",
         "r": "Add the two paths.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$= 0.084 + 0.013 = 0.097$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[tree Spam 0.35 > Prize 0.24, No_prize 0.76 | Other 0.65 > Prize 0.02, No_prize 0.98 | ends 0.084 0.266 0.013 0.637]]",
         "c": "The first and the third path end in \"prize\"."
        },
        {
         "k": "Of $1000$ emails, $84$ spam and $13$ other emails have the word."
        }
       ],
       "ans": "$0.097$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "An email has the word \"prize\". Find the probability that it is spam, to $3$ significant figures.",
       "sol": [
        {
         "p": "The word is known, so part (a) is the denominator."
        },
        {
         "w": "$\\dfrac{0.084}{0.097}$",
         "r": "Divide the spam path by the total.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.866$ $(0.865979\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Without the word, the chance of spam was $0.35$. The word is strong evidence."
        }
       ],
       "ans": "$0.866$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The company deletes every email with the word \"prize\". What is lost, and how often?",
       "sol": [
        {
         "p": "Look at the path for emails that are not spam."
        },
        {
         "w": "Emails that are not spam: $0.013$ of all emails",
         "r": "Read the path \"other, prize\".",
         "m": "A1"
        },
        {
         "w": "This is about $13$ real emails in every $1000$, so deleting them all is risky",
         "r": "Say what it means.",
         "m": "R1",
         "rules": [
          [
           "Long-run proportion",
           "a probability is the proportion of times an event happens over many, many trials",
           ""
          ]
         ],
         "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
        },
        {
         "k": "$1 - 0.866 = 0.134$ of the deleted emails are real ones."
        }
       ],
       "ans": "About $1.3\\%$ of all emails are real ones that get deleted"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p6-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Until the first success",
     "stem": "A key ring has $5$ keys that look the same. Exactly one opens the door. Sam tries the keys one after another and never tries a key twice.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the door opens on the second try.",
       "sol": [
        {
         "p": "The first key must be wrong, and the second must be the right one of the $4$ that are left."
        },
        {
         "w": "$\\dfrac45 \\times \\dfrac14$",
         "r": "Multiply along the path.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           ""
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$= \\dfrac15 = 0.2$",
         "r": "Cancel the $4$.",
         "m": "A1"
        },
        {
         "k": "The right key is in any place of the order with the same chance, one in five."
        }
       ],
       "ans": "$0.2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that the fourth try has the same probability.",
       "sol": [
        {
         "p": "Three wrong keys come first. Each time one key fewer is left."
        },
        {
         "w": "$\\dfrac45 \\times \\dfrac34 \\times \\dfrac23 \\times \\dfrac12$",
         "r": "Write the path: wrong, wrong, wrong, right.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           ""
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$= \\dfrac{4 \\times 3 \\times 2 \\times 1}{5 \\times 4 \\times 3 \\times 2}$",
         "r": "Multiply the fractions.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac15$",
         "r": "The numbers $4$, $3$ and $2$ cancel.",
         "m": "A1"
        },
        {
         "k": "All five tries have $\\dfrac15$, and $5 \\times \\dfrac15 = 1$."
        }
       ],
       "ans": "$\\dfrac15$, as in part (a)"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Kit does not remember which keys were tried and picks any of the $5$ each time. Find the probability that Kit opens the door on the second try. Compare it with Sam.",
       "sol": [
        {
         "p": "Now each try is independent of the one before."
        },
        {
         "w": "$\\dfrac45 \\times \\dfrac15 = 0.16$",
         "r": "Multiply. The chance does not change.",
         "m": "A1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "It is less than Sam's $0.2$, because Kit may pick the same wrong key again",
         "r": "Compare.",
         "m": "R1"
        },
        {
         "k": "Kit's chance for each try stays at $\\dfrac15$, while Sam's grows from $\\dfrac15$ to $\\dfrac14$."
        }
       ],
       "ans": "$0.16$, less than $0.2$"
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
   "title": "Permutations",
   "skills": "5.7",
   "topic": "Counting",
   "uses": [],
   "goal": "Use the multiplication principle, factorials and permutations to count arrangements, and use the counts to find probabilities.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you count with permutations?",
     "opts": [
      {
       "t": "When all things are chosen, but never when only some are",
       "fb": "You can arrange just some of them.",
       "ok": false,
       "y": "Used only the special case $n!$."
      },
      {
       "t": "When different things are chosen and their order matters",
       "fb": "For example first, second and third place.",
       "ok": true
      },
      {
       "t": "When different things are chosen and their order does not matter",
       "fb": "This is a combination.",
       "ok": false,
       "y": "Mixed up the two ideas."
      },
      {
       "t": "When the same thing can be chosen again",
       "fb": "Then every place has the same number of choices.",
       "ok": false,
       "y": "Did not see that a permutation uses each thing once."
      }
     ],
     "sol": [
      {
       "p": "Ask what happens if two of the chosen things change places."
      },
      {
       "w": "A new order is a new result",
       "r": "Then the order matters.",
       "rules": [
        [
         "Order matters or not",
         "arrangements, codes, ranks: permutations; groups, teams, hands: combinations",
         ""
        ]
       ],
       "y": "Ask if a swap of two members gives a new result."
      },
      {
       "k": "$2$ of the letters A, B, C in order: AB, BA, AC, CA, BC, CB, which are ${}_{3}P_{2} = 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A code has $4$ digits from $0$ to $9$, and digits may repeat. How many codes are there?",
     "opts": [
      {
       "t": "$6561$",
       "fb": "There are ten digits, since $0$ counts too.",
       "ok": false,
       "y": "Used $9$ choices for each place."
      },
      {
       "t": "$5040$",
       "fb": "This is the number of codes without a repeated digit.",
       "ok": false,
       "y": "Used ${}_{10}P_{4}$ although digits may repeat."
      },
      {
       "t": "$10\\,000$",
       "fb": "$10$ choices in each place.",
       "ok": true
      },
      {
       "t": "$40$",
       "fb": "The choices must be multiplied.",
       "ok": false,
       "y": "Used $10 \\times 4$."
      }
     ],
     "sol": [
      {
       "p": "Go through the places. Ask how many choices each one has."
      },
      {
       "w": "$10 \\times 10 \\times 10 \\times 10 = 10\\,000$",
       "r": "A used digit can be used again.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         ""
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "The codes are $0000$ to $9999$, which are $10\\,000$ numbers."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$12$ runners are in a race. In how many ways can gold, silver and bronze be given? How do you begin?",
     "opts": [
      {
       "t": "$3$ choices for each runner",
       "fb": "Most runners get no medal.",
       "ok": false,
       "y": "Mixed up places and people."
      },
      {
       "t": "$12$ choices for gold, then $11$ for silver",
       "fb": "The winner of gold cannot win silver too.",
       "ok": true
      },
      {
       "t": "$12!$",
       "fb": "Only three places are filled.",
       "ok": false,
       "y": "Arranged all the runners."
      },
      {
       "t": "$12$ choices for each medal",
       "fb": "One runner cannot get two medals.",
       "ok": false,
       "y": "Let the choices repeat."
      }
     ],
     "sol": [
      {
       "p": "Fill the places one at a time and count what is left."
      },
      {
       "w": "$12 \\times 11 \\times 10 = 1320$",
       "r": "One runner fewer for each medal.",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 12$, $r = 3$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "k": "$\\dfrac{12!}{9!}$ gives the same, since all factors from $9$ down cancel."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A password of $6$ different letters from $26$ can be made in ${}_{26}P_{6} = 165\\,765\\,600$ ways. A computer tries $1$ million of them each second. What can you conclude?",
     "opts": [
      {
       "t": "The password is safe for many years.",
       "fb": "The computer is too fast.",
       "ok": false,
       "y": "Judged only by the size of the number."
      },
      {
       "t": "The computer needs exactly $165.8$ seconds.",
       "fb": "It may find the password earlier.",
       "ok": false,
       "y": "Took the longest time for the only time."
      },
      {
       "t": "The password can be found in less than $3$ minutes.",
       "fb": "$165.8$ seconds are enough for all of them.",
       "ok": true
      },
      {
       "t": "The password is found at once.",
       "fb": "It can take over two minutes.",
       "ok": false,
       "y": "Ignored the time for each try."
      }
     ],
     "sol": [
      {
       "p": "Change the number of passwords to a time."
      },
      {
       "w": "$\\dfrac{165\\,765\\,600}{1\\,000\\,000} \\approx 165.8 \\text{ seconds}$",
       "r": "Divide by the tries for each second.",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         ""
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "k": "$3$ minutes are $180$ seconds, enough for $180$ million tries."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p7-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Six friends sit in a row at random. What is the probability that Ann sits in the first seat and Ben in the last one, to $4$ decimal places?",
     "opts": [
      {
       "t": "$0.0278$",
       "fb": "After Ann has a seat, only $5$ people are left.",
       "ok": false,
       "y": "Used $\\dfrac16 \\times \\dfrac16$."
      },
      {
       "t": "$0.0333$",
       "fb": "$24$ of the $720$ orders.",
       "ok": true
      },
      {
       "t": "$0.0014$",
       "fb": "This is one exact order of all six.",
       "ok": false,
       "y": "Did not arrange the other four friends."
      },
      {
       "t": "$0.3333$",
       "fb": "One in three is too often for two exact seats.",
       "ok": false,
       "y": "Added $\\dfrac16$ and $\\dfrac16$."
      }
     ],
     "sol": [
      {
       "p": "Count all orders, then the orders with Ann and Ben in their seats."
      },
      {
       "w": "All: $6! = 720$",
       "r": "Arrange six people.",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "With both seats fixed: $4! = 24$",
       "r": "Arrange the other four."
      },
      {
       "w": "$\\dfrac{24}{720} = 0.0333$ $(0.033333\\ldots)$",
       "r": "Divide by the number of all outcomes.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "Step by step: $\\dfrac16 \\times \\dfrac15 = \\dfrac{1}{30}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Menu and row",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "A lunch menu has $4$ soups, $6$ main dishes and $3$ desserts. How many different lunches with one of each are there?",
       "sol": [
        {
         "p": "Three choices, one after another."
        },
        {
         "w": "$4 \\times 6 \\times 3 = 72$",
         "r": "Multiply the numbers of choices.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           ""
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "With one soup there are $6 \\times 3 = 18$ lunches, and four soups give $4 \\times 18$."
        }
       ],
       "ans": "$72$ lunches"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In how many orders can $7$ books stand on a shelf?",
       "sol": [
        {
         "p": "All the books are used, and the order matters."
        },
        {
         "w": "$7! = 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$",
         "r": "One book fewer for each place.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$= 5040$",
         "r": "Multiply, or use $x!$ on the calculator.",
         "m": "A1"
        },
        {
         "k": "Six books have $720$ orders. The seventh can go into $7$ places in each of them."
        }
       ],
       "ans": "$5040$ orders"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Only $3$ of the $7$ books fit on the shelf. How many orders are possible now?",
       "sol": [
        {
         "p": "Fill three places from seven books."
        },
        {
         "w": "${}_{7}P_{3} = 7 \\times 6 \\times 5$",
         "r": "Stop after three factors.",
         "m": "M1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           "$n = 7$, $r = 3$"
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "w": "$= 210$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The $4$ books that are left out have $4! = 24$ orders, so divide the $5040$ orders from (b) by $24$."
        }
       ],
       "ans": "$210$ orders"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Club leaders",
     "stem": "A club with $15$ members chooses a president, a secretary and a treasurer. No one can have two jobs.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In how many ways can this be done?",
       "sol": [
        {
         "p": "The three jobs are different, so the order of the choice matters."
        },
        {
         "w": "${}_{15}P_{3} = 15 \\times 14 \\times 13$",
         "r": "Choose the president, the secretary, then the treasurer.",
         "m": "M1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           "$n = 15$, $r = 3$"
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "w": "$= 2730$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "If two people swap jobs, the result is new. So orders must be counted."
        }
       ],
       "ans": "$2730$ ways"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Dao must be one of the three. In how many ways can the jobs be given?",
       "sol": [
        {
         "p": "First give Dao a job, then fill the other two."
        },
        {
         "w": "$3 \\times (14 \\times 13)$",
         "r": "Dao has $3$ possible jobs.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           ""
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$= 546$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Without Dao there are ${}_{14}P_{3} = 2184$ ways, and $2184 + 546 = 2730$."
        }
       ],
       "ans": "$546$ ways"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The jobs are given at random. Find the probability that Dao gets one.",
       "sol": [
        {
         "p": "Divide the ways with Dao by all ways."
        },
        {
         "w": "$\\dfrac{546}{2730}$",
         "r": "Use parts (a) and (b).",
         "m": "M1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$= 0.2$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "$3$ of the $15$ members get a job, and $\\dfrac{3}{15} = 0.2$."
        }
       ],
       "ans": "$0.2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p7-f3",
     "type": "frq",
     "level": "On-level",
     "title": "License plates",
     "stem": "In a town, a license plate has $2$ letters and then $3$ digits. There are $26$ letters and $10$ digits. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many plates are possible if letters and digits may repeat?",
       "sol": [
        {
         "p": "Count the choices for each of the five places."
        },
        {
         "w": "$26 \\times 26 \\times 10 \\times 10 \\times 10$",
         "r": "Nothing is used up.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           ""
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$= 676\\,000$",
         "r": "Multiply. This value is exact.",
         "m": "A1"
        },
        {
         "k": "Each of the $26^2 = 676$ pairs of letters goes with $1000$ numbers."
        }
       ],
       "ans": "$676\\,000$ plates"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many plates have no repeated letter and no repeated digit?",
       "sol": [
        {
         "p": "Now each letter and each digit can be used only once."
        },
        {
         "w": "${}_{26}P_{2} \\times {}_{10}P_{3} = 650 \\times 720$",
         "r": "Arrange letters and digits separately.",
         "m": "M1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           ""
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "w": "$= 468\\,000$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "$650 = 26 \\times 25$ and $720 = 10 \\times 9 \\times 8$."
        }
       ],
       "ans": "$468\\,000$ plates"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that a random plate has something repeated.",
       "sol": [
        {
         "p": "This is the opposite of \"nothing repeated\"."
        },
        {
         "w": "$1 - \\dfrac{468\\,000}{676\\,000}$",
         "r": "Use parts (a) and (b).",
         "m": "M1",
         "rules": [
          [
           "Counting the opposite",
           "wanted $=$ all $-$ unwanted",
           ""
          ]
         ],
         "y": "Every result is either wanted or not wanted, never both."
        },
        {
         "w": "$= 0.308$ $(0.307692\\ldots)$",
         "r": "Subtract and round.",
         "m": "A1"
        },
        {
         "k": "$676\\,000 - 468\\,000 = 208\\,000$ plates have a repeat, a little less than a third."
        }
       ],
       "ans": "$0.308$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p7-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Birthdays in a small group",
     "stem": "Think of a year with $365$ equally likely birthdays.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For $5$ people, how many lists of birthdays are possible, and how many have $5$ different days? Write both with powers or permutations.",
       "sol": [
        {
         "p": "A list gives one day to each person, in order."
        },
        {
         "w": "All lists: $365^5$",
         "r": "Days may repeat.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           ""
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "All days different: ${}_{365}P_{5}$",
         "r": "Each day can be used once.",
         "m": "A1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           ""
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "k": "The second number is $365 \\times 364 \\times 363 \\times 362 \\times 361$, a little less than the first."
        }
       ],
       "ans": "$365^5$ and ${}_{365}P_{5}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that at least two of the $5$ people share a birthday, to $4$ decimal places.",
       "sol": [
        {
         "p": "Use the opposite: all days different."
        },
        {
         "w": "$1 - \\dfrac{{}_{365}P_{5}}{365^5}$",
         "r": "Subtract from $1$.",
         "m": "M1",
         "rules": [
          [
           "Counting the opposite",
           "wanted $=$ all $-$ unwanted",
           ""
          ]
         ],
         "y": "Every result is either wanted or not wanted, never both."
        },
        {
         "w": "$= 1 - 0.97286\\ldots$",
         "r": "Divide the top by the bottom.",
         "m": "M1"
        },
        {
         "w": "$= 0.0271$ $(0.027135\\ldots)$",
         "r": "Subtract and round.",
         "m": "A1"
        },
        {
         "k": "There are $10$ pairs of people, and each pair shares a day with probability $\\dfrac{1}{365}$. This gives about $\\dfrac{10}{365} \\approx 0.027$."
        }
       ],
       "ans": "$0.0271$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For $23$ people this probability is $0.5073$. What does this mean, and why does it surprise many people?",
       "sol": [
        {
         "p": "Interpret the value as a long-run proportion, and count the pairs."
        },
        {
         "w": "In about half of many, many groups of $23$ people, at least two share a birthday",
         "r": "Interpret in context.",
         "m": "A1",
         "rules": [
          [
           "Long-run proportion",
           "a probability is the proportion of times an event happens over many, many trials",
           ""
          ]
         ],
         "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
        },
        {
         "w": "People think of their own birthday, but any of the $253$ pairs can match",
         "r": "Explain the surprise.",
         "m": "R1"
        },
        {
         "k": "The number of pairs is $\\dfrac{23 \\times 22}{2} = 253$."
        }
       ],
       "ans": "About half of such groups have a shared birthday, because there are $253$ pairs"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Combinations",
   "skills": "5.8",
   "topic": "Counting",
   "uses": [
    7
   ],
   "goal": "Count groups in which the order does not matter, and use combinations to find probabilities.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s5-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is ${}_{n}C_{r}$ equal to ${}_{n}P_{r}$ divided by $r!$?",
     "opts": [
      {
       "t": "The things that are not chosen must be removed.",
       "fb": "${}_{n}P_{r}$ already leaves them out.",
       "ok": false,
       "y": "Explained the factor $(n - r)!$."
      },
      {
       "t": "Each group of $r$ things appears in $r!$ different orders.",
       "fb": "The permutation counts all of them.",
       "ok": true
      },
      {
       "t": "There are $r!$ groups.",
       "fb": "$r!$ is the number of orders of one group.",
       "ok": false,
       "y": "Mixed up groups and orders."
      },
      {
       "t": "Combinations are used for smaller numbers.",
       "fb": "The size of the numbers plays no role.",
       "ok": false,
       "y": "Did not give a reason."
      }
     ],
     "sol": [
      {
       "p": "Take one group, for example A, B, C, and list the orders in which it is counted."
      },
      {
       "w": "ABC, ACB, BAC, BCA, CAB, CBA: $3! = 6$ orders for one group",
       "r": "One group is counted six times.",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "From $4$ letters choose $3$: ${}_{4}P_{3} = 24$ orders, and $\\dfrac{24}{6} = 4$ groups, one for each letter left out."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$10$ people meet, and each one shakes hands with every other person once. How many handshakes are there?",
     "opts": [
      {
       "t": "$20$",
       "fb": "There are far more pairs than this.",
       "ok": false,
       "y": "Used $10 \\times 2$."
      },
      {
       "t": "$90$",
       "fb": "Each handshake is counted twice.",
       "ok": false,
       "y": "Used ${}_{10}P_{2}$, as if the order mattered."
      },
      {
       "t": "$45$",
       "fb": "Each pair shakes hands once.",
       "ok": true
      },
      {
       "t": "$100$",
       "fb": "Nobody shakes their own hand.",
       "ok": false,
       "y": "Used $10 \\times 10$."
      }
     ],
     "sol": [
      {
       "p": "A handshake is a group of two people. \"A with B\" and \"B with A\" are the same."
      },
      {
       "w": "${}_{10}C_{2} = \\dfrac{10 \\times 9}{2} = 45$",
       "r": "Divide by $2!$ orders.",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 10$, $r = 2$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "The first person shakes $9$ hands, the next $8$ new ones, and so on: $9 + 8 + \\cdots + 1 = 45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A teacher chooses $4$ of $20$ students to help at an event. All helpers do the same work. What do you decide first?",
     "opts": [
      {
       "t": "The order does not matter, so use ${}_{20}C_{4}$",
       "fb": "A group of helpers has no first or last.",
       "ok": true
      },
      {
       "t": "Every student can be chosen again, so use $20^4$",
       "fb": "One student helps only once.",
       "ok": false,
       "y": "Let the choices repeat."
      },
      {
       "t": "All students are arranged, so use $20!$",
       "fb": "Only $4$ of them are chosen.",
       "ok": false,
       "y": "Used the number of orders of the class."
      },
      {
       "t": "The order matters, so use ${}_{20}P_{4}$",
       "fb": "All helpers do the same work.",
       "ok": false,
       "y": "Did not check if a swap changes the result."
      }
     ],
     "sol": [
      {
       "p": "Swap two helpers. If nothing changes, the order does not matter."
      },
      {
       "w": "${}_{20}C_{4} = 4845$",
       "r": "Count the groups.",
       "rules": [
        [
         "Order matters or not",
         "arrangements, codes, ranks: permutations; groups, teams, hands: combinations",
         ""
        ]
       ],
       "y": "Ask if a swap of two members gives a new result."
      },
      {
       "k": "As a permutation it would be $4845 \\times 4! = 116\\,280$, each group $24$ times."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a class, ${}_{25}C_{3} = 2300$ and ${}_{25}C_{22} = 2300$. Why are the two numbers equal?",
     "opts": [
      {
       "t": "It is a coincidence.",
       "fb": "There is a reason for it.",
       "ok": false,
       "y": "Did not look for the link between the two groups."
      },
      {
       "t": "Every value of ${}_{25}C_{r}$ is $2300$.",
       "fb": "${}_{25}C_{2} = 300$.",
       "ok": false,
       "y": "Thought that $r$ has no effect."
      },
      {
       "t": "$25$ is an odd number.",
       "fb": "It works for every $n$.",
       "ok": false,
       "y": "Looked at a property that does not matter."
      },
      {
       "t": "If you choose $3$ students to go, you also choose $22$ who stay.",
       "fb": "Each group of $3$ belongs to one group of $22$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of what is left after the choice."
      },
      {
       "w": "$3$ who go and $22$ who stay: one choice gives both groups",
       "r": "Match the groups in pairs.",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "In the formula, $\\dfrac{25!}{3!\\,22!}$ and $\\dfrac{25!}{22!\\,3!}$ have the same factors."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p8-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A group has $8$ Grade 11 students and $6$ Grade 12 students. A team of $4$ is chosen at random. What is the probability that it has $2$ students from each grade, to $4$ decimal places?",
     "opts": [
      {
       "t": "$0.0430$",
       "fb": "The two counts must be multiplied, since both choices are made.",
       "ok": false,
       "y": "Added $28$ and $15$."
      },
      {
       "t": "$0.4196$",
       "fb": "$420$ of the $1001$ teams.",
       "ok": true
      },
      {
       "t": "$0.0175$",
       "fb": "All teams must be counted without order too.",
       "ok": false,
       "y": "Divided by ${}_{14}P_{4}$."
      },
      {
       "t": "$0.5000$",
       "fb": "Other splits, such as $3$ and $1$, are possible.",
       "ok": false,
       "y": "Guessed that \"half and half\" has probability one half."
      }
     ],
     "sol": [
      {
       "p": "Choose $2$ of the $8$, and $2$ of the $6$. Compare with all teams of $4$ from $14$."
      },
      {
       "w": "${}_{8}C_{2} \\times {}_{6}C_{2} = 28 \\times 15 = 420$",
       "r": "Every pair goes with every other pair.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         ""
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "${}_{14}C_{4} = 1001$",
       "r": "Count all the teams.",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$\\dfrac{420}{1001} = 0.4196$ $(0.419580\\ldots)$",
       "r": "Divide by the number of all outcomes."
      },
      {
       "k": "The other splits have $70 + 336 + 160 + 15 = 581$ teams, and $420 + 581 = 1001$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s5-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Choosing toppings",
     "stem": "A pizza shop has $9$ toppings.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many pizzas with $3$ different toppings are possible?",
       "sol": [
        {
         "p": "The order in which toppings go on the pizza does not matter."
        },
        {
         "w": "${}_{9}C_{3} = \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1}$",
         "r": "Divide the arrangements by $3!$.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 9$, $r = 3$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$= 84$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each topping is on $28$ pizzas, and $\\dfrac{9 \\times 28}{3}$ is $84$ again."
        }
       ],
       "ans": "$84$ pizzas"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many of them have mushrooms, one of the $9$ toppings?",
       "sol": [
        {
         "p": "The mushrooms are fixed, so only two toppings are left to choose."
        },
        {
         "w": "${}_{8}C_{2} = \\dfrac{8 \\times 7}{2}$",
         "r": "Choose $2$ of the other $8$.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 8$, $r = 2$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$= 28$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each pizza uses $3$ of $9$ toppings, so a third of them has mushrooms, and $\\dfrac{84}{3} = 28$."
        }
       ],
       "ans": "$28$ pizzas"
      }
     ],
     "marks": 4
    },
    {
     "id": "s5-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Quality control",
     "stem": "A box has $20$ light bulbs, and $4$ of them do not work. A worker takes $3$ bulbs at random. Give rounded answers to $4$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How many groups of $3$ bulbs are possible?",
       "sol": [
        {
         "p": "The bulbs are taken as a group."
        },
        {
         "w": "${}_{20}C_{3} = 1140$",
         "r": "Choose $3$ of $20$.",
         "m": "A1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           ""
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "k": "Taken in order there are $20 \\times 19 \\times 18 = 6840$ ways, $6$ for each group."
        }
       ],
       "ans": "$1140$ groups"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that all three work.",
       "sol": [
        {
         "p": "Choose all three from the $16$ good bulbs."
        },
        {
         "w": "$\\dfrac{{}_{16}C_{3}}{{}_{20}C_{3}} = \\dfrac{560}{1140}$",
         "r": "Count the groups with only good bulbs.",
         "m": "M1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$= 0.4912$ $(0.491228\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Step by step: $\\dfrac{16}{20} \\times \\dfrac{15}{19} \\times \\dfrac{14}{18} \\approx 0.4912$."
        }
       ],
       "ans": "$0.4912$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that at least one does not work.",
       "sol": [
        {
         "p": "It is the opposite of \"all three work\"."
        },
        {
         "w": "$1 - 0.49122\\ldots$",
         "r": "Use the unrounded value from (b).",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.5088$ $(0.508771\\ldots)$",
         "r": "Subtract and round.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac{1140 - 560}{1140} = \\dfrac{580}{1140}$ gives the same."
        }
       ],
       "ans": "$0.5088$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s5-p8-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Order or no order?",
     "stem": "A music teacher has $11$ songs.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many ways are there to choose $4$ songs for students to listen to at home, in any order?",
       "sol": [
        {
         "p": "A list to listen to in any order is a group."
        },
        {
         "w": "${}_{11}C_{4} = \\dfrac{11 \\times 10 \\times 9 \\times 8}{4 \\times 3 \\times 2 \\times 1}$",
         "r": "Count combinations, since the order does not matter.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 11$, $r = 4$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$= 330$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each group of $4$ songs leaves out $7$, and ${}_{11}C_{7}$ is $330$ too."
        }
       ],
       "ans": "$330$ ways"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many ways are there to choose $4$ songs and play them in a concert, one after another?",
       "sol": [
        {
         "p": "A concert has a first and a last song."
        },
        {
         "w": "${}_{11}P_{4}$",
         "r": "The order matters now.",
         "m": "M1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           "$n = 11$, $r = 4$"
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "w": "$= 7920$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each group from (a) can be played in $4! = 24$ orders, and $330 \\times 24 = 7920$."
        }
       ],
       "ans": "$7920$ ways"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Two of the $11$ songs are by the same composer. How many groups of $4$ do not have both of them?",
       "sol": [
        {
         "p": "Count the groups with both, and take them away."
        },
        {
         "w": "With both: ${}_{9}C_{2} = 36$",
         "r": "Choose the other two songs from $9$.",
         "m": "M1"
        },
        {
         "w": "$330 - 36 = 294$",
         "r": "Subtract from all the groups.",
         "m": "A1",
         "rules": [
          [
           "Counting the opposite",
           "wanted $=$ all $-$ unwanted",
           ""
          ]
         ],
         "y": "Every result is either wanted or not wanted, never both."
        },
        {
         "k": "With none: ${}_{9}C_{4} = 126$. With exactly one: $2 \\times {}_{9}C_{3} = 168$. Together $294$."
        }
       ],
       "ans": "$294$ groups"
      }
     ],
     "marks": 6
    },
    {
     "id": "s5-p8-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A draw with five numbers",
     "stem": "In a school draw you choose $5$ different numbers from $1$ to $30$. Then $5$ numbers are drawn at random.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the number of possible draws and the probability that all your numbers are drawn. Give the probability in the form $a \\times 10^k$ with $3$ significant figures, where $1 \\le a < 10$ and $k$ is a whole number.",
       "sol": [
        {
         "p": "The order of the numbers does not matter, and only one group wins."
        },
        {
         "w": "${}_{30}C_{5} = 142\\,506$",
         "r": "Count the groups of $5$.",
         "m": "A1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 30$, $r = 5$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$\\dfrac{1}{142\\,506} = 7.02 \\times 10^{-6}$",
         "r": "One group out of all.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "With one ticket a day, a win comes about once in $390$ years."
        }
       ],
       "ans": "$142\\,506$ draws; $7.02 \\times 10^{-6}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that exactly $3$ of your numbers are drawn, to $3$ significant figures.",
       "sol": [
        {
         "p": "Three numbers come from your $5$, and two from the other $25$."
        },
        {
         "w": "${}_{5}C_{3} \\times {}_{25}C_{2} = 10 \\times 300$",
         "r": "Choose from both groups.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           ""
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$\\dfrac{3000}{142\\,506}$",
         "r": "Divide by all the draws.",
         "m": "M1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$= 0.0211$ $(0.021051\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "This is about $1$ draw in $50$, much more often than all five."
        }
       ],
       "ans": "$0.0211$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A friend says, \"The numbers $1, 2, 3, 4, 5$ never win, so my mixed numbers are better.\" Reply.",
       "sol": [
        {
         "p": "Compare one exact group with another exact group."
        },
        {
         "w": "Each group of $5$ numbers has the same probability, $\\dfrac{1}{142\\,506}$",
         "r": "Compare the groups.",
         "m": "A1"
        },
        {
         "w": "A mixed result seems more common only because there are many more mixed groups",
         "r": "Explain the feeling.",
         "m": "R1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "Only $26$ groups have five numbers in a row, from $1$ to $5$ up to $26$ to $30$."
        }
       ],
       "ans": "Both choices have the same chance"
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
   "id": "s5-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A weather app says that the probability of rain tomorrow is $0.8$. It does not rain. What follows?",
   "opts": [
    {
     "t": "It will rain on the day after.",
     "fb": "Days do not make up for each other.",
     "ok": false,
     "y": "Expected the results to balance soon."
    },
    {
     "t": "The app was wrong.",
     "fb": "The app did not say that it would rain for sure.",
     "ok": false,
     "y": "Read $0.8$ as \"yes\"."
    },
    {
     "t": "Nothing certain, since no rain has a probability of $0.2$.",
     "fb": "One day cannot show if the app is right.",
     "ok": true
    },
    {
     "t": "The probability of rain was really $0$.",
     "fb": "The result of one trial is not the probability.",
     "ok": false,
     "y": "Turned one result into a probability."
    }
   ],
   "sol": [
    {
     "p": "Think of many days for which the app says $0.8$."
    },
    {
     "w": "On about $20\\%$ of such days there is no rain",
     "r": "Use the long run.",
     "rules": [
      [
       "Long-run proportion",
       "a probability is the proportion of times an event happens over many, many trials",
       ""
      ]
     ],
     "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
    },
    {
     "k": "To test the app, collect many days with \"$0.8$\" and see if it rains on about $80\\%$ of them."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-m2",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A bag has $5$ red, $8$ yellow and $7$ green sweets. One is taken at random. What is the probability that it is red or green?",
   "opts": [
    {
     "t": "$0.4$",
     "fb": "This is the probability of yellow.",
     "ok": false,
     "y": "Found the opposite event."
    },
    {
     "t": "$0.67$",
     "fb": "Outcomes of different colors do not have the same probability.",
     "ok": false,
     "y": "Used two of three colors."
    },
    {
     "t": "$0.6$",
     "fb": "$12$ of the $20$ sweets.",
     "ok": true
    },
    {
     "t": "$0.0875$",
     "fb": "One sweet cannot be red and green.",
     "ok": false,
     "y": "Multiplied the two probabilities."
    }
   ],
   "sol": [
    {
     "p": "A sweet has one color only, so add the two groups."
    },
    {
     "w": "$\\dfrac{5}{20} + \\dfrac{7}{20} = \\dfrac{12}{20} = 0.6$",
     "r": "Add the probabilities for red and green.",
     "rules": [
      [
       "Addition of exclusive events",
       "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
       ""
      ]
     ],
     "y": "With no overlap, no outcome is counted twice."
    },
    {
     "k": "Yellow has $\\dfrac{8}{20} = 0.4$, and $1 - 0.4 = 0.6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "In a survey, $46\\%$ of the people like tea, $39\\%$ like juice and $28\\%$ like neither. What do you find first to get the percent who like both?",
   "opts": [
    {
     "t": "The difference $46\\% - 39\\%$",
     "fb": "This tells nothing about the overlap.",
     "ok": false,
     "y": "Subtracted the two groups."
    },
    {
     "t": "The sum $46\\% + 39\\% + 28\\%$",
     "fb": "The overlap makes this more than $100\\%$.",
     "ok": false,
     "y": "Added groups that overlap."
    },
    {
     "t": "The product $46\\% \\times 39\\%$",
     "fb": "This works only for independent events.",
     "ok": false,
     "y": "Assumed independence."
    },
    {
     "t": "The percent who like at least one: $100\\% - 28\\%$",
     "fb": "Then the addition rule has one unknown.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"Neither\" is the region outside both circles. Go from there to the inside."
    },
    {
     "w": "$P(\\text{tea or juice}) = 1 - 0.28 = 0.72$",
     "r": "Use the opposite of \"neither\".",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       ""
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "w": "$0.46 + 0.39 - 0.72 = 0.13$",
     "r": "Find the overlap.",
     "rules": [
      [
       "General addition rule",
       "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
       ""
      ]
     ],
     "y": "The sum counts the overlap twice, so take it away once."
    },
    {
     "k": "The regions are $0.33$, $0.13$, $0.26$ and $0.28$. Together they make $1$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Of $60$ students, $24$ take art. Of these, $15$ also take drama. In total, $20$ students take drama. What is $P(\\text{art} \\mid \\text{drama})$?",
   "opts": [
    {
     "t": "$0.75$",
     "fb": "$15$ of the $20$ drama students.",
     "ok": true
    },
    {
     "t": "$0.4$",
     "fb": "This is $P(\\text{art})$.",
     "ok": false,
     "y": "Ignored the condition."
    },
    {
     "t": "$0.625$",
     "fb": "This is $P(\\text{drama} \\mid \\text{art})$.",
     "ok": false,
     "y": "Divided by the $24$ art students."
    },
    {
     "t": "$0.25$",
     "fb": "This is the probability of both.",
     "ok": false,
     "y": "Divided by all $60$ students."
    }
   ],
   "sol": [
    {
     "p": "\"Drama\" comes after the bar, so the $20$ drama students are the new whole."
    },
    {
     "w": "$\\dfrac{15}{20} = 0.75$",
     "r": "Divide those who take both by the drama students.",
     "rules": [
      [
       "Conditional probability rule",
       "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
       ""
      ]
     ],
     "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
    },
    {
     "k": "$5$ drama students do not take art, one quarter of them."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$P(A) = 0.5$, $P(B) = 0.3$ and $P(A \\text{ and } B) = 0.12$. What is true?",
   "opts": [
    {
     "t": "$A$ and $B$ are not independent and not mutually exclusive.",
     "fb": "$0.12$ is neither $0.15$ nor $0$.",
     "ok": true
    },
    {
     "t": "$A$ and $B$ are mutually exclusive.",
     "fb": "Then the joint probability would be $0$.",
     "ok": false,
     "y": "Took a small overlap for no overlap."
    },
    {
     "t": "$A$ and $B$ are independent and mutually exclusive.",
     "fb": "Events with positive probabilities cannot be both.",
     "ok": false,
     "y": "Mixed up the two ideas."
    },
    {
     "t": "$A$ and $B$ are independent.",
     "fb": "The product is $0.15$.",
     "ok": false,
     "y": "Did not compare with the product."
    }
   ],
   "sol": [
    {
     "p": "Test the two properties one after the other with the joint probability."
    },
    {
     "w": "$0.5 \\times 0.3 = 0.15 \\ne 0.12$",
     "r": "Not independent.",
     "rules": [
      [
       "Multiplication of independent events",
       "$P(A \\text{ and } B) = P(A) \\times P(B)$",
       ""
      ]
     ],
     "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
    },
    {
     "w": "$0.12 \\ne 0$",
     "r": "Not mutually exclusive.",
     "rules": [
      [
       "Addition of exclusive events",
       "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
       ""
      ]
     ],
     "y": "With no overlap, no outcome is counted twice."
    },
    {
     "k": "$P(A \\mid B) = \\dfrac{0.12}{0.3} = 0.4$, which is not $P(A) = 0.5$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A drawer has $7$ black and $5$ white socks. Two socks are taken at random without putting the first one back. What is the probability that they have different colors, to $4$ decimal places?",
   "opts": [
    {
     "t": "$0.2652$",
     "fb": "The white sock can also come first.",
     "ok": false,
     "y": "Used only one of the two paths."
    },
    {
     "t": "$0.4861$",
     "fb": "The first sock does not go back.",
     "ok": false,
     "y": "Used $12$ socks for both steps."
    },
    {
     "t": "$0.4697$",
     "fb": "These socks have the same color.",
     "ok": false,
     "y": "Found the opposite event."
    },
    {
     "t": "$0.5303$",
     "fb": "Both orders count, and the first sock is gone.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Two paths give different colors: black then white, and white then black."
    },
    {
     "w": "$\\dfrac{7}{12} \\times \\dfrac{5}{11} + \\dfrac{5}{12} \\times \\dfrac{7}{11}$",
     "r": "Multiply along each path and add.",
     "rules": [
      [
       "Paths of a tree diagram",
       "multiply along a path, add the paths that count",
       ""
      ]
     ],
     "y": "Along a path all steps happen, and different paths cannot happen together."
    },
    {
     "w": "$= \\dfrac{70}{132} = 0.5303$ $(0.530303\\ldots)$",
     "r": "Work it out."
    },
    {
     "k": "With groups: ${}_{12}C_{2} = 66$ pairs, and $7 \\times 5 = 35$ of them have two colors. $\\dfrac{35}{66}$ is the same."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-m7",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "How many three-digit numbers can be made from the digits $1, 2, 3, 4, 5, 6$ if no digit is used twice?",
   "opts": [
    {
     "t": "$18$",
     "fb": "Multiply the choices.",
     "ok": false,
     "y": "Used $6 \\times 3$."
    },
    {
     "t": "$216$",
     "fb": "Here digits would be used again.",
     "ok": false,
     "y": "Used $6^3$."
    },
    {
     "t": "$20$",
     "fb": "The order of the digits matters.",
     "ok": false,
     "y": "Used ${}_{6}C_{3}$."
    },
    {
     "t": "$120$",
     "fb": "$6 \\times 5 \\times 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Fill the three places one after another. A used digit is gone."
    },
    {
     "w": "${}_{6}P_{3} = 6 \\times 5 \\times 4 = 120$",
     "r": "One choice fewer for each place.",
     "rules": [
      [
       "Permutations formula",
       "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
       "$n = 6$, $r = 3$"
      ]
     ],
     "y": "There is one choice fewer for each new place."
    },
    {
     "k": "Each of the $6$ digits is first in $5 \\times 4 = 20$ numbers."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which question asks for a combination?",
   "opts": [
    {
     "t": "How many ways are there to choose $5$ of $18$ players to clean the hall?",
     "fb": "All five do the same work.",
     "ok": true
    },
    {
     "t": "How many ways can $5$ people stand in a line?",
     "fb": "This is $5!$, an arrangement.",
     "ok": false,
     "y": "Mixed up lines and groups."
    },
    {
     "t": "How many $5$-letter codes are there?",
     "fb": "The order of the letters matters.",
     "ok": false,
     "y": "Took a code as a group."
    },
    {
     "t": "How many ways can $18$ players choose a captain and a goalkeeper?",
     "fb": "The two jobs are different.",
     "ok": false,
     "y": "Did not see that a swap changes the result."
    }
   ],
   "sol": [
    {
     "p": "In each case, swap two of the chosen things and see if the result is new."
    },
    {
     "w": "Two cleaners swap: still the same group",
     "r": "Only here the order does not matter.",
     "rules": [
      [
       "Order matters or not",
       "arrangements, codes, ranks: permutations; groups, teams, hands: combinations",
       ""
      ]
     ],
     "y": "Ask if a swap of two members gives a new result."
    },
    {
     "k": "The number of groups is ${}_{18}C_{5} = 8568$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Will the egg break?",
   "stem": "Students drop wrapped eggs from a balcony. The table shows the total numbers after several days.\n\n| Eggs dropped ¦ $20$ ¦ $50$ ¦ $100$ ¦ $200$ ¦ $400$\n| Eggs broken ¦ $9$ ¦ $16$ ¦ $37$ ¦ $68$ ¦ $140$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the proportion of broken eggs after $20$, $100$ and $400$ drops.",
     "sol": [
      {
       "p": "Each column counts all drops so far. Divide within the column."
      },
      {
       "w": "$\\dfrac{9}{20} = 0.45$ and $\\dfrac{37}{100} = 0.37$",
       "r": "Find the first two proportions.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "$\\dfrac{140}{400} = 0.35$",
       "r": "Find the last one.",
       "m": "A1"
      },
      {
       "k": "The other columns give $0.32$ and $0.34$, so the values settle down."
      }
     ],
     "ans": "$0.45$, $0.37$ and $0.35$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give the best estimate of the probability that an egg breaks. Explain your choice.",
     "sol": [
      {
       "p": "Choose the value with the most trials behind it."
      },
      {
       "w": "$0.35$",
       "r": "Use all $400$ drops.",
       "m": "A1"
      },
      {
       "w": "With more trials, the proportion is usually closer to the probability",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "The changes get smaller: from $0.34$ to $0.35$ in the last $200$ drops."
      }
     ],
     "ans": "$0.35$, because it is based on $400$ drops"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How many of the next $60$ eggs do you expect to break?",
     "sol": [
      {
       "p": "Use the estimate from part (b) for the new number of drops."
      },
      {
       "w": "$0.35 \\times 60 = 21$",
       "r": "Take $35\\%$ of the $60$ eggs.",
       "m": "A1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "$60$ is $15\\%$ of $400$, and $15\\%$ of $140$ is $21$."
      }
     ],
     "ans": "About $21$ eggs"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two bags of balls",
   "stem": "Bag 1 has balls with the numbers $2$, $3$, $5$. Bag 2 has balls with $1$, $4$, $6$, $8$. One ball is taken from each bag.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List all the outcomes in a table with the product of the two numbers.",
     "sol": [
      {
       "p": "Use one row for each ball of Bag 1 and one column for each ball of Bag 2."
      },
      {
       "w": "$3 \\times 4 = 12$ outcomes",
       "r": "Each ball of Bag 1 goes with each ball of Bag 2.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         ""
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "f": "| $\\times$ ¦ $1$ ¦ $4$ ¦ $6$ ¦ $8$\n| $2$ ¦ $2$ ¦ $8$ ¦ $12$ ¦ $16$\n| $3$ ¦ $3$ ¦ $12$ ¦ $18$ ¦ $24$\n| $5$ ¦ $5$ ¦ $20$ ¦ $30$ ¦ $40$",
       "c": ""
      },
      {
       "w": "The $12$ products are in the table",
       "r": "Multiply row by column.",
       "m": "A1"
      },
      {
       "k": "The number $12$ is there twice, from $2 \\times 6$ and $3 \\times 4$."
      }
     ],
     "ans": "A table with $12$ equally likely outcomes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the product is greater than $15$.",
     "sol": [
      {
       "p": "Count the cells above $15$ in the table."
      },
      {
       "w": "$16, 18, 20, 24, 30, 40$: $6$ outcomes",
       "r": "Count them row by row.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{6}{12} = 0.5$",
       "r": "Divide by all the cells.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The other $6$ products are $2, 3, 5, 8, 12, 12$."
      }
     ],
     "ans": "$0.5$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are \"the product is odd\" and \"the product is greater than $15$\" mutually exclusive? Explain.",
     "sol": [
      {
       "p": "Find the odd products and see if one of them is large."
      },
      {
       "w": "Odd products: $3$ and $5$",
       "r": "Both numbers must be odd.",
       "m": "A1"
      },
      {
       "w": "Both are less than $15$, so the events cannot happen together. Yes",
       "r": "Compare the lists.",
       "m": "R1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "So $P(\\text{odd or greater than } 15) = \\dfrac{2}{12} + \\dfrac{6}{12} = \\dfrac{8}{12}$, with nothing to subtract."
      }
     ],
     "ans": "Yes, no product is both odd and greater than $15$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Hotel guests",
   "stem": "A hotel asks $160$ guests which rooms they used. $96$ used the restaurant, $72$ used the garden and $44$ used both.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Draw a Venn diagram.",
     "sol": [
      {
       "p": "Write the guests who used both in the middle, then find the other regions."
      },
      {
       "w": "Restaurant only: $96 - 44 = 52$, garden only: $72 - 44 = 28$",
       "r": "Take the overlap away from each circle.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "Neither: $160 - (52 + 44 + 28) = 36$",
       "r": "Subtract from all guests.",
       "m": "A1"
      },
      {
       "w": "[[venn Restaurant Garden | 52 | 44 | 28 | 36]]",
       "r": "Fill in the four regions.",
       "m": "A1"
      },
      {
       "k": "The garden circle has $44 + 28 = 72$ guests, as given."
      }
     ],
     "ans": "Regions $52$, $44$, $28$ and $36$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a guest used the restaurant or the garden. Use the general addition rule.",
     "sol": [
      {
       "p": "Add the two totals and take the overlap away once."
      },
      {
       "w": "$\\dfrac{96}{160} + \\dfrac{72}{160} - \\dfrac{44}{160}$",
       "r": "Put the values into the rule.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$= \\dfrac{124}{160} = 0.775$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "From the diagram: $36$ guests used neither, and $1 - \\dfrac{36}{160} = 0.775$."
      }
     ],
     "ans": "$0.775$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Find the probability that a guest used the garden but not the restaurant.",
     "sol": [
      {
       "p": "This is one region of the diagram."
      },
      {
       "w": "$\\dfrac{28}{160} = 0.175$",
       "r": "Read \"garden only\".",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "It is also the difference between \"restaurant or garden\", $0.775$, and \"restaurant\", $0.6$."
      }
     ],
     "ans": "$0.175$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Bikes and helmets",
   "stem": "A police officer watches $125$ people on bikes.\n\n| ¦ Helmet ¦ No helmet ¦ Total\n| Adult ¦ $36$ ¦ $44$ ¦ $80$\n| Child ¦ $27$ ¦ $18$ ¦ $45$\n| Total ¦ $63$ ¦ $62$ ¦ $125$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find the probability that a person on a bike has a helmet.",
     "sol": [
      {
       "p": "There is no condition, so use the whole table."
      },
      {
       "w": "$\\dfrac{63}{125} = 0.504$",
       "r": "Divide the column total by all people.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "Almost the same number have no helmet, so a value near one half is right."
      }
     ],
     "ans": "$0.504$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(\\text{helmet} \\mid \\text{adult})$ and $P(\\text{helmet} \\mid \\text{child})$.",
     "sol": [
      {
       "p": "Each row is a new whole."
      },
      {
       "w": "$\\dfrac{36}{80} = 0.45$",
       "r": "Use the row for adults.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$\\dfrac{27}{45} = 0.6$",
       "r": "Use the row for children.",
       "m": "A1"
      },
      {
       "k": "The answer to (a), $0.504$, lies between the two values."
      }
     ],
     "ans": "$0.45$ and $0.6$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A person has a helmet. Find the probability that this person is a child, to $3$ significant figures.",
     "sol": [
      {
       "p": "Now the column \"Helmet\" is the whole."
      },
      {
       "w": "$\\dfrac{27}{63}$",
       "r": "Divide the children by all people with a helmet.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.429$ $(0.428571\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Children are more likely to have a helmet, but there are more adults, so less than half is possible."
      }
     ],
     "ans": "$0.429$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f5",
   "type": "frq",
   "level": "Advanced",
   "title": "Lights on the way",
   "stem": "Ploy passes two traffic lights that are not linked. The first is green with probability $0.45$, the second with probability $0.6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that both are green.",
     "sol": [
      {
       "p": "The lights are not linked, so take them as independent."
      },
      {
       "w": "$0.45 \\times 0.6$",
       "r": "Multiply the two probabilities.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$= 0.27$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "It is less than each of the two probabilities, as it must be."
      }
     ],
     "ans": "$0.27$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the probability that exactly one is green.",
     "sol": [
      {
       "p": "There are two ways: only the first is green, or only the second."
      },
      {
       "w": "$0.45 \\times 0.4 = 0.18$",
       "r": "First green, second not.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$0.55 \\times 0.6 = 0.33$",
       "r": "First not green, second green.",
       "m": "M1"
      },
      {
       "w": "$0.18 + 0.33 = 0.51$",
       "r": "Add, since both ways cannot happen together.",
       "m": "A1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "None green: $0.55 \\times 0.4 = 0.22$. Then $0.27 + 0.51 + 0.22 = 1$."
      }
     ],
     "ans": "$0.51$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The city links the lights. Ploy now finds both green on $108$ of $300$ days, and each light is green as often as before. Are the lights still independent?",
     "sol": [
      {
       "p": "Compare the new proportion with the product from part (a)."
      },
      {
       "w": "$\\dfrac{108}{300} = 0.36$",
       "r": "Estimate the new joint probability.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "It is much more than $0.27$ over many days, so the lights are no longer independent",
       "r": "Compare and conclude.",
       "m": "A1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "k": "The second light is now green on $\\dfrac{0.36}{0.45} = 0.8$ of the days when the first is green, not $0.6$."
      }
     ],
     "ans": "No: $0.36$ is much more than $0.27$"
    }
   ],
   "marks": 7,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two factories",
   "stem": "Factory A makes $65\\%$ of the phones of a company, and Factory B makes the rest. $4\\%$ of the phones from A and $10\\%$ of those from B have a scratch.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a phone comes from B and has a scratch.",
     "sol": [
      {
       "p": "Follow the path \"B, scratch\"."
      },
      {
       "w": "$0.35 \\times 0.10$",
       "r": "$35\\%$ of the phones come from B.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$= 0.035$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Of $1000$ phones, $350$ come from B, and $35$ of these have a scratch."
      }
     ],
     "ans": "$0.035$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a phone has a scratch.",
     "sol": [
      {
       "p": "Add the path through A."
      },
      {
       "w": "$0.65 \\times 0.04 + 0.035$",
       "r": "Both paths end in \"scratch\".",
       "m": "M1",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$= 0.026 + 0.035 = 0.061$",
       "r": "Add.",
       "m": "A1"
      },
      {
       "f": "[[tree A 0.65 > Scratch 0.04, None 0.96 | B 0.35 > Scratch 0.1, None 0.9 | ends 0.026 0.624 0.035 0.315]]",
       "c": "The first and the third path count."
      },
      {
       "k": "$0.061$ lies between $4\\%$ and $10\\%$."
      }
     ],
     "ans": "$0.061$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A phone has a scratch. Find the probability that it comes from B, to $4$ decimal places.",
     "sol": [
      {
       "p": "The scratch is known, so divide by the answer to (b)."
      },
      {
       "w": "$\\dfrac{0.035}{0.061}$",
       "r": "Put the path through B on top.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.5738$ $(0.573770\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "B makes only $35\\%$ of the phones but more than half of the scratched ones, because its rate is higher."
      }
     ],
     "ans": "$0.5738$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Photo in a row",
   "stem": "$8$ students, $3$ from Grade 9 and $5$ from Grade 10, stand in a row for a photo.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "In how many orders can they stand?",
     "sol": [
      {
       "p": "All eight are used, and the order matters."
      },
      {
       "w": "$8! = 40\\,320$",
       "r": "Arrange eight people.",
       "m": "A1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "k": "It is $8$ times the number for seven people, $5040$."
      }
     ],
     "ans": "$40\\,320$ orders"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "In how many orders do the $3$ Grade 9 students stand first, before all the others?",
     "sol": [
      {
       "p": "Arrange the two groups one after the other."
      },
      {
       "w": "Grade 9: $3! = 6$",
       "r": "Fill the first three places.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "Grade 10: $5! = 120$",
       "r": "Fill the other five places.",
       "m": "M1"
      },
      {
       "w": "$6 \\times 120 = 720$",
       "r": "Each order of one group goes with each order of the other.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         ""
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Place by place: $3 \\times 2 \\times 1 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$."
      }
     ],
     "ans": "$720$ orders"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "They stand in a random order. Find the probability of the event in (b), to $4$ decimal places.",
     "sol": [
      {
       "p": "Divide the orders that count by all orders."
      },
      {
       "w": "$\\dfrac{720}{40\\,320}$",
       "r": "Use parts (a) and (b).",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.0179$ $(0.017857\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "The three places of Grade 9 are one of ${}_{8}C_{3} = 56$ groups of places, and $\\dfrac{1}{56}$ is the same."
      }
     ],
     "ans": "$0.0179$"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Movie night",
   "stem": "A shelf has $10$ comedies and $6$ action films. Jin takes $4$ films at random.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "How many groups of $4$ films are there?",
     "sol": [
      {
       "p": "The films are taken together, so the order does not matter."
      },
      {
       "w": "${}_{16}C_{4} = 1820$",
       "r": "Choose $4$ of the $16$ films.",
       "m": "A1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "In order there would be $43\\,680$ ways, and each group has $24$ orders."
      }
     ],
     "ans": "$1820$ groups"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that all $4$ are comedies, to $4$ decimal places.",
     "sol": [
      {
       "p": "All four come from the $10$ comedies."
      },
      {
       "w": "$\\dfrac{{}_{10}C_{4}}{{}_{16}C_{4}} = \\dfrac{210}{1820}$",
       "r": "Count the groups with comedies only.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.1154$ $(0.115384\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Film by film: $\\dfrac{10}{16} \\times \\dfrac{9}{15} \\times \\dfrac{8}{14} \\times \\dfrac{7}{13}$ has the same value."
      }
     ],
     "ans": "$0.1154$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the probability of $3$ comedies and $1$ action film, to $4$ decimal places.",
     "sol": [
      {
       "p": "Choose from both groups, then multiply."
      },
      {
       "w": "${}_{10}C_{3} \\times {}_{6}C_{1} = 120 \\times 6$",
       "r": "Every group of comedies goes with every action film.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         ""
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$\\dfrac{720}{1820}$",
       "r": "Divide by all the groups.",
       "m": "M1"
      },
      {
       "w": "$= 0.3956$ $(0.395604\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "The most likely mix should be close to $4 \\times \\dfrac{10}{16} = 2.5$ comedies, and $3$ is close."
      }
     ],
     "ans": "$0.3956$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "The new drink",
   "stem": "A café gives $240$ guests a free cup of a new drink and asks if they like it.\n\n| ¦ Likes it ¦ Does not like it ¦ Total\n| Student ¦ $81$ ¦ $27$ ¦ $108$\n| Teacher ¦ $75$ ¦ $57$ ¦ $132$\n| Total ¦ $156$ ¦ $84$ ¦ $240$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Estimate the probability that a guest likes the drink.",
     "sol": [
      {
       "p": "Use the proportion for all the guests."
      },
      {
       "w": "$\\dfrac{156}{240} = 0.65$",
       "r": "Divide those who like it by all guests.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "$\\dfrac{84}{240} = 0.35$ is the rest."
      }
     ],
     "ans": "$0.65$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a student likes it. Compare it with (a).",
     "sol": [
      {
       "p": "Use only the row for students."
      },
      {
       "w": "$\\dfrac{81}{108} = 0.75$",
       "r": "Divide within the row.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "It is greater than $0.65$",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "Three of four students like it, since $3 \\times 27 = 81$."
      }
     ],
     "ans": "$0.75$, more than $0.65$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are \"student\" and \"likes it\" independent for these guests? Explain.",
     "sol": [
      {
       "p": "Use the two values from (a) and (b)."
      },
      {
       "w": "$P(\\text{likes it} \\mid \\text{student}) \\ne P(\\text{likes it})$",
       "r": "Compare $0.75$ with $0.65$.",
       "m": "M1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "w": "They are not independent. Students like the drink more often",
       "r": "Conclude in context.",
       "m": "A1"
      },
      {
       "k": "For independent events, $0.65 \\times 108 \\approx 70$ students would like it, not $81$."
      }
     ],
     "ans": "Not independent"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Two of the $240$ guests are chosen at random for a prize, one after the other. Find the probability that both like the drink, to $4$ decimal places.",
     "sol": [
      {
       "p": "The second guest is chosen from those who are left."
      },
      {
       "w": "$\\dfrac{156}{240} \\times \\dfrac{155}{239}$",
       "r": "One guest fewer in both numbers.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$= 0.4215$ $(0.421548\\ldots)$",
       "r": "Multiply and round.",
       "m": "A1"
      },
      {
       "k": "Since the group is large, $0.65^2 = 0.4225$ is almost the same."
      }
     ],
     "ans": "$0.4215$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Festival tickets",
   "stem": "$1200$ people buy tickets for a festival. $45\\%$ come on Saturday, $60\\%$ come on Sunday and every person comes on at least one of the days.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a person comes on both days.",
     "sol": [
      {
       "p": "Everyone comes on at least one day, so \"Saturday or Sunday\" has probability $1$."
      },
      {
       "w": "$1 = 0.45 + 0.60 - P(\\text{both})$",
       "r": "Put the values into the rule.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$P(\\text{both}) = 0.05$",
       "r": "Solve for the overlap.",
       "m": "A1"
      },
      {
       "k": "The sum $1.05$ is $0.05$ too large, because some people are counted twice."
      }
     ],
     "ans": "$0.05$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw a Venn diagram with numbers of people.",
     "sol": [
      {
       "p": "Find $5\\%$ of $1200$ for the middle, then fill the rest."
      },
      {
       "w": "Both: $60$, Saturday only: $540 - 60 = 480$, Sunday only: $720 - 60 = 660$",
       "r": "Take the overlap away from $540$ and $720$.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "[[venn Saturday Sunday | 480 | 60 | 660 | 0]]",
       "r": "Nobody is outside.",
       "m": "A1"
      },
      {
       "k": "$480 + 60 + 660$ makes $1200$ people."
      }
     ],
     "ans": "Regions $480$, $60$, $660$ and $0$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "$30\\%$ of those who come on both days camp, and $8\\%$ of the others camp. How many people camp?",
     "sol": [
      {
       "p": "Split the $1200$ people into the two groups."
      },
      {
       "w": "$0.30 \\times 60 = 18$ and $0.08 \\times 1140 = 91.2$",
       "r": "Find the campers in each group.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$18 + 91.2 = 109.2$, so about $109$ people",
       "r": "Add the two groups.",
       "m": "A1"
      },
      {
       "k": "$109.2$ is $9.1\\%$ of $1200$, close to $8\\%$, because the second group is much larger."
      }
     ],
     "ans": "About $109$ people"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A person camps. Find the probability that this person comes on both days, to $3$ significant figures.",
     "sol": [
      {
       "p": "The campers are now the whole. Use the values of (c) without rounding."
      },
      {
       "w": "$\\dfrac{18}{109.2}$",
       "r": "Put the campers of the first group on top.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.165$ $(0.164835\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Without the condition it was $0.05$, so camping makes \"both days\" more likely."
      }
     ],
     "ans": "$0.165$"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    3,
    6
   ],
   "calc": true
  },
  {
   "id": "s5-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "School council",
   "stem": "A council has $12$ members, $7$ from high school and $5$ from middle school.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "In how many ways can they choose a leader and a helper? One person cannot have both jobs.",
     "sol": [
      {
       "p": "The two jobs differ, so the order of the choice matters."
      },
      {
       "w": "${}_{12}P_{2} = 12 \\times 11$",
       "r": "First the leader, then the helper.",
       "m": "M1",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 12$, $r = 2$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "w": "$= 132$",
       "r": "Multiply the two numbers.",
       "m": "A1"
      },
      {
       "k": "There are $66$ pairs of members, and each pair can share the jobs in $2$ ways."
      }
     ],
     "ans": "$132$ ways"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "In how many ways can they choose a group of $4$ to plan a party?",
     "sol": [
      {
       "p": "All four have the same task, so count groups."
      },
      {
       "w": "${}_{12}C_{4} = \\dfrac{12 \\times 11 \\times 10 \\times 9}{4 \\times 3 \\times 2 \\times 1}$",
       "r": "Divide by the orders of the group.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 12$, $r = 4$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$= 495$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "In order there are $11\\,880$ ways, which is $24 \\times 495$."
      }
     ],
     "ans": "$495$ ways"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The group of $4$ is chosen at random. Find the probability that it has at least one member from middle school, to $4$ decimal places.",
     "sol": [
      {
       "p": "Only one case is left out: all four come from high school."
      },
      {
       "w": "${}_{7}C_{4} = 35$",
       "r": "Count the groups with high school members only.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$1 - \\dfrac{35}{495}$",
       "r": "Subtract from $1$.",
       "m": "M1",
       "rules": [
        [
         "At least one",
         "$P(\\text{at least one}) = 1 - P(\\text{none})$",
         ""
        ]
       ],
       "y": "\"None\" is the only case left out, so it is quicker to find that one case."
      },
      {
       "w": "$= 0.9293$ $(0.929292\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Member by member: $\\dfrac{7}{12} \\times \\dfrac{6}{11} \\times \\dfrac{5}{10} \\times \\dfrac49 \\approx 0.0707$ for \"none\"."
      }
     ],
     "ans": "$0.9293$"
    }
   ],
   "marks": 7,
   "pages": [
    7,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "s5-b-s-m1",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A game wins with probability $0.3$. You simulate it many times. Which statement is most likely to be true?",
   "opts": [
    {
     "t": "After $10$ games, there are exactly $3$ wins.",
     "fb": "Short runs can differ a lot.",
     "ok": false,
     "y": "Took the long run for a promise about $10$ games."
    },
    {
     "t": "After $4$ losses in a row, the next game wins with a probability above $0.3$.",
     "fb": "The game does not remember.",
     "ok": false,
     "y": "Expected a win to be due."
    },
    {
     "t": "After $5000$ games, there are exactly $1500$ wins.",
     "fb": "The count hardly ever fits exactly.",
     "ok": false,
     "y": "Took \"close to\" for \"equal to\"."
    },
    {
     "t": "After $5000$ games, the proportion of wins is close to $0.3$.",
     "fb": "The proportion settles in the long run.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look for a statement about a proportion in many trials."
    },
    {
     "w": "The proportion gets closer to $0.3$",
     "r": "More trials make it more stable.",
     "rules": [
      [
       "Law of large numbers",
       "with more and more trials, the proportion gets closer to the probability",
       ""
      ]
     ],
     "y": "Early streaks are not paid back. They only count for less and less among many trials."
    },
    {
     "k": "$1480$ wins in $5000$ games would give $0.296$, close to $0.3$ but not exact."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "Two fair dice are rolled. You want the probability that the two numbers are different. What is the fastest way?",
   "opts": [
    {
     "t": "List all $30$ outcomes with different numbers",
     "fb": "It works, but it takes long.",
     "ok": false,
     "y": "Did not use the opposite event."
    },
    {
     "t": "Multiply $\\dfrac56$ by $\\dfrac56$",
     "fb": "This is \"no six\" with two dice.",
     "ok": false,
     "y": "Used a product that answers another question."
    },
    {
     "t": "Use $\\dfrac12$, because they are equal or different",
     "fb": "Two cases need not be equally likely.",
     "ok": false,
     "y": "Took two outcomes as equally likely."
    },
    {
     "t": "Find the probability of equal numbers and subtract it from $1$",
     "fb": "Only $6$ outcomes to count.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare the sizes of the event and its opposite. Count the smaller one."
    },
    {
     "w": "$P(\\text{equal}) = \\dfrac{6}{36} = \\dfrac16$",
     "r": "Count $1$ and $1$, $2$ and $2$, up to $6$ and $6$.",
     "rules": [
      [
       "Equally likely outcomes",
       "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
       ""
      ]
     ],
     "y": "Each outcome has the same share of the total $1$, so counting them is enough."
    },
    {
     "w": "$1 - \\dfrac16 = \\dfrac56$",
     "r": "Take the opposite event.",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       ""
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "k": "Whatever the first die shows, $5$ of $6$ numbers on the second die are different."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-m3",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "[[venn Swim Run | 0.31 | 0.24 | 0.27 | 0.18]]\n\nThe diagram shows the probabilities for a member of a sports club. What is the probability that a member swims or runs?",
   "opts": [
    {
     "t": "$0.24$",
     "fb": "This is \"swims and runs\".",
     "ok": false,
     "y": "Mixed up \"or\" and \"and\"."
    },
    {
     "t": "$1.06$",
     "fb": "The overlap was counted twice.",
     "ok": false,
     "y": "Added $0.55$ and $0.51$ without subtracting."
    },
    {
     "t": "$0.82$",
     "fb": "All three regions inside the circles.",
     "ok": true
    },
    {
     "t": "$0.58$",
     "fb": "Members who do both belong to \"or\" as well.",
     "ok": false,
     "y": "Left out the overlap."
    }
   ],
   "sol": [
    {
     "p": "Add the regions that lie in at least one circle."
    },
    {
     "w": "$0.31 + 0.24 + 0.27 = 0.82$",
     "r": "Each region counts once.",
     "rules": [
      [
       "Regions of a Venn diagram",
       "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
       ""
      ]
     ],
     "y": "Each outcome lies in exactly one region."
    },
    {
     "k": "The rule gives the same: $0.55 + 0.51 - 0.24 = 0.82$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Of the people who buy a ticket online, $30\\%$ are under $20$. Of the people under $20$ who buy a ticket, $85\\%$ buy it online. Which statement is right?",
   "opts": [
    {
     "t": "$P(\\text{online} \\mid \\text{under } 20) = 0.85$",
     "fb": "The age group is the condition.",
     "ok": true
    },
    {
     "t": "$30\\%$ of the people under $20$ buy online.",
     "fb": "It is $85\\%$.",
     "ok": false,
     "y": "Read the first sentence in the wrong direction."
    },
    {
     "t": "$P(\\text{online and under } 20) = 0.85$",
     "fb": "The $85\\%$ are counted within one age group.",
     "ok": false,
     "y": "Read a conditional probability as a joint one."
    },
    {
     "t": "$P(\\text{under } 20 \\mid \\text{online}) = 0.85$",
     "fb": "This one is $0.30$.",
     "ok": false,
     "y": "Swapped the event and the condition."
    }
   ],
   "sol": [
    {
     "p": "After \"of the people...\" comes the condition."
    },
    {
     "w": "\"Of the people under $20$\": the condition is \"under $20$\"",
     "r": "Write it after the bar.",
     "rules": [
      [
       "Conditional probability rule",
       "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
       ""
      ]
     ],
     "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
    },
    {
     "k": "With $300$ online buyers, $90$ are under $20$. These $90$ are $85\\%$ of about $106$ young buyers, so both percents can be true."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A basket has $4$ apples and $6$ pears. Two pieces are taken one after the other. In which case are \"first is an apple\" and \"second is an apple\" independent?",
   "opts": [
    {
     "t": "In both cases",
     "fb": "Without putting it back, the first piece changes the chance.",
     "ok": false,
     "y": "Thought that random always means independent."
    },
    {
     "t": "In neither case",
     "fb": "If it goes back, nothing changes.",
     "ok": false,
     "y": "Thought that two draws always affect each other."
    },
    {
     "t": "The first piece does not go back.",
     "fb": "Then $3$ or $4$ apples are left.",
     "ok": false,
     "y": "Did not see that the basket changes."
    },
    {
     "t": "The first piece goes back before the second is taken.",
     "fb": "The basket is the same for both.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Ask if the first piece changes the basket for the second one."
    },
    {
     "w": "With putting back: $\\dfrac{4}{10}$ both times",
     "r": "Same chance, so independent.",
     "rules": [
      [
       "Test for independence",
       "$P(A \\mid B) = P(A)$",
       ""
      ]
     ],
     "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
    },
    {
     "k": "Without putting back, the second chance is $\\dfrac39$ after an apple and $\\dfrac49$ after a pear."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "[[tree Sunny 0.6 > Picnic 0.7, None 0.3 | Cloudy 0.4 > Picnic 0.2, None 0.8]]\n\nWhat does the number $0.2$ in the tree tell you?",
   "opts": [
    {
     "t": "The probability of a cloudy day with a picnic is $0.2$.",
     "fb": "That is $0.4 \\times 0.2 = 0.08$.",
     "ok": false,
     "y": "Took a branch for a whole path."
    },
    {
     "t": "If it is cloudy, the probability of a picnic is $0.2$.",
     "fb": "It stands behind \"cloudy\".",
     "ok": true
    },
    {
     "t": "If there is a picnic, the probability of clouds is $0.2$.",
     "fb": "The condition comes first in the tree.",
     "ok": false,
     "y": "Read the tree from right to left."
    },
    {
     "t": "The probability of a picnic is $0.2$.",
     "fb": "Both paths to \"picnic\" are needed for that.",
     "ok": false,
     "y": "Left out the condition."
    }
   ],
   "sol": [
    {
     "p": "Find the start of the branch. It shows what has already happened."
    },
    {
     "w": "$P(\\text{picnic} \\mid \\text{cloudy}) = 0.2$",
     "r": "The branch starts at \"cloudy\".",
     "rules": [
      [
       "General multiplication rule",
       "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
       ""
      ]
     ],
     "y": "Take the share with $A$, then the share of those that also has $B$."
    },
    {
     "k": "The probability of a picnic on any day is $0.42 + 0.08 = 0.5$, a different number."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A museum has $9$ paintings and hangs $4$ of them in a row. How many ways are there?",
   "opts": [
    {
     "t": "$24$",
     "fb": "This is the number of orders of $4$ chosen paintings.",
     "ok": false,
     "y": "Did not choose the paintings."
    },
    {
     "t": "$6561$",
     "fb": "One painting cannot hang in two places.",
     "ok": false,
     "y": "Used $9^4$."
    },
    {
     "t": "$126$",
     "fb": "Different orders in the row count as different ways.",
     "ok": false,
     "y": "Used ${}_{9}C_{4}$."
    },
    {
     "t": "$3024$",
     "fb": "$9 \\times 8 \\times 7 \\times 6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A row has a first and a last place, so the order matters. A painting is used once."
    },
    {
     "w": "${}_{9}P_{4} = 9 \\times 8 \\times 7 \\times 6 = 3024$",
     "r": "Four factors for four places.",
     "rules": [
      [
       "Permutations formula",
       "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
       "$n = 9$, $r = 4$"
      ]
     ],
     "y": "There is one choice fewer for each new place."
    },
    {
     "k": "Choose the paintings in $126$ ways, then order them in $24$ ways: $126 \\times 24 = 3024$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-m8",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A box has $5$ new and $7$ old batteries. Three are taken at random. What is the probability that exactly two are new, to $3$ significant figures?",
   "opts": [
    {
     "t": "$0.318$",
     "fb": "$70$ of the $220$ groups.",
     "ok": true
    },
    {
     "t": "$0.0455$",
     "fb": "The old battery must be chosen too.",
     "ok": false,
     "y": "Used only ${}_{5}C_{2} = 10$ on top."
    },
    {
     "t": "$0.106$",
     "fb": "The old battery can come first, second or third.",
     "ok": false,
     "y": "Used only one of three orders."
    },
    {
     "t": "$0.0530$",
     "fb": "Top and bottom must both be without order.",
     "ok": false,
     "y": "Divided by ${}_{12}P_{3}$."
    }
   ],
   "sol": [
    {
     "p": "Choose two of the $5$ new ones and one of the $7$ old ones."
    },
    {
     "w": "${}_{5}C_{2} \\times {}_{7}C_{1} = 10 \\times 7 = 70$",
     "r": "Count the groups with two new ones.",
     "rules": [
      [
       "Combinations formula",
       "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
       ""
      ]
     ],
     "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
    },
    {
     "w": "$\\dfrac{70}{{}_{12}C_{3}} = \\dfrac{70}{220} = 0.318$ $(0.318181\\ldots)$",
     "r": "Divide by all groups of three.",
     "rules": [
      [
       "Equally likely outcomes",
       "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
       ""
      ]
     ],
     "y": "Each outcome has the same share of the total $1$, so counting them is enough."
    },
    {
     "k": "One order has $\\dfrac{5}{12} \\times \\dfrac{4}{11} \\times \\dfrac{7}{10} = 0.106$, and three orders give $0.318$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Buttons that fall",
   "stem": "A button can land with its flat side up or down. In a class, each student drops one button $25$ times. The graph shows the proportion of \"flat side up\" for all drops together.\n\n[[scatter 0 600 100 0.2 0.7 0.1 | dots 25,0.56 50,0.48 75,0.44 100,0.46 150,0.4 200,0.427 250,0.42 300,0.41 350,0.417 400,0.413 450,0.42 500,0.414 550,0.416 600,0.415 | xl Number of drops | yl Proportion flat side up]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe how the proportion changes.",
     "sol": [
      {
       "p": "Compare the left part of the graph with the right part."
      },
      {
       "w": "At first the proportion jumps, from $0.56$ down to $0.40$",
       "r": "Describe the first drops.",
       "m": "A1"
      },
      {
       "w": "After about $300$ drops it stays close to $0.41$ or $0.42$",
       "r": "Describe the later drops.",
       "m": "A1",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "One new drop changes a proportion of $25$ drops a lot, but hardly changes one of $600$."
      }
     ],
     "ans": "It jumps at first and then settles near $0.415$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "After $600$ drops, $249$ had the flat side up. Estimate the probability.",
     "sol": [
      {
       "p": "Use all the drops."
      },
      {
       "w": "$\\dfrac{249}{600} = 0.415$",
       "r": "Divide by the number of drops.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "This is the height of the last point."
      }
     ],
     "ans": "$0.415$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Nan's own $25$ drops gave $0.56$. Nan says, \"Our class made a mistake.\" Reply.",
     "sol": [
      {
       "p": "Think about how much a proportion can change in $25$ drops."
      },
      {
       "w": "$0.56$ is $14$ of $25$ drops, and about $10$ were expected",
       "r": "Compare the counts.",
       "m": "A1"
      },
      {
       "w": "A difference of about $4$ in such a small number of drops can happen by chance",
       "r": "Reply to Nan.",
       "m": "R1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "$0.415 \\times 25 = 10.375$."
      }
     ],
     "ans": "No mistake is needed; $25$ drops vary a lot"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Days until delivery",
   "stem": "The table shows the probability for the number of days until a package comes.\n\n| Days ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ or more\n| Probability ¦ $0.12$ ¦ $0.33$ ¦ $0.28$ ¦ $0.16$ ¦ $h$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find $h$.",
     "sol": [
      {
       "p": "All the probabilities together make $1$."
      },
      {
       "w": "$h = 1 - (0.12 + 0.33 + 0.28 + 0.16) = 0.11$",
       "r": "Subtract the known values from $1$.",
       "m": "A1",
       "rules": [
        [
         "Probability distribution",
         "every probability is from $0$ to $1$, and all of them add to $1$",
         ""
        ]
       ],
       "y": "Exactly one of the listed values happens each time, so the chances share out the whole."
      },
      {
       "k": "$0.89 + 0.11$ is $1$."
      }
     ],
     "ans": "$h = 0.11$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a package comes within $3$ days.",
     "sol": [
      {
       "p": "\"Within $3$ days\" means $1$, $2$ or $3$ days."
      },
      {
       "w": "$0.12 + 0.33 + 0.28$",
       "r": "Add the first three values.",
       "m": "M1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "$= 0.73$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The other packages need $4$ days or more: $0.16 + 0.11 = 0.27$."
      }
     ],
     "ans": "$0.73$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The company sends $2500$ packages. How many do you expect to need $4$ days or more?",
     "sol": [
      {
       "p": "Find the probability first, then use the long run."
      },
      {
       "w": "$0.16 + 0.11 = 0.27$",
       "r": "Add the last two values.",
       "m": "M1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "$0.27 \\times 2500 = 675$",
       "r": "Take this proportion of the packages.",
       "m": "A1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "A quarter of $2500$ is $625$, and $27\\%$ is a little more."
      }
     ],
     "ans": "$675$ packages"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two problems with a car",
   "stem": "For used cars at a dealer, $P(\\text{scratch}) = 0.42$, $P(\\text{worn tires}) = 0.25$ and $P(\\text{scratch or worn tires}) = 0.52$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a car has both problems.",
     "sol": [
      {
       "p": "Three of the four numbers in the addition rule are known."
      },
      {
       "w": "$0.52 = 0.42 + 0.25 - P(\\text{both})$",
       "r": "Put the values into the rule.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$P(\\text{both}) = 0.15$",
       "r": "Solve for the overlap.",
       "m": "A1"
      },
      {
       "k": "It is less than both $0.42$ and $0.25$, as an overlap must be."
      }
     ],
     "ans": "$0.15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw a Venn diagram.",
     "sol": [
      {
       "p": "Fill the overlap from (a), then the two sides, then the outside."
      },
      {
       "w": "Scratch only: $0.27$, tires only: $0.10$, neither: $0.48$",
       "r": "Subtract $0.15$ from each event, and $0.52$ from $1$.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "[[venn Scratch Tires | 0.27 | 0.15 | 0.1 | 0.48]]",
       "r": "Write in the probabilities.",
       "m": "A1"
      },
      {
       "k": "$0.27 + 0.15 + 0.10 + 0.48$ is $1$."
      }
     ],
     "ans": "Regions $0.27$, $0.15$, $0.10$ and $0.48$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A buyer accepts at most one of the two problems. Find the probability that a car is fine for this buyer.",
     "sol": [
      {
       "p": "\"At most one\" leaves out only the overlap."
      },
      {
       "w": "$1 - 0.15$",
       "r": "Take the opposite of \"both\".",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 0.85$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Adding the other three regions gives $0.27 + 0.10 + 0.48 = 0.85$."
      }
     ],
     "ans": "$0.85$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Subjects and homework",
   "stem": "A school asks $180$ students which homework they do first.\n\n| ¦ Math ¦ English ¦ Science ¦ Total\n| Grade 8 ¦ $42$ ¦ $30$ ¦ $12$ ¦ $84$\n| Grade 9 ¦ $33$ ¦ $27$ ¦ $36$ ¦ $96$\n| Total ¦ $75$ ¦ $57$ ¦ $48$ ¦ $180$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(\\text{Math} \\mid \\text{Grade 8})$ and say what it means.",
     "sol": [
      {
       "p": "Grade 8 is the condition, so use its row."
      },
      {
       "w": "$\\dfrac{42}{84} = 0.5$",
       "r": "Divide by the row total.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "Half of the Grade 8 students do Math first",
       "r": "Say it in context.",
       "m": "A1"
      },
      {
       "k": "The other two values of the row, $30$ and $12$, also add to $42$."
      }
     ],
     "ans": "$0.5$: half of the Grade 8 students do Math first"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(\\text{Grade 9} \\mid \\text{Science})$.",
     "sol": [
      {
       "p": "Science is the condition now, so use its column."
      },
      {
       "w": "$\\dfrac{36}{48}$",
       "r": "Divide by the column total.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.75$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The other $12$ of the $48$ students are in Grade 8."
      }
     ],
     "ans": "$0.75$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A student does not do Math first. Find the probability that this student is in Grade 9, to $3$ significant figures.",
     "sol": [
      {
       "p": "The new whole is English and Science together."
      },
      {
       "w": "$\\dfrac{27 + 36}{57 + 48} = \\dfrac{63}{105}$",
       "r": "Add the two columns.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.600$",
       "r": "Work it out. The value is exact.",
       "m": "A1"
      },
      {
       "k": "In Grade 8 there are $30 + 12 = 42$ such students, and $\\dfrac{42}{105} = 0.4$."
      }
     ],
     "ans": "$0.600$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f5",
   "type": "frq",
   "level": "Advanced",
   "title": "A chain of steps",
   "stem": "A robot does a job in steps. Each step works with probability $0.97$, independently of the others.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A job has $10$ steps. Find the probability that all of them work, to $4$ decimal places.",
     "sol": [
      {
       "p": "All steps must work, one after another."
      },
      {
       "w": "$0.97^{10}$",
       "r": "Multiply ten equal probabilities.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$= 0.7374$ $(0.737424\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "The expected number of failed steps is $0.3$, so most jobs should be fine."
      }
     ],
     "ans": "$0.7374$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "What is the greatest number of steps for which the job works with a probability of at least $0.5$?",
     "sol": [
      {
       "p": "Each step makes the probability smaller. Find where it falls below one half."
      },
      {
       "w": "$0.97^n \\ge 0.5$",
       "r": "Let $n$ be the number of steps.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$0.97^{22} = 0.5117$ and $0.97^{23} = 0.4963$",
       "r": "Try values on the calculator.",
       "m": "M1"
      },
      {
       "w": "$n = 22$",
       "r": "Take the last value that is at least $0.5$.",
       "m": "A1"
      },
      {
       "k": "With logarithms, $\\dfrac{\\ln 0.5}{\\ln 0.97} \\approx 22.8$, and $22$ is the whole number below."
      }
     ],
     "ans": "$22$ steps"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Engineers find that a failed step often makes the next step fail too. Is the answer in (a) then still right? Explain.",
     "sol": [
      {
       "p": "Ask which rule part (a) needs."
      },
      {
       "w": "The steps are not independent, so multiplying $0.97$ ten times is not right",
       "r": "Name the condition that fails.",
       "m": "R1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "w": "A conditional probability is needed for each step: the chance that it works if the steps before it worked",
       "r": "Say what to use.",
       "m": "A1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "k": "In the extreme case all steps work or fail together, and the job works with probability $0.97$."
      }
     ],
     "ans": "No, the steps are not independent"
    }
   ],
   "marks": 7,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two doctors",
   "stem": "A clinic has two doctors. $55\\%$ of the patients see Dr. Lin, the others see Dr. Suda. $12\\%$ of Dr. Lin's patients and $20\\%$ of Dr. Suda's patients come back within a week.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a tree diagram.",
     "sol": [
      {
       "p": "First branch: the doctor. Second branch: does the patient come back?"
      },
      {
       "w": "Dr. Suda: $0.45$. Not back: $0.88$ and $0.80$",
       "r": "Each pair of branches makes $1$.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "[[tree Lin 0.55 > Back 0.12, Not_back 0.88 | Suda 0.45 > Back 0.2, Not_back 0.8]]",
       "r": "Write the values on the branches.",
       "m": "A1"
      },
      {
       "k": "The second branches differ, so \"doctor\" and \"back\" are not independent."
      }
     ],
     "ans": "A tree with $0.55, 0.45$, then $0.12, 0.88$ and $0.20, 0.80$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a patient comes back within a week.",
     "sol": [
      {
       "p": "Two paths end in \"back\"."
      },
      {
       "w": "$0.55 \\times 0.12 + 0.45 \\times 0.20$",
       "r": "Multiply along the paths and add.",
       "m": "M1",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$= 0.066 + 0.09 = 0.156$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The mean of $12\\%$ and $20\\%$ is $16\\%$. The result is a bit less, since Dr. Lin has more patients."
      }
     ],
     "ans": "$0.156$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A patient comes back. Find the probability that this patient saw Dr. Lin, to $3$ significant figures.",
     "sol": [
      {
       "p": "\"Back\" is known. Take the share of Dr. Lin's path."
      },
      {
       "w": "$\\dfrac{0.066}{0.156}$",
       "r": "Divide the path by the answer to (b).",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.423$ $(0.423076\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "It is lower than $0.55$, because Dr. Lin's patients come back less often."
      }
     ],
     "ans": "$0.423$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Lockers and codes",
   "stem": "A locker has a code of $3$ different letters from the $8$ letters A to H.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many codes are there?",
     "sol": [
      {
       "p": "The letters are different and their order matters."
      },
      {
       "w": "${}_{8}P_{3} = 8 \\times 7 \\times 6$",
       "r": "One letter fewer for each place.",
       "m": "M1",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 8$, $r = 3$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "w": "$= 336$",
       "r": "Multiply the three numbers.",
       "m": "A1"
      },
      {
       "k": "If letters could repeat, there would be $8^3 = 512$ codes, which is more."
      }
     ],
     "ans": "$336$ codes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many of the codes begin with A or B?",
     "sol": [
      {
       "p": "Fill the first place with one of two letters, then the others."
      },
      {
       "w": "$2 \\times 7 \\times 6$",
       "r": "Seven letters are left for the second place.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         ""
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$= 84$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Two of the $8$ letters are allowed in the first place, and $\\dfrac28$ of $336$ is $84$."
      }
     ],
     "ans": "$84$ codes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "You know that the code uses A, C and H, but not the order. You try three different codes. Find the probability that you open the locker.",
     "sol": [
      {
       "p": "Count the orders of three known letters."
      },
      {
       "w": "$3! = 6$ possible codes",
       "r": "Arrange A, C and H.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$\\dfrac36 = 0.5$",
       "r": "You try three of the six.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The six codes are ACH, AHC, CAH, CHA, HAC and HCA."
      }
     ],
     "ans": "$0.5$"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Team for a quiz",
   "stem": "$9$ students want to take part in a quiz, $4$ boys and $5$ girls. A team of $3$ is chosen at random.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "How many teams are possible?",
     "sol": [
      {
       "p": "A team is a group without an order."
      },
      {
       "w": "${}_{9}C_{3} = 84$",
       "r": "Choose $3$ of the $9$ students.",
       "m": "A1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "$\\dfrac{9 \\times 8 \\times 7}{3!} = \\dfrac{504}{6}$."
      }
     ],
     "ans": "$84$ teams"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the team has only girls, to $4$ decimal places.",
     "sol": [
      {
       "p": "All three must come from the $5$ girls."
      },
      {
       "w": "$\\dfrac{{}_{5}C_{3}}{84} = \\dfrac{10}{84}$",
       "r": "Count the teams with girls only.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.1190$ $(0.119047\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Student by student: $\\dfrac59 \\times \\dfrac48 \\times \\dfrac37 = \\dfrac{60}{504}$, the same value."
      }
     ],
     "ans": "$0.1190$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the probability that the team has more boys than girls, to $4$ decimal places.",
     "sol": [
      {
       "p": "This means $2$ boys and $1$ girl, or $3$ boys."
      },
      {
       "w": "${}_{4}C_{2} \\times 5 + {}_{4}C_{3} = 30 + 4 = 34$",
       "r": "Count the teams of both kinds and add.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$\\dfrac{34}{84}$",
       "r": "Divide by all the teams.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.4048$ $(0.404761\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Teams with more girls: ${}_{5}C_{2} \\times 4 + 10 = 50$, and $34 + 50 = 84$."
      }
     ],
     "ans": "$0.4048$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A wheel at the fair",
   "stem": "A wheel has $20$ equal parts: $1$ gold, $4$ silver and $15$ white. The spins are independent.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability of gold or silver in one spin.",
     "sol": [
      {
       "p": "The parts are equal, so count them."
      },
      {
       "w": "$\\dfrac{1}{20} + \\dfrac{4}{20}$",
       "r": "One part cannot be gold and silver.",
       "m": "M1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "$= \\dfrac{5}{20} = 0.25$",
       "r": "Add the parts.",
       "m": "A1"
      },
      {
       "k": "White has $\\dfrac{15}{20} = 0.75$, the rest."
      }
     ],
     "ans": "$0.25$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that three spins in a row are all white, to $4$ decimal places.",
     "sol": [
      {
       "p": "\"All\" with independent spins: multiply."
      },
      {
       "w": "$0.75^3$",
       "r": "Use the probability of white three times.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$= 0.4219$ $(0.421875)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "As a fraction it is $\\dfrac{27}{64}$, a little less than one half."
      }
     ],
     "ans": "$0.4219$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the probability of at least one gold or silver in three spins, to $4$ decimal places.",
     "sol": [
      {
       "p": "The opposite is \"all white\"."
      },
      {
       "w": "$1 - 0.421875$",
       "r": "Use the unrounded value from (b).",
       "m": "M1",
       "rules": [
        [
         "At least one",
         "$P(\\text{at least one}) = 1 - P(\\text{none})$",
         ""
        ]
       ],
       "y": "\"None\" is the only case left out, so it is quicker to find that one case."
      },
      {
       "w": "$= 0.5781$ $(0.578125)$",
       "r": "Subtract and round.",
       "m": "A1"
      },
      {
       "k": "Exactly one such spin has probability $3 \\times 0.25 \\times 0.75^2 \\approx 0.4219$, and more than one adds $0.15625$."
      }
     ],
     "ans": "$0.5781$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "In one evening the wheel is spun $480$ times, and gold comes $39$ times. The expected number is $24$. In a simulation of a fair wheel, $39$ or more gold results came in $2$ of $1000$ trials. What do you conclude?",
     "sol": [
      {
       "p": "See how often a fair wheel gives such a result."
      },
      {
       "w": "$\\dfrac{2}{1000} = 0.002$, far below $5\\%$",
       "r": "Find the proportion of trials.",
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
       "w": "There is convincing evidence that gold comes more often than $\\dfrac{1}{20}$ of the time on this wheel",
       "r": "Conclude in context.",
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
       "k": "$\\dfrac{39}{480} \\approx 0.081$, compared with $0.05$."
      }
     ],
     "ans": "Convincing evidence that the wheel gives gold too often"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    5
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Glasses and screens",
   "stem": "In a town, $62\\%$ of the people work with a computer. $45\\%$ of these people wear glasses. Of the people who do not work with a computer, $30\\%$ wear glasses.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a person works with a computer and wears glasses.",
     "sol": [
      {
       "p": "Take $45\\%$ of the first group."
      },
      {
       "w": "$0.62 \\times 0.45$",
       "r": "Multiply along the path.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$= 0.279$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "A bit less than half of $0.62$, so a value a bit below $0.31$ fits."
      }
     ],
     "ans": "$0.279$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a person wears glasses.",
     "sol": [
      {
       "p": "Add the people with glasses from the second group."
      },
      {
       "w": "$0.279 + 0.38 \\times 0.30$",
       "r": "The second group has $38\\%$ of the people.",
       "m": "M1",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$= 0.279 + 0.114 = 0.393$",
       "r": "Add the two paths.",
       "m": "A1"
      },
      {
       "k": "The value is between $30\\%$ and $45\\%$."
      }
     ],
     "ans": "$0.393$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Show the four regions in a Venn diagram.",
     "sol": [
      {
       "p": "Use the joint probability from (a) for the overlap."
      },
      {
       "w": "Computer only: $0.341$, glasses only: $0.114$, neither: $0.266$",
       "r": "Use $0.62 - 0.279$, part (b) and $0.38 - 0.114$.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "[[venn Computer Glasses | 0.341 | 0.279 | 0.114 | 0.266]]",
       "r": "Write in the probabilities.",
       "m": "A1"
      },
      {
       "k": "The glasses circle has $0.279 + 0.114$, the answer to (b)."
      }
     ],
     "ans": "Regions $0.341$, $0.279$, $0.114$ and $0.266$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A person wears glasses. Find the probability that this person works with a computer, to $3$ significant figures.",
     "sol": [
      {
       "p": "The glasses circle is the new whole."
      },
      {
       "w": "$\\dfrac{0.279}{0.393}$",
       "r": "Divide the overlap by the circle.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.710$ $(0.709923\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "It is higher than $0.62$, because glasses are more common in the first group."
      }
     ],
     "ans": "$0.710$"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    4,
    6
   ],
   "calc": true
  },
  {
   "id": "s5-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A music show",
   "stem": "$14$ songs are ready for a school show, $9$ in English and $5$ in Thai.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The show has a first, a second and a third song. In how many ways can these three be chosen from the $14$?",
     "sol": [
      {
       "p": "The places are different, so the order matters."
      },
      {
       "w": "${}_{14}P_{3} = 14 \\times 13 \\times 12$",
       "r": "Fill three places.",
       "m": "M1",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 14$, $r = 3$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "w": "$= 2184$",
       "r": "Multiply the three numbers.",
       "m": "A1"
      },
      {
       "k": "As groups there are $364$, and each group has $6$ orders."
      }
     ],
     "ans": "$2184$ ways"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The teacher chooses $3$ songs for a recording, in no special order. In how many ways can $2$ English songs and $1$ Thai song be chosen?",
     "sol": [
      {
       "p": "Choose from each language, then multiply."
      },
      {
       "w": "${}_{9}C_{2} \\times {}_{5}C_{1} = 36 \\times 5$",
       "r": "Each English pair goes with each Thai song.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$= 180$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "This is less than all $364$ groups, and more than a third of them, since most songs are in English."
      }
     ],
     "ans": "$180$ ways"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The $3$ songs are chosen at random. Find the probability of $2$ English songs and $1$ Thai song, to $4$ decimal places.",
     "sol": [
      {
       "p": "Divide the groups from (b) by all groups of three."
      },
      {
       "w": "$\\dfrac{180}{364}$",
       "r": "All groups: ${}_{14}C_{3} = 364$.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.4945$ $(0.494505\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "With orders: $3 \\times \\dfrac{9}{14} \\times \\dfrac{8}{13} \\times \\dfrac{5}{12}$ has the same value."
      }
     ],
     "ans": "$0.4945$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the probability that the $3$ songs are not all in the same language, to $4$ decimal places.",
     "sol": [
      {
       "p": "The opposite has two cases: all English or all Thai."
      },
      {
       "w": "$\\dfrac{{}_{9}C_{3} + {}_{5}C_{3}}{364} = \\dfrac{84 + 10}{364} = \\dfrac{94}{364}$",
       "r": "Count the groups with one language.",
       "m": "M1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "$1 - \\dfrac{94}{364} = 0.7418$ $(0.741758\\ldots)$",
       "r": "Take the opposite and round.",
       "m": "A1",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         ""
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "k": "Two English and one Thai: $180$. One English and two Thai: $90$. Together $\\dfrac{270}{364}$."
      }
     ],
     "ans": "$0.7418$"
    }
   ],
   "marks": 8,
   "pages": [
    7,
    8
   ],
   "calc": true
  }
 ]
};
