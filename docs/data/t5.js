window.UNITS=window.UNITS||{};
window.UNITS.t5={
 "id": "t5",
 "no": 5,
 "title": "Exponential and Logarithmic Functions",
 "pages": [
  {
   "n": 1,
   "title": "Exponential growth and decay models",
   "skills": "5.01",
   "topic": "Exponential functions",
   "uses": [],
   "goal": "Write, read and use a model for something that grows or shrinks by the same percent in each period.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A town has $400\\,(1.08)^t$ homes after $t$ years. What is the best meaning of $1.08$?",
     "opts": [
      {
       "t": "The town gains $108\\%$ each year",
       "fb": "The growth is the part above $100\\%$.",
       "ok": false,
       "y": "Took the factor as the growth rate."
      },
      {
       "t": "The town gains $8$ homes each year",
       "fb": "An exponential model multiplies.",
       "ok": false,
       "y": "Read the factor as a number of homes."
      },
      {
       "t": "The number of homes grows by $8\\%$ each year",
       "fb": "The factor is $1$ plus the rate.",
       "ok": true
      },
      {
       "t": "The town starts with $1.08$ homes",
       "fb": "The start is $400$.",
       "ok": false,
       "y": "Mixed up the start and the factor."
      }
     ],
     "sol": [
      {
       "p": "Compare the base with $1$."
      },
      {
       "f": "[[geo auto 320 100 | poly 0,0 9,0 9,1.2 0,1.2 | name 4.5,0.6 400 | name -1.79,0.6 one year | poly 0,-1.75 9,-1.75 9,-0.55 0,-0.55 | name 4.5,-1.15 400 | part 9,-1.75 9.9,-1.75 9.9,-0.55 9,-0.55 | tag 9.9,-1.15 e 8% more | name -1.79,-1.15 next year]]",
       "c": "Each year has all of the last one and $8\\%$ more."
      },
      {
       "w": "$1.08 = 1 + 0.08$",
       "r": "Split the factor into start and growth.",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.08$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "After one year there are $432$ homes, $8\\%$ more than $400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A colony has $250(1.6)^t$ cells after $t$ hours. Which equation gives the time when it reaches $5000$?",
     "opts": [
      {
       "t": "$(400)^t = 5000$",
       "fb": "Do not multiply before raising to a power.",
       "ok": false,
       "y": "Multiplied $250$ by $1.6$."
      },
      {
       "t": "$1.6t = 20$",
       "fb": "The unknown is the exponent.",
       "ok": false,
       "y": "Treated the power as a product."
      },
      {
       "t": "$1.6^t = 4750$",
       "fb": "Divide by $250$, do not subtract.",
       "ok": false,
       "y": "Subtracted the starting amount."
      },
      {
       "t": "$1.6^t = 20$",
       "fb": "Divide both sides by $250$ first.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Isolate the power before using logarithms."
      },
      {
       "w": "$250(1.6)^t = 5000$, so $1.6^t = 20$",
       "r": "Divide by the start.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$a = 250$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "Multiplying $20$ by $250$ gives $5000$ again."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The value of a phone is $900(0.75)^t$ dollars after $t$ years. When is it worth half its price?",
     "opts": [
      {
       "t": "$t = 2$",
       "fb": "Two years leaves $56\\%$.",
       "ok": false,
       "y": "Assumed half the value after two steps."
      },
      {
       "t": "$t = \\dfrac{0.5}{0.75}$",
       "fb": "The unknown is an exponent.",
       "ok": false,
       "y": "Divided the numbers."
      },
      {
       "t": "$t = \\dfrac{\\ln 0.5}{\\ln 0.75}$",
       "fb": "Set the factor to $0.5$ and take logarithms.",
       "ok": true
      },
      {
       "t": "$t = \\dfrac{\\ln 0.75}{\\ln 0.5}$",
       "fb": "The base goes underneath.",
       "ok": false,
       "y": "Turned the fraction upside down."
      }
     ],
     "sol": [
      {
       "p": "Half price means the factor equals one half."
      },
      {
       "f": "[[plot -0.6 9 -80 1000 | fn 900*0.75^x ; 0 9 | guide 2.409,0 2.409,450 | guide 0,450 2.409,450 | pt 2.409,450 ne (?, 450) | step 2 150 | xl t (years) | yl value (dollars)]]",
       "c": "Half of $900$ is $450$."
      },
      {
       "w": "$0.75^t = 0.5$",
       "r": "Divide both sides by $900$.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$b = 0.75$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "w": "$t = \\dfrac{\\ln 0.5}{\\ln 0.75}$",
       "r": "Take $\\ln$ and divide.",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\ln 0.75^t$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "The value is about $2.4$ years, when $0.75^{2.4} \\approx 0.50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p1-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A machine costs $90\\,000$ baht and loses $15\\%$ of its value each year. Which function gives its value after $t$ years?",
     "opts": [
      {
       "t": "$V(t) = 90\\,000(1.15)^t$",
       "fb": "That value rises.",
       "ok": false,
       "y": "Added the percent instead of subtracting it."
      },
      {
       "t": "$V(t) = 90\\,000(0.85)^t$",
       "fb": "Each year $85\\%$ of the value is left.",
       "ok": true
      },
      {
       "t": "$V(t) = 90\\,000 - 0.15t$",
       "fb": "The loss is a percent of the value, not a fixed amount.",
       "ok": false,
       "y": "Used a straight line for a percent change."
      },
      {
       "t": "$V(t) = 90\\,000(0.15)^t$",
       "fb": "That keeps only $15\\%$ each year.",
       "ok": false,
       "y": "Used the percent lost as the multiplier."
      }
     ],
     "sol": [
      {
       "p": "\"Loses $15\\%$ each year\" is a repeated percent decrease, so find what fraction is left after one year."
      },
      {
       "w": "$1 - 0.15 = 0.85$",
       "r": "Subtract the rate from $1$ to get the yearly multiplier."
      },
      {
       "w": "$V(t) = 90\\,000(0.85)^t$",
       "r": "Start at $90\\,000$ and multiply by it $t$ times.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$a = 90\\,000$, $r = 0.15$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "After one year the loss is $0.15 \\times 90\\,000 = 13\\,500$, and $90\\,000(0.85) = 76\\,500$ is $13\\,500$ less."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reading a model",
     "stem": "A colony has $N(t) = 250(1.6)^t$ cells after $t$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the number at the start.",
       "sol": [
        {
         "p": "The start is the value at time zero."
        },
        {
         "w": "$N(0) = 250$ cells",
         "r": "Substitute $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$1.6^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "k": "The coefficient of the power is the starting value."
        }
       ],
       "ans": "$250$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the time when there are $5000$ cells.",
       "sol": [
        {
         "p": "Divide first, then use a logarithm."
        },
        {
         "f": "[[plot -0.6 8 -500 7000 | fn 250*1.6^x ; 0 7.1 | guide 6.374,0 6.374,5000 | guide 0,5000 6.374,5000 | pt 6.374,5000 nw (?, 5000) | step 2 1000 | xl t (hours) | yl N (cells)]]",
         "c": "Go across from $5000$ to the curve, then down."
        },
        {
         "w": "$1.6^t = 20$",
         "r": "Divide by $250$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{\\ln 20}{\\ln 1.6}$",
         "r": "Take $\\ln$ and divide.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$\\ln 1.6^t = t\\ln 1.6$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$t = 6.37$ hours",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "The model gives $250(1.6)^{6.374} \\approx 5000$."
        }
       ],
       "ans": "$t = 6.37$ hours"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A decaying sample",
     "stem": "A sample of a radioactive element has a mass of $160$ grams now. Its mass falls by $4\\%$ each year.\n\n[[plot 0 60 0 180 | fn 160*0.96^x | xl $t$ (years) | yl Mass (g) | step 10 40]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a function $M(t)$ for the mass after $t$ years.",
       "sol": [
        {
         "p": "The mass falls by the same percent each year, so it is a starting value times a power of one multiplier."
        },
        {
         "w": "$1 - 0.04 = 0.96$",
         "r": "Find the fraction that is left after each year.",
         "m": "M1"
        },
        {
         "w": "$M(t) = 160(0.96)^t$",
         "r": "Multiply the starting mass by this fraction $t$ times.",
         "m": "A1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           "$a = 160$, $r = 0.04$"
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "k": "$M(0) = 160$ and $M(1) = 153.6$, which is $6.4$ g less, and $6.4$ is $4\\%$ of $160$."
        }
       ],
       "ans": "$M(t) = 160(0.96)^t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the mass after $25$ years, to 1 decimal place.",
       "sol": [
        {
         "p": "The time is known, so it goes in place of $t$."
        },
        {
         "w": "$M(25) = 160(0.96)^{25}$",
         "r": "Substitute $t = 25$ into the model.",
         "m": "M1"
        },
        {
         "w": "$M(25) = 57.7$ $(57.663\\ldots)$ grams",
         "r": "Work out the power first, then multiply by $160$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 25$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "On the graph the curve is a little under $60$ at $t = 25$."
        }
       ],
       "ans": "$57.7$ grams"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find when $70$ grams will be left, to 1 decimal place.",
       "sol": [
        {
         "p": "Now the mass is known and the time is the unknown in the exponent."
        },
        {
         "h": "Method 1: Logarithms"
        },
        {
         "w": "$160(0.96)^t = 70$, so $0.96^t = 0.4375$",
         "r": "Set the model equal to $70$ and divide both sides by $160$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{\\ln 0.4375}{\\ln 0.96}$",
         "r": "Take the natural logarithm of both sides and bring $t$ down.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$a = 0.96$, $n = t$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$t = 20.3$ $(20.250\\ldots)$ years",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "h": "Method 2: Calculator graph"
        },
        {
         "w": "$y = 160(0.96)^x$ and $y = 70$",
         "r": "Draw both graphs on the calculator.",
         "m": "M1"
        },
        {
         "w": "$x = 20.250\\ldots$",
         "r": "Use G-Solv, INTSECT to find where they meet.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the $x$-value is the time"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$t = 20.3$ years",
         "r": "Round to 1 decimal place.",
         "m": "A1"
        },
        {
         "k": "$160(0.96)^{20.25} \\approx 70.0$."
        }
       ],
       "ans": "$t = 20.3$ years"
      }
     ],
     "marks": 7
    },
    {
     "id": "t5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two readings",
     "stem": "The number of users of an app can be modeled by $U(t) = ab^t$, where $t$ is in months. There were $1800$ users at $t = 3$ and $5000$ users at $t = 7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write two equations that can be used to find $a$ and $b$.",
       "sol": [
        {
         "p": "Each reading gives one equation."
        },
        {
         "w": "$ab^3 = 1800$",
         "r": "Use the reading at month $3$.",
         "m": "A1"
        },
        {
         "w": "$ab^7 = 5000$",
         "r": "Use the reading at month $7$.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "The later equation has the larger power and the larger value."
        }
       ],
       "ans": "$ab^3 = 1800$ and $ab^7 = 5000$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $a$ and $b$, to three decimal places.",
       "sol": [
        {
         "p": "Divide the equations so that $a$ cancels."
        },
        {
         "w": "$b^4 = \\dfrac{5000}{1800}$, so $b \\approx 1.291$",
         "r": "Divide and take the fourth root.",
         "m": "M1"
        },
        {
         "w": "$a = \\dfrac{1800}{b^3} \\approx 836.564$",
         "r": "Put the unrounded base into the first equation.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           ""
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "k": "Using the stored values, $ab^7$ returns $5000$."
        }
       ],
       "ans": "$a \\approx 836.564$, $b \\approx 1.291$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use the model to find the average rate of change in users from $t = 3$ to $t = 10$, with units.",
       "sol": [
        {
         "p": "Find the value at month $10$ and divide the change by the number of months."
        },
        {
         "w": "$U(10) \\approx 10\\,758$",
         "r": "Use the unrounded $a$ and $b$.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.8 11.5 -1000 13000 | fn 836.564*1.291^x ; 0 10.7 | seg 3,1800 10,10758 -- | pt 3,1800 se (3, 1800) | pt 10,10758 nw (10, 10758) | xl t (months) | yl users U | step 1 2000]]",
         "c": "The rate is the slope between the two points."
        },
        {
         "w": "$\\dfrac{10\\,758 - 1800}{7} \\approx 1280$ users per month",
         "r": "Divide the change in users by the change in months.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 3$, $q = 10$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "k": "From month $7$ to month $10$ alone the users more than double."
        }
       ],
       "ans": "About $1280$ users per month"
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
   "title": "The number e",
   "skills": "5.02",
   "topic": "Exponential functions",
   "uses": [
    1
   ],
   "goal": "Use $e$ as the base of an exponential function, and simplify expressions that contain it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which value does $\\left(1 + \\dfrac1n\\right)^n$ approach as $n$ becomes very large?",
     "opts": [
      {
       "t": "$2$",
       "fb": "This is the value when $n = 1$.",
       "ok": false,
       "y": "Stopped at the first value."
      },
      {
       "t": "$2.718\\ldots$",
       "fb": "This limit is the number $e$.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "The base gets close to $1$, but the exponent grows at the same time.",
       "ok": false,
       "y": "Took the limit of the base and ignored the exponent."
      },
      {
       "t": "It grows without limit",
       "fb": "The values level off.",
       "ok": false,
       "y": "Thought a larger exponent always wins."
      }
     ],
     "sol": [
      {
       "p": "Test the expression for larger and larger $n$ and watch the values."
      },
      {
       "w": "$n = 10$: $2.5937$. $\\; n = 1000$: $2.7169$",
       "r": "Put two large values of $n$ into the calculator."
      },
      {
       "f": "[[plot 0 40 1.8 3 | fn (1+1/x)^x ; 1 40 | ha 2.718 | name 30,2.82 y = e | noyt | name 1,2 2]]",
       "c": "The values rise toward the dashed line."
      },
      {
       "w": "Limit $e = 2.718\\ldots$",
       "r": "Name the number that the values approach.",
       "rules": [
        [
         "The number e",
         "$\\left(1 + \\dfrac1n\\right)^n \\to e = 2.718\\ldots$ as $n \\to \\infty$",
         "$n \\to \\infty$"
        ]
       ],
       "y": "Splitting $100\\%$ growth into more and smaller steps raises the total, but it levels off near $2.718$."
      },
      {
       "k": "At $n = 10^6$ the calculator shows $2.71828$, the start of $e$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the exact solution of $e^{0.04t} = 2$?",
     "opts": [
      {
       "t": "$t = \\ln\\dfrac{2}{0.04}$",
       "fb": "Take the logarithm first and divide after.",
       "ok": false,
       "y": "Divided inside the logarithm."
      },
      {
       "t": "$t = \\dfrac{\\ln 2}{0.04}$",
       "fb": "Take the natural logarithm of both sides, then divide.",
       "ok": true
      },
      {
       "t": "$t = \\dfrac{2}{0.04e}$",
       "fb": "$e^{0.04t}$ is a power, not a product.",
       "ok": false,
       "y": "Treated the power as $e \\times 0.04t$."
      },
      {
       "t": "$t = \\dfrac{2}{0.04}$",
       "fb": "The exponent cannot be taken down without a logarithm.",
       "ok": false,
       "y": "Dropped the base $e$."
      }
     ],
     "sol": [
      {
       "p": "The unknown is in an exponent of $e$, so the natural logarithm brings it down."
      },
      {
       "f": "[[plot -2 32 -0.4 3.6 | fn e^(0.04*x) ; 0 32 | guide 17.33,0 17.33,2 | guide 0,2 17.33,2 | pt 17.33,2 nw (?, 2) | step 5 1 | xl t]]",
       "c": "Look for the time when the height is $2$."
      },
      {
       "w": "$0.04t = \\ln 2$",
       "r": "Take the natural logarithm of both sides.",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln(e^u) = u$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$t = \\dfrac{\\ln 2}{0.04}$",
       "r": "Divide by $0.04$."
      },
      {
       "k": "This is about $17.3$, and $e^{0.693} \\approx 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Simplify $e^{2.6} \\times e^{-1.1}$.",
     "opts": [
      {
       "t": "$2e^{1.5}$",
       "fb": "There is one power of $e$ in the answer.",
       "ok": false,
       "y": "Added the two bases as well."
      },
      {
       "t": "$e^{3.7}$",
       "fb": "One exponent is negative.",
       "ok": false,
       "y": "Ignored the negative sign."
      },
      {
       "t": "$e^{1.5}$",
       "fb": "The base stays and the exponents add.",
       "ok": true
      },
      {
       "t": "$e^{-2.86}$",
       "fb": "The exponents were multiplied.",
       "ok": false,
       "y": "Multiplied the exponents, which is the rule for a power of a power."
      }
     ],
     "sol": [
      {
       "p": "Both powers have the base $e$, so treat $e$ like any other number as a base."
      },
      {
       "w": "$e^{2.6 + (-1.1)}$",
       "r": "Keep the base and add the exponents.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = e$, $m = 2.6$, $n = -1.1$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$e^{1.5}$",
       "r": "Add the two numbers."
      },
      {
       "k": "On a calculator, $13.46\\ldots \\times 0.3328\\ldots = 4.48$ and $e^{1.5} = 4.48$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A town has $N(t) = 24\\,000 e^{0.018t}$ people, $t$ years after 2020. Which statement is correct?",
     "opts": [
      {
       "t": "The population in 2020 was $e^{0.018}$.",
       "fb": "The value at $t = 0$ is $24\\,000$.",
       "ok": false,
       "y": "Took the multiplier for the start."
      },
      {
       "t": "The population grows by $432$ people every year.",
       "fb": "Only the first year is near that.",
       "ok": false,
       "y": "Turned a percent change into a fixed amount."
      },
      {
       "t": "The population is multiplied by $e^{0.018}$ each year.",
       "fb": "That is about $1.0182$.",
       "ok": true
      },
      {
       "t": "The population grows by $18\\%$ each year.",
       "fb": "The rate inside is $0.018$.",
       "ok": false,
       "y": "Read $0.018$ as $18\\%$."
      }
     ],
     "sol": [
      {
       "p": "Rewrite the power as a number raised to $t$."
      },
      {
       "w": "$e^{0.018t} = \\left(e^{0.018}\\right)^t$",
       "r": "Separate the yearly multiplier.",
       "rules": [
        [
         "Continuous growth base",
         "$y = ae^{kt}$, with $k > 0$ for growth and $k < 0$ for decay",
         ""
        ]
       ],
       "y": "$e^{kt} = (e^k)^t$, so $e^k$ is the multiplier for one unit of time."
      },
      {
       "k": "The yearly multiplier $e^{0.018}$ is just over $1.018$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expressions with e",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{e^{7} \\times e^{-2}}{e^{3}}$.",
       "sol": [
        {
         "p": "Every factor is a power of $e$, so only the exponents change."
        },
        {
         "w": "$\\dfrac{e^{5}}{e^{3}}$",
         "r": "Add the exponents on the top.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = e$, $m = 7$, $n = -2$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$e^{2}$",
         "r": "Subtract the exponent on the bottom.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = e$, $m = 5$, $n = 3$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "k": "Adding all three signed exponents gives the same: $7 - 2 - 3 = 2$."
        }
       ],
       "ans": "$e^2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $40e^{-0.3}$, correct to 3 significant figures.",
       "sol": [
        {
         "p": "This is a number, because $e$ is about $2.718$. The negative exponent means the answer is less than $40$."
        },
        {
         "w": "$40 \\times 0.74081\\ldots$",
         "r": "Work out $e^{-0.3}$ with the calculator key for $e^x$.",
         "m": "M1",
         "rules": [
          [
           "The number e",
           "$\\left(1 + \\dfrac1n\\right)^n \\to e = 2.718\\ldots$ as $n \\to \\infty$",
           "$e = 2.718\\ldots$"
          ]
         ],
         "y": "Splitting $100\\%$ growth into more and smaller steps raises the total, but it levels off near $2.718$."
        },
        {
         "w": "$29.6$ $(29.632\\ldots)$",
         "r": "Multiply by $40$.",
         "m": "A1"
        },
        {
         "k": "$e^{-0.3}$ is close to $1 - 0.3 = 0.7$, and $0.7 \\times 40 = 28$ is near the answer."
        }
       ],
       "ans": "$29.6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Cooling",
     "stem": "A pot of water cools so that $T(t) = 24 + 66e^{-0.08t}$ degrees after $t$ minutes.\n\n[[plot 0 40 0 100 | fn 24+66*e^(-0.08x) | ha 24 | xl t | yl T | step 5 20]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the starting temperature and the room temperature.",
       "sol": [
        {
         "p": "Use time zero and the long run."
        },
        {
         "w": "$T(0) = 24 + 66 = 90$ degrees",
         "r": "Substitute $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$e^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "Room temperature $24$ degrees",
         "r": "The exponential term tends to $0$.",
         "m": "A1",
         "rules": [
          [
           "Exponential limits",
           "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
           "negative exponent"
          ]
         ],
         "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
        },
        {
         "k": "The graph starts at $90$ and flattens toward $24$."
        }
       ],
       "ans": "$90$ and $24$ degrees"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the temperature after $10$ minutes.",
       "sol": [
        {
         "p": "Put the time into the model."
        },
        {
         "w": "$T(10) = 24 + 66e^{-0.8}$",
         "r": "Substitute $t = 10$.",
         "m": "M1"
        },
        {
         "w": "$= 53.7$ degrees",
         "r": "Work it out to 3 significant figures.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$e^{-0.8} = 1/e^{0.8}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "The graph at $t = 10$ is a little above $50$."
        }
       ],
       "ans": "$53.7$ degrees"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find when the temperature reaches $40$ degrees.",
       "sol": [
        {
         "p": "Isolate the power, then take a logarithm."
        },
        {
         "f": "[[plot 0 40 0 100 | fn 24+66*e^(-0.08x) | ha 24 | guide 0,40 17.71,40 | guide 17.71,0 17.71,40 | pt 17.71,40 ne (?, 40) | xl t | yl T | step 5 20]]",
         "c": "Go across from $40$ to the curve, then down."
        },
        {
         "w": "$66e^{-0.08t} = 16$, so $e^{-0.08t} = \\dfrac{8}{33}$",
         "r": "Subtract $24$ and divide.",
         "m": "M1"
        },
        {
         "w": "$-0.08t = \\ln \\dfrac{8}{33}$",
         "r": "Take $\\ln$ of both sides.",
         "m": "M1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$\\ln e^{-0.08t}$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "w": "$t = 17.7$ minutes",
         "r": "Divide by $-0.08$.",
         "m": "A1"
        },
        {
         "k": "At the found time $66e^{-1.417}$ is about $16$."
        }
       ],
       "ans": "$t = 17.7$ minutes"
      }
     ],
     "marks": 7
    },
    {
     "id": "t5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Bacteria",
     "stem": "A culture has $500$ bacteria at $t = 0$ and $1400$ at $t = 3$ hours, with $N(t) = 500e^{kt}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "Use the second reading to make an equation for $k$."
        },
        {
         "w": "$1400 = 500e^{3k}$, so $e^{3k} = 2.8$",
         "r": "Substitute and divide.",
         "m": "M1"
        },
        {
         "w": "$k = \\dfrac{\\ln 2.8}{3} = 0.343$",
         "r": "Take $\\ln$ and divide.",
         "m": "A1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$\\ln e^{3k} = 3k$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "k": "The model returns the $1400$ reading at three hours."
        }
       ],
       "ans": "$k = 0.343$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the number of bacteria at $t = 5$.",
       "sol": [
        {
         "p": "Substitute the time with the unrounded $k$."
        },
        {
         "w": "$N(5) = 500e^{5k}$",
         "r": "Put in $t = 5$ with the stored $k$.",
         "m": "M1"
        },
        {
         "w": "$= 2781$",
         "r": "Round the count at the end.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "$k = \\ln 2.8 / 3$"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "The count is a little under double $1400$."
        }
       ],
       "ans": "About $2780$ bacteria"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find when there are $10\\,000$ bacteria.",
       "sol": [
        {
         "p": "Solve for the time using a logarithm."
        },
        {
         "w": "$500e^{kt} = 10\\,000$, so $e^{kt} = 20$",
         "r": "Divide by $500$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{\\ln 20}{k}$",
         "r": "Take $\\ln$ of both sides.",
         "m": "M1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$\\ln e^{kt} = kt$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "w": "$t = 8.73$ hours",
         "r": "Divide by the unrounded value of $k$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 12000 | fn 500*e^(0.34320x) | ha 10000 | xl t | yl N | step 2 2000]]",
         "c": ""
        },
        {
         "k": "Reading the model at that time shows about ten thousand."
        }
       ],
       "ans": "$t = 8.73$ hours"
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
   "title": "Logarithms: meaning and exact values",
   "skills": "5.03",
   "topic": "Logarithms",
   "uses": [],
   "goal": "Change between exponential and logarithmic form, and find exact logarithms without a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equivalent to $\\log_5 125 = 3$?",
     "opts": [
      {
       "t": "$125^3 = 5$",
       "fb": "The result and base are swapped.",
       "ok": false,
       "y": "Read the argument as the base."
      },
      {
       "t": "$5^3 = 125$",
       "fb": "The logarithm is the exponent.",
       "ok": true
      },
      {
       "t": "$3^5 = 125$",
       "fb": "The base is $5$.",
       "ok": false,
       "y": "Swapped the base and the exponent."
      },
      {
       "t": "$5 \\cdot 3 = 125$",
       "fb": "A logarithm is not a multiplication.",
       "ok": false,
       "y": "Turned the power into a product."
      }
     ],
     "sol": [
      {
       "p": "Ask which power of the base gives the argument."
      },
      {
       "w": "$\\log_b c = a$ means $b^a = c$",
       "r": "Match the three parts.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "Three factors of $5$ multiply to the argument."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\log_2 \\dfrac{1}{8}$?",
     "opts": [
      {
       "t": "$-\\dfrac13$",
       "fb": "That is a cube root of one half.",
       "ok": false,
       "y": "Mixed a negative with a root."
      },
      {
       "t": "$-3$",
       "fb": "$2^{-3} = \\tfrac18$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "That gives $8$.",
       "ok": false,
       "y": "Ignored the fraction."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "That exponent gives a root.",
       "ok": false,
       "y": "Confused a reciprocal with a fraction exponent."
      }
     ],
     "sol": [
      {
       "p": "A fraction below $1$ needs a negative power."
      },
      {
       "w": "$2^{-3} = \\dfrac18$",
       "r": "Rewrite the fraction as a power of $2$.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         ""
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "$2^3 = 8$, and its reciprocal is $\\tfrac18$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which should you use to find $\\log_9 27$ without a calculator?",
     "opts": [
      {
       "t": "Multiply $9 \\times 3$",
       "fb": "That only rebuilds $27$.",
       "ok": false,
       "y": "Looked for a factor instead of a power."
      },
      {
       "t": "Take $\\sqrt{27}$",
       "fb": "That finds a different number.",
       "ok": false,
       "y": "Guessed a root from the base."
      },
      {
       "t": "Write both $9$ and $27$ as powers of $3$",
       "fb": "Then compare exponents.",
       "ok": true
      },
      {
       "t": "Divide $27$ by $9$",
       "fb": "That gives $3$, which is not the answer.",
       "ok": false,
       "y": "Treated a logarithm as a division."
      }
     ],
     "sol": [
      {
       "p": "Put both numbers on the same base."
      },
      {
       "w": "$9^u = 27$ gives $3^{2u} = 3^3$",
       "r": "Let $u$ be the value of the logarithm and use base $3$.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         ""
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Raising $9$ to the power found, $1.5$, returns $27$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p3-m4",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the value of $7^{\\log_7 4}$?",
     "opts": [
      {
       "t": "$28$",
       "fb": "Nothing is multiplied here.",
       "ok": false,
       "y": "Multiplied the base by the number."
      },
      {
       "t": "$7^4$",
       "fb": "The exponent is $\\log_7 4$, not $4$.",
       "ok": false,
       "y": "Left out the logarithm."
      },
      {
       "t": "$1$",
       "fb": "The base and the logarithm undo each other, but they do not cancel to $1$.",
       "ok": false,
       "y": "Treated the two sevens as a fraction that cancels."
      },
      {
       "t": "$4$",
       "fb": "$\\log_7 4$ is the power of $7$ that gives $4$, so raising $7$ to it gives $4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the exponent in words: it is \"the power of $7$ that gives $4$\"."
      },
      {
       "w": "$7^{\\log_7 4} = 4$",
       "r": "Raise $7$ to exactly that power.",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$b = 7$, $x = 4$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "k": "The same pattern with easy numbers: $2^{\\log_2 8} = 2^3 = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "Find each value without a calculator.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\log_3 81$ and $\\log_4 \\dfrac{1}{16}$",
       "sol": [
        {
         "p": "Ask what power of the base gives each number."
        },
        {
         "w": "$\\log_3 81 = 4$",
         "r": "Since $3^4 = 81$.",
         "m": "A1"
        },
        {
         "w": "$\\log_4 \\dfrac1{16} = -2$",
         "r": "Since $4^{-2} = \\dfrac1{16}$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Both exponents rebuild the arguments."
        }
       ],
       "ans": "$4$ and $-2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\log 1000$ and $\\ln e^5$",
       "sol": [
        {
         "p": "A logarithm with no base written uses $10$, and $\\ln$ uses $e$."
        },
        {
         "w": "$\\log 1000 = 3$",
         "r": "Since $10^3 = 1000$.",
         "m": "A1"
        },
        {
         "w": "$\\ln e^5 = 5$",
         "r": "The logarithm undoes the exponential.",
         "m": "A1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           ""
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "k": "$10^3$ is $1000$ and $e^5$ has exponent $5$."
        }
       ],
       "ans": "$3$ and $5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unknown inside",
     "stem": "Solve each equation exactly.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\log_2 x = 5$",
       "sol": [
        {
         "p": "Rewrite as a power."
        },
        {
         "w": "$x = 2^5 = 32$",
         "r": "Turn the logarithm into an exponential statement.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "The argument $32$ is positive, so it is valid.",
         "r": "Check the domain.",
         "m": "R1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "The answer satisfies the original equation, since $2$ to the fifth is $32$."
        }
       ],
       "ans": "$32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\log_x 49 = 2$",
       "sol": [
        {
         "p": "Read the statement as a power with unknown base."
        },
        {
         "w": "$x^2 = 49$",
         "r": "Rewrite in exponential form.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = 7$, since a base must be positive",
         "r": "Reject the negative root.",
         "m": "A1"
        },
        {
         "k": "Squaring the base found returns the argument $49$."
        }
       ],
       "ans": "$7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\log_8 x = -\\dfrac23$",
       "sol": [
        {
         "p": "Rewrite as a power and use the fraction exponent."
        },
        {
         "w": "$x = 8^{-2/3}$",
         "r": "Turn into exponential form.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = \\dfrac14$",
         "r": "Take the cube root, square and reciprocate.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           ""
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "k": "Working back, the cube root of $8$ is $2$ and its reciprocal square is $\\dfrac14$."
        }
       ],
       "ans": "$\\dfrac14$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Trapping a value",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Between which consecutive integers does $\\log_2 50$ lie? Justify your answer.",
       "sol": [
        {
         "p": "Find the powers of $2$ on each side of $50$."
        },
        {
         "w": "$2^5 = 32 < 50 < 64 = 2^6$",
         "r": "Trap the argument between powers.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.6 7 -8 75 | fn 2^x | ha 50 | pt 5,32 se (5, 32) | pt 6,64 nw (6, 64) | guide 5.644,0 5.644,50 | step 1 10]]",
         "c": "The curve $y = 2^x$ reaches the height $50$ between $5$ and $6$."
        },
        {
         "w": "So $5 < \\log_2 50 < 6$",
         "r": "State the bounds.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "The function $\\log_2$ increases, so the order is kept."
        }
       ],
       "ans": "Between $5$ and $6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Given $\\log_2 50 \\approx 5.64$, find $\\log_2 100$ and $\\log_2 12.5$.",
       "sol": [
        {
         "p": "Use doubling and quartering of $50$."
        },
        {
         "w": "$\\log_2 100 = \\log_2 50 + 1 \\approx 6.64$",
         "r": "Doubling adds $1$.",
         "m": "A1"
        },
        {
         "w": "$\\log_2 12.5 = \\log_2 50 - 2 \\approx 3.64$",
         "r": "Dividing by $4$ subtracts $2$.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "$2^{6.64}$ is close to $100$."
        }
       ],
       "ans": "$6.64$ and $3.64$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why $\\log_2 (-8)$ is not a real number.",
       "sol": [
        {
         "p": "Think about what a power of $2$ can be."
        },
        {
         "w": "Every power of $2$ is positive",
         "r": "Say what powers of this base look like.",
         "m": "M1"
        },
        {
         "w": "So no exponent gives $-8$.",
         "r": "Conclude.",
         "m": "R1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "The graph of $y = 2^x$ never goes below the axis."
        }
       ],
       "ans": "No power of $2$ is negative"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Graphs and transformations",
   "skills": "5.04",
   "topic": "Graphs",
   "uses": [
    3
   ],
   "goal": "Sketch exponential and logarithmic graphs, name their asymptotes, and describe how they were moved.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the horizontal asymptote of $y = 2^x - 3$?",
     "opts": [
      {
       "t": "$x = -3$",
       "fb": "A horizontal line has the form $y = $ a number.",
       "ok": false,
       "y": "Wrote a vertical line."
      },
      {
       "t": "$y = -3$",
       "fb": "As $x$ decreases, $2^x$ gets close to $0$, so $y$ gets close to $-3$.",
       "ok": true
      },
      {
       "t": "$y = -2$",
       "fb": "This is the $y$-intercept, $2^0 - 3$.",
       "ok": false,
       "y": "Mixed up the intercept with the asymptote."
      },
      {
       "t": "$y = 0$",
       "fb": "That is the asymptote of $2^x$ before it is moved.",
       "ok": false,
       "y": "Forgot the shift down."
      }
     ],
     "sol": [
      {
       "p": "The graph is $y = 2^x$ moved. See where the original asymptote goes."
      },
      {
       "w": "As $x \\to -\\infty$, $2^x \\to 0$",
       "r": "Look at the far left of the graph.",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$b = 2$, $k = -3$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$y \\to -3$",
       "r": "Subtract $3$ from the values."
      },
      {
       "f": "[[plot -6 4 -5 6 | fn 2^x-3 | ha -3 | name -4,-2.3 y = −3]]",
       "c": ""
      },
      {
       "k": "At $x = -5$ the value is $\\dfrac{1}{32} - 3$, just above $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p4-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation matches the graph?\n\n[[plot -3 4 -1 9 | fn 3*0.5^x | @ 0,3 -1,6]]",
     "opts": [
      {
       "t": "$y = 3\\left(\\dfrac12\\right)^x$",
       "fb": "It passes through $(0, 3)$ and halves at each step to the right.",
       "ok": true
      },
      {
       "t": "$y = 3(2)^x$",
       "fb": "Does this one fall or rise?",
       "ok": false,
       "y": "Missed that the graph shows decay."
      },
      {
       "t": "$y = \\dfrac12(3)^x$",
       "fb": "Check the $y$-intercept.",
       "ok": false,
       "y": "Swapped the starting value and the multiplier."
      },
      {
       "t": "$y = 6\\left(\\dfrac12\\right)^x$",
       "fb": "The point $(0, 6)$ is not on the graph.",
       "ok": false,
       "y": "Used the height at $x = -1$ as the starting value."
      }
     ],
     "sol": [
      {
       "p": "The point on the $y$-axis gives the number in front, and a second point gives the multiplier."
      },
      {
       "w": "The value at $x = 0$ is $3$",
       "r": "Read the point $(0, 3)$ on the graph.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "the number in front is $3$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "The multiplier is $\\dfrac12$",
       "r": "Going right from $(-1, 6)$ to $(0, 3)$ halves the height.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$6 \\times \\tfrac12 = 3$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "At $x = 1$ the formula gives $1.5$, and the curve is at that height."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the domain of $f(x) = \\log_2(x - 5)$?",
     "opts": [
      {
       "t": "$x > -5$",
       "fb": "Set $x - 5 > 0$.",
       "ok": false,
       "y": "Took the sign from the bracket unchanged."
      },
      {
       "t": "$x \\ge 5$",
       "fb": "A logarithm of $0$ has no value.",
       "ok": false,
       "y": "Included the value that makes the input zero."
      },
      {
       "t": "$x > 0$",
       "fb": "That is the domain of $\\log_2 x$ before it is moved.",
       "ok": false,
       "y": "Ignored the shift."
      },
      {
       "t": "$x > 5$",
       "fb": "The input of a logarithm must be positive.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Only positive numbers have logarithms, so require the bracket to be positive."
      },
      {
       "w": "$x - 5 > 0$",
       "r": "Write the condition on the input.",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = x - 5$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x > 5$",
       "r": "Add $5$ to both sides."
      },
      {
       "f": "[[plot -1 14 -4 5 | fn ln(x-5)/ln(2) ; 5.05 14 | vd 5]]",
       "c": "The graph exists only to the right of $x = 5$."
      },
      {
       "k": "$x = 6$ gives $\\log_2 1 = 0$, while $x = 5$ would need $\\log_2 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which change takes the graph of $y = \\log x$ to the graph of $y = \\log(x - 3) + 2$?",
     "opts": [
      {
       "t": "$3$ units right and $2$ units down",
       "fb": "The $+2$ raises every point.",
       "ok": false,
       "y": "Read the plus sign outside as a move down."
      },
      {
       "t": "$3$ units right and $2$ units up",
       "fb": "Inside moves sideways the opposite way, and outside moves up.",
       "ok": true
      },
      {
       "t": "$2$ units right and $3$ units down",
       "fb": "The two numbers have different jobs.",
       "ok": false,
       "y": "Swapped the inside and outside numbers."
      },
      {
       "t": "$3$ units left and $2$ units up",
       "fb": "$x - 3$ moves the graph the other way.",
       "ok": false,
       "y": "Read the minus sign as a move to the left."
      }
     ],
     "sol": [
      {
       "p": "Separate the change inside the logarithm from the change outside."
      },
      {
       "w": "$x - 3$ inside: $3$ right. $\\; +2$ outside: $2$ up",
       "r": "Read the two changes.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 3$, $k = 2$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "f": "[[plot -1 10 -3 5 | fd ln(x)/ln(10) | fn ln(x-3)/ln(10)+2 | pt 1,0 n (1, 0) | pt 4,2 n (4, 2)]]",
       "c": "The point (1, 0) moves to (4, 2)."
      },
      {
       "k": "The point $(1, 0)$ becomes $(4, 2)$, and $\\log 1 + 2 = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A table and a sketch",
     "stem": "Let $f(x) = 3 \\cdot 2^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(-1)$, $f(0)$ and $f(2)$.",
       "sol": [
        {
         "p": "Substitute each input, taking care with the negative exponent."
        },
        {
         "w": "$f(-1) = 3 \\cdot \\dfrac12 = \\dfrac32$",
         "r": "Use the negative exponent for $2^{-1}$.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 2$, $n = 1$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$f(0) = 3$ and $f(2) = 12$",
         "r": "Work out the other two powers.",
         "m": "A1"
        },
        {
         "k": "Each step of $1$ doubles: $\\dfrac32$, $3$, $6$, $12$."
        }
       ],
       "ans": "$f(-1) = \\dfrac32$, $f(0) = 3$, $f(2) = 12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph of $y = f(x)$, showing the asymptote and the $y$-intercept.",
       "sol": [
        {
         "p": "Plot the three values, then let the curve flatten toward the $x$-axis on the left."
        },
        {
         "w": "Asymptote $y = 0$, intercept $(0, 3)$",
         "r": "Read the two key features from the equation.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "nothing is added, so $k = 0$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "[[plot -4 3 -1 14 | fn 3*2^x | @ 0,3 2,12 | name -2.8,1.2 y = 0]]",
         "r": "Join the points with a smooth increasing curve that never touches the axis.",
         "m": "A1"
        },
        {
         "k": "The curve passes through $(1, 6)$, which the sketch also shows."
        }
       ],
       "ans": "A rising curve through $(0, 3)$ with asymptote $y = 0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From one graph to another",
     "stem": "The graph of $y = 2^x$ is changed into the graph of $g(x) = 5 - 2^{-x}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe the three transformations.",
       "sol": [
        {
         "p": "Compare the two rules. Two minus signs have appeared, and $5$ has been added."
        },
        {
         "w": "$2^x \\to 2^{-x}$: reflect in the $y$-axis",
         "r": "The sign inside the exponent changes $x$, so the reflection is left to right.",
         "m": "A1",
         "y": "Replacing $x$ by $-x$ gives the point at $x = 3$ the height that $x = -3$ had, so the graph is a mirror image in the $y$-axis."
        },
        {
         "w": "$2^{-x} \\to -2^{-x}$: reflect in the $x$-axis",
         "r": "The minus sign in front changes every height.",
         "m": "A1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$f(x) = 2^{-x}$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "$-2^{-x} \\to 5 - 2^{-x}$: move up $5$ units",
         "r": "Adding $5$ raises every point.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$k = 5$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "k": "Follow one point: $(1, 2) \\to (-1, 2) \\to (-1, -2) \\to (-1, 3)$, and $g(-1) = 5 - 2^1 = 3$."
        }
       ],
       "ans": "Reflect in the $y$-axis, reflect in the $x$-axis, then move up $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down the equation of the asymptote and the $y$-intercept of $g$.",
       "sol": [
        {
         "p": "The asymptote moves with the graph, and the $y$-intercept is where $x = 0$."
        },
        {
         "w": "Asymptote $y = 5$",
         "r": "$2^{-x}$ gets close to $0$ as $x$ grows, so $g(x)$ gets close to $5$.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = 5$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "$g(0) = 5 - 2^0 = 4$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$a = 2$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "k": "The value $4$ is below $5$, as it should be when the curve lies under its asymptote."
        }
       ],
       "ans": "$y = 5$ and $(0, 4)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch the graph of $g$.",
       "sol": [
        {
         "p": "Use the asymptote, the intercept and one or two more points."
        },
        {
         "w": "$g(-1) = 3$ and $g(2) = 4.75$",
         "r": "Find a point on each side of the $y$-axis.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = -1$, then $a = 2$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "[[plot -4 5 -4 7 | fn 5-2^(-x) | ha 5 | pt 0,4 se (0, 4) | pt -1,3 se (-1, 3)]]",
         "r": "Draw a rising curve that levels off under $y = 5$.",
         "m": "A1"
        },
        {
         "k": "The range is $y < 5$, and no part of the sketch crosses that line."
        }
       ],
       "ans": "A rising curve through $(0, 4)$ that levels off below $y = 5$"
      }
     ],
     "marks": 7
    },
    {
     "id": "t5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three constants",
     "stem": "The graph shows $f(x) = a + e^{bx + c}$, where $a$, $b$ and $c$ are constants. Its horizontal asymptote is $y = 2$ and it crosses the $y$-axis at $(0, 3)$.\n\n[[plot -2 5 -1 9 | fn 2+e^(-x) | ha 2 | pt 0,3 ne (0, 3)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $a$. Give a reason.",
       "sol": [
        {
         "p": "One part of the rule gets close to $0$ far along the graph. What is left is the asymptote."
        },
        {
         "w": "$e^{bx + c} \\to 0$ at the flat end of the graph",
         "r": "A power of $e$ is always positive and shrinks towards $0$.",
         "m": "R1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = a$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "$a = 2$",
         "r": "Match what is left with the asymptote $y = 2$.",
         "m": "A1"
        },
        {
         "k": "With $a = 2$ every value of $f$ is more than $2$, and the curve does stay above that line."
        }
       ],
       "ans": "$a = 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $c$.",
       "sol": [
        {
         "p": "A known point gives an equation. At $x = 0$ the letter $b$ disappears."
        },
        {
         "w": "$2 + e^{b(0) + c} = 3$",
         "r": "Substitute $x = 0$ and $f(0) = 3$.",
         "m": "M1"
        },
        {
         "w": "$e^c = 1$",
         "r": "Subtract $2$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$c = \\ln 1 = 0$",
         "r": "Write the statement as a logarithm.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = e$, $c = 1$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "$e^0 = 1$, and $2 + 1 = 3$ is the height of the intercept."
        }
       ],
       "ans": "$c = 0$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "State whether $b$ is positive or negative. Explain how the graph shows it.",
       "sol": [
        {
         "p": "Think about what $e^{bx}$ does as $x$ grows, and compare it with the curve."
        },
        {
         "w": "The curve falls towards $y = 2$ as $x$ increases",
         "r": "Read the graph from left to right.",
         "m": "R1"
        },
        {
         "w": "So $e^{bx}$ is shrinking, and $b < 0$",
         "r": "A power of $e$ shrinks only when its exponent goes down.",
         "m": "A1",
         "rules": [
          [
           "Continuous growth base",
           "$y = ae^{kt}$, with $k > 0$ for growth and $k < 0$ for decay",
           "$k = b$"
          ]
         ],
         "y": "$e^{kt} = (e^k)^t$, so $e^k$ is the multiplier for one unit of time."
        },
        {
         "k": "With $b = -1$, $f(1) = 2 + e^{-1} \\approx 2.37$, which is lower than $f(0) = 3$."
        }
       ],
       "ans": "$b$ is negative"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Inverse functions",
   "skills": "5.08",
   "topic": "Graphs",
   "uses": [
    3,
    4
   ],
   "goal": "Find the inverse of an exponential or logarithmic function, and use the link between the two graphs.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$f$ has an inverse function and $f(2) = 7$. What must be true?",
     "opts": [
      {
       "t": "$f^{-1}(2) = 7$",
       "fb": "This repeats $f$ instead of undoing it.",
       "ok": false,
       "y": "Kept the input and output in their original places."
      },
      {
       "t": "$f^{-1}(7) = \\dfrac17$",
       "fb": "The $-1$ is not an exponent here.",
       "ok": false,
       "y": "Read $f^{-1}$ as a reciprocal."
      },
      {
       "t": "$f^{-1}(7) = 2$",
       "fb": "The inverse sends the output $7$ back to the input $2$.",
       "ok": true
      },
      {
       "t": "$f^{-1}(2) = \\dfrac17$",
       "fb": "The inverse of a function is not one divided by it.",
       "ok": false,
       "y": "Took the reciprocal of the output."
      }
     ],
     "sol": [
      {
       "p": "An inverse runs the function backward, so swap the input and the output."
      },
      {
       "f": "[[plot -1 9 -1 9 | grid | dash 1,0 | pt 2,7 n (2, 7) | pt 7,2 e (7, 2)]]",
       "c": "The points are mirror images in the line $y = x$."
      },
      {
       "w": "$(2, 7)$ is on $f$, so $(7, 2)$ is on $f^{-1}$",
       "r": "Swap the two coordinates.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$a = 2$, $b = 7$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "Then $f(f^{-1}(7)) = f(2) = 7$, so the two undo each other."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$g(x) = \\log_2 x$. Which point lies on the graph of $g^{-1}$?",
     "opts": [
      {
       "t": "$(8, 3)$",
       "fb": "That point is on $g$.",
       "ok": false,
       "y": "Kept the point from the original."
      },
      {
       "t": "$(2, 1)$",
       "fb": "That point is on $g$.",
       "ok": false,
       "y": "Read the base as an output."
      },
      {
       "t": "$(3, 6)$",
       "fb": "$2^3$ is $8$, not $6$.",
       "ok": false,
       "y": "Multiplied instead of raising."
      },
      {
       "t": "$(3, 8)$",
       "fb": "$g(8) = 3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find a point on $g$ and swap its coordinates."
      },
      {
       "f": "[[plot -2 10 -2 10 | fn ln(x)/ln(2) ; 0.25 10 | fd 2^x ; -2 3.32 | dash 1,0 | pt 8,3 se (8, 3) | pt 3,8 w (?, ?) | step 2 2]]",
       "c": "Solid: $y = \\log_2 x$. Dashed: its inverse."
      },
      {
       "w": "$\\log_2 8 = 3$, so the inverse passes through $(3, 8)$",
       "r": "Swap the coordinates.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "$g^{-1}(x) = 2^x$ gives $2^3 = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $y = 4^x$ has the horizontal asymptote $y = 0$. What does this become for the inverse $y = \\log_4 x$?",
     "opts": [
      {
       "t": "The line $y = x$",
       "fb": "That is the mirror line.",
       "ok": false,
       "y": "Named the mirror instead of the image."
      },
      {
       "t": "The horizontal asymptote $y = 0$",
       "fb": "The inverse is not the same graph.",
       "ok": false,
       "y": "Left the asymptote unchanged."
      },
      {
       "t": "No asymptote",
       "fb": "A reflection keeps asymptotes.",
       "ok": false,
       "y": "Thought reflections remove them."
      },
      {
       "t": "The vertical asymptote $x = 0$",
       "fb": "Reflection swaps the two directions.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Reflect the asymptote in the line $y = x$."
      },
      {
       "w": "$y = 0$ reflects to $x = 0$",
       "r": "Swap the letters in the equation.",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         ""
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "f": "[[plot -4 8 -4 8 | fn 4^x ; -4 1.5 | fd ln(x)/ln(4) ; 0.004 8 | dash 1,0 | step 2 2]]",
       "c": "The reflection turns a horizontal asymptote into a vertical one."
      },
      {
       "k": "$\\log_4 x$ falls without bound as $x$ nears $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p5-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The inverse of $f(x) = e^{x} + 3$ is:",
     "opts": [
      {
       "t": "$f^{-1}(x) = \\ln x - 3$",
       "fb": "The $3$ is taken after the logarithm.",
       "ok": false,
       "y": "Undid the operations in the wrong order."
      },
      {
       "t": "$f^{-1}(x) = e^{x} - 3$",
       "fb": "That is not an inverse.",
       "ok": false,
       "y": "Only changed the sign of $3$."
      },
      {
       "t": "$f^{-1}(x) = \\ln(x - 3)$",
       "fb": "Undo the $3$ first, then the power.",
       "ok": true
      },
      {
       "t": "$f^{-1}(x) = \\ln x + 3$",
       "fb": "The sign of $3$ must change.",
       "ok": false,
       "y": "Kept the same operation."
      }
     ],
     "sol": [
      {
       "p": "Swap and then peel the operations from the outside."
      },
      {
       "w": "$x - 3 = e^y$, so $y = \\ln(x - 3)$",
       "r": "Subtract $3$ before taking the logarithm.",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "f": "[[plot -4 10 -4 10 | fn e^x+3 ; -4 1.94 | fd ln(x-3) ; 3.001 10 | dash 1,0 | ha 3 | vd 3 | step 2 2]]",
       "c": "The asymptote $y = 3$ becomes $x = 3$."
      },
      {
       "k": "Since $f$ sends $0$ to $4$, the inverse should send $4$ back, and $\\ln 1 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Table and inverse",
     "stem": "The table gives $f(x) = 10^x$.\n\n$\\begin{array}{c|cccc} x & -1 & 0 & 1 & 2 \\\\ \\hline f(x) & 0.1 & 1 & 10 & 100 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Make the matching table for $f^{-1}$.",
       "sol": [
        {
         "p": "The inverse swaps the two rows."
        },
        {
         "w": "Inputs $0.1, 1, 10, 100$",
         "r": "Use the old outputs as inputs.",
         "m": "A1"
        },
        {
         "w": "Outputs $-1, 0, 1, 2$",
         "r": "Use the old inputs as outputs.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "k": "Each pair is read in reverse."
        }
       ],
       "ans": "$(0.1, -1), (1, 0), (10, 1), (100, 2)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write a formula for $f^{-1}(x)$.",
       "sol": [
        {
         "p": "The inverse of a power of $10$ is the common logarithm."
        },
        {
         "w": "$f^{-1}(x) = \\log x$",
         "r": "The logarithm gives the exponent.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "$\\log 100 = 2$ agrees with the table."
        }
       ],
       "ans": "$\\log x$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the domain of $f^{-1}$.",
       "sol": [
        {
         "p": "The domain of an inverse is the range of the function."
        },
        {
         "w": "$(0, \\infty)$",
         "r": "Powers of $10$ are always positive.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           ""
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "f": "[[plot -3 11 -3 3 | fn ln(x)/ln(10) ; 0.001 11 | pt 1,0 se (1, 0) | pt 10,1 n (10, 1) | step 1 1]]",
         "c": "The graph of $y = \\log x$ is only to the right of the $y$-axis."
        },
        {
         "k": "No input to $\\log$ may be $0$ or negative."
        }
       ],
       "ans": "$(0, \\infty)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Swap and solve",
     "stem": "$f(x) = 3 \\cdot 2^{x} - 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap, then undo the $-6$, the factor $3$ and the power in that order."
        },
        {
         "w": "$x = 3 \\cdot 2^y - 6$",
         "r": "Write $y = f(x)$ and swap.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           ""
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$2^y = \\dfrac{x + 6}{3}$",
         "r": "Add $6$, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\log_2 \\dfrac{x + 6}{3}$",
         "r": "Read the power as a logarithm.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "A matching pair: $f$ takes $1$ to $0$, and the inverse returns $0$ to $1$."
        }
       ],
       "ans": "$\\log_2 \\dfrac{x + 6}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain of $f^{-1}$ and its vertical asymptote.",
       "sol": [
        {
         "p": "The argument of a logarithm must be positive."
        },
        {
         "w": "$\\dfrac{x + 6}{3} > 0$, so $x > -6$",
         "r": "Solve the inequality for the argument.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "f": "[[plot -8 12 -5 5 | fn ln((x+6)/3)/ln(2) ; -5.9 12 | vd -6 | pt -3,0 nw (−3, 0) | step 2 1]]",
         "c": "The graph of $f^{-1}$ exists only to the right of $x = -6$."
        },
        {
         "w": "Vertical asymptote $x = -6$",
         "r": "The argument approaches $0$ there.",
         "m": "A1"
        },
        {
         "k": "The asymptote of $f$ is $y = -6$."
        }
       ],
       "ans": "Domain $(-6, \\infty)$, asymptote $x = -6$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Evaluate $f^{-1}(42)$.",
       "sol": [
        {
         "p": "Put $42$ into the inverse."
        },
        {
         "w": "$\\log_2 16 = 4$",
         "r": "Simplify the argument first.",
         "m": "A1"
        },
        {
         "k": "Running $f$ on the result, $48 - 6$ returns the input $42$."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A graph and its inverse",
     "stem": "Let $f(x) = 7 - 2^{x + 1}$. The graph of $y = f(x)$ is shown.\n\n[[plot -6 9 -6 9 | fn 7-2^(x+1) | ha 7 | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(-1)$ and $f(1)$.",
       "sol": [
        {
         "p": "Work out the power first, then subtract it from $7$."
        },
        {
         "w": "$f(-1) = 7 - 2^0 = 6$",
         "r": "Substitute $x = -1$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$a = 2$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$f(1) = 7 - 2^2 = 3$",
         "r": "Substitute $x = 1$.",
         "m": "A1"
        },
        {
         "k": "Both points are on the curve in the diagram, below its asymptote $y = 7$."
        }
       ],
       "ans": "$f(-1) = 6$, $f(1) = 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap the input and the output, then undo each step in the opposite order."
        },
        {
         "w": "$x = 7 - 2^{y + 1}$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "$f(x) = 7 - 2^{x + 1}$"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$2^{y + 1} = 7 - x$",
         "r": "Add $2^{y + 1}$ to both sides and subtract $x$.",
         "m": "M1"
        },
        {
         "w": "$y = \\log_2(7 - x) - 1$",
         "r": "Write as a logarithm, then subtract $1$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = 2$, $a = y + 1$, $c = 7 - x$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "From part (a), $3$ should go back to $1$: $\\log_2 4 - 1 = 1$."
        }
       ],
       "ans": "$f^{-1}(x) = \\log_2(7 - x) - 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write down the domain and range of $f^{-1}$.",
       "sol": [
        {
         "p": "Read the domain and range of $f$ from its graph, then swap them."
        },
        {
         "w": "$f$: domain all real numbers, range $y < 7$",
         "r": "The curve stays below its asymptote.",
         "m": "M1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = 7$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "$f^{-1}$: domain $x < 7$, range all real numbers",
         "r": "Swap the two.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "the range $y < 7$ becomes $x < 7$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "$\\log_2(7 - x)$ needs $7 - x > 0$, which also gives $x < 7$."
        }
       ],
       "ans": "Domain $x < 7$, range all real numbers"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "Sketch the graph of $y = f^{-1}(x)$.",
       "sol": [
        {
         "p": "The new graph is a mirror image, so swap the coordinates of points on $f$."
        },
        {
         "w": "$(-1, 6) \\to (6, -1)$ and $(1, 3) \\to (3, 1)$",
         "r": "Swap the coordinates of the two points from part (a).",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           "$(a, b)$ is $(-1, 6)$, then $(1, 3)$"
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "[[plot -6 9 -6 9 | fn ln(7-x)/ln(2)-1 ; -6 6.98 | fd 7-2^(x+1) | dash 1,0 | vd 7 | pt 6,-1 sw (6, -1) | pt 3,1 ne (3, 1) | step 2 2]]",
         "r": "Draw a falling curve with the vertical asymptote $x = 7$.",
         "m": "A1",
         "rules": [
          [
           "Inverse graph",
           "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
           "the dashed line is $y = x$"
          ]
         ],
         "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
        },
        {
         "k": "The horizontal asymptote $y = 7$ of $f$ has become the vertical line $x = 7$."
        }
       ],
       "ans": "A falling curve through $(3, 1)$ and $(6, -1)$ with asymptote $x = 7$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Laws of logarithms",
   "skills": "5.05",
   "topic": "Logarithms",
   "uses": [
    3
   ],
   "goal": "Use the product, quotient and power laws to split logarithms up or write them as one.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\log_b \\dfrac{x^3}{y}$?",
     "opts": [
      {
       "t": "$3(\\log_b x - \\log_b y)$",
       "fb": "Only $x$ is cubed.",
       "ok": false,
       "y": "Applied the power to the whole fraction."
      },
      {
       "t": "$\\dfrac{3\\log_b x}{\\log_b y}$",
       "fb": "A quotient inside is not a quotient outside.",
       "ok": false,
       "y": "Divided the two logarithms."
      },
      {
       "t": "$\\log_b 3x - \\log_b y$",
       "fb": "A power comes down as a factor.",
       "ok": false,
       "y": "Turned the power into a multiplication inside."
      },
      {
       "t": "$3\\log_b x - \\log_b y$",
       "fb": "The quotient gives a subtraction and the power comes down.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Apply the quotient law first, then the power law to the cubed term."
      },
      {
       "w": "$\\log_b x^3 - \\log_b y$",
       "r": "Split the fraction.",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         "the top is $x^3$"
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "w": "$3\\log_b x - \\log_b y$",
       "r": "Bring the power down.",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$n = 3$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "With $b = 2$, $x = 4$, $y = 8$: $\\log_2 8 = 3$, and $3(2) - 3 = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which equals $\\log 2 + \\log 50$?",
     "opts": [
      {
       "t": "$\\log 2 \\times \\log 50$",
       "fb": "The laws turn a sum into one logarithm of a product.",
       "ok": false,
       "y": "Changed the addition into multiplying the logs."
      },
      {
       "t": "$\\log 52$",
       "fb": "A sum of logarithms is the logarithm of a product.",
       "ok": false,
       "y": "Added the two numbers."
      },
      {
       "t": "$\\log 25$",
       "fb": "Adding logarithms multiplies the numbers.",
       "ok": false,
       "y": "Divided instead of multiplying."
      },
      {
       "t": "$2$",
       "fb": "$\\log(2 \\times 50) = \\log 100$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two logarithms with the same base combine into one."
      },
      {
       "w": "$\\log(2 \\times 50) = \\log 100$",
       "r": "Combine the sum into one logarithm.",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "$x = 2$, $y = 50$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$\\log 100 = 2$",
       "r": "Base $10$ and $10^2 = 100$."
      },
      {
       "k": "Estimating each logarithm separately, $0.30 + 1.70$ agrees."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p6-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which is equal to $2\\log_3 x - \\log_3 y + 1$?",
     "opts": [
      {
       "t": "$\\log_3 (x^2 - y + 1)$",
       "fb": "Logarithms of sums are not sums.",
       "ok": false,
       "y": "Moved the operations inside."
      },
      {
       "t": "$\\log_3 \\dfrac{3x^2}{y}$",
       "fb": "The $1$ is $\\log_3 3$.",
       "ok": true
      },
      {
       "t": "$\\log_3 \\dfrac{x^2 + 3}{y}$",
       "fb": "The $3$ is a factor.",
       "ok": false,
       "y": "Added $3$ inside instead of multiplying."
      },
      {
       "t": "$\\log_3 \\dfrac{x^2}{3y}$",
       "fb": "The $1$ multiplies the top.",
       "ok": false,
       "y": "Put the extra factor below."
      }
     ],
     "sol": [
      {
       "p": "Write every term as a logarithm with base $3$, then combine."
      },
      {
       "w": "$\\log_3 x^2 - \\log_3 y + \\log_3 3 = \\log_3 \\dfrac{3x^2}{y}$",
       "r": "Combine using the laws.",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         ""
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "k": "With both letters equal to $3$, the original and the single logarithm give $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which statement has the same meaning as $\\log P = \\log 4 + \\log 9$, with no logarithms?",
     "opts": [
      {
       "t": "$P = 13$",
       "fb": "The numbers inside multiply.",
       "ok": false,
       "y": "Added the numbers inside the logarithms."
      },
      {
       "t": "$P = \\log 36$",
       "fb": "Both sides still have a logarithm that can be removed.",
       "ok": false,
       "y": "Removed the logarithm from one side only."
      },
      {
       "t": "$P = 36$",
       "fb": "The sum of two logarithms is the logarithm of a product.",
       "ok": true
      },
      {
       "t": "$P = 10^{13}$",
       "fb": "The right side is $\\log 36$, not $13$.",
       "ok": false,
       "y": "Added the numbers, then raised $10$ to the result."
      }
     ],
     "sol": [
      {
       "p": "Make each side a single logarithm. Then the inputs must match."
      },
      {
       "w": "$\\log P = \\log(4 \\times 9) = \\log 36$",
       "r": "Combine the right side into one logarithm.",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "$x = 4$, $y = 9$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$P = 36$",
       "r": "Compare the inputs.",
       "rules": [
        [
         "Equal logarithms",
         "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
         "$M = P$, $N = 36$"
        ]
       ],
       "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
      },
      {
       "k": "With decimals, $0.602 + 0.954 = 1.556$, and $10^{1.556} \\approx 36$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand",
     "stem": "Write each expression as a sum or difference of logarithms of $x$, $y$ and $z$, with no powers inside.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\log(x^3 y)$",
       "sol": [
        {
         "p": "Split the product and bring down the power."
        },
        {
         "w": "$\\log x^3 + \\log y$",
         "r": "Split the product.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$3\\log x + \\log y$",
         "r": "Move the exponent in front.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "k": "With $x = y = 10$ both equal $4$."
        }
       ],
       "ans": "$3\\log x + \\log y$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\ln\\dfrac{\\sqrt{x}}{yz}$",
       "sol": [
        {
         "p": "Split the quotient, keeping the whole denominator subtracted."
        },
        {
         "w": "$\\ln\\sqrt x - \\ln(yz)$",
         "r": "Split the fraction.",
         "m": "M1",
         "rules": [
          [
           "Quotient law of logarithms",
           "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
           ""
          ]
         ],
         "y": "Dividing powers of $b$ subtracts their exponents."
        },
        {
         "w": "$\\dfrac12\\ln x - \\ln y - \\ln z$",
         "r": "Write the root as a power and split the product.",
         "m": "A1"
        },
        {
         "k": "With all three equal to $e$ both sides give $-1.5$."
        }
       ],
       "ans": "$\\frac12\\ln x - \\ln y - \\ln z$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three building blocks",
     "stem": "Let $p = \\log_b 2$, $q = \\log_b 3$ and $r = \\log_b 7$, where $b > 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $\\log_b 84$ in terms of $p$, $q$ and $r$.",
       "sol": [
        {
         "p": "The only numbers you may use are $2$, $3$ and $7$, so factor $84$ into these."
        },
        {
         "w": "$84 = 2^2 \\times 3 \\times 7$",
         "r": "Write $84$ as a product of primes.",
         "m": "M1"
        },
        {
         "w": "$\\log_b 84 = 2p + q + r$",
         "r": "Split the product and bring the power down.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           "the factors are $2^2$, $3$ and $7$"
          ],
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$a = 2$, $n = 2$"
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent.\nA logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "k": "Try $b = 10$: $2(0.301) + 0.477 + 0.845 = 1.924$ and $\\log 84 = 1.924$."
        }
       ],
       "ans": "$2p + q + r$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $\\log_b \\dfrac{9\\sqrt2}{7}$ in terms of $p$, $q$ and $r$.",
       "sol": [
        {
         "p": "Write every part as a power first. A root is a power of one half."
        },
        {
         "w": "$\\log_b \\dfrac{3^2 \\times 2^{1/2}}{7}$",
         "r": "Replace $9$ by $3^2$ and $\\sqrt2$ by $2^{1/2}$.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = 2$, $m = 1$, $n = 2$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$\\log_b 3^2 + \\log_b 2^{1/2} - \\log_b 7$",
         "r": "Add for the factors on the top and subtract for the bottom.",
         "m": "M1",
         "rules": [
          [
           "Quotient law of logarithms",
           "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
           "$x = 9\\sqrt2$, $y = 7$"
          ]
         ],
         "y": "Dividing powers of $b$ subtracts their exponents."
        },
        {
         "w": "$2q + \\dfrac12 p - r$",
         "r": "Bring each power down.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$n = 2$, then $n = \\dfrac12$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "k": "In base $10$ both sides are about $0.260$."
        }
       ],
       "ans": "$2q + \\dfrac12 p - r$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Write $\\dfrac13 \\log_2 27 + \\log_2 x - 2$ as a single logarithm.",
       "sol": [
        {
         "p": "Everything must be a base $2$ logarithm, and that includes the number $2$ at the end."
        },
        {
         "w": "$\\log_2 27^{1/3} = \\log_2 3$",
         "r": "Move the fraction back up as a power.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$a = 27$, $n = \\dfrac13$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$2 = \\log_2 4$",
         "r": "Write the number as a logarithm with base $2$.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = 2$, $a = 2$, $c = 4$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$\\log_2 3 + \\log_2 x - \\log_2 4 = \\log_2 \\dfrac{3x}{4}$",
         "r": "Combine: multiply for a sum, divide for a difference.",
         "m": "A1",
         "rules": [
          [
           "Quotient law of logarithms",
           "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
           "the top is $3x$ and the bottom is $4$"
          ]
         ],
         "y": "Dividing powers of $b$ subtracts their exponents."
        },
        {
         "k": "At $x = 4$ the first form is $\\log_2 3 + 2 - 2$, and the answer is also $\\log_2 3$."
        }
       ],
       "ans": "$\\log_2 \\dfrac{3x}{4}$"
      }
     ],
     "marks": 8
    },
    {
     "id": "t5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From given values",
     "stem": "Let $\\log_b 2 = m$ and $\\log_b 3 = n$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $\\log_b 72$ and $\\log_b \\dfrac{3}{8}$ in terms of $m$ and $n$.",
       "sol": [
        {
         "p": "Factor the numbers into $2$s and $3$s."
        },
        {
         "w": "$72 = 2^3 \\cdot 3^2$, so $\\log_b 72 = 3m + 2n$",
         "r": "Factor and use the laws.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$\\dfrac38 = 3 \\cdot 2^{-3}$",
         "r": "Write the fraction with a negative power.",
         "m": "M1"
        },
        {
         "w": "$\\log_b \\dfrac38 = n - 3m$",
         "r": "Split into two logarithms.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "With $b = 2$ and $m = 1$, $72$ gives $3 + 2\\log_2 3$."
        }
       ],
       "ans": "$3m + 2n$ and $n - 3m$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\log_b 6$ and $\\log_2 3$ in terms of $m$ and $n$.",
       "sol": [
        {
         "p": "Use a product and then a change of base."
        },
        {
         "w": "$\\log_b 6 = m + n$",
         "r": "Split $6 = 2 \\cdot 3$.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$\\log_2 3 = \\dfrac{n}{m}$",
         "r": "Change the base to $b$.",
         "m": "A1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           ""
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "k": "For $b = 10$, $\\dfrac{\\log 3}{\\log 2} \\approx 1.585$."
        }
       ],
       "ans": "$m + n$ and $\\dfrac{n}{m}$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A student writes $\\log_b 5 = m + n$. Explain the error.",
       "sol": [
        {
         "p": "Compare what the sum of logarithms stands for."
        },
        {
         "w": "$m + n = \\log_b 6$, a product, not the logarithm of $2 + 3$.",
         "r": "State what the sum equals.",
         "m": "R1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "$\\log_b$ of a sum has no law of its own."
        }
       ],
       "ans": "The sum of logarithms belongs to a product"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Exponential equations",
   "skills": "5.06",
   "topic": "Equations",
   "uses": [
    3,
    6
   ],
   "goal": "Solve equations with the unknown in the exponent, by matching bases or by using logarithms.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $2^{x + 1} = 32$?",
     "opts": [
      {
       "t": "Write $32$ as $16 + 16$",
       "fb": "A sum does not help match the powers.",
       "ok": false,
       "y": "Used addition in place of a power."
      },
      {
       "t": "Write $32$ as $2^5$",
       "fb": "With equal bases, the exponents must be equal.",
       "ok": true
      },
      {
       "t": "Take the square root of both sides",
       "fb": "The unknown is in the exponent.",
       "ok": false,
       "y": "Treated the equation as a quadratic."
      },
      {
       "t": "Divide both sides by $2$ to get $x + 1 = 16$",
       "fb": "The $2$ is a base, not a factor.",
       "ok": false,
       "y": "Divided the base like a coefficient."
      }
     ],
     "sol": [
      {
       "p": "Make both sides powers of the same base."
      },
      {
       "w": "$2^{x + 1} = 2^5$, so $x + 1 = 5$",
       "r": "Write $32$ as a power of $2$ and compare.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "base $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = 4$",
       "r": "Subtract $1$ from both sides."
      },
      {
       "k": "Raising $2$ to the new exponent rebuilds $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the solution of $7^{x} = 20$?",
     "opts": [
      {
       "t": "$x = \\log_{20} 7$",
       "fb": "The base and argument are swapped.",
       "ok": false,
       "y": "Put the result as the base."
      },
      {
       "t": "$x = \\dfrac{20}{7}$",
       "fb": "That divides instead of undoing a power.",
       "ok": false,
       "y": "Treated the exponent like a factor."
      },
      {
       "t": "$x = \\sqrt[7]{20}$",
       "fb": "That solves $x^7 = 20$.",
       "ok": false,
       "y": "Swapped the variable and the exponent."
      },
      {
       "t": "$x = \\log_7 20$",
       "fb": "The logarithm names the exponent.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The unknown is the exponent, so take a logarithm with the same base."
      },
      {
       "w": "$x = \\log_7 20$",
       "r": "Read the equation as a logarithm.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "f": "[[plot -1 2.4 -3 30 | fn 7^x | guide 0,20 1.54,20 | guide 1.54,0 1.54,20 | pt 1.54,20 nw (?, 20) | step 1 5]]",
       "c": "The solution is between $1$ and $2$."
      },
      {
       "k": "$7^1 = 7 < 20 < 49 = 7^2$, so $x$ is between $1$ and $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is the best first step for $3 \\cdot 2^{x+1} - 4 = 20$?",
     "opts": [
      {
       "t": "Take $\\log$ of each term",
       "fb": "The logarithm of a difference has no law.",
       "ok": false,
       "y": "Took the logarithm too early."
      },
      {
       "t": "Subtract $1$ from both sides",
       "fb": "The $1$ is in the exponent.",
       "ok": false,
       "y": "Removed a number from inside the power."
      },
      {
       "t": "Add $4$ and divide by $3$",
       "fb": "That isolates the power.",
       "ok": true
      },
      {
       "t": "Multiply $3 \\cdot 2$ first",
       "fb": "The exponent belongs to $2$ only.",
       "ok": false,
       "y": "Changed the base."
      }
     ],
     "sol": [
      {
       "p": "Get the power by itself before using a logarithm."
      },
      {
       "w": "$2^{x+1} = 8$",
       "r": "Isolate the power.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         ""
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "$x + 1 = 3$ gives $x = 2$, and $3 \\cdot 8 - 4 = 20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p7-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which value solves $e^{2x} - 5e^{x} + 6 = 0$?",
     "opts": [
      {
       "t": "$x = \\ln 3$",
       "fb": "With $u = e^x$, $u = 2$ or $3$.",
       "ok": true
      },
      {
       "t": "$x = e^3$",
       "fb": "That raises instead of undoing.",
       "ok": false,
       "y": "Applied the exponential to the root."
      },
      {
       "t": "$x = 3$",
       "fb": "$3$ is a value of $e^x$.",
       "ok": false,
       "y": "Stopped before undoing the exponential."
      },
      {
       "t": "$x = \\ln 6$",
       "fb": "$6$ is the constant term.",
       "ok": false,
       "y": "Used the product of the roots."
      }
     ],
     "sol": [
      {
       "p": "The equation is a quadratic in $e^x$."
      },
      {
       "w": "$(e^x - 2)(e^x - 3) = 0$",
       "r": "Let $u$ stand for $e^x$ and factor.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -2 2 -2 8 | fn e^(2x)-5*e^x+6 | pt 0.693,0 sw ln 2 | pt 1.099,0 se ln 3 | step 1 2]]",
       "c": "The graph crosses the $x$-axis twice."
      },
      {
       "k": "$e^{\\ln 3} = 3$ makes $9 - 15 + 6 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Match the bases",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$2^{x - 3} = 16$",
       "sol": [
        {
         "p": "$16$ is a power of $2$, so both sides can have the same base."
        },
        {
         "w": "$2^{x - 3} = 2^4$, so $x - 3 = 4$",
         "r": "Write $16$ as a power of $2$ and compare exponents.",
         "m": "M1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "$b = 2$, $m = x - 3$, $n = 4$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$x = 7$",
         "r": "Add $3$ to both sides.",
         "m": "A1"
        },
        {
         "k": "Seven take away $3$ leaves $4$, and $2^4 = 16$."
        }
       ],
       "ans": "$x = 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$10^{2x} = 0.001$",
       "sol": [
        {
         "p": "A decimal such as $0.001$ is a negative power of $10$."
        },
        {
         "w": "$10^{2x} = 10^{-3}$, so $2x = -3$",
         "r": "Write $0.001$ as $10^{-3}$ and compare exponents.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 10$, $n = 3$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$x = -\\dfrac32$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "Twice $-\\dfrac32$ is $-3$, and $10^{-3}$ is one thousandth."
        }
       ],
       "ans": "$x = -\\dfrac32$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Bases that do not match at first",
     "stem": "Solve each equation. Give exact answers.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$8^{x - 2} = 4\\sqrt2$",
       "sol": [
        {
         "p": "The numbers $8$, $4$ and $\\sqrt2$ are all powers of $2$."
        },
        {
         "w": "$\\left(2^3\\right)^{x - 2} = 2^2 \\times 2^{1/2}$",
         "r": "Write every number as a power of $2$.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$\\sqrt2 = 2^{1/2}$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$2^{3x - 6} = 2^{5/2}$",
         "r": "Multiply the exponents on the left and add them on the right.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$a = 2$, $m = 3$, $n = x - 2$"
          ],
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = 2$, $m = 2$, $n = \\dfrac12$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\n$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$3x - 6 = \\dfrac52$, so $x = \\dfrac{17}{6}$",
         "r": "Compare exponents, add $6$, then divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "$b = 2$, $m = 3x - 6$, $n = \\dfrac52$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "As decimals, the left side is $8^{5/6} \\approx 5.657$, the same as $4\\sqrt2$."
        }
       ],
       "ans": "$x = \\dfrac{17}{6}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$5e^{2x} + 1 = 31$",
       "sol": [
        {
         "p": "Get the power of $e$ alone. The number it equals is not a power of $e$ that you know, so use $\\ln$."
        },
        {
         "w": "$e^{2x} = 6$",
         "r": "Subtract $1$, then divide both sides by $5$.",
         "m": "M1"
        },
        {
         "w": "$2x = \\ln 6$",
         "r": "Write the statement as a logarithm.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = e$, $a = 2x$, $c = 6$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = \\dfrac{\\ln 6}{2}$",
         "r": "Halve both sides.",
         "m": "A1"
        },
        {
         "k": "Doubling $x$ gives $\\ln 6$, so the power is $6$, and $5(6) + 1 = 31$."
        }
       ],
       "ans": "$x = \\dfrac{\\ln 6}{2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t5-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Hidden quadratics",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$9^x - 4 \\cdot 3^x - 45 = 0$",
       "sol": [
        {
         "p": "Since $9^x = (3^x)^2$, the equation is a quadratic in $3^x$."
        },
        {
         "w": "Let $u$ be $3^x$, so $u^2 - 4u - 45 = 0$",
         "r": "Write $9^x$ as $(3^x)^2$.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$9^x = (3^2)^x = (3^x)^2$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$(u - 9)(u + 5) = 0$, so $u = 9$ or $u = -5$",
         "r": "Factor and solve.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -9$, $q = 5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$3^x = 9$, since $3^x$ is never $-5$",
         "r": "Reject the negative value.",
         "m": "R1"
        },
        {
         "w": "$x = 2$",
         "r": "Write $9$ as $3^2$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "$3^x = 3^2$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "f": "[[plot -3 3 -60 60 | fn 9^x-4*3^x-45 ; -3 2.5 | pt 2,0 nw (2, 0) | tag -1.6,-20 n u = 3ˣ | step 1 20]]",
         "c": "The graph of $y = 9^x - 4 \\cdot 3^x - 45$ crosses the $x$-axis once."
        },
        {
         "k": "Back in the original equation, the three terms cancel to nothing."
        }
       ],
       "ans": "$x = 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(\\ln x)^2 - \\ln x^5 + 6 = 0$",
       "sol": [
        {
         "p": "Rewrite $\\ln x^5$ so that only $\\ln x$ appears, then treat it as one unknown."
        },
        {
         "w": "$(\\ln x)^2 - 5\\ln x + 6 = 0$",
         "r": "Bring the power down.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$\\ln x^5 = 5\\ln x$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$(\\ln x - 2)(\\ln x - 3) = 0$, so $\\ln x = 2$ or $3$",
         "r": "Factor in $\\ln x$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the two brackets"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = e^2$ or $x = e^3$",
         "r": "Undo the natural logarithm.",
         "m": "A1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$e^{\\ln x} = x$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "k": "At $x = e^2$: $4 - 10 + 6 = 0$."
        }
       ],
       "ans": "$x = e^2$ or $x = e^3$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Logarithmic equations and change of base",
   "skills": "5.06",
   "topic": "Equations",
   "uses": [
    3,
    6,
    7
   ],
   "goal": "Solve equations that contain logarithms, reject answers that do not fit, and change the base when bases differ.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is equal to $\\log_7 20$?",
     "opts": [
      {
       "t": "$\\log 20 - \\log 7$",
       "fb": "That is $\\log \\dfrac{20}{7}$.",
       "ok": false,
       "y": "Subtracted the logarithms in place of dividing."
      },
      {
       "t": "$\\dfrac{\\log 7}{\\log 20}$",
       "fb": "This is $\\log_{20} 7$.",
       "ok": false,
       "y": "Turned the fraction upside down."
      },
      {
       "t": "$\\log \\dfrac{20}{7}$",
       "fb": "A quotient of logarithms is not the log of a quotient.",
       "ok": false,
       "y": "Used the quotient law."
      },
      {
       "t": "$\\dfrac{\\log 20}{\\log 7}$",
       "fb": "The argument goes on top and the old base goes underneath.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Move to base $10$, which is on the calculator."
      },
      {
       "w": "$\\log_7 20 = \\dfrac{\\log 20}{\\log 7}$",
       "r": "Divide the log of the argument by the log of the base.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "$a = 20$, $b = 7$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "k": "The quotient is about $1.54$, and $7^{1.54}$ is close to $20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p8-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $\\log_4 32$?",
     "opts": [
      {
       "t": "$\\dfrac52$",
       "fb": "In base $2$ this is $\\dfrac{5}{2}$.",
       "ok": true
      },
      {
       "t": "$28$",
       "fb": "A logarithm is an exponent.",
       "ok": false,
       "y": "Subtracted the base from the argument."
      },
      {
       "t": "$8$",
       "fb": "That is $32 \\div 4$.",
       "ok": false,
       "y": "Divided the two numbers."
      },
      {
       "t": "$\\dfrac25$",
       "fb": "The argument goes on top.",
       "ok": false,
       "y": "Inverted the change of base."
      }
     ],
     "sol": [
      {
       "p": "Spot that $4$ and $32$ come from $2$, then change base."
      },
      {
       "w": "$\\log_4 32 = \\dfrac{\\log_2 32}{\\log_2 4}$",
       "r": "Change to base $2$.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $2$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "w": "$= \\dfrac{5}{2}$",
       "r": "Since $2^5 = 32$ and $2^2 = 4$."
      },
      {
       "k": "Raising $4$ to the power $\\tfrac52$ gives $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $\\log_3 x + \\log_9 x = 3$?",
     "opts": [
      {
       "t": "Add the arguments to get $\\log_{12}(2x)$",
       "fb": "Bases cannot be added.",
       "ok": false,
       "y": "Added both the bases and the inputs."
      },
      {
       "t": "Raise both sides to the power $12$",
       "fb": "That does not remove the logarithms.",
       "ok": false,
       "y": "Guessed an operation from the two bases."
      },
      {
       "t": "Combine as $\\log_{3} x^2$",
       "fb": "The product law needs equal bases.",
       "ok": false,
       "y": "Used the product law on different bases."
      },
      {
       "t": "Write $\\log_9 x$ in base $3$",
       "fb": "Then both terms share a base and can be added.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Logarithm laws need one base, so convert the second term."
      },
      {
       "w": "$\\log_9 x = \\dfrac{\\log_3 x}{2}$",
       "r": "Change the base to $3$.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $3$, $\\log_3 9 = 2$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "k": "At $x = 9$, $\\log_9 9 = 1$ and half of $\\log_3 9$ is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $\\log_2(x - 3) + \\log_2(x + 3) = 4$ leads to $x = 5$ and $x = -5$. Which values are solutions?",
     "opts": [
      {
       "t": "$x = 5$ only",
       "fb": "At $x = -5$ both inputs are negative.",
       "ok": true
      },
      {
       "t": "Neither",
       "fb": "At $x = 5$ the inputs are $2$ and $8$.",
       "ok": false,
       "y": "Rejected a valid root."
      },
      {
       "t": "$x = -5$ only",
       "fb": "Substituting it gives a logarithm of a negative number.",
       "ok": false,
       "y": "Chose the root that does not fit."
      },
      {
       "t": "$x = -5$ and $x = 5$",
       "fb": "Check the inputs of the logarithms.",
       "ok": false,
       "y": "Kept both roots of the quadratic."
      }
     ],
     "sol": [
      {
       "p": "Each logarithm needs a positive input, so test the roots."
      },
      {
       "f": "[[plot -7 9 -4 8 | fn (ln(x-3)+ln(x+3))/ln(2) ; 3.01 9 | vd 3 | ha 4 | pt 5,4 se (5, 4)]]",
       "c": "The left side exists only for $x > 3$."
      },
      {
       "w": "$x = -5$: $x - 3 = -8 < 0$",
       "r": "Test the first root in the inputs.",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = x - 3$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x = 5$: $\\log_2 2 + \\log_2 8 = 1 + 3 = 4$",
       "r": "Test the other root in the equation.",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "keep only $x = 5$"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "k": "The product $(x - 3)(x + 3) = 16$ gives $x^2 = 25$, which is where both roots came from."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Calculate in base 2 or 10",
     "stem": "Give exact values where possible.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\log_9 27$.",
       "sol": [
        {
         "p": "Since $9$ and $27$ are both built from $3$, rewrite in base $3$."
        },
        {
         "w": "$\\log_9 27 = \\dfrac{\\log_3 27}{\\log_3 9}$",
         "r": "Change to base $3$.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "new base $3$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$= \\dfrac32$",
         "r": "Since $3^3 = 27$ and $3^2 = 9$.",
         "m": "A1"
        },
        {
         "k": "A power of $9$ with exponent $1.5$ equals $27$."
        }
       ],
       "ans": "$\\dfrac32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\log_5 40$ to 3 significant figures.",
       "sol": [
        {
         "p": "The calculator works in base $10$ or $e$."
        },
        {
         "w": "$\\log_5 40 = \\dfrac{\\ln 40}{\\ln 5}$",
         "r": "Change to base $e$.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "$a = 40$, $b = 5$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$= 2.29$",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "Since $5^{2.292}$ is very close to $40$, the value fits."
        }
       ],
       "ans": "$2.29$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unknown in the exponent",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$3^x = 7^{x - 1}$, giving your answer to 3 significant figures.",
       "sol": [
        {
         "p": "The bases cannot be matched, so take a logarithm of both sides."
        },
        {
         "w": "$x \\ln 3 = (x - 1)\\ln 7$",
         "r": "Take $\\ln$ and bring the powers down.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "each side"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$x(\\ln 7 - \\ln 3) = \\ln 7$",
         "r": "Collect the $x$ terms.",
         "m": "M1"
        },
        {
         "w": "$x = 2.30$",
         "r": "Divide and evaluate.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 3.5 -3 24 | fn 3^x | fd 7^(x-1) | pt 2.297,12.47 nw (2.30, 12.5) | step 1 4]]",
         "c": "$y = 3^x$ is solid and $y = 7^{x - 1}$ is dashed."
        },
        {
         "k": "Both $3^{2.297}$ and $7^{1.297}$ are about $12.5$."
        }
       ],
       "ans": "$x = 2.30$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\log_2 x + \\log_4 x = 9$",
       "sol": [
        {
         "p": "Bring the second logarithm to base $2$, then add."
        },
        {
         "w": "$\\log_4 x = \\dfrac12 \\log_2 x$",
         "r": "Change the base.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "$\\log_2 4 = 2$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$\\dfrac32 \\log_2 x = 9$, so $\\log_2 x = 6$",
         "r": "Add the two terms and solve.",
         "m": "A1"
        },
        {
         "w": "$x = 64$",
         "r": "Write as a power.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = 2$, $a = 6$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Adding $6$ from base two and $3$ from base four gives $9$."
        }
       ],
       "ans": "$x = 64$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t5-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Logarithms inside and across",
     "stem": "Solve each equation. Give exact answers.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\ln(\\ln(x - 4)) = 0$",
       "sol": [
        {
         "p": "Work from the outside in. Each $\\ln$ is undone by a power of $e$."
        },
        {
         "w": "$\\ln(x - 4) = e^0 = 1$",
         "r": "Undo the outer logarithm.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = e$, $a = 0$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x - 4 = e^1$",
         "r": "Undo the inner logarithm.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = e$, $a = 1$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = e + 4$",
         "r": "Add $4$ to both sides.",
         "m": "A1"
        },
        {
         "k": "$\\ln(e) = 1$, and then $\\ln 1 = 0$."
        }
       ],
       "ans": "$x = e + 4$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$\\log_2 5x = \\log_4 x$",
       "sol": [
        {
         "p": "The bases are different. Since $4 = 2^2$, write the right side in base $2$ first."
        },
        {
         "w": "$\\log_4 x = \\dfrac{\\log_2 x}{\\log_2 4} = \\dfrac{\\log_2 x}{2}$",
         "r": "Change the right side to base $2$.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "$b = 4$, $a = 2$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$2\\log_2 5x = \\log_2 x$, so $\\log_2 25x^2 = \\log_2 x$",
         "r": "Multiply both sides by $2$ and move the $2$ up as a power.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$a = 5x$, $n = 2$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$25x^2 = x$, so $x(25x - 1) = 0$",
         "r": "Compare the inputs, then factor.",
         "m": "A1",
         "rules": [
          [
           "Equal logarithms",
           "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
           "$M = 25x^2$, $N = x$"
          ]
         ],
         "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
        },
        {
         "w": "$x = \\dfrac{1}{25}$",
         "r": "Reject $x = 0$, because $\\log_2 0$ is not defined.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           "$X = x$"
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "Both sides come to about $-2.32$ at $x = \\dfrac{1}{25}$."
        }
       ],
       "ans": "$x = \\dfrac{1}{25}$"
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
   "title": "Compound interest",
   "skills": "5.09",
   "topic": "Models",
   "uses": [
    1,
    8
   ],
   "goal": "Find the value of an investment, the time to reach a target, and the rate that is needed.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Money earns $6\\%$ per year, compounded monthly. By what factor is it multiplied each month?",
     "opts": [
      {
       "t": "$1.06$",
       "fb": "This is a whole year without monthly compounding.",
       "ok": false,
       "y": "Used the yearly rate each month."
      },
      {
       "t": "$0.005$",
       "fb": "This is only the interest, not the factor.",
       "ok": false,
       "y": "Left out the money already there."
      },
      {
       "t": "$1.005$",
       "fb": "Each month adds $6\\% \\div 12 = 0.5\\%$.",
       "ok": true
      },
      {
       "t": "$1.5$",
       "fb": "$0.5\\%$ is $0.005$ as a decimal.",
       "ok": false,
       "y": "Read $0.5\\%$ as $0.5$."
      }
     ],
     "sol": [
      {
       "p": "Share the yearly rate over the $12$ periods, then add $1$ for the money already there."
      },
      {
       "w": "$\\dfrac{0.06}{12} = 0.005$",
       "r": "Find the rate for one month."
      },
      {
       "w": "$1 + 0.005 = 1.005$",
       "r": "Add the $100\\%$ already there.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$r = 0.06$, $n = 12$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "$1.005^{12} \\approx 1.0617$, a little over $6\\%$ a year."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p9-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$\\$9000$ is invested at $5\\%$ per year, compounded twice a year, for $4$ years. How many times is interest added?",
     "opts": [
      {
       "t": "$8$",
       "fb": "There are $2$ periods in each of the $4$ years.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "This counts the years.",
       "ok": false,
       "y": "Ignored the twice a year."
      },
      {
       "t": "$2$",
       "fb": "This is the number each year.",
       "ok": false,
       "y": "Counted one year only."
      },
      {
       "t": "$24$",
       "fb": "Twice a year is not monthly.",
       "ok": false,
       "y": "Used $12$ periods a year."
      }
     ],
     "sol": [
      {
       "p": "Multiply the periods each year by the number of years."
      },
      {
       "w": "$nt = 2 \\times 4 = 8$",
       "r": "Let $n$ be the periods per year and $t$ the years.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$n = 2$, $t = 4$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "Listing them, one in June and one in December of each year, gives eight."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To solve $12000(1.004)^m = 15000$ for the number of months $m$, which is correct?",
     "opts": [
      {
       "t": "$m = \\dfrac{15000}{12000 \\times 1.004}$",
       "fb": "The unknown is an exponent, not a factor.",
       "ok": false,
       "y": "Divided by the base as if it were a coefficient."
      },
      {
       "t": "$m = \\dfrac{\\ln 15000}{\\ln 1.004}$",
       "fb": "The $12000$ must be removed first.",
       "ok": false,
       "y": "Took logarithms before isolating the power."
      },
      {
       "t": "$m = \\dfrac{\\ln 1.25}{\\ln 1.004}$",
       "fb": "Divide by $12000$ first, then use logarithms.",
       "ok": true
      },
      {
       "t": "$m = \\ln\\dfrac{1.25}{1.004}$",
       "fb": "A quotient of logarithms is not the logarithm of a quotient.",
       "ok": false,
       "y": "Combined the two logarithms wrongly."
      }
     ],
     "sol": [
      {
       "p": "Isolate the power first, then bring the exponent down with logarithms."
      },
      {
       "w": "$1.004^m = 1.25$",
       "r": "Divide by $12000$."
      },
      {
       "w": "$m = \\dfrac{\\ln 1.25}{\\ln 1.004}$",
       "r": "Take logarithms and divide.",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\ln(1.004^m) = m\\ln 1.004$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "The value is about $56$, and $12000(1.004)^{56} \\approx 15000$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A savings goal is first reached when $t = 7.2$ years in the formula, but interest is paid only at the end of each full year. When is the goal reached?",
     "opts": [
      {
       "t": "At the end of year $7$",
       "fb": "At $t = 7$ the goal is not yet reached.",
       "ok": false,
       "y": "Rounded to the nearest whole number."
      },
      {
       "t": "After exactly $7.2$ years",
       "fb": "No interest is added between year ends.",
       "ok": false,
       "y": "Ignored when the interest is paid."
      },
      {
       "t": "At the end of year $8$",
       "fb": "After $7$ years the amount is still short.",
       "ok": true
      },
      {
       "t": "At the end of year $9$",
       "fb": "Year $8$ is already past $7.2$.",
       "ok": false,
       "y": "Added a whole extra year."
      }
     ],
     "sol": [
      {
       "p": "The amount changes only at year ends, so choose the first year end past $7.2$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 5 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 6 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 7 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 8 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 5.28,0.75 7.2,0.75 | name 6.24,1.25 wait | dot 5.28,0]]",
       "c": "At $7$ years the goal is not reached yet."
      },
      {
       "w": "$7 < 7.2 < 8$",
       "r": "Place the value between two year ends."
      },
      {
       "w": "The goal is reached at the end of year $8$",
       "r": "Round up to the next payment.",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "$7.2$ years, paid yearly"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "At year $7$ the time is still short of $7.2$, so the money is short."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Monthly interest",
     "stem": "Mali invests $12\\,000$ baht at $3.6\\%$ per year, compounded monthly.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value after $6$ years.",
       "sol": [
        {
         "p": "Count the months and find the rate for one month."
        },
        {
         "w": "$A = 12000\\left(1 + \\dfrac{0.036}{12}\\right)^{72}$",
         "r": "Put $n = 12$ and $nt = 72$ into the formula.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 12000$, $r = 0.036$, $n = 12$, $t = 6$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$A = 14\\,888.41$ $(14888.413\\ldots)$ baht",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "Simple interest would give $14\\,592$, so a little more is right."
        }
       ],
       "ans": "$14\\,888.41$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much interest has the account earned in that time?",
       "sol": [
        {
         "p": "Take the original deposit away from the value."
        },
        {
         "w": "$14888.41 - 12000$",
         "r": "Subtract the deposit.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "the start is $12000$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$= 2888.41$ baht",
         "r": "State the interest.",
         "m": "A1"
        },
        {
         "k": "This is about $24\\%$ of the deposit over $6$ years."
        }
       ],
       "ans": "$2888.41$ baht"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Reaching a target",
     "stem": "Krit invests $12\\,000$ baht at $5\\%$ per year, compounded once a year.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write an expression for the value after $t$ years.",
       "sol": [
        {
         "p": "Each year multiplies the amount by the same factor."
        },
        {
         "w": "Let $A$ be the value: $A = 12000(1.05)^t$",
         "r": "Write the start times the yearly factor raised to $t$.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$a = 12000$, $r = 0.05$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "k": "At $t = 0$ it gives $12\\,000$."
        }
       ],
       "ans": "$12000(1.05)^t$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "After how many full years is the value first more than $20\\,000$ baht?",
       "sol": [
        {
         "p": "Find the exact time when the value equals the target, then round up."
        },
        {
         "w": "$12000(1.05)^t = 20000$, so $1.05^t = \\dfrac53$",
         "r": "Set the value to the target and divide by $12000$.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "divide both sides by $12000$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$t = \\dfrac{\\ln(5/3)}{\\ln 1.05} = 10.47\\ldots$",
         "r": "Solve with logarithms, or use the calculator's solver.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$\\ln(1.05^t) = t\\ln 1.05$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$11$ years",
         "r": "Round up, since interest is paid at year ends.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "$10.47$ years"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "f": "[[plot 0 14 0 26000 | fn 12000*1.05^x | ha 20000 | xl t (years) | yl baht | step 2 5000]]",
         "c": ""
        },
        {
         "k": "After $10$ years the value is $19\\,546.74$, and after $11$ it is $20\\,524.07$."
        }
       ],
       "ans": "$11$ years"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the rate",
     "stem": "An investment of $8000$ baht grows to $11\\,500$ baht in $7$ years, with interest compounded quarterly.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the yearly interest rate.",
       "sol": [
        {
         "p": "There are $28$ equal quarters. Undo the power with a root, then undo the quarter."
        },
        {
         "w": "$8000\\left(1 + \\dfrac r4\\right)^{28} = 11500$",
         "r": "Write the formula with $n = 4$ and $t = 7$.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 8000$, $A = 11500$, $nt = 28$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$1 + \\dfrac r4 = 1.4375^{1/28}$",
         "r": "Divide by $8000$ and take the $28$th root.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$\\sqrt[28]{1.4375} = 1.4375^{1/28}$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$r = 4(1.4375^{1/28} - 1) = 0.05218\\ldots$, so $5.22\\%$",
         "r": "Subtract $1$ and multiply by $4$.",
         "m": "A1"
        },
        {
         "k": "Running the account for $28$ quarters at that rate reaches the $11\\,500$ target."
        }
       ],
       "ans": "$5.22\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At that rate, what is the value after $12$ years?",
       "sol": [
        {
         "p": "Keep the unrounded factor and extend the number of quarters."
        },
        {
         "w": "$A = 8000 \\cdot (1.4375^{1/28})^{48}$",
         "r": "Use $48$ quarters with the stored factor.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "keep every digit of the quarterly factor"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$A = 14\\,903$ baht $(14903.04\\ldots)$",
         "r": "Work out the value on the calculator.",
         "m": "A1"
        },
        {
         "k": "$5$ more years at about $5.3\\%$ multiplies $11500$ by about $1.3$."
        }
       ],
       "ans": "$14\\,903$ baht"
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
   "title": "Fitting exponential and logarithmic models",
   "skills": "5.07",
   "topic": "Models",
   "uses": [
    1
   ],
   "goal": "Choose between an exponential and a logarithmic model, find it with the calculator, and use it to predict.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t5-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "An exponential model $y = ab^t$ gives $y = 30$ at $t = 0$ and $y = 45$ at $t = 3$. Which gives $b$?",
     "opts": [
      {
       "t": "$b = \\dfrac{45}{30}$",
       "fb": "That is the factor for three steps.",
       "ok": false,
       "y": "Forgot that there are three steps."
      },
      {
       "t": "$b = \\dfrac{45 - 30}{3}$",
       "fb": "That is a slope.",
       "ok": false,
       "y": "Used the linear rate."
      },
      {
       "t": "$b = \\dfrac{1}{3} \\cdot \\dfrac{45}{30}$",
       "fb": "Roots, not division, undo powers.",
       "ok": false,
       "y": "Divided the factor by the number of steps."
      },
      {
       "t": "$b = \\left(\\dfrac{45}{30}\\right)^{1/3}$",
       "fb": "Three steps multiply by $1.5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The ratio of the outputs is $b$ raised to the number of steps."
      },
      {
       "w": "$30b^3 = 45$, so $b^3 = 1.5$",
       "r": "Set up the equation for three steps.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "Cubing the base $1.1447$ turns $30$ back into about $45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p10-m2",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The exponential regression of a data set is $y = 6.2(1.35)^x$. What does the model predict at $x = 4$, to one decimal place?",
     "opts": [
      {
       "t": "$27.8$",
       "fb": "That uses five factors.",
       "ok": false,
       "y": "Counted one factor too many."
      },
      {
       "t": "$33.5$",
       "fb": "The $4$ is a power, not a factor.",
       "ok": false,
       "y": "Computed $6.2 \\times 1.35 \\times 4$."
      },
      {
       "t": "$20.6$",
       "fb": "$6.2 \\times 1.35^4 \\approx 20.6$.",
       "ok": true
      },
      {
       "t": "$15.3$",
       "fb": "That uses three factors.",
       "ok": false,
       "y": "Counted one factor too few."
      }
     ],
     "sol": [
      {
       "p": "Raise the base to the power first and then multiply."
      },
      {
       "w": "$6.2 \\times 1.35^4 = 6.2 \\times 3.3215 = 20.6$",
       "r": "Substitute $x = 4$.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "f": "[[plot -0.6 5.4 -3 32 | fn 6.2*1.35^x ; 0 5.4 | guide 4,0 4,20.6 | guide 0,20.6 4,20.6 | pt 4,20.6 nw (4, 20.6) | step 1 5]]",
       "c": "Go up from $4$ to the curve, then across."
      },
      {
       "k": "The value grows from $6.2$ by about a factor of $3.3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p10-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which situation is best modeled by a logarithmic function?",
     "opts": [
      {
       "t": "The height of a thrown ball",
       "fb": "It rises and then falls.",
       "ok": false,
       "y": "Chose quadratic behavior."
      },
      {
       "t": "A car driving at a steady speed",
       "fb": "The rate is constant.",
       "ok": false,
       "y": "Chose linear behavior."
      },
      {
       "t": "A skill score that improves quickly at first and then more and more slowly",
       "fb": "It rises without leveling off completely.",
       "ok": true
      },
      {
       "t": "A bank balance earning fixed interest",
       "fb": "Growth speeds up.",
       "ok": false,
       "y": "Chose exponential behavior."
      }
     ],
     "sol": [
      {
       "p": "Logarithms rise fast, then slowly, but keep rising."
      },
      {
       "f": "[[plot -1 12 -1 5 | fn 1.5*ln(x)+0.5 ; 0.7 12 | step 2 1]]",
       "c": "One example. It keeps rising, but more and more slowly."
      },
      {
       "w": "Slowing growth that never turns around",
       "r": "Match the shape.",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         ""
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "k": "$\\ln x$ rises less on each equal step."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p10-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "Data rise quickly and then slowly. Which regression should you try?",
     "opts": [
      {
       "t": "LinReg",
       "fb": "A line rises at a fixed rate.",
       "ok": false,
       "y": "Ignored the bend."
      },
      {
       "t": "LnReg, $y = a + b\\ln x$",
       "fb": "It matches slowing growth.",
       "ok": true
      },
      {
       "t": "ExpReg",
       "fb": "That bends upward.",
       "ok": false,
       "y": "Chose a curve with the wrong bend."
      },
      {
       "t": "QuadReg",
       "fb": "A parabola eventually turns.",
       "ok": false,
       "y": "Picked a curve that turns back."
      }
     ],
     "sol": [
      {
       "p": "Match the shape before pressing a key."
      },
      {
       "w": "A logarithmic fit",
       "r": "Choose by the shape of the data.",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         ""
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "k": "The scatter plot would bend downward."
      }
     ],
     "marks": 1
    },
    {
     "id": "t5-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reading a regression",
     "stem": "The number of visitors to a new website was recorded each week. An exponential regression gives $y = 310(1.12)^x$, where $x$ is the number of weeks after launch.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State what the numbers $310$ and $1.12$ tell you.",
       "sol": [
        {
         "p": "Match the model with the general form: a starting value times a multiplier."
        },
        {
         "w": "$310$ is the number of visitors predicted at launch",
         "r": "Put $x = 0$ in the model.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$a = 310$, $b = 1.12$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "$1.12$ means that visitors grow by $12\\%$ each week",
         "r": "Compare the multiplier with $1$.",
         "m": "A1"
        },
        {
         "k": "After one week the model gives $310 \\times 1.12 = 347.2$, and $310 + 12\\%$ of $310$ is also $347.2$."
        }
       ],
       "ans": "$310$ visitors at launch, growing by $12\\%$ each week"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Predict the number of visitors in week $9$, to the nearest whole number.",
       "sol": [
        {
         "p": "Use the model as a rule: the week goes in and the number of visitors comes out."
        },
        {
         "w": "$y = 310(1.12)^9$",
         "r": "Substitute $x = 9$.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$a = 310$, $b = 1.12$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "$y = 860$ $(859.65\\ldots)$",
         "r": "Work out the power, multiply, then round.",
         "m": "A1"
        },
        {
         "k": "Growth of $12\\%$ doubles a number in about $6$ weeks, so after $9$ weeks it should be between $620$ and $1240$."
        }
       ],
       "ans": "$860$ visitors"
      }
     ],
     "marks": 4
    },
    {
     "id": "t5-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fit and predict",
     "stem": "The table shows the number of subscribers, in thousands, of a channel $x$ months after it opened.\n\n$\\begin{array}{c|cccccc} x & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 80 & 97 & 118 & 141 & 172 & 208 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find an exponential regression model, with constants to three decimal places.",
       "sol": [
        {
         "p": "Enter the two lists and choose exponential regression."
        },
        {
         "w": "$y = 80.117(1.210)^x$",
         "r": "In Statistics, choose REG, then EXP.",
         "m": "A1"
        },
        {
         "w": "[[plot -1 6 -20 240 | fn 80.117*1.21008^x ; 0 5 | dots 0,80 1,97 2,118 3,141 4,172 5,208 | step 1 40]]",
         "r": "The curve runs through the points.",
         "m": "R1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "At $x = 5$ the model gives about $207.9$, close to the recorded $208$."
        }
       ],
       "ans": "$y = 80.117(1.210)^x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the model to predict the number of subscribers after $8$ months, and comment on the reliability.",
       "sol": [
        {
         "p": "Substitute, then compare $8$ with the months in the table."
        },
        {
         "w": "$y(8) \\approx 368$ thousand",
         "r": "Substitute $x = 8$.",
         "m": "A1"
        },
        {
         "w": "Less reliable, since $8$ months is outside the data from $0$ to $5$.",
         "r": "Judge the prediction.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           ""
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "Three more factors of $1.21$ raise $208$ to about $368$."
        }
       ],
       "ans": "About $368\\,000$, an extrapolation"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Interpret the value $1.210$ in context.",
       "sol": [
        {
         "p": "The base is the factor for one month."
        },
        {
         "w": "The subscribers are multiplied by $1.210$ each month",
         "r": "State the factor per month.",
         "m": "M1"
        },
        {
         "w": "They grow by about $21\\%$ per month",
         "r": "Turn the factor into a percent.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           ""
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "k": "The first step, $80$ to $97$, is a rise of about $21\\%$."
        }
       ],
       "ans": "About $21\\%$ growth each month"
      }
     ],
     "marks": 6
    },
    {
     "id": "t5-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fit a curve",
     "stem": "The table shows test scores $y$ after $x$ hours of study.\n\n$\\begin{array}{c|cccccc} x & 1 & 2 & 4 & 6 & 9 & 12 \\\\ \\hline y & 40 & 52 & 63 & 70 & 77 & 83 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a logarithmic regression model $y = a + b\\ln x$, to two decimal places.",
       "sol": [
        {
         "p": "Enter the two lists and choose logarithmic regression."
        },
        {
         "w": "$y = 39.86 + 17.05\\ln x$",
         "r": "In Statistics, choose REG, then Log.",
         "m": "A1"
        },
        {
         "w": "[[plot 0 14 30 100 | fn 39.86+17.05*ln(x) ; 0.6 13 | dots 1,40 2,52 4,63 6,70 9,77 12,83 | step 2 10]]",
         "r": "The curve follows the points.",
         "m": "R1",
         "rules": [
          [
           "Logarithmic model",
           "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
           ""
          ]
         ],
         "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
        },
        {
         "k": "At $x = 1$ the model gives $39.86$, close to $40$."
        }
       ],
       "ans": "$y = 39.86 + 17.05\\ln x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the residual at $x = 6$.",
       "sol": [
        {
         "p": "Subtract the prediction from the actual value."
        },
        {
         "w": "Predicted $\\approx 70.4$",
         "r": "Use the model at $x = 6$.",
         "m": "M1"
        },
        {
         "w": "Residual $= 70 - 70.4 = -0.4$",
         "r": "Actual minus predicted.",
         "m": "A1"
        },
        {
         "k": "The model is a little too high at that point."
        }
       ],
       "ans": "About $-0.4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Predict the score after $20$ hours and comment on it.",
       "sol": [
        {
         "p": "Substitute and check the range."
        },
        {
         "w": "$\\approx 90.9$",
         "r": "Use the model at $x = 20$.",
         "m": "A1"
        },
        {
         "w": "This is outside the data and a score cannot pass $100$, so long times are doubtful.",
         "r": "Judge the value.",
         "m": "R1"
        },
        {
         "k": "The gains shrink as study time grows."
        }
       ],
       "ans": "About $90.9$, an extrapolation"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "t5-a-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A population is modelled by $P(t) = 800(0.85)^t$, with $t$ in years. What does $0.85$ mean?",
   "opts": [
    {
     "t": "The population starts at $0.85$",
     "fb": "The start is $P(0)$.",
     "ok": false,
     "y": "Mixed up the start and the factor."
    },
    {
     "t": "The population falls by $0.85$ each year",
     "fb": "An exponential model multiplies.",
     "ok": false,
     "y": "Read it as a linear change."
    },
    {
     "t": "The population falls by $15\\%$ each year",
     "fb": "Each year $85\\%$ remains.",
     "ok": true
    },
    {
     "t": "The population falls by $85\\%$ each year",
     "fb": "$0.85$ is the part that remains.",
     "ok": false,
     "y": "Took the factor as the rate of decrease."
    }
   ],
   "sol": [
    {
     "p": "The base is the factor the population is multiplied by each year."
    },
    {
     "w": "$0.85 = 1 - 0.15$",
     "r": "Compare the base with $1$.",
     "rules": [
      [
       "Exponential decay",
       "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
       "$b = 0.85$"
      ]
     ],
     "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
    },
    {
     "f": "[[plot 0 10 0 900 | fn 800*0.85^x | xl t | yl P | step 2 200]]",
     "c": ""
    },
    {
     "k": "$P(1) = 680$, which is $120$ fewer, and $120$ is $15\\%$ of $800$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "$3000$ dollars is invested at $5\\%$ a year, compounded continuously. Which gives its value after $6$ years?",
   "opts": [
    {
     "t": "$3000 + 6e^{0.05}$",
     "fb": "Growth multiplies the principal.",
     "ok": false,
     "y": "Added growth to the principal."
    },
    {
     "t": "$3000(1.05)^6$",
     "fb": "That compounds once a year.",
     "ok": false,
     "y": "Used annual compounding."
    },
    {
     "t": "$3000e^{30}$",
     "fb": "The rate must be a decimal.",
     "ok": false,
     "y": "Used $5$ as the rate."
    },
    {
     "t": "$3000e^{0.3}$",
     "fb": "The exponent is rate times time, $0.05 \\times 6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Continuous compounding uses the number $e$."
    },
    {
     "w": "$A = Pe^{rt} = 3000e^{0.05 \\times 6}$",
     "r": "Substitute the principal, rate and time.",
     "rules": [
      [
       "Continuous compounding",
       "$A = Pe^{rt}$",
       "$P = 3000$, $r = 0.05$, $t = 6$"
      ]
     ],
     "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
    },
    {
     "k": "The value is about $4050$, a little above the annual result of $4020$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is the logarithmic form of $5^{-2} = \\dfrac{1}{25}$?",
   "opts": [
    {
     "t": "$\\log_{-2} 5 = \\dfrac{1}{25}$",
     "fb": "A base cannot be negative.",
     "ok": false,
     "y": "Used the exponent as the base."
    },
    {
     "t": "$\\log_5 \\dfrac{1}{25} = -2$",
     "fb": "The base stays the base, and the logarithm is the exponent.",
     "ok": true
    },
    {
     "t": "$\\log_{25} 5 = -2$",
     "fb": "The base of the power is $5$.",
     "ok": false,
     "y": "Used $25$ as the base."
    },
    {
     "t": "$\\log_5 (-2) = \\dfrac{1}{25}$",
     "fb": "The exponent is the value of the logarithm, not its input.",
     "ok": false,
     "y": "Swapped the exponent and the result."
    }
   ],
   "sol": [
    {
     "p": "Find the three parts of the power: the base, the exponent and the result."
    },
    {
     "w": "$\\log_5 \\dfrac{1}{25} = -2$",
     "r": "Keep the base $5$, put the result inside, and set it equal to the exponent.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       "$b = 5$, $a = -2$, $c = \\dfrac{1}{25}$"
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "k": "$25 = 5^2$, so its reciprocal needs the exponent $-2$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-m4",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the horizontal asymptote of $y = 4(0.5)^x - 3$?",
   "opts": [
    {
     "t": "$y = -3$",
     "fb": "The exponential part approaches $0$, leaving $-3$.",
     "ok": true
    },
    {
     "t": "$x = -3$",
     "fb": "A horizontal asymptote is a value of $y$.",
     "ok": false,
     "y": "Mixed up horizontal and vertical."
    },
    {
     "t": "$y = 0$",
     "fb": "The graph has been moved down.",
     "ok": false,
     "y": "Used the asymptote of the parent graph."
    },
    {
     "t": "$y = 4$",
     "fb": "$4$ stretches the graph.",
     "ok": false,
     "y": "Took the coefficient for the asymptote."
    }
   ],
   "sol": [
    {
     "p": "See what the power does for large $x$."
    },
    {
     "w": "$(0.5)^x \\to 0$ as $x \\to \\infty$",
     "r": "The exponential part dies away.",
     "rules": [
      [
       "Exponential asymptote",
       "$y = ab^x + k$ has the horizontal asymptote $y = k$",
       "$k = -3$"
      ]
     ],
     "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
    },
    {
     "f": "[[plot -2 5 -5 8 | fn 4*(1/2)^x-3 | ha -3]]",
     "c": ""
    },
    {
     "k": "At $x = 10$ the value is about $-2.996$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A function $f$ has an inverse and $f(7) = -2$. Which point must be on the graph of $y = f^{-1}(x)$?",
   "opts": [
    {
     "t": "$(-2, 7)$",
     "fb": "The inverse swaps input and output.",
     "ok": true
    },
    {
     "t": "$(7, -2)$",
     "fb": "That point is on $f$.",
     "ok": false,
     "y": "Did not swap the coordinates."
    },
    {
     "t": "$\\left(7, -\\dfrac12\\right)$",
     "fb": "The $-1$ in $f^{-1}$ is not a power.",
     "ok": false,
     "y": "Read the inverse as a reciprocal."
    },
    {
     "t": "$(-7, 2)$",
     "fb": "An inverse swaps, it does not change signs.",
     "ok": false,
     "y": "Negated both coordinates."
    }
   ],
   "sol": [
    {
     "p": "An inverse function undoes $f$."
    },
    {
     "f": "[[plot -4 9 -4 9 | grid | dash 1,0 | pt 7,-2 e (7, −2) | pt -2,7 n (−2, 7)]]",
     "c": "The points are mirror images in the line $y = x$."
    },
    {
     "w": "$f(7) = -2$, so $f^{-1}(-2) = 7$",
     "r": "Swap the input and output.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "the point $(7, -2)$"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "k": "Applying $f$ to $7$ returns $-2$ again."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which expression is equal to $2\\log_4 x - \\log_4 5$?",
   "opts": [
    {
     "t": "$\\dfrac{2\\log_4 x}{\\log_4 5}$",
     "fb": "The logarithms are subtracted, not divided.",
     "ok": false,
     "y": "Divided the logarithms."
    },
    {
     "t": "$\\log_4 \\dfrac{x^2}{5}$",
     "fb": "The $2$ goes up as a power, and the difference becomes a quotient.",
     "ok": true
    },
    {
     "t": "$\\log_4 (x^2 - 5)$",
     "fb": "A difference of logarithms is the logarithm of a quotient.",
     "ok": false,
     "y": "Subtracted the inputs."
    },
    {
     "t": "$\\log_4 \\dfrac{2x}{5}$",
     "fb": "A number in front of a logarithm is a power inside it.",
     "ok": false,
     "y": "Multiplied the input by $2$ instead of squaring it."
    }
   ],
   "sol": [
    {
     "p": "Deal with the number in front first. After that, two plain logarithms are left to combine."
    },
    {
     "w": "$\\log_4 x^2 - \\log_4 5$",
     "r": "Move the $2$ up as a power.",
     "rules": [
      [
       "Power law of logarithms",
       "$\\log a^n = n \\log a$",
       "$a = x$, $n = 2$"
      ]
     ],
     "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
    },
    {
     "w": "$\\log_4 \\dfrac{x^2}{5}$",
     "r": "Write the difference as one logarithm.",
     "rules": [
      [
       "Quotient law of logarithms",
       "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
       "the top is $x^2$ and the bottom is $5$"
      ]
     ],
     "y": "Dividing powers of $b$ subtracts their exponents."
    },
    {
     "k": "Put $x = 4$: $2(1) - \\log_4 5$ and $\\log_4 16 - \\log_4 5$ are the same."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which equation do you get by writing both sides of $9^{x} = 27^{x - 1}$ as powers of $3$?",
   "opts": [
    {
     "t": "$3^{x} = 3^{x - 1}$",
     "fb": "$9$ and $27$ are not equal to $3$.",
     "ok": false,
     "y": "Changed the bases without changing the exponents."
    },
    {
     "t": "$3^{x + 2} = 3^{x + 2}$",
     "fb": "A power of a power multiplies the exponents.",
     "ok": false,
     "y": "Added the exponents."
    },
    {
     "t": "$3^{2x} = 3^{3x - 1}$",
     "fb": "The $3$ multiplies every term of the exponent.",
     "ok": false,
     "y": "Did not multiply the $-1$ by $3$."
    },
    {
     "t": "$3^{2x} = 3^{3x - 3}$",
     "fb": "Each exponent is multiplied by the whole new exponent.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "$9 = 3^2$ and $27 = 3^3$, so each side becomes a power of a power."
    },
    {
     "w": "$\\left(3^2\\right)^x = \\left(3^3\\right)^{x - 1}$",
     "r": "Replace $9$ and $27$."
    },
    {
     "w": "$3^{2x} = 3^{3x - 3}$",
     "r": "Multiply the exponents, with a bracket around $x - 1$.",
     "rules": [
      [
       "Power of a power",
       "$(a^m)^n = a^{mn}$",
       "$a = 3$, with $m = 2$ on the left and $m = 3$ on the right"
      ]
     ],
     "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
    },
    {
     "k": "The solution is then $x = 3$, and $9^3 = 27^2 = 729$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is equal to $\\log_5 12$?",
   "opts": [
    {
     "t": "$\\ln \\dfrac{12}{5}$",
     "fb": "A quotient of logarithms is not the logarithm of a quotient.",
     "ok": false,
     "y": "Used the quotient law in place of change of base."
    },
    {
     "t": "$\\dfrac{\\ln 12}{\\ln 5}$",
     "fb": "The argument goes on top and the old base underneath.",
     "ok": true
    },
    {
     "t": "$(\\ln 12)(\\ln 5)$",
     "fb": "Change of base divides.",
     "ok": false,
     "y": "Multiplied the two logarithms."
    },
    {
     "t": "$\\dfrac{\\ln 5}{\\ln 12}$",
     "fb": "The base goes underneath.",
     "ok": false,
     "y": "Turned the fraction upside down."
    }
   ],
   "sol": [
    {
     "p": "Change to a base the calculator has."
    },
    {
     "w": "$\\log_5 12 = \\dfrac{\\ln 12}{\\ln 5}$",
     "r": "Divide the logarithm of the argument by that of the base.",
     "rules": [
      [
       "Change of base",
       "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
       "$a = 12$, $b = 5$"
      ]
     ],
     "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
    },
    {
     "k": "Both sides are about $1.544$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-m9",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$2500$ dollars earns $6\\%$ a year, compounded quarterly. Which gives its value after $5$ years?",
   "opts": [
    {
     "t": "$2500(1.06)^{20}$",
     "fb": "The yearly rate is shared among four quarters.",
     "ok": false,
     "y": "Did not divide the rate by $4$."
    },
    {
     "t": "$2500(1.015)^5$",
     "fb": "There are four periods every year.",
     "ok": false,
     "y": "Used years in place of quarters."
    },
    {
     "t": "$2500(1.24)^5$",
     "fb": "The rate is divided, not multiplied.",
     "ok": false,
     "y": "Multiplied the rate by $4$."
    },
    {
     "t": "$2500(1.015)^{20}$",
     "fb": "Each quarter earns $1.5\\%$, and there are $20$ quarters.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Change both the rate and the number of periods."
    },
    {
     "w": "$\\dfrac{0.06}{4} = 0.015$, $4 \\times 5 = 20$",
     "r": "Find the rate per period and the number of periods.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$P = 2500$, $r = 0.06$, $k = 4$, $t = 5$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "The value is about $3367$, between simple interest ($3250$) and $2500(1.06)^{20}$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which situation is modeled best by a function of the form $y = ab^x$ with $b > 1$?",
   "opts": [
    {
     "t": "A tank that fills at $12$ liters per minute",
     "fb": "The same amount is added each minute.",
     "ok": false,
     "y": "Chose a constant rate, which is linear."
    },
    {
     "t": "A ball that is thrown up and falls back down",
     "fb": "The height goes up and then down.",
     "ok": false,
     "y": "Chose a parabola."
    },
    {
     "t": "A laptop that loses $20\\%$ of its value each year",
     "fb": "The value falls, so the multiplier is less than $1$.",
     "ok": false,
     "y": "Chose decay, where $b < 1$."
    },
    {
     "t": "A video whose views go up by about $30\\%$ every day",
     "fb": "The same percent each day means the same multiplier each day.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The letter $b$ is a multiplier. Look for a quantity that is multiplied by the same number, more than $1$, in each step."
    },
    {
     "w": "Up by $30\\%$ each day means $b = 1.30$",
     "r": "Turn the percent change into a multiplier and compare it with $1$.",
     "rules": [
      [
       "Exponential growth",
       "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
       "$r = 0.30$"
      ]
     ],
     "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
    },
    {
     "k": "The laptop has $b = 0.80$, and the tank and the ball do not have a fixed multiplier."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Medicine in the body",
   "stem": "The amount of a medicine in the body $t$ hours after a dose is $A(t) = 240(0.82)^t$ mg.\n\n[[plot 0 12 0 260 | fn 240*0.82^x | xl t | yl A | step 2 40]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the size of the dose and the percentage lost each hour.",
     "sol": [
      {
       "p": "Read the start value and the factor."
      },
      {
       "w": "$A(0) = 240$ mg",
       "r": "Substitute $t = 0$.",
       "m": "A1"
      },
      {
       "w": "$1 - 0.82 = 0.18$, so $18\\%$ is lost each hour",
       "r": "Compare the factor with $1$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$b = 0.82$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "One hour removes $43.2$ mg, which is $18\\%$ of the dose."
      }
     ],
     "ans": "$240$ mg, $18\\%$ per hour"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the amount after $5$ hours.",
     "sol": [
      {
       "p": "Substitute the time into the model."
      },
      {
       "w": "$A(5) = 240(0.82)^5$",
       "r": "Put $t = 5$ into the model.",
       "m": "M1"
      },
      {
       "w": "$= 89.0$ mg",
       "r": "Work it out to 3 significant figures.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$t = 5$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "The graph at $t = 5$ is just under $90$."
      }
     ],
     "ans": "$89.0$ mg"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find when the amount first falls below $50$ mg.",
     "sol": [
      {
       "p": "The unknown is in the exponent, so use logarithms."
      },
      {
       "f": "[[plot 0 12 0 260 | fn 240*0.82^x | guide 0,50 7.904,50 | guide 7.904,0 7.904,50 | pt 7.904,50 ne (?, 50) | xl t | yl A | step 2 40]]",
       "c": "After this time the curve is below $50$."
      },
      {
       "w": "$240(0.82)^t = 50$, so $0.82^t = \\dfrac{5}{24}$",
       "r": "Set up and isolate the power.",
       "m": "M1"
      },
      {
       "w": "$t = \\dfrac{\\ln(5/24)}{\\ln 0.82}$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "exponent $t$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 7.90$ hours",
       "r": "Work out the quotient of the logarithms.",
       "m": "A1"
      },
      {
       "k": "The amount at hour $7$ is still above $50$, and at hour $8$ it is below."
      }
     ],
     "ans": "After $7.90$ hours"
    }
   ],
   "marks": 7,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Growth at every instant",
   "stem": "$5000$ dollars is invested at $3.6\\%$ a year, compounded continuously.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value after $4$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Use the continuous formula with the rate as a decimal."
      },
      {
       "w": "$A = 5000e^{0.036 \\times 4}$",
       "r": "Substitute $P$, $r$ and $t$.",
       "m": "M1",
       "rules": [
        [
         "Continuous compounding",
         "$A = Pe^{rt}$",
         "$P = 5000$, $r = 0.036$, $t = 4$"
        ]
       ],
       "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
      },
      {
       "w": "$A = 5774.42$",
       "r": "Evaluate on the calculator.",
       "m": "A1"
      },
      {
       "k": "Simple interest would give $5720$, a little less."
      }
     ],
     "ans": "$5774.42$ dollars"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find how long it takes to reach $6500$ dollars.",
     "sol": [
      {
       "p": "The unknown is in the exponent, so take a natural logarithm."
      },
      {
       "f": "[[plot -0.8 11 -500 8000 | fn 5000*e^(0.036*x) ; 0 11 | guide 7.288,0 7.288,6500 | guide 0,6500 7.288,6500 | pt 7.288,6500 nw (?, 6500) | step 2 1000 | xl years t | yl value (dollars)]]",
       "c": ""
      },
      {
       "w": "$5000e^{0.036t} = 6500$, so $e^{0.036t} = 1.3$",
       "r": "Set up and isolate the power.",
       "m": "M1"
      },
      {
       "w": "$0.036t = \\ln 1.3$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{0.036t} = 0.036t$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$t = 7.29$ years",
       "r": "Divide and round at the end.",
       "m": "A1"
      },
      {
       "k": "Using the found time, the balance comes out near $6500$."
      }
     ],
     "ans": "$t = 7.29$ years"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Exact logarithms",
   "stem": "Find each exact value without a calculator.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\log_2 \\sqrt[3]{2}$",
     "sol": [
      {
       "p": "Write the root as a power of $2$. The exponent is the answer."
      },
      {
       "w": "$\\sqrt[3]{2} = 2^{1/3}$",
       "r": "Change the cube root to a fraction exponent.",
       "m": "M1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 2$, $m = 1$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$\\log_2 2^{1/3} = \\dfrac13$",
       "r": "Read the exponent.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$b = 2$, $x = \\dfrac13$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "k": "A number between $1$ and $2$ must have a base $2$ logarithm between $0$ and $1$."
      }
     ],
     "ans": "$\\dfrac13$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\ln \\dfrac{1}{e^5}$",
     "sol": [
      {
       "p": "$\\ln$ has the base $e$, so write the fraction as one power of $e$."
      },
      {
       "w": "$\\dfrac{1}{e^5} = e^{-5}$",
       "r": "Move the power to the top.",
       "m": "M1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = e$, $n = 5$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$\\ln e^{-5} = -5$",
       "r": "Read the exponent.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$b = e$, $x = -5$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "k": "The fraction is less than $1$, so a negative logarithm is expected."
      }
     ],
     "ans": "$-5$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "$\\dfrac{\\log_3 81}{\\log_3 9}$",
     "sol": [
      {
       "p": "The two logarithms have easy values, so find each one before you divide."
      },
      {
       "w": "$\\log_3 81 = 4$ and $\\log_3 9 = 2$",
       "r": "Write $81$ and $9$ as powers of $3$.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 3$, with $c = 81$ and then $c = 9$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$\\dfrac42 = 2$",
       "r": "Divide the two values.",
       "m": "A1"
      },
      {
       "k": "By change of base the fraction is $\\log_9 81$, and $9^2 = 81$."
      }
     ],
     "ans": "$2$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Read the constants",
   "stem": "The graph shows $y = a \\cdot 2^x + c$. It passes through $(0, 5)$ and has the asymptote $y = 2$.\n\n[[plot -5 4 -1 28 | fn 3*2^x+2 | ha 2 | pt 0,5 nw (0, 5) | step 1 4]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down $c$ and find $a$.",
     "sol": [
      {
       "p": "The asymptote gives the shift, and the point gives the stretch."
      },
      {
       "w": "$c = 2$",
       "r": "The asymptote of $a \\cdot 2^x + c$ is $y = c$.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$y = 2$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$5 = a \\cdot 2^0 + 2$, so $a = 3$",
       "r": "Substitute $(0, 5)$.",
       "m": "A1",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$2^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "k": "At the start the formula gives $5$, the given point."
      }
     ],
     "ans": "$a = 3$, $c = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $x$ when $y = 26$.",
     "sol": [
      {
       "p": "Isolate the power, then match bases."
      },
      {
       "f": "[[plot -5 4 -1 28 | fn 3*2^x+2 | ha 2 | guide 0,26 3,26 | guide 3,0 3,26 | pt 3,26 nw (?, 26) | step 1 4]]",
       "c": "Go across from $26$ to the curve, then down."
      },
      {
       "w": "$3 \\cdot 2^x + 2 = 26$, so $2^x = 8$",
       "r": "Subtract $2$ and divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Write $8 = 2^3$.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "base $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Three doublings of the stretched power give $26$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A shifted logarithm",
   "stem": "Let $f(x) = \\log_3(x + 9)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the domain of $f$ and the equation of its asymptote.",
     "sol": [
      {
       "p": "The input of the logarithm must be positive."
      },
      {
       "w": "$x > -9$",
       "r": "Require $x + 9 > 0$.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = x + 9$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x = -9$",
       "r": "The asymptote is at the edge of the domain.",
       "m": "A1",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         "moved $9$ left"
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$."
      },
      {
       "k": "At $x = -8.999$ the value is very negative."
      }
     ],
     "ans": "Domain $x > -9$, asymptote $x = -9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both intercepts.",
     "sol": [
      {
       "p": "Set one variable to zero at a time."
      },
      {
       "w": "$f(0) = \\log_3 9 = 2$, giving $(0, 2)$",
       "r": "Find the $y$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$3^2 = 9$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x + 9 = 3^0 = 1$, giving $(-8, 0)$",
       "r": "Set $f(x) = 0$.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\log_3 1 = 0$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "f": "[[plot -10 4 -4 4 | fn ln(x+9)/ln(3) | vd -9 | pt 0,2 nw (0, 2) | pt -8,0 se (−8, 0)]]",
       "c": ""
      },
      {
       "k": "On the axis the input is $1$, whose logarithm is zero."
      }
     ],
     "ans": "$(0, 2)$ and $(-8, 0)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap the letters and undo the logarithm with a power."
      },
      {
       "w": "$x = \\log_3(y + 9)$, so $3^x = y + 9$",
       "r": "Swap and rewrite as a power.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 3$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$f^{-1}(x) = 3^x - 9$",
       "r": "Subtract $9$.",
       "m": "A1"
      },
      {
       "k": "$(2, 0)$ is on $f^{-1}$ because $(0, 2)$ is on $f$."
      }
     ],
     "ans": "$f^{-1}(x) = 3^x - 9$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Laws in both directions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $\\log_5 \\dfrac{25x^3}{y}$ as a sum or difference of logarithms with no powers inside. Give any number you can work out.",
     "sol": [
      {
       "p": "Three things are multiplied or divided: $25$, $x^3$ and $y$. Each gets its own logarithm."
      },
      {
       "w": "$\\log_5 25 + \\log_5 x^3 - \\log_5 y$",
       "r": "Add for each factor on the top and subtract for the bottom.",
       "m": "M1",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         "the top is $25x^3$ and the bottom is $y$"
        ],
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "the factors are $25$ and $x^3$"
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents.\nMultiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$\\log_5 25 = 2$",
       "r": "Work out the logarithm of the number.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 5$, $a = 2$, $c = 25$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$2 + 3\\log_5 x - \\log_5 y$",
       "r": "Bring the power of $x$ down.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$a = x$, $n = 3$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "With $x = 5$ and $y = 125$, the fraction is $25$ and the answer gives $2 + 3 - 3 = 2$."
      }
     ],
     "ans": "$2 + 3\\log_5 x - \\log_5 y$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $\\log A = 2\\log 3 + \\log 5 - 1$ without logarithms.",
     "sol": [
      {
       "p": "To compare inputs, the right side must be one logarithm. That means the $1$ needs to become a logarithm too."
      },
      {
       "w": "$\\log A = \\log 9 + \\log 5 - \\log 10$",
       "r": "Move the $2$ up as a power, and write $1$ as $\\log 10$.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$a = 3$, $n = 2$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$\\log A = \\log \\dfrac{9 \\times 5}{10}$",
       "r": "Combine the three logarithms.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "$x = 9$, $y = 5$"
        ],
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         "the bottom is $10$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent.\nDividing powers of $b$ subtracts their exponents."
      },
      {
       "w": "$A = 4.5$",
       "r": "Compare the inputs.",
       "m": "A1",
       "rules": [
        [
         "Equal logarithms",
         "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
         "$M = A$, $N = 4.5$"
        ]
       ],
       "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
      },
      {
       "k": "With decimals the right side is $0.653$, which is also $\\log 4.5$."
      }
     ],
     "ans": "$A = 4.5$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Exponential equations",
   "stem": "Solve each equation. Give exact answers.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$25^{x + 1} = 125^{x}$",
     "sol": [
      {
       "p": "$25$ and $125$ are both powers of $5$."
      },
      {
       "w": "$5^{2(x + 1)} = 5^{3x}$",
       "r": "Write each side as a power of $5$.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$a = 5$, with $m = 2$ and then $m = 3$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$2x + 2 = 3x$",
       "r": "Compare the exponents and expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$b = 5$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = 2$",
       "r": "Subtract $2x$ from both sides.",
       "m": "A1"
      },
      {
       "k": "Each side then equals $15\\,625$."
      }
     ],
     "ans": "$x = 2$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "$9^x - 12 \\cdot 3^x + 27 = 0$",
     "sol": [
      {
       "p": "$9^x$ is the square of $3^x$, so this is a quadratic with $3^x$ as the unknown."
      },
      {
       "w": "Let $u$ be $3^x$. Then $u^2 - 12u + 27 = 0$",
       "r": "Replace $3^x$ by one letter.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$9^x = \\left(3^x\\right)^2$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$(u - 3)(u - 9) = 0$",
       "r": "Find two numbers with sum $-12$ and product $27$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -3$, $q = -9$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$3^x = 3$ or $3^x = 9$",
       "r": "Set each factor equal to $0$ and put $3^x$ back.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $u - 3$ and $u - 9$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 1$ or $x = 2$",
       "r": "Compare exponents in each equation.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$3 = 3^1$ and $9 = 3^2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "At $x = 1$ the three terms are $9$, $-36$ and $27$. At $x = 2$ they are $81$, $-108$ and $27$. Each list adds to $0$."
      }
     ],
     "ans": "$x = 1$ or $x = 2$"
    }
   ],
   "marks": 7,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "t5-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Change the base",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\log_3 x + \\log_9 x = 6$.",
     "sol": [
      {
       "p": "Write both logarithms in base $3$."
      },
      {
       "w": "$\\log_9 x = \\dfrac{\\log_3 x}{\\log_3 9} = \\dfrac12 \\log_3 x$",
       "r": "Change the base.",
       "m": "M1",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $3$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "w": "$\\dfrac32 \\log_3 x = 6$, so $\\log_3 x = 4$",
       "r": "Add and solve for the logarithm.",
       "m": "A1"
      },
      {
       "w": "$x = 81$",
       "r": "Write as a power.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$3^4$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "The two bases give $4$ and $2$, which sum to $6$."
      }
     ],
     "ans": "$x = 81$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $5^x = 2^{x + 3}$, giving your answer to 3 significant figures.",
     "sol": [
      {
       "p": "The bases differ, so take logarithms of both sides."
      },
      {
       "w": "$x \\ln 5 = (x + 3)\\ln 2$",
       "r": "Take $\\ln$ and bring the powers down.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "on each side"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$x(\\ln 5 - \\ln 2) = 3\\ln 2$",
       "r": "Collect the $x$ terms.",
       "m": "M1"
      },
      {
       "w": "$x = 2.27$",
       "r": "Divide and evaluate.",
       "m": "A1"
      },
      {
       "k": "Both powers evaluate to about $38.6$."
      }
     ],
     "ans": "$x = 2.27$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Monthly interest",
   "stem": "$8000$ dollars is put in an account paying $5.4\\%$ a year, compounded monthly.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value after $3$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Share the rate among twelve months and count the months."
      },
      {
       "w": "$A = 8000\\left(1 + \\dfrac{0.054}{12}\\right)^{36}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 12$, $t = 3$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$A = 9403.46$",
       "r": "Work out the value and round to cents.",
       "m": "A1"
      },
      {
       "k": "Annual compounding gives $8000(1.054)^3 \\approx 9367$, a little less."
      }
     ],
     "ans": "$9403.46$ dollars"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the number of years it takes for the money to double.",
     "sol": [
      {
       "p": "Set the value to twice the start and use a logarithm."
      },
      {
       "w": "$8000(1.0045)^{12t} = 16000$, so $1.0045^{12t} = 2$",
       "r": "Divide by $8000$.",
       "m": "M1"
      },
      {
       "w": "$12t \\ln 1.0045 = \\ln 2$",
       "r": "Take $\\ln$ and bring the power down.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "exponent $12t$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 12.9$ years",
       "r": "Solve for $t$.",
       "m": "A1"
      },
      {
       "k": "After $12.9$ years of months the balance is about twice $8000$."
      }
     ],
     "ans": "$t = 12.9$ years"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "App downloads",
   "stem": "The table shows the number of downloads $y$ of an app in each of the first six weeks.\n\n$\\begin{array}{c|cccccc} \\text{Week, } x & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline y & 45 & 61 & 80 & 107 & 141 & 190 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find an exponential model $y = ab^x$ for the data. Give $a$ and $b$ to 3 significant figures.",
     "sol": [
      {
       "p": "The downloads grow faster and faster, so use exponential regression on the calculator."
      },
      {
       "w": "List 1: weeks, List 2: downloads. CALC, REG, EXP, $ab^x$",
       "r": "Enter the data and choose the exponential model.",
       "m": "M1"
      },
      {
       "w": "$y = 34.0(1.33)^x$",
       "r": "Round the two constants.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$a = 34.0$, $b = 1.33$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "The ratios $61 \\div 45$ and $190 \\div 141$ are both about $1.35$, close to $b$."
      }
     ],
     "ans": "$y = 34.0(1.33)^x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State what $b$ tells you about the downloads.",
     "sol": [
      {
       "p": "$b$ is the multiplier from one week to the next."
      },
      {
       "w": "$1.33 - 1 = 0.33$",
       "r": "Compare the multiplier with $1$.",
       "m": "M1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.33$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "w": "Downloads grow by about $33\\%$ each week",
       "r": "Write the change as a percent.",
       "m": "A1"
      },
      {
       "k": "From week 3 to week 4 the growth is $27$ out of $80$, which is $34\\%$."
      }
     ],
     "ans": "Downloads grow by about $33\\%$ each week"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Predict the downloads in week $8$, to the nearest ten. State one reason why the prediction may be wrong.",
     "sol": [
      {
       "p": "Put the week into the model, then compare week $8$ with the weeks in the table."
      },
      {
       "w": "$34.0(1.33)^8 \\approx 330$",
       "r": "Substitute $x = 8$ into the model.",
       "m": "A1"
      },
      {
       "w": "Week $8$ is outside the data, and growth may slow down",
       "r": "Compare $8$ with the largest week in the table.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "the data stop at $x = 6$"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "Two more weeks of growth from $190$ gives $190 \\times 1.33^2 \\approx 336$."
      }
     ],
     "ans": "About $330$ downloads, but week $8$ is outside the data"
    }
   ],
   "marks": 6,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "An exponential function and its inverse",
   "stem": "Let $f(x) = e^{x/2} - 3$ for all real $x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the range of $f$ and the equation of its asymptote.",
     "sol": [
      {
       "p": "The power is always positive."
      },
      {
       "w": "$e^{x/2} > 0$, so $f(x) > -3$",
       "r": "Bound the output.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $e$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "Asymptote $y = -3$",
       "r": "The power tends to $0$ on the left.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -3$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "Far to the left the height is practically $-3$."
      }
     ],
     "ans": "$f(x) > -3$, asymptote $y = -3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and state its domain.",
     "sol": [
      {
       "p": "Swap the letters and use a natural logarithm to free the exponent."
      },
      {
       "w": "$x = e^{y/2} - 3$, so $e^{y/2} = x + 3$",
       "r": "Swap and isolate the power.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = f(x)$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$f^{-1}(x) = 2\\ln(x + 3)$",
       "r": "Take $\\ln$ and multiply by $2$.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{y/2} = \\tfrac y2$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "Domain $x > -3$",
       "r": "This is the range of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "range of $f$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "The pair $(0, -2)$ on one graph appears swapped on the other."
      }
     ],
     "ans": "$f^{-1}(x) = 2\\ln(x + 3)$, $x > -3$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the exact $x$-intercept and $y$-intercept of $y = f(x)$, and sketch $f$ and $f^{-1}$ on one diagram.",
     "sol": [
      {
       "p": "Find where $f$ is zero, then reflect in $y = x$."
      },
      {
       "w": "$f(0) = -2$",
       "r": "The $y$-intercept.",
       "m": "A1"
      },
      {
       "w": "$e^{x/2} = 3$, so $x = 2\\ln 3$",
       "r": "The $x$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\tfrac x2 = \\ln 3$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "[[plot -5 6 -5 6 | fn e^(x/2)-3 | fn 2ln(x+3) | fd x | ha -3 | vd -3 | pt 0,-2 se (0, −2) | pt -2,0 nw (−2, 0)]]",
       "r": "The two graphs mirror each other in y = x.",
       "m": "A1",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         "reflection in $y = x$"
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "k": "The $x$-intercept $2\\ln 3 \\approx 2.20$ matches the $y$-intercept of $f^{-1}$."
      }
     ],
     "ans": "$(2\\ln 3, 0)$ and $(0, -2)$"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Which account wins",
   "stem": "Account $P$ holds $4000$ dollars at $4.5\\%$ a year, compounded quarterly. Account $Q$ holds $3800$ dollars at $5.2\\%$ a year, compounded continuously.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the value of each account after $5$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Each account has its own formula."
      },
      {
       "w": "$P = 4000(1.01125)^{20}$",
       "r": "Use quarterly compounding, with $20$ periods.",
       "m": "M1"
      },
      {
       "w": "$= 5003.00$",
       "r": "Round to the nearest cent.",
       "m": "A1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 4$, $t = 5$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$Q = 3800e^{0.26} = 4928.33$",
       "r": "Continuous compounding.",
       "m": "A1",
       "rules": [
        [
         "Continuous compounding",
         "$A = Pe^{rt}$",
         "$r = 0.052$, $t = 5$"
        ]
       ],
       "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
      },
      {
       "k": "Both are a little above $4900$, and P is still ahead."
      }
     ],
     "ans": "P: $5003.00$, Q: $4928.33$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Using both formulas for any $t \\ge 0$, find the time at which Q becomes worth more than P.",
     "sol": [
      {
       "p": "Set the two formulas equal and take logarithms so that $t$ comes down."
      },
      {
       "w": "$3800e^{0.052t} = 4000(1.01125)^{4t}$",
       "r": "Set the values equal.",
       "m": "M1"
      },
      {
       "w": "$\\ln 3800 + 0.052t = \\ln 4000 + 4t\\ln 1.01125$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "on each side"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$t = \\dfrac{\\ln(4000/3800)}{0.052 - 4\\ln 1.01125}$",
       "r": "Collect the $t$ terms.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\ln 1.01125^{4t}$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 7.07$ years",
       "r": "Work out the quotient at the end.",
       "m": "A1"
      },
      {
       "k": "After $8$ years Q is about $5760$ and P about $5722$."
      }
     ],
     "ans": "After $7.07$ years"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    9
   ],
   "calc": true
  },
  {
   "id": "t5-a-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "From a number to an equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $\\log_8 4 = \\dfrac23$.",
     "sol": [
      {
       "p": "Call the logarithm $k$ and turn it into a power. Both $8$ and $4$ are powers of $2$."
      },
      {
       "w": "Let $k = \\log_8 4$. Then $8^k = 4$, so $2^{3k} = 2^2$",
       "r": "Write the statement as a power, then use base $2$.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 8$, $a = k$, $c = 4$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$3k = 2$, so $k = \\dfrac23$",
       "r": "Compare the exponents.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$m = 3k$, $n = 2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The cube root of $8$ is $2$, and $2^2 = 4$."
      }
     ],
     "ans": "$\\log_8 4 = \\dfrac23$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $\\log_2(x + 3) - \\log_2 x + 1$ as a single logarithm.",
     "sol": [
      {
       "p": "The number $1$ has to become a base $2$ logarithm before anything is combined."
      },
      {
       "w": "$1 = \\log_2 2$",
       "r": "Write $1$ as a logarithm with base $2$.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 2$, $a = 1$, $c = 2$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$\\log_2(x + 3) + \\log_2 2 - \\log_2 x$",
       "r": "Put the two sums first.",
       "m": "M1"
      },
      {
       "w": "$\\log_2 \\dfrac{2(x + 3)}{x}$",
       "r": "Multiply for the sum and divide for the difference.",
       "m": "A1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "the factors are $2$ and $x + 3$"
        ],
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         "the bottom is $x$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent.\nDividing powers of $b$ subtracts their exponents."
      },
      {
       "k": "At $x = 1$ the first form is $2 - 0 + 1 = 3$, and $\\log_2 8 = 3$."
      }
     ],
     "ans": "$\\log_2 \\dfrac{2(x + 3)}{x}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Hence solve $\\log_2(x + 3) - \\log_2 x + 1 = 3$.",
     "sol": [
      {
       "p": "\"Hence\" means use the single logarithm from part (b)."
      },
      {
       "w": "$\\dfrac{2(x + 3)}{x} = 2^3$",
       "r": "Write the equation as a power.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 2$, $a = 3$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$2x + 6 = 8x$",
       "r": "Multiply both sides by $x$ and expand the bracket.",
       "m": "M1"
      },
      {
       "w": "$x = 1$",
       "r": "Subtract $2x$, then divide by $6$.",
       "m": "A1"
      },
      {
       "n": "$x = 1$ is allowed, because both $x$ and $x + 3$ are positive."
      },
      {
       "k": "$\\log_2 4 - \\log_2 1 + 1 = 2 - 0 + 1$, which is $3$."
      }
     ],
     "ans": "$x = 1$"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    6,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "t5-b-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "The temperature of a cup is $C(t) = 15 + 60e^{-0.2t}$ degrees. What temperature does it approach?",
   "opts": [
    {
     "t": "$0$",
     "fb": "The constant $15$ remains.",
     "ok": false,
     "y": "Ignored the vertical shift."
    },
    {
     "t": "$15$",
     "fb": "The exponential term tends to $0$.",
     "ok": true
    },
    {
     "t": "$60$",
     "fb": "$60$ is the starting difference.",
     "ok": false,
     "y": "Took the coefficient as the limit."
    },
    {
     "t": "$75$",
     "fb": "That is the start, $C(0)$.",
     "ok": false,
     "y": "Gave the initial temperature."
    }
   ],
   "sol": [
    {
     "p": "See which part of the model dies away."
    },
    {
     "w": "$e^{-0.2t} \\to 0$ as $t \\to \\infty$",
     "r": "The exponential term vanishes.",
     "rules": [
      [
       "Exponential limits",
       "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
       "negative exponent"
      ]
     ],
     "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
    },
    {
     "w": "$C(t) \\to 15$",
     "r": "The constant remains."
    },
    {
     "f": "[[plot -1 22 -6 82 | fn 15+60*e^(-0.2*x) ; 0 22 | ha 15 | step 5 15 | xl t | yl C]]",
     "c": "The curve levels off at the dashed line."
    },
    {
     "k": "After $30$ time units the reading is almost $15$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-m2",
   "type": "mcq",
   "kind": "Definition",
   "stem": "As $n \\to \\infty$, what does $\\left(1 + \\dfrac1n\\right)^n$ approach?",
   "opts": [
    {
     "t": "$1$",
     "fb": "The bracket tends to $1$, but the power grows.",
     "ok": false,
     "y": "Ignored the exponent."
    },
    {
     "t": "$e$",
     "fb": "This limit defines the number $e$.",
     "ok": true
    },
    {
     "t": "$\\infty$",
     "fb": "The values stay below $3$.",
     "ok": false,
     "y": "Thought a growing exponent always wins."
    },
    {
     "t": "$2$",
     "fb": "This is the value at $n = 1$.",
     "ok": false,
     "y": "Used one value of $n$."
    }
   ],
   "sol": [
    {
     "p": "Test large values of $n$."
    },
    {
     "w": "$n = 10$: $2.594$, $\\; n = 1000$: $2.717$",
     "r": "Evaluate some terms.",
     "rules": [
      [
       "The number e",
       "$\\left(1 + \\dfrac1n\\right)^n \\to e = 2.718\\ldots$ as $n \\to \\infty$",
       "large $n$"
      ]
     ],
     "y": "Splitting $100\\%$ growth into more and smaller steps raises the total, but it levels off near $2.718$."
    },
    {
     "w": "The values approach $e \\approx 2.718$",
     "r": "Compare with the constant."
    },
    {
     "f": "[[plot -1 21 -0.4 3.4 | fn (1+1/x)^x ; 0.3 21 | ha 2.71828 | tag 3,2.75 n e | step 5 1 | xl n]]",
     "c": "The values climb towards the dashed line."
    },
    {
     "k": "At $n = 10^6$ the value is $2.71828$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is $\\log_{25} 125$?",
   "opts": [
    {
     "t": "$5$",
     "fb": "That is $125 \\div 25$.",
     "ok": false,
     "y": "Divided the numbers."
    },
    {
     "t": "$\\dfrac23$",
     "fb": "Base $5$ puts the argument on top.",
     "ok": false,
     "y": "Inverted the change of base."
    },
    {
     "t": "$\\dfrac32$",
     "fb": "Both are powers of $5$: $\\dfrac{3}{2}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac12$",
     "fb": "Count the powers of $5$.",
     "ok": false,
     "y": "Took the square root of $25$ as the answer."
    }
   ],
   "sol": [
    {
     "p": "Both numbers are powers of $5$."
    },
    {
     "w": "$\\log_{25} 125 = \\dfrac{\\log_5 125}{\\log_5 25}$",
     "r": "Change to base $5$.",
     "rules": [
      [
       "Change of base",
       "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
       "new base $5$"
      ]
     ],
     "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
    },
    {
     "w": "$= \\dfrac{3}{2}$",
     "r": "Since $5^3 = 125$ and $5^2 = 25$."
    },
    {
     "k": "The power form, a base of $25$ with exponent $\\tfrac32$, is $125$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Where does the graph of $y = \\ln(x - 5)$ cross the $x$-axis?",
   "opts": [
    {
     "t": "$(1, 0)$",
     "fb": "That is for $\\ln x$.",
     "ok": false,
     "y": "Did not move the graph."
    },
    {
     "t": "$(6, 0)$",
     "fb": "$\\ln 1 = 0$, so $x - 5 = 1$.",
     "ok": true
    },
    {
     "t": "$(-4, 0)$",
     "fb": "The shift is to the right.",
     "ok": false,
     "y": "Shifted the wrong way."
    },
    {
     "t": "$(5, 0)$",
     "fb": "At $x = 5$ there is no value.",
     "ok": false,
     "y": "Used the asymptote as an intercept."
    }
   ],
   "sol": [
    {
     "p": "A logarithm is zero when its input is $1$."
    },
    {
     "w": "$x - 5 = 1$, so $x = 6$",
     "r": "Set the input to $1$.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       "$\\ln 1 = 0$"
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "f": "[[plot 4 12 -3 3 | fn ln(x-5) | vd 5 | pt 6,0 se (6, 0)]]",
     "c": ""
    },
    {
     "k": "The logarithm of one is zero, as needed."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "If $f(x) = 4x + 3$, what is $f^{-1}(11)$?",
   "opts": [
    {
     "t": "$\\dfrac72$",
     "fb": "Undo the $+3$ before the $\\times 4$.",
     "ok": false,
     "y": "Added $3$ and then divided by $4$."
    },
    {
     "t": "$2$",
     "fb": "Solve $4x + 3 = 11$.",
     "ok": true
    },
    {
     "t": "$47$",
     "fb": "That is $f(11)$.",
     "ok": false,
     "y": "Applied $f$ in place of its inverse."
    },
    {
     "t": "$\\dfrac1{47}$",
     "fb": "The inverse is not a reciprocal.",
     "ok": false,
     "y": "Read $-1$ as a power."
    }
   ],
   "sol": [
    {
     "p": "Ask which input gives $11$."
    },
    {
     "w": "$4x + 3 = 11$, so $x = 2$",
     "r": "Solve for the input.",
     "rules": [
      [
       "Inverse functions",
       "$f(g(x)) = x$ and $g(f(x)) = x$",
       "$f(x) = 11$"
      ]
     ],
     "y": "Each function undoes the other, so doing both brings back the starting number."
    },
    {
     "k": "Going forwards, the input $2$ produces $11$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "Let $\\log_a 5 = m$ and $\\log_a 3 = n$. Which is equal to $\\log_a 45$?",
   "opts": [
    {
     "t": "$m + n^2$",
     "fb": "The power comes down as a factor in front.",
     "ok": false,
     "y": "Squared the logarithm instead of doubling it."
    },
    {
     "t": "$2mn$",
     "fb": "A product inside becomes a sum outside.",
     "ok": false,
     "y": "Multiplied the logarithms."
    },
    {
     "t": "$m + 2n$",
     "fb": "$45 = 5 \\times 3^2$, so add $m$ and two lots of $n$.",
     "ok": true
    },
    {
     "t": "$9m$",
     "fb": "$\\log_a(9 \\times 5)$ is not $9$ times $\\log_a 5$.",
     "ok": false,
     "y": "Took a factor out of the logarithm."
    }
   ],
   "sol": [
    {
     "p": "The letters stand for the logarithms of $5$ and $3$, so write $45$ with only these two numbers."
    },
    {
     "w": "$\\log_a 45 = \\log_a (5 \\times 3^2)$",
     "r": "Factor $45$ into primes."
    },
    {
     "w": "$\\log_a 5 + 2\\log_a 3 = m + 2n$",
     "r": "Split the product and bring the power down.",
     "rules": [
      [
       "Product law of logarithms",
       "$\\log_b(xy) = \\log_b x + \\log_b y$",
       "$x = 5$, $y = 3^2$"
      ],
      [
       "Power law of logarithms",
       "$\\log a^n = n \\log a$",
       "$n = 2$"
      ]
     ],
     "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent.\nA logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
    },
    {
     "k": "In base $10$: $0.699 + 2(0.477) = 1.653$, and $\\log 45 = 1.653$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the exact solution of $6 \\cdot 5^x = 42$?",
   "opts": [
    {
     "t": "$x = \\log_7 5$",
     "fb": "The base of the power is the base of the logarithm.",
     "ok": false,
     "y": "Swapped the base and the result."
    },
    {
     "t": "$x = \\log_5 7$",
     "fb": "Divide by $6$, then write $5^x = 7$ as a logarithm.",
     "ok": true
    },
    {
     "t": "$x = \\log_{30} 42$",
     "fb": "$6 \\cdot 5^x$ is not $30^x$.",
     "ok": false,
     "y": "Multiplied the $6$ and the $5$ before using the exponent."
    },
    {
     "t": "$x = \\dfrac75$",
     "fb": "$5^x$ is a power, not $5$ times $x$.",
     "ok": false,
     "y": "Divided by the base."
    }
   ],
   "sol": [
    {
     "p": "Get the power alone before you use a logarithm."
    },
    {
     "w": "$5^x = 7$",
     "r": "Divide both sides by $6$."
    },
    {
     "w": "$x = \\log_5 7$",
     "r": "Write the statement as a logarithm.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       "$b = 5$, $a = x$, $c = 7$"
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "k": "The calculator gives about $1.21$ for this logarithm, and $6 \\times 5^{1.21} \\approx 42$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Solve $\\ln x + \\ln 3 = \\ln 12$.",
   "opts": [
    {
     "t": "$x = 15$",
     "fb": "Adding logarithms multiplies.",
     "ok": false,
     "y": "Added $3$ and $12$."
    },
    {
     "t": "$x = 36$",
     "fb": "Combine the left side first.",
     "ok": false,
     "y": "Multiplied $12$ by $3$."
    },
    {
     "t": "$x = 9$",
     "fb": "Adding logarithms multiplies.",
     "ok": false,
     "y": "Subtracted $3$ from $12$."
    },
    {
     "t": "$x = 4$",
     "fb": "The sum is $\\ln 3x$, so $3x = 12$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Write the left side as one logarithm, then compare inputs."
    },
    {
     "w": "$\\ln 3x = \\ln 12$",
     "r": "Combine the two logarithms.",
     "rules": [
      [
       "Product law of logarithms",
       "$\\log_b(xy) = \\log_b x + \\log_b y$",
       "inputs $x$ and $3$"
      ]
     ],
     "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
    },
    {
     "w": "$x = 4$",
     "r": "Equal logarithms have equal inputs.",
     "rules": [
      [
       "Equal logarithms",
       "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
       "$3x = 12$"
      ]
     ],
     "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
    },
    {
     "k": "Adding the logarithms multiplies the inputs, giving $12$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "An account is compounded monthly for $7$ years. How many compounding periods are there?",
   "opts": [
    {
     "t": "$7$",
     "fb": "Each year has several periods.",
     "ok": false,
     "y": "Counted the years."
    },
    {
     "t": "$84$",
     "fb": "There are $12$ periods in each year.",
     "ok": true
    },
    {
     "t": "$19$",
     "fb": "The periods multiply.",
     "ok": false,
     "y": "Added $12$ and $7$."
    },
    {
     "t": "$28$",
     "fb": "That counts quarters.",
     "ok": false,
     "y": "Used quarterly in place of monthly."
    }
   ],
   "sol": [
    {
     "p": "Count the periods in one year, then multiply."
    },
    {
     "w": "$12 \\times 7 = 84$",
     "r": "Periods per year times years.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$k = 12$, $t = 7$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "Seven years is $84$ months."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "An exponential regression gives $y = 52(0.91)^x$. What does the model say about $y$ when $x$ goes up by $1$?",
   "opts": [
    {
     "t": "It falls by $0.91$",
     "fb": "The model multiplies. It does not subtract.",
     "ok": false,
     "y": "Read the multiplier as a slope."
    },
    {
     "t": "It falls by $9\\%$",
     "fb": "The multiplier $0.91$ leaves $91\\%$, so $9\\%$ is lost.",
     "ok": true
    },
    {
     "t": "It rises by $91\\%$",
     "fb": "A multiplier less than $1$ makes the value smaller.",
     "ok": false,
     "y": "Read decay as growth."
    },
    {
     "t": "It falls by $91\\%$",
     "fb": "$91\\%$ is what is left.",
     "ok": false,
     "y": "Read the multiplier as the percent lost."
    }
   ],
   "sol": [
    {
     "p": "One step in $x$ multiplies $y$ by $0.91$. Compare that with multiplying by $1$, which changes nothing."
    },
    {
     "w": "$1 - 0.91 = 0.09$",
     "r": "Find how far the multiplier is below $1$.",
     "rules": [
      [
       "Exponential decay",
       "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
       "$r = 0.09$"
      ]
     ],
     "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
    },
    {
     "w": "A fall of $9\\%$",
     "r": "Write the decimal as a percent."
    },
    {
     "k": "From $x = 0$ to $x = 1$ the value goes from $52$ to $47.32$, and $4.68$ is $9\\%$ of $52$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Deer in a park",
   "stem": "There are $350$ deer in a park. The number grows by $6\\%$ each year.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function $D(t)$ for the number of deer after $t$ years.",
     "sol": [
      {
       "p": "\"Grows by $6\\%$ each year\" is a repeated percent increase."
      },
      {
       "w": "$1 + 0.06 = 1.06$",
       "r": "Find the yearly multiplier.",
       "m": "M1"
      },
      {
       "w": "$D(t) = 350(1.06)^t$",
       "r": "Start at $350$ and multiply $t$ times.",
       "m": "A1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$a = 350$, $r = 0.06$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "After one year there are $371$ deer, which is $21$ more, and $6\\%$ of $350$ is $21$."
      }
     ],
     "ans": "$D(t) = 350(1.06)^t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the number of deer after $8$ years, to the nearest whole number.",
     "sol": [
      {
       "p": "The time is given, so substitute it."
      },
      {
       "w": "$D(8) = 350(1.06)^8$",
       "r": "Put $t = 8$ into the function.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = 8$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$D(8) = 558$ $(557.84\\ldots)$",
       "r": "Work out the power first, then multiply and round.",
       "m": "A1"
      },
      {
       "k": "Simple growth of $21$ a year would give $518$. Growth on growth should give a little more."
      }
     ],
     "ans": "$558$ deer"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The park has room for $900$ deer. Find when this number is reached, to 1 decimal place.",
     "sol": [
      {
       "p": "The number is known and the exponent is not, so use a logarithm or the calculator."
      },
      {
       "h": "Method 1: Logarithms"
      },
      {
       "w": "$1.06^t = \\dfrac{900}{350}$",
       "r": "Set $D(t) = 900$ and divide both sides by $350$.",
       "m": "M1"
      },
      {
       "w": "$t = \\dfrac{\\ln(900/350)}{\\ln 1.06}$",
       "r": "Take logarithms and bring $t$ down.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$a = 1.06$, $n = t$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 16.2$ $(16.208\\ldots)$ years",
       "r": "Work out the quotient.",
       "m": "A1"
      },
      {
       "h": "Method 2: Calculator graph"
      },
      {
       "w": "$y = 350(1.06)^x$ and $y = 900$",
       "r": "Draw both graphs.",
       "m": "M1"
      },
      {
       "f": "[[plot 0 24 0 1200 | fn 350*1.06^x | dash 0,900 | pt 16.21,900 nw (16.2, 900) | xl $t$ | yl Deer | step 4 200]]",
       "c": "The time is the $x$-value of the point where they meet."
      },
      {
       "w": "$x = 16.208\\ldots$",
       "r": "Use G-Solv, INTSECT.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the $x$-value is the time"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$t = 16.2$ years",
       "r": "Round to 1 decimal place.",
       "m": "A1"
      },
      {
       "k": "$D(16) \\approx 889$ and $D(17) \\approx 942$, so the time is just after $16$ years."
      }
     ],
     "ans": "$t = 16.2$ years"
    }
   ],
   "marks": 7,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Plan a deposit",
   "stem": "Money earns $4.2\\%$ a year, compounded continuously.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the amount to invest now to have $10\\,000$ dollars after $6$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Solve the continuous formula for the principal."
      },
      {
       "w": "$10\\,000 = Pe^{0.042 \\times 6}$",
       "r": "Substitute the target.",
       "m": "M1",
       "rules": [
        [
         "Continuous compounding",
         "$A = Pe^{rt}$",
         "$r = 0.042$, $t = 6$"
        ]
       ],
       "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
      },
      {
       "w": "$P = 10\\,000e^{-0.252}$",
       "r": "Divide both sides by the power.",
       "m": "M1"
      },
      {
       "w": "$= 7772.45$",
       "r": "Round to the nearest cent.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$1/e^{0.252}$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "Growing the deposit forward for six years reaches $10\\,000$."
      }
     ],
     "ans": "$7772.45$ dollars"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the continuous rate needed to double money in $12$ years, as a percentage.",
     "sol": [
      {
       "p": "Set the value to twice the start and use a logarithm."
      },
      {
       "w": "$e^{12r} = 2$, so $12r = \\ln 2$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{12r} = 12r$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$r = 0.0578$, or $5.78\\%$",
       "r": "Divide by $12$.",
       "m": "A1"
      },
      {
       "k": "Twelve years at that rate gives a growth factor of two."
      }
     ],
     "ans": "$5.78\\%$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Unknown parts of a logarithm",
   "stem": "Find the value of $x$. Do not use a calculator.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\log_x 64 = 3$",
     "sol": [
      {
       "p": "Here the unknown is the base. The power form shows it better."
      },
      {
       "w": "$x^3 = 64$",
       "r": "Write the statement as a power.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = x$, $a = 3$, $c = 64$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x = 4$",
       "r": "Take the cube root.",
       "m": "A1"
      },
      {
       "k": "$4 \\times 4 \\times 4 = 64$, and $4$ is allowed as a base."
      }
     ],
     "ans": "$x = 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\log x = -2$",
     "sol": [
      {
       "p": "No base is written, so the base is $10$."
      },
      {
       "w": "$x = 10^{-2}$",
       "r": "Write the statement as a power of $10$.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 10$, $a = -2$, $c = x$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x = 0.01$",
       "r": "Two negative steps in the power of $10$ give hundredths.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 10$, $n = 2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "$0.01 = \\dfrac{1}{100}$, a positive number, so its logarithm exists."
      }
     ],
     "ans": "$x = 0.01$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "$\\log_6 6^{2x} = 10$",
     "sol": [
      {
       "p": "The base of the logarithm and the base of the power are the same, so they undo each other."
      },
      {
       "w": "$2x = 10$",
       "r": "Replace $\\log_6 6^{2x}$ by its exponent.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$b = 6$, and the exponent is $2x$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$x = 5$",
       "r": "Divide both sides by $2$.",
       "m": "A1"
      },
      {
       "k": "With this value the left side is $\\log_6 6^{10}$, which is $10$."
      }
     ],
     "ans": "$x = 5$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A reflected logarithm",
   "stem": "Let $g(x) = \\log_2(8 - x)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the domain and the equation of the asymptote.",
     "sol": [
      {
       "p": "Require a positive input."
      },
      {
       "w": "$8 - x > 0$, so $x < 8$",
       "r": "Solve the inequality.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = 8 - x$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x = 8$",
       "r": "The asymptote is where the input is zero.",
       "m": "A1",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         "reflected"
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$."
      },
      {
       "k": "$g(9)$ would be $\\log_2(-1)$."
      }
     ],
     "ans": "Domain $x < 8$, asymptote $x = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both intercepts.",
     "sol": [
      {
       "p": "Set each variable to zero in turn."
      },
      {
       "w": "$g(0) = \\log_2 8 = 3$, giving $(0, 3)$",
       "r": "The $y$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$2^3 = 8$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$8 - x = 1$, giving $(7, 0)$",
       "r": "The $x$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\log_2 1 = 0$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "f": "[[plot -6 10 -4 5 | fn ln(8-x)/ln(2) | vd 8 | @ 0,3 7,0]]",
       "c": ""
      },
      {
       "k": "The intercept input is $1$, so the height is zero."
      }
     ],
     "ans": "$(0, 3)$ and $(7, 0)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe how to get the graph of $g$ from $y = \\log_2 x$.",
     "sol": [
      {
       "p": "Rewrite the input as a shift of a reflection."
      },
      {
       "w": "$8 - x = -(x - 8)$",
       "r": "Factor out the negative.",
       "m": "M1"
      },
      {
       "w": "Reflect in the $y$-axis, then shift $8$ units right",
       "r": "Read the two changes in order.",
       "m": "A1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "reflection then shift"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "$(1, 0)$ goes to $(-1, 0)$ and then $(7, 0)$."
      }
     ],
     "ans": "Reflect in the $y$-axis, then move $8$ right"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Undo an exponential",
   "stem": "Let $f(x) = 4 + e^{x - 1}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap $x$ and $y$. Then undo the $+4$, the power of $e$ and the $-1$, in that order."
      },
      {
       "w": "$x = 4 + e^{y - 1}$",
       "r": "Swap the letters.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$f(x) = 4 + e^{x - 1}$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$y - 1 = \\ln(x - 4)$",
       "r": "Subtract $4$, then write the power as a logarithm.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = e$, $a = y - 1$, $c = x - 4$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$f^{-1}(x) = \\ln(x - 4) + 1$",
       "r": "Add $1$ to both sides.",
       "m": "A1"
      },
      {
       "k": "Send $1$ through $f$ to get $5$, then send $5$ through the answer: $\\ln 1 + 1 = 1$."
      }
     ],
     "ans": "$f^{-1}(x) = \\ln(x - 4) + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write down the domain of $f^{-1}$ and the equation of its asymptote.",
     "sol": [
      {
       "p": "The asymptote of $f$ is the horizontal line $y = 4$. The inverse turns it into a vertical one."
      },
      {
       "w": "Domain $x > 4$",
       "r": "The outputs of $f$ are all more than $4$, and they are the inputs of $f^{-1}$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "the range of $f$ is $y > 4$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "w": "Asymptote $x = 4$",
       "r": "Reflect $y = 4$ in the line $y = x$.",
       "m": "A1",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         "the line $y = 4$ becomes $x = 4$"
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "k": "The logarithm $\\ln(x - 4)$ also needs an input greater than $4$."
      }
     ],
     "ans": "Domain $x > 4$, asymptote $x = 4$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Find $f(f^{-1}(9))$.",
     "sol": [
      {
       "p": "One function undoes the other."
      },
      {
       "w": "$f(f^{-1}(9)) = 9$",
       "r": "Applying $f^{-1}$ and then $f$ brings you back to the start.",
       "m": "A1",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "the starting number is $9$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "k": "The long way: $f^{-1}(9) = \\ln 5 + 1$, and $4 + e^{\\ln 5} = 4 + 5$."
      }
     ],
     "ans": "$9$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "One unknown",
   "stem": "Let $\\log_3 x = p$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $\\log_3(9x^2)$ and $\\log_3 \\dfrac{\\sqrt x}{27}$ in terms of $p$.",
     "sol": [
      {
       "p": "Split with the product, quotient and power laws."
      },
      {
       "w": "$\\log_3 9 + \\log_3 x^2$",
       "r": "Split the product with the product law.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "factors $9$ and $x^2$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$= 2 + 2p$",
       "r": "Use $\\log_3 9 = 2$ and the power law.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\log_3 x^2 = 2p$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$\\dfrac12 \\log_3 x - \\log_3 27 = \\dfrac p2 - 3$",
       "r": "Quotient and power laws.",
       "m": "A1",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         "top $\\sqrt x$"
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "k": "A concrete choice, $x = 9$, agrees with both formulas."
      }
     ],
     "ans": "$2 + 2p$ and $\\dfrac p2 - 3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Hence solve $\\log_3(9x^2) = 8$, where $x > 0$.",
     "sol": [
      {
       "p": "Use the expression from part (a)."
      },
      {
       "w": "$2 + 2p = 8$",
       "r": "Substitute the expression.",
       "m": "M1"
      },
      {
       "w": "$p = 3$",
       "r": "Solve for $p$.",
       "m": "A1"
      },
      {
       "w": "$x = 3^3 = 27$",
       "r": "Undo the logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$\\log_3 x = 3$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "The left side becomes the logarithm of $6561$, which is $8$."
      }
     ],
     "ans": "$x = 27$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Exact and rounded",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $4^{2x + 1} = 32$.",
     "sol": [
      {
       "p": "$4$ and $32$ are both powers of the same small number."
      },
      {
       "w": "$2^{2(2x + 1)} = 2^5$",
       "r": "Write each side as a power of $2$.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$a = 2$, $m = 2$, $n = 2x + 1$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$4x + 2 = 5$",
       "r": "Compare the exponents.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$b = 2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = \\dfrac34$",
       "r": "Subtract $2$, then divide by $4$.",
       "m": "A1"
      },
      {
       "k": "With $x = \\dfrac34$ the exponent on the left is $\\dfrac52$, and $4^{5/2} = 2^5 = 32$."
      }
     ],
     "ans": "$x = \\dfrac34$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $e^{2x} - 7e^x + 10 = 0$. Give exact answers.",
     "sol": [
      {
       "p": "$e^{2x}$ is the square of $e^x$. Treat $e^x$ as the unknown."
      },
      {
       "w": "$(e^x - 2)(e^x - 5) = 0$",
       "r": "Factor the quadratic in $e^x$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -2$, $q = -5$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$e^x = 2$ or $e^x = 5$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $e^x - 2$ and $e^x - 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = \\ln 2$ or $x = \\ln 5$",
       "r": "Write each statement as a logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = e$, with $c = 2$ and then $c = 5$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "The two values of $e^x$ have sum $7$ and product $10$, as the quadratic needs."
      }
     ],
     "ans": "$x = \\ln 2$ or $x = \\ln 5$"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Different bases",
   "stem": "Solve each equation.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "$\\log_2 x = \\log_4(3x + 10)$",
     "sol": [
      {
       "p": "Change the right side to base $2$, then compare inputs."
      },
      {
       "w": "$\\log_4(3x + 10) = \\dfrac12 \\log_2(3x + 10)$",
       "r": "Change the base.",
       "m": "M1",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $2$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "w": "$2\\log_2 x = \\log_2(3x + 10)$, so $x^2 = 3x + 10$",
       "r": "Multiply by $2$ and compare.",
       "m": "M1",
       "rules": [
        [
         "Equal logarithms",
         "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
         "base $2$"
        ]
       ],
       "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
      },
      {
       "w": "$(x - 5)(x + 2) = 0$",
       "r": "Bring every term to one side and factor.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the two factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 5$ only",
       "r": "$\\log_2(-2)$ is undefined.",
       "m": "R1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$x > 0$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "f": "[[plot -4 9 -3 5 | fn ln(x)/ln(2) ; 0.13 9 | fd ln(3*x+10)/ln(4) ; -3.3 9 | pt 5,2.322 se x = 5]]",
       "c": "The graphs of the two sides meet once."
      },
      {
       "k": "Both logarithms have the same value, about $2.32$."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$\\log_5 (2x + 1) = 1.4$, giving your answer to 3 significant figures.",
     "sol": [
      {
       "p": "Write the statement as a power."
      },
      {
       "w": "$2x + 1 = 5^{1.4}$",
       "r": "Undo the logarithm.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 5$, $a = 1.4$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x = \\dfrac{5^{1.4} - 1}{2}$",
       "r": "Isolate $x$.",
       "m": "A1"
      },
      {
       "w": "$x = 4.26$",
       "r": "Work it out to 3 significant figures.",
       "m": "A1"
      },
      {
       "k": "Rebuilding the input gives about $9.518$, with logarithm $1.40$."
      }
     ],
     "ans": "$x = 4.26$"
    }
   ],
   "marks": 7,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Monthly or yearly",
   "stem": "$7000$ dollars is invested for $5$ years. Account $A$ pays $4.8\\%$ a year, compounded monthly. Account $B$ pays $4.9\\%$ a year, compounded annually.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the value of each account, to the nearest cent.",
     "sol": [
      {
       "p": "Each account has its own number of periods."
      },
      {
       "w": "$A = 7000(1.004)^{60}$",
       "r": "Monthly: rate $0.004$, $60$ periods.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 12$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$A = 8894.49$",
       "r": "Work out account A to the nearest cent.",
       "m": "A1"
      },
      {
       "w": "$B = 7000(1.049)^5$",
       "r": "Annual: $5$ periods.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 1$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$B = 8891.51$",
       "r": "Work out account B to the nearest cent.",
       "m": "A1"
      },
      {
       "k": "Both are near $7000 \\times 1.27$."
      }
     ],
     "ans": "A: $8894.49$, B: $8891.51$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State which account is worth more, and by how much.",
     "sol": [
      {
       "p": "Subtract the two values."
      },
      {
       "w": "A, by $2.98$ dollars",
       "r": "Subtract the unrounded values.",
       "m": "A1",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         "subtract before rounding"
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "The lower rate wins because it compounds more often."
      }
     ],
     "ans": "Account A, by $2.98$ dollars"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Learning to type",
   "stem": "A student records typing speed $y$, in words per minute, after $x$ hours of practice.\n\n$\\begin{array}{c|cccccc} x & 1 & 2 & 4 & 8 & 12 & 20 \\\\ \\hline y & 18 & 24 & 31 & 36 & 40 & 44 \\end{array}$\n\n[[scatter 0 24 4 0 50 10 | dots 1,18 2,24 4,31 8,36 12,40 20,44 | xl Hours of practice | yl Words per minute]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "State whether an exponential growth model or a logarithmic model fits better. Give a reason.",
     "sol": [
      {
       "p": "Look at how the points bend: does the rise get faster or slower?"
      },
      {
       "w": "Logarithmic, because the speed rises quickly at first and then more slowly",
       "r": "Compare the steepness at the left and the right of the graph.",
       "m": "R1",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         "slowing growth, so $b > 0$"
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "k": "From $1$ to $4$ hours the speed gains $13$. From $12$ to $20$ hours it gains only $4$."
      }
     ],
     "ans": "Logarithmic: the rise slows down"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the model $y = a + b\\ln x$, giving $a$ and $b$ to 3 significant figures.",
     "sol": [
      {
       "p": "Use the logarithmic regression of the calculator."
      },
      {
       "w": "List 1: $x$, List 2: $y$. CALC, REG, LOG",
       "r": "Enter the data and choose the logarithmic model.",
       "m": "M1"
      },
      {
       "w": "$y = 18.2 + 8.70\\ln x$",
       "r": "Round the two constants.",
       "m": "A1",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         "$a = 18.2$, $b = 8.70$"
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "k": "At $x = 1$ the logarithm is $0$, so the model gives $18.2$, close to the recorded $18$."
      }
     ],
     "ans": "$y = 18.2 + 8.70\\ln x$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Predict the speed after $15$ hours, to 1 decimal place, and say why this prediction is reasonable.",
     "sol": [
      {
       "p": "Substitute the time, then check whether it lies inside the data."
      },
      {
       "w": "$18.2 + 8.70\\ln 15 = 41.8$ words per minute",
       "r": "Put $x = 15$ into the model.",
       "m": "A1"
      },
      {
       "w": "$15$ is between $12$ and $20$ hours, inside the data",
       "r": "Compare the time with the table.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "the data run from $x = 1$ to $x = 20$"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "The answer is between the recorded speeds $40$ and $44$."
      }
     ],
     "ans": "$41.8$ words per minute; $15$ hours is inside the data"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A moved exponential",
   "stem": "Let $f(x) = 3 \\cdot 2^x - 6$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the range, the asymptote and the $x$-intercept of $f$.",
     "sol": [
      {
       "p": "The power is positive, and zero output gives the intercept."
      },
      {
       "w": "$3 \\cdot 2^x > 0$, so $f(x) > -6$",
       "r": "Bound the output.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $2$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "Asymptote $y = -6$",
       "r": "The power tends to $0$.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -6$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$2^x = 2$, so $(1, 0)$",
       "r": "Solve $f(x) = 0$.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$2 = 2^1$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The curve passes through $(1, 0)$ because the two terms cancel."
      }
     ],
     "ans": "$f(x) > -6$, $y = -6$, $(1, 0)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and its domain.",
     "sol": [
      {
       "p": "Isolate the power and take a logarithm."
      },
      {
       "w": "$x = 3 \\cdot 2^y - 6$, so $2^y = \\dfrac{x + 6}{3}$",
       "r": "Swap and isolate.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = f(x)$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$f^{-1}(x) = \\log_2 \\dfrac{x + 6}{3}$",
       "r": "Write as a logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "base $2$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "Domain $x > -6$",
       "r": "The range of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "range of $f$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "The pair $(2, 6)$ reverses correctly to $(6, 2)$."
      }
     ],
     "ans": "$f^{-1}(x) = \\log_2 \\dfrac{x + 6}{3}$, $x > -6$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $f^{-1}(x) = 3$, and sketch $f$ and $f^{-1}$ on one diagram.",
     "sol": [
      {
       "p": "An inverse value of $3$ means $x$ is $f$ at $3$."
      },
      {
       "w": "$x = f(3)$",
       "r": "Apply $f$ to both sides of the equation.",
       "m": "M1"
      },
      {
       "w": "$= 3 \\cdot 2^3 - 6 = 18$",
       "r": "Work out $f$ at $3$.",
       "m": "A1",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "$f(f^{-1}(x)) = x$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "w": "[[plot -8 8 -8 8 | fn 3*2^x-6 | fn ln((x+6)/3)/ln(2) | fd x | ha -6 | vd -6 | pt 1,0 se (1, 0) | pt 0,1 nw (0, 1)]]",
       "r": "The two graphs mirror each other in y = x.",
       "m": "A1",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         "reflection in $y = x$"
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "k": "Reversing the substitution, the argument $8$ has logarithm $3$."
      }
     ],
     "ans": "$x = 18$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    4,
    5
   ],
   "calc": false
  },
  {
   "id": "t5-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A car and a savings plan",
   "stem": "A car costs $24\\,000$ dollars and loses $12\\%$ of its value each year. A savings account holds $9000$ dollars at $6\\%$ a year, compounded monthly.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write expressions for the car's value $C$ and the savings $S$ after $t$ years.",
     "sol": [
      {
       "p": "One quantity decays and the other grows by months."
      },
      {
       "w": "$C = 24\\,000(0.88)^t$",
       "r": "A loss of $12\\%$ leaves $0.88$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$b = 0.88$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "w": "$S = 9000(1.005)^{12t}$",
       "r": "The monthly rate is $0.005$.",
       "m": "A1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 12$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "At $t = 0$ these give $24\\,000$ and $9000$."
      }
     ],
     "ans": "$C = 24\\,000(0.88)^t$, $S = 9000(1.005)^{12t}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the value of each after $5$ years.",
     "sol": [
      {
       "p": "Substitute the time into both."
      },
      {
       "w": "$C = 24\\,000(0.88)^5$",
       "r": "Put $t = 5$ into the car's value.",
       "m": "M1"
      },
      {
       "w": "$= 12\\,665.57$",
       "r": "Round to the nearest cent.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$t = 5$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$S = 9000(1.005)^{60} = 12\\,139.65$",
       "r": "Use $60$ monthly periods for the savings.",
       "m": "A1",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         "$t = 5$"
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "The car is still worth a little more."
      }
     ],
     "ans": "Car $12\\,665.57$, savings $12\\,139.65$"
    },
    {
     "label": "c",
     "marks": 4,
     "text": "Find when the savings first equal the car's value.",
     "sol": [
      {
       "p": "Set the expressions equal and take logarithms to free $t$."
      },
      {
       "w": "$9000(1.005)^{12t} = 24\\,000(0.88)^t$",
       "r": "Set equal.",
       "m": "M1"
      },
      {
       "w": "$\\ln 9000 + 12t\\ln 1.005 = \\ln 24\\,000 + t\\ln 0.88$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1"
      },
      {
       "w": "$t(12\\ln 1.005 - \\ln 0.88) = \\ln \\dfrac{24\\,000}{9000}$",
       "r": "Collect the $t$ terms.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "on each side"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 5.23$ years",
       "r": "Divide and evaluate.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 8 6000 26000 | fn 24000*0.88^x | fn 9000*1.005^(12x) | xl t | yl value | step 1 4000]]",
       "c": ""
      },
      {
       "k": "At $t = 5.23$ both are near $12\\,300$."
      }
     ],
     "ans": "$t = 5.23$ years"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2,
    9
   ],
   "calc": true
  },
  {
   "id": "t5-b-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "One unknown, three equations",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $\\log_7(3x - 5) = 1$.",
     "sol": [
      {
       "p": "Only one logarithm is there, so turn the statement into a power."
      },
      {
       "w": "$3x - 5 = 7^1$",
       "r": "Write as a power of $7$.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 7$, $a = 1$, $c = 3x - 5$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x = 4$",
       "r": "Add $5$, then divide by $3$.",
       "m": "A1"
      },
      {
       "k": "The input is then $3(4) - 5 = 7$, and $\\log_7 7 = 1$."
      }
     ],
     "ans": "$x = 4$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve $\\log_3(x + 1) + \\log_3(x - 1) = 3$. Give an exact answer.",
     "sol": [
      {
       "p": "Combine the two logarithms into one, then write a power. Test the answers, because each input must be positive."
      },
      {
       "w": "$\\log_3\\big((x + 1)(x - 1)\\big) = 3$",
       "r": "Write the sum as one logarithm.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "the factors are $x + 1$ and $x - 1$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$x^2 - 1 = 27$",
       "r": "Expand the left side and write the right side as $3^3$.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x = \\pm\\sqrt{28} = \\pm 2\\sqrt7$",
       "r": "Add $1$ and take square roots.",
       "m": "A1"
      },
      {
       "w": "$x = 2\\sqrt7$",
       "r": "Reject the negative value, because it makes $x - 1$ negative.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = x - 1$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "k": "$2\\sqrt7 \\approx 5.29$, and $6.29 \\times 4.29 \\approx 27$."
      }
     ],
     "ans": "$x = 2\\sqrt7$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $2^{x} = 3 \\cdot 5^{x - 1}$, to 3 significant figures.",
     "sol": [
      {
       "p": "The bases do not match, so take logarithms of both sides and collect the terms with $x$."
      },
      {
       "w": "$x\\ln 2 = \\ln 3 + (x - 1)\\ln 5$",
       "r": "Take $\\ln$ of both sides and bring the exponents down.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "the factors are $3$ and $5^{x - 1}$"
        ],
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "the exponents are $x$ and $x - 1$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent.\nA logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$x(\\ln 5 - \\ln 2) = \\ln 5 - \\ln 3$",
       "r": "Collect the terms with $x$ on one side.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{\\ln 5 - \\ln 3}{\\ln 5 - \\ln 2} = 0.557$ $(0.5574\\ldots)$",
       "r": "Divide by the number in front of $x$.",
       "m": "A1"
      },
      {
       "k": "$2^{0.557} = 1.47$ and $3 \\times 5^{-0.443} = 1.47$."
      }
     ],
     "ans": "$x = 0.557$"
    }
   ],
   "marks": 9,
   "pages": [
    6,
    7,
    8
   ],
   "calc": true
  }
 ]
};
