window.UNITS=window.UNITS||{};
window.UNITS.u3={
 "id": "u3",
 "no": 3,
 "title": "Function Modeling and Regression",
 "pages": [
  {
   "n": 1,
   "title": "Slope-intercept and point-slope form",
   "skills": "3.01, 3.02",
   "topic": "Linear forms",
   "uses": [
    "u1.4"
   ],
   "goal": "Write the equation of a line from its slope, its points or a situation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation describes the line with slope $-2$ that crosses the $y$-axis at $(0, 7)$?",
     "opts": [
      {
       "t": "$y = 2x + 7$",
       "fb": "A slope of $-2$ falls from left to right.",
       "ok": false,
       "y": "Dropped the negative sign of the slope."
      },
      {
       "t": "$y = 7x - 2$",
       "fb": "The number that multiplies $x$ is the slope.",
       "ok": false,
       "y": "Swapped the slope and the $y$-intercept."
      },
      {
       "t": "$y = -2x + 7$",
       "fb": "The slope multiplies $x$, and the $y$-intercept is the constant.",
       "ok": true
      },
      {
       "t": "$y = -2x - 7$",
       "fb": "At $x = 0$ the line must be $7$ units above the origin.",
       "ok": false,
       "y": "Changed the sign of the $y$-intercept."
      }
     ],
     "sol": [
      {
       "p": "Both numbers in slope-intercept form are given, so place each one in its position."
      },
      {
       "f": "[[plot -3 6 -4 10 | grid | fn -2*x+7 | pt 0,7 e (0, b) | slope 1,5 2,3 | tag 3.4,1.4 e slope m]]",
       "c": "Let $m$ be the slope and $b$ the $y$-intercept."
      },
      {
       "w": "$y = mx + b$",
       "r": "Write the form that uses a slope and a $y$-intercept."
      },
      {
       "w": "$y = -2x + 7$",
       "r": "Put the slope in front of $x$ and the intercept at the end.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -2$, $b = 7$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "One step to the right from $(0, 7)$ gives $(1, 5)$, a drop of $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is a point-slope equation of the line through $(-3, 4)$ with slope $5$?",
     "opts": [
      {
       "t": "$y + 4 = 5(x - 3)$",
       "fb": "Each coordinate is subtracted, so check both signs.",
       "ok": false,
       "y": "Reversed the signs of both coordinates."
      },
      {
       "t": "$x - 4 = 5(y + 3)$",
       "fb": "The $y$-coordinate goes with $y$.",
       "ok": false,
       "y": "Exchanged the two variables."
      },
      {
       "t": "$y - 4 = 5(x - 3)$",
       "fb": "The formula subtracts the $x$-coordinate, which is $-3$.",
       "ok": false,
       "y": "Forgot that subtracting a negative number adds it."
      },
      {
       "t": "$y - 4 = 5(x + 3)$",
       "fb": "Subtracting $-3$ gives $x + 3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The line is described by one point and a slope, which is exactly what point-slope form holds."
      },
      {
       "f": "[[plot -7 4 -6 14 | grid | fn 5*x+19 | slope -3,4 -2,9 | pt -3,4 nw (−3, 4)]]",
       "c": "Start at $(-3, 4)$ and go up $5$ for each $1$ across."
      },
      {
       "w": "$y - 4 = 5(x - (-3))$",
       "r": "Substitute the point and the slope.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 5$, $x_1 = -3$, $y_1 = 4$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y - 4 = 5(x + 3)$",
       "r": "Write subtraction of a negative as addition."
      },
      {
       "k": "Putting $x = -3$ into the result makes the right side $0$, so $y = 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You need the equation of the line through $(2, 1)$ and $(6, 13)$. What should you work out first?",
     "opts": [
      {
       "t": "The fraction $\\dfrac{6 - 2}{13 - 1}$",
       "fb": "Slope compares the change in $y$ to the change in $x$.",
       "ok": false,
       "y": "Turned the slope fraction upside down."
      },
      {
       "t": "The slope, $\\dfrac{13 - 1}{6 - 2}$",
       "fb": "With the slope and either point you can write the equation.",
       "ok": true
      },
      {
       "t": "The sum of the points, $(8, 14)$",
       "fb": "Adding points does not measure how steep the line is.",
       "ok": false,
       "y": "Combined the points instead of comparing them."
      },
      {
       "t": "The $y$-intercept, which is $1$",
       "fb": "The point $(2, 1)$ is not on the $y$-axis.",
       "ok": false,
       "y": "Took a $y$-coordinate as the intercept although $x$ is not $0$."
      }
     ],
     "sol": [
      {
       "p": "Every form of a line needs its slope, and two points give it."
      },
      {
       "f": "[[plot -1 9 -3 16 | grid | fn 3*x-5 | slope 2,1 6,13 | pt 2,1 nw (2, 1) | pt 6,13 nw (6, 13) | tag 3.4,6 nw slope m]]",
       "c": "Let $m$ be the slope. It is the rise over the run."
      },
      {
       "w": "$m = \\dfrac{13 - 1}{6 - 2}$",
       "r": "Divide the change in $y$ by the change in $x$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (2, 1)$, $(x_2, y_2) = (6, 13)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$m = \\dfrac{12}{4} = 3$",
       "r": "Work out both differences and divide."
      },
      {
       "k": "Going $4$ to the right with slope $3$ rises $12$, from $1$ up to $13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A slope and an intercept",
     "stem": "A line has slope $\\dfrac34$ and passes through $(0, -2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write its equation in slope-intercept form.",
       "sol": [
        {
         "p": "The point given lies on the $y$-axis, so it supplies $b$ directly."
        },
        {
         "f": "[[plot -3 10 -5 6 | grid | fn 0.75*x-2 | slope 0,-2 4,1 | pt 0,-2 e | pt 4,1 nw]]",
         "c": "Start at $-2$. Go up $3$ for each $4$ across."
        },
        {
         "w": "$y = \\dfrac34x - 2$",
         "r": "Insert the slope and the $y$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac34$, $b = -2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $x = 0$ the equation returns $-2$, the point we were given."
        }
       ],
       "ans": "$y = \\dfrac34x - 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $y$ on this line when $x = 8$.",
       "sol": [
        {
         "p": "The equation is known, so the $x$-value only has to be put into it."
        },
        {
         "f": "[[plot -3 10 -5 6 | grid | fn 0.75*x-2 | guide 8,0 8,4 | guide 0,4 8,4 | pt 8,4 nw (8, ?)]]",
         "c": ""
        },
        {
         "w": "$y = \\dfrac34(8) - 2$",
         "r": "Replace $x$ with $8$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$x = 8$ lies somewhere on this line"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$y = 6 - 2 = 4$",
         "r": "Multiply first, then subtract.",
         "m": "A1"
        },
        {
         "k": "From $(0, -2)$, going $8$ right at slope $\\tfrac34$ rises $6$ and reaches $4$."
        }
       ],
       "ans": "$y = 4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Through two points",
     "stem": "A line passes through $(-2, 9)$ and $(4, -3)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write an equation of the line in point-slope form.",
       "sol": [
        {
         "p": "Two points are given and no slope, so find the slope and then use either point."
        },
        {
         "f": "[[plot -5 7 -5 12 | grid | fn -2*x+5 | slope -2,9 4,-3 | pt -2,9 ne | pt 4,-3 ne | tag 0.6,4.2 ne slope m]]",
         "c": "Let $m$ be the slope. The line goes down $12$ while it goes across $6$."
        },
        {
         "w": "$m = \\dfrac{-3 - 9}{4 - (-2)}$",
         "r": "Substitute both points into the slope formula.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(x_1, y_1) = (-2, 9)$, $(x_2, y_2) = (4, -3)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$m = \\dfrac{-12}{6} = -2$",
         "r": "Divide the change in $y$ by the change in $x$.",
         "m": "A1"
        },
        {
         "w": "$y - 9 = -2(x + 2)$",
         "r": "Use the point $(-2, 9)$ with this slope.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -2$, $x_1 = -2$, $y_1 = 9$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "n": "$y + 3 = -2(x - 4)$, which uses the other point, is also correct."
        },
        {
         "k": "The other point fits: $-2(4 + 2) = -12$, and $-3 - 9 = -12$."
        }
       ],
       "ans": "$y - 9 = -2(x + 2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation in slope-intercept form.",
       "sol": [
        {
         "p": "Slope-intercept form has $y$ alone, so open the bracket and move the $9$."
        },
        {
         "w": "$y - 9 = -2x - 4$",
         "r": "Multiply both terms in the bracket by $-2$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies $x$ and $2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = -2x + 5$",
         "r": "Add $9$ to both sides.",
         "m": "A1"
        },
        {
         "k": "At $x = 4$ this gives $-8 + 5 = -3$, which matches the second point."
        }
       ],
       "ans": "$y = -2x + 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A burning candle",
     "stem": "A candle burns at a constant rate. Its height is $18$ cm after $2$ hours and $12$ cm after $6$ hours.\n\n[[plot -1 16 -2 24 | seg 2,18 6,12 cc | pt 2,18 ne (2, 18) | pt 6,12 ne (6, 12) | xl t (h) | yl h (cm) | step 2 4]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the height $h$ in centimeters as a function of the time $t$ in hours.",
       "sol": [
        {
         "p": "A constant burning rate means a straight line, and the two measurements are two points on it."
        },
        {
         "f": "[[plot -1 16 -2 24 | fn -1.5*x+21 ; 0 14 | slope 2,18 6,12 | pt 2,18 ne | pt 6,12 ne | xl t (h) | yl h (cm) | step 2 4]]",
         "c": "The candle loses $6$ cm in $4$ hours."
        },
        {
         "w": "Slope $= \\dfrac{12 - 18}{6 - 2} = -1.5$",
         "r": "Find the change in height for each hour.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points are $(2, 18)$ and $(6, 12)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$h - 18 = -1.5(t - 2)$",
         "r": "Use the first measurement and the slope.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -1.5$, $t_1 = 2$, $h_1 = 18$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$h = -1.5t + 21$",
         "r": "Expand and add $18$.",
         "m": "A1"
        },
        {
         "k": "At $t = 6$ the function gives $-9 + 21 = 12$ cm, the second measurement."
        }
       ],
       "ans": "$h = -1.5t + 21$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain what the numbers $-1.5$ and $21$ mean here.",
       "sol": [
        {
         "p": "Read the slope as a change for each hour and the constant as the value at time $0$."
        },
        {
         "w": "$-1.5$: the candle loses $1.5$ cm of height each hour",
         "r": "Interpret the slope with its unit.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -1.5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$21$: the candle was $21$ cm tall when it was lit",
         "r": "Interpret the value at $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the height axis $t = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "k": "Two hours of burning takes $3$ cm from $21$ cm, leaving the measured $18$ cm."
        }
       ],
       "ans": "The candle started at $21$ cm and shortens by $1.5$ cm each hour."
      },
      {
       "label": "c",
       "marks": 2,
       "text": "After how many hours will the candle burn out?",
       "sol": [
        {
         "p": "A burnt-out candle has no height left, so set the height to zero."
        },
        {
         "w": "$0 = -1.5t + 21$",
         "r": "Put $h = 0$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the time axis $h = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$t = \\dfrac{21}{1.5} = 14$",
         "r": "Add $1.5t$ to both sides and divide by $1.5$.",
         "m": "A1"
        },
        {
         "k": "Fourteen hours at $1.5$ cm each uses exactly $21$ cm."
        }
       ],
       "ans": "$14$ hours"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Standard form and converting between forms",
   "skills": "3.03, 3.04",
   "topic": "Linear forms",
   "uses": [
    1
   ],
   "goal": "Move between slope-intercept, point-slope and standard form, and use each one where it helps.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which equation is in standard form $Ax + By = C$ with integers and $A > 0$?",
     "opts": [
      {
       "t": "$3x - 4y - 8 = 0$",
       "fb": "Standard form keeps the constant alone on the right.",
       "ok": false,
       "y": "Left the constant on the same side as the variables."
      },
      {
       "t": "$y = \\dfrac34x - 2$",
       "fb": "This has $y$ alone, which is slope-intercept form.",
       "ok": false,
       "y": "Picked slope-intercept form."
      },
      {
       "t": "$-3x + 4y = -8$",
       "fb": "The question asks for $A > 0$.",
       "ok": false,
       "y": "Ignored the condition on the sign of $A$."
      },
      {
       "t": "$3x - 4y = 8$",
       "fb": "Both variables are on the left, the numbers are integers and $A = 3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Test each choice against every condition: the layout, the integers and the sign of $A$."
      },
      {
       "w": "$3x - 4y = 8$",
       "r": "Compare with $Ax + By = C$.",
       "rules": [
        [
         "Standard form of a line",
         "$Ax + By = C$",
         "$A = 3$, $B = -4$, $C = 8$"
        ]
       ],
       "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
      },
      {
       "k": "Solving it for $y$ gives $y = \\tfrac34x - 2$, so it is a line."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Where does the line $4x + 5y = 20$ cross the $x$-axis?",
     "opts": [
      {
       "t": "$(4, 0)$",
       "fb": "Setting $x = 0$ gives $y = 4$, which is the other intercept.",
       "ok": false,
       "y": "Gave the $y$-intercept's number on the wrong axis."
      },
      {
       "t": "$(5, 0)$",
       "fb": "On the $x$-axis $y = 0$, so $4x = 20$.",
       "ok": true
      },
      {
       "t": "$(0, 4)$",
       "fb": "This point is on the $y$-axis.",
       "ok": false,
       "y": "Found where the line crosses the other axis."
      },
      {
       "t": "$(20, 0)$",
       "fb": "The $4$ in front of $x$ still has to be divided out.",
       "ok": false,
       "y": "Read the constant as the intercept."
      }
     ],
     "sol": [
      {
       "p": "Every point of the $x$-axis has $y = 0$, which removes one term at once."
      },
      {
       "f": "[[plot -2 8 -2 6 | grid | fn -0.8*x+4 | pt 5,0 ne (?, 0) | pt 0,4 ne (0, 4)]]",
       "c": "On the $x$-axis every point has $y = 0$."
      },
      {
       "w": "$4x + 5(0) = 20$",
       "r": "Put $y = 0$.",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $x$-axis $y = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$x = 5$",
       "r": "Divide both sides by $4$."
      },
      {
       "k": "The point fits the line: $4 \\times 5 + 5 \\times 0 = 20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is $y = -\\dfrac23x + 5$ written in standard form?",
     "opts": [
      {
       "t": "$-2x + 3y = 15$",
       "fb": "A term that crosses the equals sign changes its sign.",
       "ok": false,
       "y": "Moved the $x$-term without changing its sign."
      },
      {
       "t": "$2x + 3y = 5$",
       "fb": "The constant must be multiplied by $3$ too.",
       "ok": false,
       "y": "Multiplied only the terms that had the fraction."
      },
      {
       "t": "$2x + 3y = 15$",
       "fb": "Multiplying every term by $3$ and moving the $x$-term gives this.",
       "ok": true
      },
      {
       "t": "$2x - 3y = 15$",
       "fb": "Moving only the $x$-term leaves $+3y$.",
       "ok": false,
       "y": "Changed the sign of the $y$-term while moving the $x$-term."
      }
     ],
     "sol": [
      {
       "p": "Clear the fraction first, then bring both variables to one side."
      },
      {
       "w": "$3y = -2x + 15$",
       "r": "Multiply every term by $3$.",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "the multiplier is $3$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$2x + 3y = 15$",
       "r": "Add $2x$ to both sides.",
       "rules": [
        [
         "Standard form of a line",
         "$Ax + By = C$",
         "$A = 2$, $B = 3$, $C = 15$"
        ]
       ],
       "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
      },
      {
       "k": "Both forms give $y = 3$ when $x = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Clear the fraction",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $y = \\dfrac52x - 4$ in standard form with integer coefficients.",
       "sol": [
        {
         "p": "The fraction has to go before the terms are rearranged."
        },
        {
         "w": "$2y = 5x - 8$",
         "r": "Multiply every term by $2$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "the multiplier is $2$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$5x - 2y = 8$",
         "r": "Subtract $2y$ from both sides and add $8$.",
         "m": "A1",
         "rules": [
          [
           "Standard form of a line",
           "$Ax + By = C$",
           "$A = 5$, $B = -2$, $C = 8$"
          ]
         ],
         "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
        },
        {
         "k": "The point $(2, 1)$ satisfies both the first equation and the last one."
        }
       ],
       "ans": "$5x - 2y = 8$"
      }
     ],
     "marks": 2
    },
    {
     "id": "u3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From standard form",
     "stem": "A line has equation $3x - 6y = 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write it in slope-intercept form and state its slope.",
       "sol": [
        {
         "p": "Slope can be read only when $y$ stands alone."
        },
        {
         "w": "$-6y = -3x + 12$",
         "r": "Subtract $3x$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "the same term leaves each side equal"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$y = \\dfrac12x - 2$, slope $\\dfrac12$",
         "r": "Divide every term by $-6$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac12$, $b = -2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "When $x = 6$, the new form gives $y = 1$, and $18 - 6 = 12$."
        }
       ],
       "ans": "$y = \\dfrac12x - 2$, with slope $\\dfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find both intercepts.",
       "sol": [
        {
         "p": "Each intercept has one coordinate equal to zero."
        },
        {
         "w": "$y = 0$: $\\; 3x = 12$, so $x = 4$",
         "r": "Find where the line meets the $x$-axis.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "$y = 0$ on the $x$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 0$: $\\; -6y = 12$, so $y = -2$",
         "r": "Find where the line meets the $y$-axis.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "$x = 0$ on the $y$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "f": "[[plot -2 7 -4 3 | line 0.5,-2 | pt 4,0 nw (4, 0) | pt 0,-2 se (0, −2)]]",
         "c": ""
        },
        {
         "k": "The slope between the two intercepts is $\\tfrac{2}{4}$, the slope from part (a)."
        }
       ],
       "ans": "$(4, 0)$ and $(0, -2)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A smoothie stall",
     "stem": "A market stall sells large smoothies for $\\$6$ and small smoothies for $\\$4$. One day the sales come to $\\$480$. Let $x$ be the number of large smoothies and $y$ the number of small smoothies.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write an equation in standard form.",
       "sol": [
        {
         "p": "Money from each size is price times number, and the two amounts make the total."
        },
        {
         "w": "$6x + 4y = 480$",
         "r": "Add the two amounts of money.",
         "m": "A1",
         "rules": [
          [
           "Revenue",
           "revenue $=$ price $\\times$ number sold",
           "$6$ dollars for each of $x$ large and $4$ for each of $y$ small"
          ]
         ],
         "y": "Every item sold brings in the price once."
        },
        {
         "k": "With no small ones, $80$ large smoothies would bring in the whole $\\$480$."
        }
       ],
       "ans": "$6x + 4y = 480$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $y$ in terms of $x$ and interpret the slope.",
       "sol": [
        {
         "p": "Solve the equation for $y$, then read what happens when $x$ goes up by one."
        },
        {
         "w": "$4y = 480 - 6x$",
         "r": "Subtract $6x$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "$-6x$ is added to each side"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "f": "[[plot 0 90 0 135 | fn -1.5*x+120 ; 0 80 | slope 20,90 40,60 | pt 20,90 ne | pt 40,60 ne | xl large x | yl small y]]",
         "c": "$20$ more large smoothies mean $30$ fewer small ones."
        },
        {
         "w": "$y = 120 - 1.5x$",
         "r": "Divide every term by $4$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -1.5$, $b = 120$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "Each extra large smoothie means $1.5$ fewer small ones for the same total",
         "r": "Say what the slope does in this setting.",
         "m": "R1"
        },
        {
         "k": "Two large smoothies cost $\\$12$, the same as three small ones."
        }
       ],
       "ans": "$y = 120 - 1.5x$: two more large ones replace three small ones."
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many small smoothies were sold if $50$ large ones were sold?",
       "sol": [
        {
         "p": "One of the two unknowns is now given, so the equation gives the other."
        },
        {
         "w": "$y = 120 - 1.5(50)$",
         "r": "Substitute $x = 50$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "the point with $x = 50$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$y = 45$",
         "r": "Work out $120 - 75$.",
         "m": "A1"
        },
        {
         "k": "Fifty large ones bring $\\$300$ and $45$ small ones bring $\\$180$, which makes $\\$480$."
        }
       ],
       "ans": "$45$ small smoothies"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Parallel and perpendicular lines",
   "skills": "3.05",
   "topic": "Linear forms",
   "uses": [
    1
   ],
   "goal": "Use slopes to find and recognise parallel and perpendicular lines.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line has slope $\\dfrac25$. What is the slope of a line perpendicular to it?",
     "opts": [
      {
       "t": "$-\\dfrac52$",
       "fb": "Flip the fraction and change its sign.",
       "ok": true
      },
      {
       "t": "$\\dfrac52$",
       "fb": "The product of perpendicular slopes is negative.",
       "ok": false,
       "y": "Flipped the fraction and kept the sign."
      },
      {
       "t": "$-\\dfrac25$",
       "fb": "The fraction must be flipped as well.",
       "ok": false,
       "y": "Changed the sign only."
      },
      {
       "t": "$\\dfrac25$",
       "fb": "Equal slopes give parallel lines.",
       "ok": false,
       "y": "Used the rule for parallel lines."
      }
     ],
     "sol": [
      {
       "p": "Perpendicular slopes multiply to $-1$, so look for the partner of $\\tfrac25$."
      },
      {
       "f": "[[plot -7 7 -6 6 | grid | fn 0.4*x | fd -2.5*x | guide 0,0 5,0 | guide 5,0 5,2 | guide 0,0 0,5 | guide 0,5 -2,5 | tag 2.6,0 s 5 | tag 5,1 e 2 | tag 0,2.6 e 5 | tag -1,5 n 2]]",
       "c": "Turning the triangle by $90^\\circ$ swaps rise and run and changes one sign."
      },
      {
       "w": "$\\dfrac25 \\times \\left(-\\dfrac52\\right) = -1$",
       "r": "Test the flipped and negated fraction.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac25$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "A rise of $2$ over $5$ turns into a fall of $5$ over $2$ after a quarter turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How are the lines $y = 4x - 1$ and $8x - 2y = 10$ related?",
     "opts": [
      {
       "t": "They cross once but not at a right angle",
       "fb": "Lines with equal slopes never cross.",
       "ok": false,
       "y": "Read the $8$ as the slope of the second line."
      },
      {
       "t": "They are perpendicular",
       "fb": "Perpendicular slopes multiply to $-1$.",
       "ok": false,
       "y": "Read equal slopes as a right angle."
      },
      {
       "t": "They are parallel",
       "fb": "Both slopes are $4$ and the $y$-intercepts differ.",
       "ok": true
      },
      {
       "t": "They are the same line",
       "fb": "Compare the $y$-intercepts too.",
       "ok": false,
       "y": "Compared the slopes and not the intercepts."
      }
     ],
     "sol": [
      {
       "p": "The second equation hides its slope, so put it in the same form as the first."
      },
      {
       "w": "$-2y = -8x + 10$",
       "r": "Subtract $8x$ from both sides."
      },
      {
       "w": "$y = 4x - 5$",
       "r": "Divide every term by $-2$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 4$, $b = -5$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "Same slope $4$, intercepts $-1$ and $-5$",
       "r": "Compare the two lines.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = m_2 = 4$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "f": "[[plot -3 4 -9 7 | grid | fn 4*x-1 | fd 4*x-5]]",
       "c": "The lines are parallel."
      },
      {
       "k": "At $x = 0$ the lines are $4$ units apart, and at $x = 1$ they still are."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which line passes through $(5, -1)$ and is parallel to the line $x = 3$?",
     "opts": [
      {
       "t": "$x = -1$",
       "fb": "A vertical line keeps the $x$-coordinate of its points.",
       "ok": false,
       "y": "Used the $y$-coordinate of the point."
      },
      {
       "t": "$x = 5$",
       "fb": "A line parallel to a vertical line is vertical.",
       "ok": true
      },
      {
       "t": "$y = -1$",
       "fb": "That line is horizontal, so it crosses $x = 3$.",
       "ok": false,
       "y": "Drew the perpendicular line through the point."
      },
      {
       "t": "$y = 3x - 16$",
       "fb": "The $3$ in $x = 3$ is not a slope.",
       "ok": false,
       "y": "Treated $x = 3$ as if its slope were $3$."
      }
     ],
     "sol": [
      {
       "p": "$x = 3$ is vertical and has no slope, so think about its direction, not a formula."
      },
      {
       "f": "[[plot -1 8 -4 4 | vl 3 | vd 5 | pt 5,-1 ne (5, −1)]]",
       "c": ""
      },
      {
       "w": "$x = 5$",
       "r": "Keep the $x$-coordinate of the point for every height.",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "the line is $x = c$ with $c = 5$"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "Both lines stay $2$ units apart at every height."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A parallel line",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the equation of the line through $(2, 5)$ that is parallel to $y = -3x + 2$.",
       "sol": [
        {
         "p": "Parallel means the slope is already known; only the intercept is missing."
        },
        {
         "f": "[[plot -4 6 -6 14 | grid | fd -3*x+2 | fn -3*x+11 | pt 2,5 ne (2, 5)]]",
         "c": "The new line goes through $(2, 5)$ and has the same slope as the dashed line."
        },
        {
         "w": "$y - 5 = -3(x - 2)$",
         "r": "Use the point with the same slope.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$m_1 = m_2 = -3$"
          ],
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$x_1 = 2$, $y_1 = 5$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart.\nThe slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y = -3x + 11$",
         "r": "Expand and add $5$.",
         "m": "A1"
        },
        {
         "k": "The new line gives $-6 + 11 = 5$ at $x = 2$, and it has a different intercept from the old one."
        }
       ],
       "ans": "$y = -3x + 11$"
      }
     ],
     "marks": 2
    },
    {
     "id": "u3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A perpendicular line",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the equation of the line through $(10, 1)$ that is perpendicular to $5x + 2y = 6$.",
       "sol": [
        {
         "p": "First uncover the slope of the given line, then turn it into the perpendicular slope."
        },
        {
         "w": "$y = -\\dfrac52x + 3$, so the slope is $-\\dfrac52$",
         "r": "Solve the given equation for $y$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\tfrac52$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot -4 13 -7 8 | grid | fd -2.5*x+3 | fn 0.4*x-3 | pt 10,1 nw (10, 1)]]",
         "c": "The new line goes through $(10, 1)$ and meets the dashed line at a right angle."
        },
        {
         "w": "Perpendicular slope $\\dfrac25$",
         "r": "Flip the fraction and change its sign.",
         "m": "A1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = -\\tfrac52$, $m_2 = \\tfrac25$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$y - 1 = \\dfrac25(x - 10)$, so $y = \\dfrac25x - 3$",
         "r": "Use the point $(10, 1)$.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = \\tfrac25$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "k": "The new line passes through $(10, 1)$ because $\\tfrac25(10) - 3 = 1$."
        }
       ],
       "ans": "$y = \\dfrac25x - 3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rectangle on a grid",
     "stem": "The points $A(-1, 2)$, $B(3, 4)$ and $C(5, 0)$ are three corners of a quadrilateral.\n\n[[plot -3 7 -4 6 | grid | seg -1,2 3,4 cc | seg 3,4 5,0 cc | pt -1,2 nw A | pt 3,4 ne B | pt 5,0 se C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that the angle at $B$ is a right angle.",
       "sol": [
        {
         "p": "Two sides are at right angles exactly when their slopes multiply to $-1$."
        },
        {
         "f": "[[plot -3 7 -4 6 | grid | seg -1,2 3,4 cc | seg 3,4 5,0 cc | slope -1,2 3,4 | slope 3,4 5,0 | pt -1,2 nw A | pt 3,4 n B | pt 5,0 se C]]",
         "c": ""
        },
        {
         "w": "Slope of $AB = \\dfrac{4 - 2}{3 - (-1)} = \\dfrac12$",
         "r": "Find the slope of side $AB$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "from $A(-1, 2)$ to $B(3, 4)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Slope of $BC = \\dfrac{0 - 4}{5 - 3} = -2$",
         "r": "Find the slope of side $BC$.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "from $B(3, 4)$ to $C(5, 0)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$\\dfrac12 \\times (-2) = -1$, so $AB \\perp BC$",
         "r": "Multiply the slopes and conclude.",
         "m": "R1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = \\tfrac12$, $m_2 = -2$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "k": "By distances, $AB^2 + BC^2 = 20 + 20 = 40$, which equals $AC^2$."
        }
       ],
       "ans": "$m_{AB} \\times m_{BC} = -1$, so the angle is $90^\\circ$."
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the point $D$ that makes $ABCD$ a rectangle.",
       "sol": [
        {
         "p": "In a rectangle $AD$ matches $BC$, so repeat the move from $B$ to $C$ starting at $A$."
        },
        {
         "f": "[[plot -3 7 -4 6 | grid | seg -1,2 3,4 cc | seg 3,4 5,0 cc | seg 5,0 1,-2 cc | seg 1,-2 -1,2 cc | slope 3,4 5,0 | slope -1,2 1,-2 | pt -1,2 nw A | pt 3,4 n B | pt 5,0 se C | pt 1,-2 s D]]",
         "c": "The move from $A$ to $D$ is the same as the move from $B$ to $C$."
        },
        {
         "w": "From $B$ to $C$: $2$ right and $4$ down",
         "r": "Read the move along side $BC$.",
         "m": "M1",
         "rules": [
          [
           "Parallelogram test",
           "if both pairs of opposite sides are parallel, the shape is a parallelogram",
           "$AD$ must be parallel to $BC$ and equal to it"
          ]
         ],
         "y": "This is what the word parallelogram means: a four-sided shape whose opposite sides run the same way."
        },
        {
         "w": "$D = (-1 + 2, \\; 2 - 4) = (1, -2)$",
         "r": "Apply the same move to $A$.",
         "m": "A1"
        },
        {
         "k": "The diagonals $AC$ and $BD$ share the midpoint $(2, 1)$."
        }
       ],
       "ans": "$D(1, -2)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the equation of the line $CD$.",
       "sol": [
        {
         "p": "$CD$ is opposite $AB$, so it borrows the slope of $AB$."
        },
        {
         "w": "$y - 0 = \\dfrac12(x - 5)$",
         "r": "Use the slope of $AB$ through $C(5, 0)$.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$m_{CD} = m_{AB} = \\tfrac12$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$y = \\dfrac12x - \\dfrac52$",
         "r": "Expand the bracket.",
         "m": "A1"
        },
        {
         "k": "The point $D(1, -2)$ fits, since $\\tfrac12 - \\tfrac52 = -2$."
        }
       ],
       "ans": "$y = \\dfrac12x - \\dfrac52$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Solving linear systems",
   "skills": "3.06, 3.07, 3.08",
   "topic": "Linear modeling and systems",
   "uses": [
    1,
    2
   ],
   "goal": "Solve two linear equations together by graphing, substitution and elimination.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which system has no solution?",
     "opts": [
      {
       "t": "$y = x$ and $y = 4$",
       "fb": "These meet at $(4, 4)$.",
       "ok": false,
       "y": "Thought a horizontal line cannot be part of a solution."
      },
      {
       "t": "$y = 2x + 3$ and $y = 2x - 1$",
       "fb": "The lines are parallel and never meet.",
       "ok": true
      },
      {
       "t": "$y = 2x + 3$ and $2y = 4x + 6$",
       "fb": "These are the same line, with infinitely many solutions.",
       "ok": false,
       "y": "Confused one line written twice with two parallel lines."
      },
      {
       "t": "$y = 2x + 3$ and $y = -2x + 3$",
       "fb": "These lines meet at $(0, 3)$.",
       "ok": false,
       "y": "Matched the intercepts, which gives a meeting point."
      }
     ],
     "sol": [
      {
       "p": "No solution means no meeting point, so look for equal slopes with different intercepts."
      },
      {
       "f": "[[plot -4 4 -4 8 | line 2,3 | dash 2,-1]]",
       "c": "The two lines keep the same distance apart."
      },
      {
       "w": "Slopes $2$ and $2$, intercepts $3$ and $-1$",
       "r": "Compare the two equations of the first choice.",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "$m_1 = m_2 = 2$"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "Setting $2x + 3 = 2x - 1$ leads to $3 = -1$, which is false."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which first step solves $x = 3y - 4$ and $2x + 5y = 14$ most directly?",
     "opts": [
      {
       "t": "Graph both lines by hand",
       "fb": "A graph only gives an approximate point unless it is exact.",
       "ok": false,
       "y": "Chose the least precise method when an exact one is ready."
      },
      {
       "t": "Replace $y$ in the first equation with $14$",
       "fb": "The $14$ is not the value of $y$.",
       "ok": false,
       "y": "Took a constant for the value of a variable."
      },
      {
       "t": "Add the two equations as they stand",
       "fb": "Neither variable would cancel.",
       "ok": false,
       "y": "Added equations without matching coefficients."
      },
      {
       "t": "Replace $x$ in the second equation with $3y - 4$",
       "fb": "One variable disappears at once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "One equation already says what $x$ equals, so use that."
      },
      {
       "w": "$2(3y - 4) + 5y = 14$",
       "r": "Put the expression for $x$ into the other equation.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 3y - 4$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$11y = 22$, so $y = 2$ and $x = 2$",
       "r": "Collect terms and back-substitute."
      },
      {
       "f": "[[plot -2 6 -2 6 | grid | fn 0.333333*x+1.33333 | fd -0.4*x+2.8 | pt 2,2 e (2, 2)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The pair $(2, 2)$ gives $4 + 10 = 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The equations $3x + 2y = 11$ and $x - 2y = 1$ are added. What results?",
     "opts": [
      {
       "t": "$4x = 12$",
       "fb": "The $y$-terms cancel and both sides are added.",
       "ok": true
      },
      {
       "t": "$4x + 4y = 12$",
       "fb": "$2y + (-2y)$ is zero.",
       "ok": false,
       "y": "Added the sizes of the $y$-terms without their signs."
      },
      {
       "t": "$4x = 10$",
       "fb": "The right sides are added too.",
       "ok": false,
       "y": "Subtracted the constants while adding the left sides."
      },
      {
       "t": "$2x = 12$",
       "fb": "$3x + x$ is $4x$.",
       "ok": false,
       "y": "Subtracted the $x$-terms."
      }
     ],
     "sol": [
      {
       "p": "Opposite coefficients of $y$ make that variable vanish when the equations are added."
      },
      {
       "w": "$(3x + x) + (2y - 2y) = 11 + 1$",
       "r": "Add left to left and right to right.",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$p = 3x + 2y$, $r = x - 2y$"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$4x = 12$",
       "r": "Combine like terms."
      },
      {
       "f": "[[plot -2 7 -3 5 | grid | fn -1.5*x+5.5 | fd 0.5*x-0.5 | pt 3,1 e (3, 1)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The solution $x = 3$, $y = 1$ fits both equations."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For which values of $a$ and $c$ do $y = ax + 3$ and $2y = 8x + c$ have infinitely many solutions?",
     "opts": [
      {
       "t": "$a = 4$ and $c = 5$",
       "fb": "Compare where each line crosses the $y$-axis.",
       "ok": false,
       "y": "Matched only the slopes, which gives parallel lines."
      },
      {
       "t": "$a = 8$ and $c = 6$",
       "fb": "The slope of the second line is not $8$.",
       "ok": false,
       "y": "Read the slope before dividing by $2$."
      },
      {
       "t": "$a = 4$ and $c = 6$",
       "fb": "Both equations then describe the same line.",
       "ok": true
      },
      {
       "t": "$a = 4$ and $c = 3$",
       "fb": "Divide the second equation by $2$ before comparing.",
       "ok": false,
       "y": "Compared the constants before making $y$ alone."
      }
     ],
     "sol": [
      {
       "p": "Infinitely many solutions means one line written twice, so write both as $y = mx + b$ and match both numbers."
      },
      {
       "w": "$y = 4x + \\dfrac{c}{2}$",
       "r": "Divide the second equation by $2$."
      },
      {
       "w": "$a = 4$ and $\\dfrac{c}{2} = 3$, so $c = 6$",
       "r": "Match the slopes and the intercepts.",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "the same slope $4$ and the same intercept $3$"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "f": "[[plot -3 4 -6 12 | grid | fn 4*x+3 | pt 0,3 e (0, 3)]]",
       "c": "Both equations draw this one line."
      },
      {
       "k": "With $c = 6$, halving $2y = 8x + 6$ gives $y = 4x + 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve by graphing",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $y = x - 1$ and $y = -2x + 8$ by graphing.",
       "sol": [
        {
         "p": "Each equation is a line, and the solution is the point that lies on both."
        },
        {
         "w": "[[plot -1 6 -3 9 | line 1,-1 | line -2,8]]",
         "r": "Draw each line from its intercept and slope.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "intercepts $-1$ and $8$, slopes $1$ and $-2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "The lines meet at $(3, 2)$",
         "r": "Read the point of intersection.",
         "m": "A1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "the point is on both lines"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$2 = 3 - 1$ and $2 = -2(3) + 8$",
         "r": "Confirm the point in both equations.",
         "m": "A1"
        },
        {
         "k": "Setting $x - 1 = -2x + 8$ gives $x = 3$ without any graph."
        }
       ],
       "ans": "$(3, 2)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve by substitution",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x + 2y = 1$ and $3x - y = 17$ by substitution.",
       "sol": [
        {
         "p": "In the first equation $x$ has coefficient $1$, so it is easy to isolate."
        },
        {
         "w": "$x = 1 - 2y$",
         "r": "Make $x$ the subject of the first equation.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $2y$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$3(1 - 2y) - y = 17$, so $y = -2$",
         "r": "Substitute into the second equation and solve.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 1 - 2y$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$x = 1 - 2(-2) = 5$",
         "r": "Return to the expression for $x$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 9 -6 4 | grid | fn -0.5*x+0.5 | fd 3*x-17 | pt 5,-2 e (5, −2)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "The second equation gives $15 - (-2) = 17$."
        }
       ],
       "ans": "$x = 5$, $y = -2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve by elimination",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $4x + 3y = 5$ and $6x - 5y = 36$ by elimination.",
       "sol": [
        {
         "p": "No coefficient is $1$, so scale both equations until one variable has matching coefficients."
        },
        {
         "w": "$12x + 9y = 15$ and $12x - 10y = 72$",
         "r": "Multiply the first by $3$ and the second by $2$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "the multipliers are $3$ and $2$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$19y = -57$, so $y = -3$",
         "r": "Subtract the second new equation from the first.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "subtracting adds the opposite"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$4x + 3(-3) = 5$",
         "r": "Put $y = -3$ into the first original equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y = -3$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$x = 3.5$",
         "r": "Add $9$ and divide by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 8 -7 4 | grid | fn -1.33333*x+1.66667 | fd 1.2*x-7.2 | pt 3.5,-3 e (3.5, −3)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "In the untouched second equation, $21 + 15 = 36$."
        }
       ],
       "ans": "$x = 3.5$, $y = -3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $k$ for which $4x + 3y = 5$ and $8x + ky = 9$ have no solution.",
       "sol": [
        {
         "p": "No solution means parallel lines, so the slopes must match while the intercepts differ."
        },
        {
         "w": "$-\\dfrac43 = -\\dfrac8k$",
         "r": "Set the two slopes equal.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "the slopes are $-\\tfrac43$ and $-\\tfrac8k$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$k = 6$",
         "r": "Cross multiply: $4k = 24$.",
         "m": "A1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 4$, $b = 3$, $c = 8$, $d = k$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "f": "[[plot -4 7 -6 7 | grid | fn -4*x/3+5/3 | fd -4*x/3+1.5]]",
         "c": "With this $k$ the lines are parallel and very close together, so they never meet."
        },
        {
         "k": "With $k = 6$ the left side doubles exactly, but $9$ is not twice $5$."
        }
       ],
       "ans": "$k = 6$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Modeling with systems and inequalities",
   "skills": "3.09, 3.10",
   "topic": "Linear modeling and systems",
   "uses": [
    4,
    "u1.7"
   ],
   "goal": "Turn a story into equations or an inequality, solve it, and say what the answer means.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A jar holds $30$ coins, all $5$-baht or $10$-baht coins, worth $210$ baht. Let $f$ be the number of $5$-baht coins and $t$ the number of $10$-baht coins. Which system fits?",
     "opts": [
      {
       "t": "$5f + t = 30$ and $f + 10t = 210$",
       "fb": "Each equation should count only one kind of thing.",
       "ok": false,
       "y": "Mixed counting and value inside one equation."
      },
      {
       "t": "$f + t = 30$ and $15ft = 210$",
       "fb": "The values add; they do not multiply.",
       "ok": false,
       "y": "Multiplied the two unknowns."
      },
      {
       "t": "$f + t = 30$ and $5f + 10t = 210$",
       "fb": "One equation counts coins and the other counts money.",
       "ok": true
      },
      {
       "t": "$f + t = 210$ and $5f + 10t = 30$",
       "fb": "The number of coins is $30$.",
       "ok": false,
       "y": "Exchanged the two totals."
      }
     ],
     "sol": [
      {
       "p": "There are two facts, how many coins and how much money, so write one equation for each."
      },
      {
       "w": "$f + t = 30$",
       "r": "Count the coins."
      },
      {
       "w": "$5f + 10t = 210$",
       "r": "Count the money, coin value times number.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "both facts must hold for the same $f$ and $t$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "Eighteen $5$-baht and twelve $10$-baht coins make $30$ coins and $210$ baht."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A club has $\\$150$. Printing shirts costs a $\\$30$ set-up fee plus $\\$12$ for each shirt. Which inequality gives the possible numbers $n$ of shirts?",
     "opts": [
      {
       "t": "$12 + 30n \\le 150$",
       "fb": "The fee is paid once; the price is paid for each shirt.",
       "ok": false,
       "y": "Attached the number of shirts to the one-time fee."
      },
      {
       "t": "$30 + 12n \\le 150$",
       "fb": "The total cost may equal the money but not pass it.",
       "ok": true
      },
      {
       "t": "$30 + 12n \\ge 150$",
       "fb": "The club cannot spend more than it has.",
       "ok": false,
       "y": "Turned the inequality the wrong way."
      },
      {
       "t": "$42n \\le 150$",
       "fb": "The fee does not repeat with every shirt.",
       "ok": false,
       "y": "Added the fee to the price of each shirt."
      }
     ],
     "sol": [
      {
       "p": "Separate what is paid once from what is paid for each shirt, then compare the total with the money."
      },
      {
       "w": "Cost $= 30 + 12n$",
       "r": "Write the total cost."
      },
      {
       "w": "$30 + 12n \\le 150$",
       "r": "The cost can be at most $\\$150$.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at most: $\\le$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "Ten shirts cost exactly $\\$150$, which is still allowed."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Gym A charges $\\$40$ to join and $\\$3$ a visit. Gym B charges $\\$10$ to join and $\\$8$ a visit. Solving the two cost equations gives $6$ visits. What does this mean?",
     "opts": [
      {
       "t": "A member can visit at most $6$ times",
       "fb": "Nothing limits the visits.",
       "ok": false,
       "y": "Read the solution as a limit."
      },
      {
       "t": "Gym A is cheaper for any number of visits up to $6$",
       "fb": "Compare the costs at $1$ visit.",
       "ok": false,
       "y": "Thought the lower joining fee does not matter at first."
      },
      {
       "t": "At $6$ visits both gyms cost the same",
       "fb": "The solution is the point where the two costs are equal.",
       "ok": true
      },
      {
       "t": "Each gym costs $\\$6$",
       "fb": "The $6$ counts visits, not dollars.",
       "ok": false,
       "y": "Read the number of visits as a price."
      }
     ],
     "sol": [
      {
       "p": "A solution of two cost equations is where they give one value, so test what each gym costs there."
      },
      {
       "f": "[[plot 0 12 0 100 | fn 3*x+40 | fd 8*x+10 | guide 6,0 6,58 | pt 6,58 se (6, ?) | tag 10.5,71 s A | tag 10,90 w B | xl visits | yl cost (dollars)]]",
       "c": "The two costs are equal where the lines cross."
      },
      {
       "w": "$40 + 3(6) = 58$ and $10 + 8(6) = 58$",
       "r": "Find each cost at $6$ visits.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the same cost for the same number of visits"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "Past that point gym B costs more: at $7$ visits it is $\\$66$ against $\\$61$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sum and difference",
     "stem": "Two numbers have a sum of $47$ and a difference of $11$.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a system of equations for the two numbers.",
       "sol": [
        {
         "p": "Name the larger and smaller numbers, then turn each sentence into an equation."
        },
        {
         "w": "Let $x$ be the larger number and $y$ the smaller",
         "r": "Choose the unknowns.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "one pair must satisfy both sentences"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$x + y = 47$ and $x - y = 11$",
         "r": "Translate the sum and the difference.",
         "m": "A1"
        },
        {
         "k": "Two sentences gave two equations, and the difference is positive because $x$ is larger."
        }
       ],
       "ans": "$x + y = 47$, $x - y = 11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the two numbers.",
       "sol": [
        {
         "p": "The terms in $y$ are opposites, so adding the equations removes them."
        },
        {
         "f": "[[geo auto 300 130 | poly 0,0 4.5,0 4.5,1.2 0,1.2 | name 2.25,0.6 y | part 4.5,0 7.3,0 7.3,1.2 4.5,1.2 | name 5.9,0.6 11 | name -0.51,0.6 x | poly 0,-1.75 4.5,-1.75 4.5,-0.55 0,-0.55 | name 2.25,-1.15 y | name -0.51,-1.15 y]]",
         "c": "The larger number is $11$ more. Together the two bars are $47$."
        },
        {
         "w": "$2x = 58$, so $x = 29$",
         "r": "Add the two equations.",
         "m": "M1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "$47 + 11 = 58$"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$y = 47 - 29 = 18$",
         "r": "Put $x$ back into the sum.",
         "m": "A1"
        },
        {
         "k": "The pair $29$ and $18$ differ by $11$."
        }
       ],
       "ans": "$29$ and $18$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Crates of fruit",
     "stem": "A café buys $40$ crates of fruit for $\\$812$. A crate of mangoes costs $\\$26$ and a crate of bananas costs $\\$14$.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "How many crates of each fruit did the café buy?",
       "sol": [
        {
         "p": "The number of crates and the total price are two separate facts about the same two unknowns."
        },
        {
         "w": "Let $m$ be the number of mango crates and $b$ the number of banana crates: $m + b = 40$ and $26m + 14b = 812$",
         "r": "Write one equation for crates and one for money.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "both equations describe the same order"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$26m + 14(40 - m) = 812$",
         "r": "Replace $b$ with $40 - m$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$b = 40 - m$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$12m + 560 = 812$",
         "r": "Expand and collect the terms in $m$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$14$ multiplies $40$ and $-m$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$m = 21$ and $b = 19$",
         "r": "Subtract $560$, divide by $12$, then find the bananas.",
         "m": "A1"
        },
        {
         "k": "The money adds up: $21 \\times 26 = 546$, $19 \\times 14 = 266$, and $546 + 266 = 812$."
        }
       ],
       "ans": "$21$ crates of mangoes and $19$ of bananas"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A river trip",
     "stem": "A boat travels $48$ km downstream in $2$ hours. The return trip of $48$ km upstream takes $3$ hours. The speed of the boat in still water and the speed of the current are constant.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a system of equations for these two speeds.",
       "sol": [
        {
         "p": "The current adds to the boat's speed one way and takes away from it the other way."
        },
        {
         "f": "[[geo auto 320 130 | name -1.6,0 down | arr 0,0 6,0 | name 3,0.5 b | arr 6,0 7.5,0 | name 6.9,0.5 c | name -1.6,-2 up | arr 0,-2 6,-2 | name 3,-1.5 b | arr 6,-2.6 4.5,-2.6 | name 5.25,-3.2 c]]",
         "c": "Let $b$ be the speed of the boat and $c$ the speed of the current. Going down, the current helps. Going up, it works against the boat."
        },
        {
         "w": "Let $b$ be the boat's speed and $c$ the current's speed, in km/h: $2(b + c) = 48$",
         "r": "Write distance as speed times time, going downstream.",
         "m": "M1",
         "rules": [
          [
           "Speed with a current",
           "with the current the two speeds add; against it the current is subtracted",
           "with the current the speeds add"
          ]
         ],
         "y": "The water carries the boat, helping one way and holding it back the other."
        },
        {
         "w": "$3(b - c) = 48$",
         "r": "Do the same for the trip upstream.",
         "m": "A1",
         "rules": [
          [
           "Speed with a current",
           "with the current the two speeds add; against it the current is subtracted",
           "against the current it is subtracted"
          ]
         ],
         "y": "The water carries the boat, helping one way and holding it back the other."
        },
        {
         "k": "Each equation has the form speed times hours equals kilometers."
        }
       ],
       "ans": "$2(b + c) = 48$ and $3(b - c) = 48$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the speed of the boat in still water and the speed of the current.",
       "sol": [
        {
         "p": "Divide out the times first; then the two equations differ only in the sign of the current."
        },
        {
         "w": "$b + c = 24$ and $b - c = 16$",
         "r": "Divide each equation by its number of hours.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "divide by $2$ and by $3$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$b = 20$ and $c = 4$",
         "r": "Add the equations, then substitute.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "$2b = 40$"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "k": "Downstream $24$ km/h for $2$ h and upstream $16$ km/h for $3$ h both cover $48$ km."
        }
       ],
       "ans": "Boat $20$ km/h, current $4$ km/h"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Another boat is rented for $\\$35$ plus $\\$18$ for each hour. Ann has $\\$125$. Write an inequality for the number of hours $n$ and find the greatest whole number of hours she can rent it.",
       "sol": [
        {
         "p": "The fee is paid once and the hourly price repeats, and the total may not pass the money."
        },
        {
         "w": "$35 + 18n \\le 125$",
         "r": "Compare the total cost with $\\$125$.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "she can spend at most $\\$125$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$18n \\le 90$",
         "r": "Subtract $35$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $-35$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$n \\le 5$, so $5$ hours",
         "r": "Divide both sides by $18$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $18$ keeps the direction"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "Five hours cost exactly $\\$125$, and six would cost $\\$143$."
        }
       ],
       "ans": "$35 + 18n \\le 125$; at most $5$ hours"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Absolute value graphs",
   "skills": "3.11",
   "topic": "Absolute value functions",
   "uses": [
    "u1.5"
   ],
   "goal": "Graph $y = a|x - h| + k$ and read its vertex, direction and intercepts.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the vertex of the graph of $y = 2|x - 4| + 1$?",
     "opts": [
      {
       "t": "$(4, 2)$",
       "fb": "The $2$ stretches the graph; it is not a coordinate of the vertex.",
       "ok": false,
       "y": "Took the stretch factor for the height."
      },
      {
       "t": "$(1, 4)$",
       "fb": "The first coordinate comes from inside the bars.",
       "ok": false,
       "y": "Swapped the two coordinates."
      },
      {
       "t": "$(4, 1)$",
       "fb": "The bars are zero when $x = 4$, and then $y = 1$.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "Set what is inside the bars to zero: $x - 4 = 0$.",
       "ok": false,
       "y": "Read the sign inside the bars as the sign of the coordinate."
      }
     ],
     "sol": [
      {
       "p": "The expression has the shape $a|x - h| + k$, which shows the turning point directly."
      },
      {
       "f": "[[plot -1 9 -1 9 | noxt | noyt | grid | abs 2,4,1 | guide 4,0 4,1 | guide 0,1 4,1 | pt 4,1 se (h, k)]]",
       "c": "Let $h$ and $k$ be the coordinates of the vertex. The bracket is zero at $x = h$, and the height there is $k$."
      },
      {
       "w": "$h = 4$, $k = 1$",
       "r": "Match the expression with the general form.",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$a = 2$, $h = 4$, $k = 1$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "k": "The points at $x = 3$ and $x = 5$ both have height $3$, above $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p6-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which describes the graph of $y = -|x + 3| - 2$?",
     "opts": [
      {
       "t": "It opens downward and its vertex is $(-2, -3)$",
       "fb": "The number outside the bars is the height.",
       "ok": false,
       "y": "Exchanged the two coordinates of the vertex."
      },
      {
       "t": "It opens upward and its vertex is $(-3, -2)$",
       "fb": "A negative coefficient turns the V upside down.",
       "ok": false,
       "y": "Ignored the minus sign in front of the bars."
      },
      {
       "t": "It opens downward and its vertex is $(3, -2)$",
       "fb": "$x + 3 = 0$ when $x = -3$.",
       "ok": false,
       "y": "Kept the sign that is inside the bars."
      },
      {
       "t": "It opens downward and its vertex is $(-3, -2)$",
       "fb": "The minus sign in front turns the V over.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the sign in front for the direction, and the two numbers for the turning point."
      },
      {
       "f": "[[plot -9 4 -8 3 | grid | abs -1,-3,-2 | pt -3,-2 n (−3, −2) | tag -0.4,-3.4 ne a < 0]]",
       "c": "Let $a$ be the number in front of the bars. A negative $a$ turns the V over."
      },
      {
       "w": "$a = -1 < 0$, so it opens downward",
       "r": "Look at the coefficient of the bars.",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = -1$ turns every height over"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "Vertex $(-3, -2)$",
       "r": "Write $x + 3$ as $x - (-3)$.",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$h = -3$, $k = -2$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "k": "At $x = -3$ the value is $-2$, and at $x = 0$ it is $-5$, which is lower."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation gives this graph?\n\n[[plot -5 7 -5 3 | abs 0.5,1,-3 | pt 1,-3 s (1, −3) | pt 3,-2 se (3, −2)]]",
     "opts": [
      {
       "t": "$y = 2|x - 1| - 3$",
       "fb": "A slope of $2$ would rise $4$ from $x = 1$ to $x = 3$.",
       "ok": false,
       "y": "Turned the slope of the arm upside down."
      },
      {
       "t": "$y = \\dfrac12|x + 1| - 3$",
       "fb": "The vertex is at $x = 1$, not $-1$.",
       "ok": false,
       "y": "Put the vertex on the wrong side of the $y$-axis."
      },
      {
       "t": "$y = \\dfrac12|x - 1| + 3$",
       "fb": "The vertex lies below the $x$-axis.",
       "ok": false,
       "y": "Changed the sign of the height of the vertex."
      },
      {
       "t": "$y = \\dfrac12|x - 1| - 3$",
       "fb": "The vertex is $(1, -3)$ and the right arm rises $1$ for every $2$ across.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the vertex first, then measure the slope of one arm from it."
      },
      {
       "w": "Vertex $(1, -3)$",
       "r": "Take the vertex from the picture.",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "vertex $(1, -3)$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "f": "[[plot -5 7 -5 3 | abs 0.5,1,-3 | slope 1,-3 3,-2 | pt 1,-3 s (1, −3) | pt 3,-2 nw (3, −2)]]",
       "c": "From the vertex the graph goes up $1$ for $2$ across."
      },
      {
       "w": "Stretch factor $= \\dfrac{-2 - (-3)}{3 - 1} = \\dfrac12$",
       "r": "Measure rise over run from the vertex to $(3, -2)$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "along the right arm"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "The left arm gives $y = -2$ at $x = -1$, mirroring $(3, -2)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read and draw",
     "stem": "Consider $y = |x + 2| - 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the coordinates of the vertex.",
       "sol": [
        {
         "p": "Make the inside of the bars zero to locate the corner of the V."
        },
        {
         "w": "$(-2, -4)$",
         "r": "Set $x + 2 = 0$ and read the number outside.",
         "m": "A1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "$h = -2$, $k = -4$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "k": "No value of $y$ can be below $-4$, since a distance is never negative."
        }
       ],
       "ans": "$(-2, -4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $x$-intercepts.",
       "sol": [
        {
         "p": "On the $x$-axis the height is zero, so solve for the bars."
        },
        {
         "w": "$|x + 2| = 4$",
         "r": "Put $y = 0$ and add $4$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "$y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 2$ or $x = -6$",
         "r": "Undo the bars with both signs.",
         "m": "A1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x + 2$, $k = 4$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "f": "[[plot -9 5 -5 4 | abs 1,-2,-4 | pt -6,0 nw (−6, 0) | pt 2,0 ne (2, 0) | pt -2,-4 s (−2, −4)]]",
         "c": ""
        },
        {
         "k": "The two intercepts are each $4$ units from the line of symmetry $x = -2$."
        }
       ],
       "ans": "$x = -6$ and $x = 2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Upside down",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For $y = -2|x - 1| + 6$, state the vertex and the direction in which the graph opens.",
       "sol": [
        {
         "p": "Compare with the general form, watching the sign of the coefficient."
        },
        {
         "w": "Vertex $(1, 6)$",
         "r": "Read $h$ and $k$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "$h = 1$, $k = 6$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "w": "Opens downward, since $a = -2$",
         "r": "Read the sign in front of the bars.",
         "m": "A1",
         "rules": [
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           "$a = -2 < 0$"
          ]
         ],
         "y": "Every height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "k": "At $x = 0$ the value is $4$, lower than the vertex value $6$."
        }
       ],
       "ans": "Vertex $(1, 6)$, opens downward"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find all the intercepts.",
       "sol": [
        {
         "p": "One intercept comes from $x = 0$, the other two from $y = 0$."
        },
        {
         "w": "$y = -2|0 - 1| + 6 = 4$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$|x - 1| = 3$",
         "r": "Put $y = 0$, subtract $6$ and divide by $-2$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis $y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 4$ or $x = -2$",
         "r": "Solve both cases.",
         "m": "A1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x - 1$, $k = 3$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "f": "[[plot -5 7 -4 8 | abs -2,1,6 | pt 0,4 nw (0, 4) | pt -2,0 se (−2, 0) | pt 4,0 sw (4, 0)]]",
         "c": ""
        },
        {
         "k": "Symmetry about $x = 1$ puts $-2$ and $4$ three units each side."
        }
       ],
       "ans": "$(0, 4)$, $(-2, 0)$ and $(4, 0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u3-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A tent roof",
     "stem": "The cross-section of a tent is shaped like $y = a|x - 6| + 5$, where $x$ and $y$ are in meters. The roof passes through $(0, 2)$.\n\n[[plot -1 13 -1 7 | seg 0,2 6,5 cc | seg 6,5 12,2 cc | pt 0,2 ne (0, 2) | pt 6,5 n (6, 5) | xl x (m) | yl y (m) | step 2 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value of $a$.",
       "sol": [
        {
         "p": "The vertex is already in the equation, so one other point fixes the steepness."
        },
        {
         "w": "$2 = a|0 - 6| + 5$",
         "r": "Substitute $x = 0$ and $y = 2$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$(0, 2)$ lies on the roof"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$a = -\\dfrac12$",
         "r": "Solve $6a = -3$.",
         "m": "A1"
        },
        {
         "k": "The roof falls $3$ m over $6$ m, a slope of $-\\tfrac12$ away from the peak."
        }
       ],
       "ans": "$a = -\\dfrac12$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How wide is the tent at a height of $3$ m?",
       "sol": [
        {
         "p": "The width is the distance between the two points of the roof at that height."
        },
        {
         "f": "[[plot -1 13 -1 7 | seg 0,2 6,5 cc | seg 6,5 12,2 cc | xl x (m) | yl y (m) | step 2 1 | ha 3 | pt 2,3 nw (?, 3) | pt 10,3 ne (?, 3)]]",
         "c": "The width is the distance between the two points at height $3$."
        },
        {
         "w": "$3 = -\\dfrac12|x - 6| + 5$",
         "r": "Put $y = 3$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "height $3$ on the roof"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$|x - 6| = 4$, so $x = 2$ or $x = 10$",
         "r": "Isolate the bars and solve.",
         "m": "A1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x - 6$, $k = 4$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "Width $10 - 2 = 8$ m",
         "r": "Subtract the two $x$-values.",
         "m": "A1"
        },
        {
         "k": "The points sit $4$ m each side of the center line $x = 6$."
        }
       ],
       "ans": "$8$ m"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Absolute value equations and extraneous solutions",
   "skills": "3.12, 3.13",
   "topic": "Absolute value functions",
   "uses": [
    6,
    "u1.5"
   ],
   "goal": "See an absolute value equation as two graphs meeting, and reject answers that do not fit.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many solutions does $|x - 2| = -1$ have?",
     "opts": [
      {
       "t": "One, $x = 1$",
       "fb": "$|1 - 2| = 1$, not $-1$.",
       "ok": false,
       "y": "Ignored the sign of the right side."
      },
      {
       "t": "Two, $x = 1$ and $x = 3$",
       "fb": "Both give $+1$.",
       "ok": false,
       "y": "Treated $-1$ as if it were $1$."
      },
      {
       "t": "None",
       "fb": "A distance cannot be negative.",
       "ok": true
      },
      {
       "t": "Infinitely many",
       "fb": "No value works.",
       "ok": false,
       "y": "Read an impossible equation as an identity."
      }
     ],
     "sol": [
      {
       "p": "Look at which values the left side can take before doing any algebra."
      },
      {
       "f": "[[plot -2 6 -3 5 | abs 1,2,0 | dash 0,-1]]",
       "c": "The V-shaped graph never goes below the x-axis, so it misses the line."
      },
      {
       "w": "$|x - 2| \\ge 0 > -1$",
       "r": "Compare the two sides.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x - 2$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "k": "Trying $x = 2$, the smallest case, gives $0$, still not $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Solving $|x - 4| = 2x + 1$ by cases gives $x = -5$ and $x = 1$. Which is correct?",
     "opts": [
      {
       "t": "Only $x = 1$",
       "fb": "At $x = -5$ the right side is $-9$, which no absolute value can equal.",
       "ok": true
      },
      {
       "t": "Neither",
       "fb": "$x = 1$ gives $3$ on both sides.",
       "ok": false,
       "y": "Rejected a value that does work."
      },
      {
       "t": "Both",
       "fb": "One of them makes the right side negative.",
       "ok": false,
       "y": "Did not check in the original equation."
      },
      {
       "t": "Only $x = -5$",
       "fb": "Check it: the left side is $9$ and the right side $-9$.",
       "ok": false,
       "y": "Kept the value that fails."
      }
     ],
     "sol": [
      {
       "p": "Splitting into cases can create false answers, so test each one in the first equation."
      },
      {
       "f": "[[plot -7 7 -6 8 | grid | abs 1,4,0 | fd 2*x+1 | pt 1,3 e (1, 3)]]",
       "c": "The V and the dashed line meet only once."
      },
      {
       "w": "$x = -5$: $\\; |-9| = 9$ but $2(-5) + 1 = -9$",
       "r": "Test the first value.",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "the sides differ"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "w": "$x = 1$: $\\; |-3| = 3$ and $2(1) + 1 = 3$",
       "r": "Test the second value."
      },
      {
       "k": "The graphs of $y = |x - 4|$ and $y = 2x + 1$ cross only once."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $|2x - 3| = x + 6$ with a graph, what should you graph?",
     "opts": [
      {
       "t": "$y = |2x - 3|$ and $y = -x - 6$",
       "fb": "The graph of the right side is $x + 6$ as written.",
       "ok": false,
       "y": "Graphed the negative of the right side."
      },
      {
       "t": "$y = |2x - 3| + x + 6$ and $y = 0$",
       "fb": "Moving a term changes its sign.",
       "ok": false,
       "y": "Added the right side instead of subtracting it."
      },
      {
       "t": "$y = |2x - 3|$ and $y = x + 6$",
       "fb": "The $x$-coordinates where they meet are the solutions.",
       "ok": true
      },
      {
       "t": "$y = 2x - 3$ and $y = x + 6$",
       "fb": "Without the bars the V shape is lost.",
       "ok": false,
       "y": "Dropped the absolute value."
      }
     ],
     "sol": [
      {
       "p": "Each side of an equation can be drawn as its own function."
      },
      {
       "f": "[[plot -5 12 -3 19 | grid | abs 2,1.5,0 | fd x+6 | pt -1,5 w (−1, 5) | pt 9,15 e (9, 15) | tag 4.6,7 e f | tag -3.6,2.6 s g]]",
       "c": "Let $f$ and $g$ be the two sides. The solutions are the $x$-values where the two graphs meet."
      },
      {
       "w": "$f(x) = |2x - 3|$, $g(x) = x + 6$",
       "r": "Name each side.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "solve $f(x) = g(x)$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "At $x = 9$ both graphs have height $15$, so one meeting point is there."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two cases",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $|x - 3| = 5$.",
       "sol": [
        {
         "p": "A distance of $5$ from $3$ can be reached in two directions."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 −3 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −2 | seg 2.571,-0.15 2.571,0.15 | name 2.571,-0.65 −1 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 0 | seg 4.286,-0.15 4.286,0.15 | name 4.286,-0.65 1 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 2 | seg 6,-0.15 6,0.15 | name 6,-0.65 3 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 4 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 5 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 6 | seg 9.429,-0.15 9.429,0.15 | name 9.429,-0.65 7 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 8 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 6,0.75 10.286,0.75 | name 8.143,1.25 5 | dot 6,0 | dot 10.286,0 | dot 1.714,0 | arr 6,0.75 1.714,0.75 | name 3.857,1.25 5]]",
         "c": "$x$ is $5$ away from $3$, on either side."
        },
        {
         "w": "$x - 3 = 5$ or $x - 3 = -5$",
         "r": "Write both cases.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x - 3$, $k = 5$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 8$ or $x = -2$",
         "r": "Add $3$ in each case.",
         "m": "A1"
        },
        {
         "k": "Both $8$ and $-2$ are $5$ units from $3$ on a number line."
        }
       ],
       "ans": "$x = 8$ or $x = -2$"
      }
     ],
     "marks": 2
    },
    {
     "id": "u3-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Check your answers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $|2x + 4| = x + 5$ and check each solution.",
       "sol": [
        {
         "p": "The right side contains $x$, so both cases must be solved and then tested."
        },
        {
         "w": "$2x + 4 = x + 5$, so $x = 1$",
         "r": "Solve the positive case.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = 2x + 4$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$2x + 4 = -(x + 5)$, so $x = -3$",
         "r": "Solve the negative case.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the minus sign reaches both $x$ and $5$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "f": "[[plot -7 5 -2 10 | grid | abs 2,-2,0 | fd x+5 | pt 1,6 e (1, 6) | pt -3,2 w (−3, 2)]]",
         "c": "The graphs of the two sides meet twice."
        },
        {
         "w": "$x = 1$: $|6| = 6$",
         "r": "Substitute into both sides.",
         "m": "M1",
         "rules": [
          [
           "Extraneous solution",
           "test each answer in the equation as first written, and reject any that fails",
           "test in the first equation"
          ]
         ],
         "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
        },
        {
         "w": "$x = -3$: $|-2| = 2$, so both are solutions",
         "r": "Substitute the other value.",
         "m": "A1"
        },
        {
         "k": "On a graph the V and the line cross twice, at heights $6$ and $2$."
        }
       ],
       "ans": "$x = 1$ or $x = -3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve by graphing",
     "stem": "Let $f(x) = 3|x - 2|$ and $g(x) = 10 - |x|$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Sketch both graphs on the same axes.",
       "sol": [
        {
         "p": "Each is a transformation of $|x|$, so find each vertex and the slope of its arms."
        },
        {
         "w": "[[plot -4 7 -2 14 | abs 3,2,0 | abs -1,0,10 | name 5.6,12.8 f | name 6,4.8 g]]",
         "r": "Draw $f$ with vertex $(2, 0)$ and slopes $\\pm 3$, and $g$ with vertex $(0, 10)$ and slopes $\\mp 1$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "$f$: $a = 3$, $h = 2$; $g$: $a = -1$, $k = 10$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "w": "Vertices $(2, 0)$ and $(0, 10)$",
         "r": "Label the vertices.",
         "m": "A1"
        },
        {
         "k": "$f(0) = 6$ is below $g(0) = 10$, so the graphs must cross on both sides of the $y$-axis."
        }
       ],
       "ans": "See the sketch: vertices $(2, 0)$ and $(0, 10)$."
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the points where $f(x) = g(x)$.",
       "sol": [
        {
         "p": "The graphs cross once on each outer arm, so solve on each side separately."
        },
        {
         "w": "For $x \\ge 2$: $3x - 6 = 10 - x$, so $x = 4$",
         "r": "Remove the bars for large $x$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "right arms of both graphs"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "For $x < 0$: $6 - 3x = 10 + x$, so $x = -1$",
         "r": "Remove the bars for negative $x$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "the signs change on the left side"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "Points $(4, 6)$ and $(-1, 9)$",
         "r": "Find each $y$-value from $g(x)$.",
         "m": "A1"
        },
        {
         "k": "$f(4) = 6$ and $f(-1) = 9$, so $f$ agrees at both points."
        }
       ],
       "ans": "$(4, 6)$ and $(-1, 9)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Forms of a quadratic and the vertex",
   "skills": "3.14, 3.15",
   "topic": "Quadratic modeling",
   "uses": [
    "u2.9",
    "u2.5"
   ],
   "goal": "Convert between standard, vertex and intercept form, and find the vertex algebraically.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which form of a quadratic function shows its $x$-intercepts without any working?",
     "opts": [
      {
       "t": "$y = ax^2 + bx + c$",
       "fb": "This shows the $y$-intercept, $c$.",
       "ok": false,
       "y": "Picked the form that shows the other intercept."
      },
      {
       "t": "$y = mx + b$",
       "fb": "This is a line, not a quadratic.",
       "ok": false,
       "y": "Chose a form that is not quadratic at all."
      },
      {
       "t": "$y = a(x - p)(x - q)$",
       "fb": "Each factor is zero at one intercept.",
       "ok": true
      },
      {
       "t": "$y = a(x - h)^2 + k$",
       "fb": "This shows the vertex.",
       "ok": false,
       "y": "Picked the form that shows the turning point."
      }
     ],
     "sol": [
      {
       "p": "An $x$-intercept makes $y$ zero, so ask which form becomes zero by inspection."
      },
      {
       "f": "[[plot -3 7 -6 6 | grid | noxt | noyt | fn 0.6*(x+1)*(x-5) | pt -1,0 ne (p, 0) | pt 5,0 nw (q, 0)]]",
       "c": "Each bracket is zero at one $x$-intercept."
      },
      {
       "w": "$a(x - p)(x - q) = 0$ when $x = p$ or $x = q$",
       "r": "Set the factored expression to zero.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "the roots are $p$ and $q$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "k": "For $y = (x - 1)(x - 5)$, putting $x = 5$ gives $0$ at once."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the vertex of $y = 2(x + 3)^2 - 5$?",
     "opts": [
      {
       "t": "$(-3, -5)$",
       "fb": "The square is zero when $x = -3$.",
       "ok": true
      },
      {
       "t": "$(2, -5)$",
       "fb": "The $2$ is a stretch, not a coordinate.",
       "ok": false,
       "y": "Used the coefficient as the $x$-coordinate."
      },
      {
       "t": "$(3, -5)$",
       "fb": "$x + 3 = 0$ gives a negative number.",
       "ok": false,
       "y": "Kept the sign that appears inside the bracket."
      },
      {
       "t": "$(-3, 5)$",
       "fb": "The number outside the square is the height, with its own sign.",
       "ok": false,
       "y": "Changed the sign of $k$."
      }
     ],
     "sol": [
      {
       "p": "Vertex form hands over the turning point once the sign inside the bracket is read correctly."
      },
      {
       "w": "$2(x - (-3))^2 - 5$",
       "r": "Write the bracket as a subtraction.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -3$, $k = -5$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "f": "[[plot -8 2 -7 7 | grid | fn 2*(x+3)^2-5 | pt -3,-5 s (−3, −5)]]",
       "c": ""
      },
      {
       "k": "At $x = -4$ and $x = -2$ the value is $-3$, above $-5$ on both sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The parabola $y = x^2 - 8x + 3$ has which axis of symmetry?",
     "opts": [
      {
       "t": "$x = 3$",
       "fb": "That is the constant term.",
       "ok": false,
       "y": "Took the constant for the axis."
      },
      {
       "t": "$x = -4$",
       "fb": "The formula has a minus sign in front of $b$, and $b$ is negative.",
       "ok": false,
       "y": "Lost one of the two minus signs."
      },
      {
       "t": "$x = 4$",
       "fb": "$-\\dfrac{-8}{2} = 4$.",
       "ok": true
      },
      {
       "t": "$x = 8$",
       "fb": "The formula divides by $2a$.",
       "ok": false,
       "y": "Forgot to halve."
      }
     ],
     "sol": [
      {
       "p": "The axis depends only on the two leading coefficients."
      },
      {
       "w": "$x = -\\dfrac{-8}{2(1)} = 4$",
       "r": "Substitute into the axis formula.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$, $b = -8$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "f": "[[plot -2 10 -15 10 | grid | fn x^2-8*x+3 | vd 4 | pt 4,-13 e (4, −13)]]",
       "c": "The axis goes through the vertex."
      },
      {
       "k": "The values at $x = 0$ and $x = 8$ are both $3$, so the middle is $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Complete the square",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $f(x) = x^2 - 6x + 2$ in the form $(x - h)^2 + k$ and state the vertex.",
       "sol": [
        {
         "p": "Halve the coefficient of $x$ to build the square, then repair the constant."
        },
        {
         "f": "[[area x −3 | x −3 | x² −3x ; −3x ?]]",
         "c": "Share $-6x$ between two boxes. The missing corner is $9$."
        },
        {
         "w": "$f(x) = x^2 - 6x + 9 - 9 + 2$",
         "r": "Add and subtract $(-3)^2$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$f(x) = (x - 3)^2 - 7$",
         "r": "Write the first three terms as a square.",
         "m": "A1"
        },
        {
         "w": "Vertex $(3, -7)$",
         "r": "Read $h$ and $k$.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 1$, $h = 3$, $k = -7$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "k": "At $x = 0$ both forms give $2$."
        }
       ],
       "ans": "$(x - 3)^2 - 7$, vertex $(3, -7)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "To intercept form",
     "stem": "Let $f(x) = 2x^2 + 5x - 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor to find the roots.",
       "sol": [
        {
         "p": "With $a = 2$, split the middle term into two parts whose product is $ac$."
        },
        {
         "w": "$2x^2 + 8x - 3x - 12$",
         "r": "Use $8$ and $-3$: their product is $-24$ and their sum is $5$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$ac = -24$, $p = 8$, $q = -3$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "f": "[[area x 4 | 2x −3 | 2x² 8x ; −3x −12]]",
         "c": "The middle boxes add to $5x$."
        },
        {
         "w": "$(2x - 3)(x + 4)$",
         "r": "Factor each pair and take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the shared bracket is $x + 4$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "Roots $\\dfrac32$ and $-4$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$2x - 3 = 0$ or $x + 4 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "The roots add to $-\\tfrac52$, which is $-\\tfrac{b}{a}$."
        }
       ],
       "ans": "$x = \\dfrac32$ or $x = -4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $f(x)$ in intercept form $a(x - p)(x - q)$.",
       "sol": [
        {
         "p": "The leading coefficient stays in front, with one factor for each root."
        },
        {
         "w": "$f(x) = 2\\left(x - \\dfrac32\\right)(x + 4)$",
         "r": "Place $a = 2$ before the two factors.",
         "m": "A1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$a = 2$, $p = \\tfrac32$, $q = -4$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "k": "At $x = 0$ the new form gives $2 \\times (-1.5) \\times 4 = -12$."
        }
       ],
       "ans": "$2\\left(x - \\dfrac32\\right)(x + 4)$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the equation of the axis of symmetry.",
       "sol": [
        {
         "p": "The axis lies halfway between the two roots."
        },
        {
         "f": "[[plot -6 4 -18 12 | grid | fn 2*x^2+5*x-12 | vd -1.25 | pt -4,0 ne (−4, 0) | pt 1.5,0 nw (3/2, 0)]]",
         "c": "The axis is halfway between the roots."
        },
        {
         "w": "$x = \\dfrac{\\frac32 + (-4)}{2} = -\\dfrac54$",
         "r": "Average the roots.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = \\tfrac32$, $q = -4$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "k": "The formula $-\\tfrac{5}{2 \\times 2}$ agrees."
        }
       ],
       "ans": "$x = -\\dfrac54$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u3-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Vertex form and range",
     "stem": "Let $f(x) = -3x^2 + 12x - 7$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $f(x)$ in the form $a(x - h)^2 + k$.",
       "sol": [
        {
         "p": "Take the coefficient of $x^2$ out of the first two terms before completing the square."
        },
        {
         "w": "$f(x) = -3(x^2 - 4x) - 7$",
         "r": "Factor $-3$ from the terms in $x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-3 \\times (-4x) = 12x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$f(x) = -3[(x - 2)^2 - 4] - 7$",
         "r": "Complete the square inside the bracket.",
         "m": "A1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$f(x) = -3(x - 2)^2 + 5$",
         "r": "Multiply out the outer bracket and collect constants.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ the original is $2$, and $-3 + 5 = 2$."
        }
       ],
       "ans": "$-3(x - 2)^2 + 5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write down the range of $f$.",
       "sol": [
        {
         "p": "The sign of $a$ says whether the vertex is the top or the bottom of the graph."
        },
        {
         "w": "$f(x) \\le 5$, or $(-\\infty, 5]$",
         "r": "The parabola opens down from $(2, 5)$.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "$a = -3 < 0$, so $(2, 5)$ is the highest point"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "f": "[[plot -1 5 -8 7 | fn -3x^2+12x-7 | pt 2,5 ne (2, 5)]]",
         "c": ""
        },
        {
         "k": "Values on both sides, $f(0) = -7$ and $f(4) = -7$, are below $5$."
        }
       ],
       "ans": "$f(x) \\le 5$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 15,
   "title": "Graphing quadratics by hand",
   "skills": "N3.27",
   "topic": "Quadratic modeling",
   "uses": [
    8,
    "u2.5"
   ],
   "goal": "Draw a parabola from its intercepts and vertex, without a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which list describes the graph of $y = (x - 1)(x - 5)$?",
     "opts": [
      {
       "t": "Intercepts $(1, 0)$ and $(5, 0)$, vertex $(3, -4)$, opens upward",
       "fb": "The vertex is halfway between the intercepts.",
       "ok": true
      },
      {
       "t": "Intercepts $(1, 0)$ and $(5, 0)$, vertex $(6, 5)$, opens upward",
       "fb": "The axis lies between the intercepts.",
       "ok": false,
       "y": "Added the intercepts without halving."
      },
      {
       "t": "Intercepts $(-1, 0)$ and $(-5, 0)$, vertex $(-3, -4)$, opens upward",
       "fb": "Each factor is zero at a positive number.",
       "ok": false,
       "y": "Took the signs in the brackets as the intercepts."
      },
      {
       "t": "Intercepts $(1, 0)$ and $(5, 0)$, vertex $(3, 4)$, opens downward",
       "fb": "Look at the sign of the $x^2$ term.",
       "ok": false,
       "y": "Reversed the direction of opening."
      }
     ],
     "sol": [
      {
       "p": "Read the intercepts from the factors, then use symmetry for the vertex."
      },
      {
       "w": "Axis $x = 3$, where $y = (2)(-2) = -4$",
       "r": "Average the intercepts and substitute.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = 1$, $q = 5$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "k": "At $x = 0$ the value is $5$, above the vertex."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $y = -(x + 2)^2 + 3$ with its vertex at $(2, 3)$. What went wrong?",
     "opts": [
      {
       "t": "The vertex is at $(2, -3)$",
       "fb": "The number added outside keeps its sign.",
       "ok": false,
       "y": "Changed the sign of the wrong coordinate."
      },
      {
       "t": "The vertex is at $(-2, 3)$",
       "fb": "The square is zero when $x = -2$.",
       "ok": true
      },
      {
       "t": "The vertex is at $(-2, -3)$",
       "fb": "The minus in front only turns the graph upside down.",
       "ok": false,
       "y": "Applied the outside minus to the vertex height."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Find which $x$ makes the bracket zero.",
       "ok": false,
       "y": "Read the sign in the bracket directly as the coordinate."
      }
     ],
     "sol": [
      {
       "p": "Find the input that makes the squared bracket zero."
      },
      {
       "f": "[[plot -7 6 -7 5 | grid | fn -(x+2)^2+3 | fd -(x-2)^2+3 | pt -2,3 n (−2, 3)]]",
       "c": "The dashed graph is the student's. The solid one is correct."
      },
      {
       "w": "$x + 2 = 0$ gives $x = -2$, and then $y = 3$",
       "r": "Read the vertex.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -2$, $k = 3$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "At $x = -3$ and $x = -1$ the value is $2$, one below the vertex on each side."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p15-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation matches the graph shown?\n\n[[plot -3 5 -3 6 | grid | fn -(x+1)(x-3) | pt 1,4 n (1, 4) | pt -1,0 nw −1 | pt 3,0 ne 3]]",
     "opts": [
      {
       "t": "$y = -(x - 1)^2 - 4$",
       "fb": "Substitute $x = 1$.",
       "ok": false,
       "y": "Gave the vertex height the wrong sign."
      },
      {
       "t": "$y = -(x - 1)(x + 3)$",
       "fb": "Set each bracket to zero and compare with the graph.",
       "ok": false,
       "y": "Put the wrong signs in the factors."
      },
      {
       "t": "$y = -(x + 1)(x - 3)$",
       "fb": "The intercepts are $-1$ and $3$, and it opens downward.",
       "ok": true
      },
      {
       "t": "$y = (x + 1)(x - 3)$",
       "fb": "Check which way the curve opens.",
       "ok": false,
       "y": "Missed that a downward parabola needs a negative in front."
      }
     ],
     "sol": [
      {
       "p": "Use the intercepts for the factors and the direction for the sign."
      },
      {
       "w": "At $x = 1$: $\\; -(2)(-2) = 4$",
       "r": "Check the vertex in the chosen equation.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$a = -1$, $p = -1$, $q = 3$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "k": "At $x = 0$ the value is $3$, which matches the curve."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From the factors",
     "stem": "Let $f(x) = (x - 1)(x - 5)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the $x$-intercepts, the $y$-intercept and the vertex.",
       "sol": [
        {
         "p": "The factors give the intercepts, and symmetry gives the vertex."
        },
        {
         "w": "$x$-intercepts $(1, 0)$ and $(5, 0)$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x - 1 = 0$ or $x - 5 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$y$-intercept $f(0) = 5$, so $(0, 5)$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        },
        {
         "w": "Vertex: $x = 3$, $f(3) = -4$",
         "r": "Average the intercepts and substitute.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = 1$, $q = 5$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "k": "Expanding, $x^2 - 6x + 5$ has axis $x = 3$."
        }
       ],
       "ans": "$(1, 0)$, $(5, 0)$, $(0, 5)$; vertex $(3, -4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw the graph of $f$.\n\n[[plot -2 8 -6 8 | grid]]",
       "sol": [
        {
         "p": "Plot the points already found and join them with a smooth, symmetric curve."
        },
        {
         "w": "Plot $(1, 0)$, $(5, 0)$, $(3, -4)$ and $(0, 5)$",
         "r": "Mark the key points.",
         "m": "M1"
        },
        {
         "w": "[[plot -2 8 -6 8 | grid | fn x^2-6x+5 | pt 1,0 ne 1 | pt 5,0 nw 5 | pt 0,5 ne (0, 5) | pt 3,-4 s (3, −4)]]",
         "r": "Draw a smooth U shape through them.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = 1$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "k": "The point $(6, 5)$ mirrors $(0, 5)$ in the line $x = 3$."
        }
       ],
       "ans": "A U-shaped parabola through $(0, 5)$, $(1, 0)$, $(3, -4)$ and $(5, 0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u3-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From vertex form",
     "stem": "Let $g(x) = -2(x + 1)^2 + 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the vertex, the $y$-intercept and the $x$-intercepts.",
       "sol": [
        {
         "p": "The vertex can be read at once. The intercepts come from $x = 0$ and from $g(x) = 0$."
        },
        {
         "w": "Vertex $(-1, 8)$",
         "r": "Read it from the vertex form.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = -2$, $h = -1$, $k = 8$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$g(0) = -2 + 8 = 6$, so $(0, 6)$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        },
        {
         "w": "$(x + 1)^2 = 4$, so $x = 1$ or $x = -3$",
         "r": "Set $g(x) = 0$ and take square roots.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$(x + 1)^2 = 4$"
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "The two $x$-intercepts are each $2$ from the axis $x = -1$."
        }
       ],
       "ans": "Vertex $(-1, 8)$; $(0, 6)$; $(1, 0)$ and $(-3, 0)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw the graph of $g$.\n\n[[plot -5 3 -3 10 | grid]]",
       "sol": [
        {
         "p": "Plot the vertex and intercepts, and use the negative coefficient to set the direction."
        },
        {
         "w": "Plot $(-1, 8)$, $(-3, 0)$, $(1, 0)$ and $(0, 6)$",
         "r": "Mark the key points.",
         "m": "M1"
        },
        {
         "w": "[[plot -5 3 -3 10 | grid | fn -2(x+1)^2+8 | pt -1,8 n (−1, 8) | pt -3,0 nw −3 | pt 1,0 ne 1 | pt 0,6 ne (0, 6)]]",
         "r": "Draw a smooth curve that opens downward.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = -2$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "k": "Symmetry about $x = -1$ pairs $(0, 6)$ with $(-2, 6)$, and $g(-2) = 6$."
        }
       ],
       "ans": "A downward parabola with vertex $(-1, 8)$ through $(-3, 0)$, $(0, 6)$ and $(1, 0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u3-p15-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A given domain",
     "stem": "Let $h(x) = 2x^2 - 8x + 6$ for $0 \\le x \\le 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $h(x)$ in intercept form and find the vertex.",
       "sol": [
        {
         "p": "Take out the common factor, then factor the trinomial. Symmetry then gives the vertex."
        },
        {
         "w": "$h(x) = 2(x^2 - 4x + 3) = 2(x - 1)(x - 3)$",
         "r": "Factor out $2$, then factor.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "product $3$, sum $-4$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "Intercepts $x = 1$ and $x = 3$, axis $x = 2$",
         "r": "Read the factors and average.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = 1$, $q = 3$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Vertex $(2, -2)$",
         "r": "Substitute $x = 2$.",
         "m": "A1"
        },
        {
         "k": "$h(2) = 8 - 16 + 6 = -2$."
        }
       ],
       "ans": "$2(x - 1)(x - 3)$; vertex $(2, -2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw the graph of $h$ on its domain.\n\n[[plot -1 6 -4 18 | grid | step 1 2]]",
       "sol": [
        {
         "p": "The curve starts and stops at the ends of the domain, so find those two points first."
        },
        {
         "w": "$h(0) = 6$ and $h(5) = 16$",
         "r": "Evaluate at both ends.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$h(0)$ and $h(5)$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "[[plot -1 6 -4 18 | grid | fn 2x^2-8x+6 ; 0 5 | pt 0,6 w (0, 6) | pt 5,16 w (5, 16) | pt 2,-2 s (2, −2) | pt 1,0 ne 1 | pt 3,0 nw 3 | step 1 2]]",
         "r": "Draw the curve from $x = 0$ to $x = 5$ only.",
         "m": "A1"
        },
        {
         "k": "The end $(5, 16)$ is higher than $(0, 6)$ because it is farther from the axis."
        }
       ],
       "ans": "The curve from $(0, 6)$ down to $(2, -2)$ and up to $(5, 16)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "State the range of $h$ on this domain.",
       "sol": [
        {
         "p": "The range runs from the lowest point drawn to the highest point drawn."
        },
        {
         "w": "Lowest $-2$ at the vertex, highest $16$ at $x = 5$",
         "r": "Read the extreme heights.",
         "m": "M1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "outputs on $0 \\le x \\le 5$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$-2 \\le h(x) \\le 16$",
         "r": "Write the range.",
         "m": "A1"
        },
        {
         "k": "No point of the drawn curve is below the vertex or above the right end."
        }
       ],
       "ans": "$-2 \\le h(x) \\le 16$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Modeling with quadratics",
   "skills": "3.16",
   "topic": "Quadratic modeling",
   "uses": [
    8
   ],
   "goal": "Choose the form that fits the information, then find the missing numbers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A parabola has $x$-intercepts $2$ and $6$ and passes through $(0, 24)$. Which equation is it?",
     "opts": [
      {
       "t": "$y = (x - 2)(x - 6)$",
       "fb": "At $x = 0$ this gives $12$, not $24$.",
       "ok": false,
       "y": "Forgot the coefficient $a$."
      },
      {
       "t": "$y = 2(x + 2)(x + 6)$",
       "fb": "These roots are negative.",
       "ok": false,
       "y": "Changed the signs of the intercepts."
      },
      {
       "t": "$y = 24(x - 2)(x - 6)$",
       "fb": "The $24$ is a height, not the stretch factor.",
       "ok": false,
       "y": "Used the given height as $a$."
      },
      {
       "t": "$y = 2(x - 2)(x - 6)$",
       "fb": "At $x = 0$ this gives $2 \\times 12 = 24$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two intercepts fix the factors, and the third point fixes the stretch."
      },
      {
       "f": "[[plot -1 9 -10 28 | grid | fn 2*(x-2)*(x-6) | pt 2,0 sw (2, 0) | pt 6,0 se (6, 0) | pt 0,24 e (0, 24) | tag 7.2,14 w stretch a]]",
       "c": "The intercepts give the brackets. The third point gives the stretch. Let $a$ be the stretch."
      },
      {
       "w": "$24 = a(0 - 2)(0 - 6)$, so $a = 2$",
       "r": "Substitute the point and solve.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 2$, $q = 6$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "k": "Halfway, at $x = 4$, the value is $2(2)(-2) = -8$, below the axis as expected."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A parabola has vertex $(1, -4)$ and passes through $(3, 4)$. Which equation is it?",
     "opts": [
      {
       "t": "$y = 2(x - 1)^2 - 4$",
       "fb": "At $x = 3$ this gives $8 - 4 = 4$.",
       "ok": true
      },
      {
       "t": "$y = (x - 1)^2 - 4$",
       "fb": "At $x = 3$ this gives $0$.",
       "ok": false,
       "y": "Assumed the stretch factor is $1$."
      },
      {
       "t": "$y = 2(x + 1)^2 - 4$",
       "fb": "The square must be zero at $x = 1$.",
       "ok": false,
       "y": "Placed the vertex at $x = -1$."
      },
      {
       "t": "$y = 2(x - 3)^2 + 4$",
       "fb": "The vertex is $(1, -4)$, not the other point.",
       "ok": false,
       "y": "Used the second point as the vertex."
      }
     ],
     "sol": [
      {
       "p": "Start with vertex form, then let the second point decide the stretch."
      },
      {
       "f": "[[plot -3 5 -6 10 | grid | fn 2*(x-1)^2-4 | pt 1,-4 s (1, −4) | pt 3,4 e (3, 4) | tag 3.6,8 e stretch a]]",
       "c": "Let $a$ be the stretch. The point $(3, 4)$ decides it."
      },
      {
       "w": "$4 = a(3 - 1)^2 - 4$, so $a = 2$",
       "r": "Substitute $(3, 4)$.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 1$, $k = -4$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "By symmetry the point $(-1, 4)$ is also on the curve."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The height of a ball in meters after $t$ seconds is $h = -5(t - 2)^2 + 23$. What does $23$ tell you?",
     "opts": [
      {
       "t": "The greatest height of the ball, reached at $t = 2$",
       "fb": "The squared term is zero there and negative elsewhere.",
       "ok": true
      },
      {
       "t": "The height at the start",
       "fb": "At $t = 0$ the height is $3$ m.",
       "ok": false,
       "y": "Read the vertex value as the starting value."
      },
      {
       "t": "The speed of the ball",
       "fb": "The model gives heights.",
       "ok": false,
       "y": "Gave the number a different unit."
      },
      {
       "t": "The time when the ball lands",
       "fb": "Landing means $h = 0$.",
       "ok": false,
       "y": "Read a height as a time."
      }
     ],
     "sol": [
      {
       "p": "The number added after a square in vertex form is a height of the turning point."
      },
      {
       "f": "[[plot 0 5 0 28 | fn -5*(x-2)^2+23 ; 0 4.14 | guide 2,0 2,23 | guide 0,23 2,23 | pt 2,23 ne (2, 23) | xl time t (s) | yl height h (m)]]",
       "c": "The vertex is the highest point."
      },
      {
       "w": "$h(2) = -5(0) + 23 = 23$",
       "r": "Evaluate at the vertex.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "opens downward, so $(2, 23)$ is the top"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "At $t = 1$ and $t = 3$ the ball is at $18$ m, lower than $23$ m."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the stretch",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The graph of $f(x) = a(x - 1)(x - 7)$ passes through $(3, -16)$. Find $a$.",
       "sol": [
        {
         "p": "The only unknown is the coefficient, and one point gives one equation."
        },
        {
         "f": "[[plot -1 9 -21 16 | grid | fn 2*(x-1)*(x-7) | pt 1,0 ne (1, 0) | pt 7,0 nw (7, 0) | pt 3,-16 w (3, −16)]]",
         "c": ""
        },
        {
         "w": "$-16 = a(3 - 1)(3 - 7)$",
         "r": "Substitute $x = 3$ and $f(3) = -16$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "the same test works for any curve: $(3, -16)$ satisfies it"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$-16 = -8a$, so $a = 2$",
         "r": "Multiply the brackets and divide.",
         "m": "A1"
        },
        {
         "k": "With $a = 2$, $f(3) = 2 \\times 2 \\times (-4) = -16$."
        }
       ],
       "ans": "$a = 2$"
      }
     ],
     "marks": 2
    },
    {
     "id": "u3-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two missing numbers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "The vertex of $f(x) = ax^2 + 4x + c$ is $(-1, -5)$. Find $a$ and $c$.",
       "sol": [
        {
         "p": "The vertex gives two facts: where the axis is, and the height there."
        },
        {
         "f": "[[plot -5 3 -7 8 | grid | fn 2*x^2+4*x-3 | pt -1,-5 s (−1, −5) | pt 0,-3 e (0, c) | vd -1]]",
         "c": "The axis of symmetry goes through the vertex. The graph crosses the $y$-axis at $c$."
        },
        {
         "w": "$-1 = -\\dfrac{4}{2a}$",
         "r": "Use the $x$-coordinate of the vertex.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$b = 4$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$a = 2$",
         "r": "Solve for $a$.",
         "m": "A1"
        },
        {
         "w": "$-5 = 2(-1)^2 + 4(-1) + c$",
         "r": "Use the $y$-coordinate of the vertex.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "the vertex lies on the graph"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$c = -3$",
         "r": "Work out $2 - 4$ and solve.",
         "m": "A1"
        },
        {
         "k": "$2x^2 + 4x - 3 = 2(x + 1)^2 - 5$, which has the right vertex."
        }
       ],
       "ans": "$a = 2$, $c = -3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p9-f4",
     "type": "frq",
     "level": "On-level",
     "title": "From the greatest height back to the equation",
     "stem": "The height of a jet of water in meters is $h(t) = -5t^2 + bt + 2$, where $t$ is the time in seconds and $b$ is a positive number. A drop of the water reaches a greatest height of $22$ m.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the value of $b$.",
       "sol": [
        {
         "p": "The greatest height is at the vertex. Write the vertex in terms of $b$, then make its height equal to $22$."
        },
        {
         "w": "$t = -\\dfrac{b}{2(-5)} = \\dfrac{b}{10}$",
         "r": "Find the time of the greatest height.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -5$, and $b$ stays as a letter"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$-5\\left(\\dfrac{b}{10}\\right)^2 + b\\left(\\dfrac{b}{10}\\right) + 2 = 22$",
         "r": "Substitute that time and set the height equal to $22$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$\\tfrac{b}{10}$ replaces $t$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$-\\dfrac{b^2}{20} + \\dfrac{b^2}{10} = 20$, so $\\dfrac{b^2}{20} = 20$ and $b^2 = 400$",
         "r": "Subtract $2$ and combine the terms in $b^2$.",
         "m": "A1"
        },
        {
         "w": "$b = 20$, since $b$ is positive",
         "r": "Take the square root and reject $-20$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 400$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "f": "[[plot -0.5 5 -2 26 | fn -5*x^2+20*x+2 ; 0 4.1 | pt 2,22 n (2, 22) | xl time t (s) | yl height h (m) | step 1 5]]",
         "c": ""
        },
        {
         "k": "With $b = 20$, $h(2) = -20 + 40 + 2 = 22$."
        }
       ],
       "ans": "$b = 20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A bird sits $2$ m above the ground, in the path of the water on its way down. Find when the drop reaches the bird.",
       "sol": [
        {
         "p": "The drop starts at the same height as the bird, so symmetry or a short equation gives the second time."
        },
        {
         "w": "$-5t^2 + 20t + 2 = 2$, so $-5t(t - 4) = 0$",
         "r": "Set the height equal to $2$ and factor.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$-5t = 0$ or $t - 4 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$t = 4$ s; $t = 0$ is the start",
         "r": "Choose the later time.",
         "m": "A1"
        },
        {
         "k": "The top is at $2$ s, halfway between $0$ and $4$."
        }
       ],
       "ans": "$4$ s"
      }
     ],
     "marks": 6
    },
    {
     "id": "u3-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A garden arch",
     "stem": "An arch is $12$ m wide at the ground and $9$ m high at its center. Its shape is a parabola with the left foot at $(0, 0)$.\n\n[[plot -1 13 -1 11 | fn -0.25x^2+3x ; 0 12 | pt 0,0 nw (0, 0) | pt 12,0 ne (12, 0) | pt 6,9 n (6, 9) | xl x (m) | yl y (m) | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find an equation for the arch.",
       "sol": [
        {
         "p": "Both feet are on the ground, so intercept form needs only one more number."
        },
        {
         "f": "[[plot -1 13 -1 12 | fn -0.25x^2+3x ; 0 12 | pt 0,0 nw (0, 0) | pt 12,0 nw (12, 0) | name 6,10.5 y = a x (x − 12) | step 2 2]]",
         "c": ""
        },
        {
         "w": "$y = a(x - 0)(x - 12)$",
         "r": "Use the two feet as intercepts, and let $a$ be the stretch factor.",
         "m": "M1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = 0$, $q = 12$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$9 = a(6)(-6)$, so $a = -\\dfrac14$",
         "r": "Substitute the top of the arch.",
         "m": "A1"
        },
        {
         "w": "$y = -\\dfrac14x(x - 12)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "The midpoint between the feet is $x = 6$, where the height given is $9$."
        }
       ],
       "ans": "$y = -\\dfrac14x(x - 12)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How high is the arch $2$ m from the left foot?",
       "sol": [
        {
         "p": "The horizontal distance from the foot is the value of $x$."
        },
        {
         "w": "$y = -\\dfrac14(2)(-10) = 5$ m",
         "r": "Substitute $x = 2$.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "the point with $x = 2$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "k": "The height $5$ m lies between $0$ at the foot and $9$ at the center."
        }
       ],
       "ans": "$5$ m"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A cart $6$ m wide and $6$ m tall drives through the middle. Does it fit?",
       "sol": [
        {
         "p": "A centered cart has its sides $3$ m each way from the middle, so test the height there."
        },
        {
         "w": "At $x = 3$: $\\; y = -\\dfrac14(3)(-9) = 6.75$",
         "r": "Find the arch height above one side of the cart.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the other side, $x = 9$, has the same height"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Yes, since $6.75 > 6$",
         "r": "Compare the arch with the cart.",
         "m": "R1"
        },
        {
         "k": "The corners of the cart are under the curve at both $x = 3$ and $x = 9$."
        }
       ],
       "ans": "Yes: the arch is $6.75$ m high at the sides of the cart."
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 16,
   "title": "Choosing a viewing window",
   "skills": "3.17",
   "topic": "Graphical applications of quadratics",
   "uses": [
    8
   ],
   "goal": "Set the calculator's viewing window so that the graph shows every feature you need.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p16-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A flare's height in meters after $t$ seconds is $h(t) = -5t^2 + 30t + 2$. It lands after about $6.1$ seconds. Which window shows the whole flight?",
     "opts": [
      {
       "t": "$-10 \\le x \\le 10$, $-10 \\le y \\le 10$",
       "fb": "Work out the height at $t = 3$.",
       "ok": false,
       "y": "Kept the standard window, which cuts off everything above $10$ m."
      },
      {
       "t": "$0 \\le x \\le 7$, $0 \\le y \\le 50$",
       "fb": "It covers all the times, and the greatest height, $47$ m.",
       "ok": true
      },
      {
       "t": "$0 \\le x \\le 7$, $0 \\le y \\le 30$",
       "fb": "Is the top of the flight on the screen?",
       "ok": false,
       "y": "Took the coefficient $30$ for the greatest height."
      },
      {
       "t": "$0 \\le x \\le 3$, $0 \\le y \\le 50$",
       "fb": "Where is the flare after $3$ seconds?",
       "ok": false,
       "y": "Stopped at the highest point and lost the way down."
      }
     ],
     "sol": [
      {
       "p": "The $x$ values must cover the times, and the $y$ values must reach the highest point."
      },
      {
       "w": "$x = -\\dfrac{30}{2(-5)} = 3$ and $h(3) = -45 + 90 + 2 = 47$",
       "r": "Find the highest point.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -5$, $b = 30$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "f": "[[plot 0 7 0 50 | fn -5*x^2+30*x+2 ; 0 6.06 | pt 3,47 s (3, 47) | xl time t (s) | yl height h (m) | step 1 10]]",
       "c": "This window shows the start, the top and the landing."
      },
      {
       "w": "Times from $0$ to a little over $6.1$, heights from $0$ to a little over $47$",
       "r": "Leave a small margin on each side.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "$x$ from $0$ to $7$, $y$ from $0$ to $50$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "k": "At $t = 7$ the formula gives $-33$, so the landing is before the right edge."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p16-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $y = x^2 - 50x + 600$ with $-10 \\le x \\le 10$ and $-10 \\le y \\le 10$. The screen is empty, so the student says there are no $x$-intercepts. What is true?",
     "opts": [
      {
       "t": "There are none, because the screen is empty",
       "fb": "Try to factor the expression.",
       "ok": false,
       "y": "Trusted the screen without checking what it covers."
      },
      {
       "t": "There is one, at $x = 600$",
       "fb": "That number is the height at $x = 0$.",
       "ok": false,
       "y": "Read the $y$-intercept as an $x$-intercept."
      },
      {
       "t": "There are two, at $-20$ and $-30$",
       "fb": "Substitute $x = -20$.",
       "ok": false,
       "y": "Changed the signs of the roots."
      },
      {
       "t": "There are two, at $20$ and $30$, outside the window",
       "fb": "The expression factors as $(x - 20)(x - 30)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An empty screen says only that the graph is somewhere else. Use algebra to find where."
      },
      {
       "w": "$x^2 - 50x + 600 = (x - 20)(x - 30)$",
       "r": "Factor to find the intercepts.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -20$, $q = -30$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[plot 0 50 -40 200 | fn x^2-50*x+600 | pt 20,0 sw 20 | pt 30,0 se 30 | step 10 40]]",
       "c": "With $0 \\le x \\le 50$ and $-40 \\le y \\le 200$ both intercepts appear."
      },
      {
       "w": "The intercepts are $20$ and $30$",
       "r": "Both are to the right of $x = 10$, the edge of the student's screen.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "$x$ must reach past $30$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "k": "At $x = 10$, the edge of the student's screen, the height is $200$, far above the top."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p16-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to graph the profit $P(x) = -2x^2 + 80x + 100$ for $0 \\le x \\le 40$. Which calculation best helps you choose the largest $y$ value of the window?",
     "opts": [
      {
       "t": "$P(0)$, the starting value",
       "fb": "The profit rises after that.",
       "ok": false,
       "y": "Used the $y$-intercept as the greatest value."
      },
      {
       "t": "$P(40)$, the value at the right end",
       "fb": "Compare it with a value in the middle.",
       "ok": false,
       "y": "Assumed the last value is the greatest."
      },
      {
       "t": "$P(20)$, the value at the axis of symmetry",
       "fb": "The parabola opens downward, so its highest point is there.",
       "ok": true
      },
      {
       "t": "The roots of $P(x) = 0$",
       "fb": "Roots are $x$ values.",
       "ok": false,
       "y": "Looked for information about the other axis."
      }
     ],
     "sol": [
      {
       "p": "The top edge of the window must be above the greatest output, so find where that happens."
      },
      {
       "w": "$x = -\\dfrac{80}{2(-2)} = 20$",
       "r": "Find the axis of symmetry.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -2$, $b = 80$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$P(20) = -800 + 1600 + 100 = 900$",
       "r": "Work out the greatest value.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "$y$ from $0$ to $1000$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "f": "[[plot 0 40 0 1000 | fn -2*x^2+80*x+100 | pt 20,900 s (20, 900) | step 10 200]]",
       "c": "A top edge of $1000$ leaves room above the vertex."
      },
      {
       "k": "The two ends match, $P(0) = P(40) = 100$, so the top is halfway between them."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p16-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Show the key points",
     "stem": "Let $f(x) = x^2 - 12x + 11$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write down a viewing window that shows the vertex and all the intercepts of the graph of $f$.",
       "sol": [
        {
         "p": "List the points that must be on the screen. Their coordinates set the four edges."
        },
        {
         "w": "$x$-intercepts $1$ and $11$, $y$-intercept $11$, vertex $(6, -25)$",
         "r": "Factor as $(x - 1)(x - 11)$, then use the axis $x = 6$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x - 1 = 0$ or $x - 11 = 0$"
          ],
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$, $b = -12$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero.\nThe two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$-2 \\le x \\le 14$",
         "r": "Cover $0$, $1$, $6$ and $11$ with a margin.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "the inputs needed run from $0$ to $11$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "w": "$-30 \\le y \\le 20$",
         "r": "Cover $-25$, $0$ and $11$ with a margin.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "the outputs needed run from $-25$ to $11$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "f": "[[plot -2 14 -30 20 | fn x^2-12*x+11 | pt 1,0 ne 1 | pt 11,0 nw 11 | pt 0,11 e 11 | pt 6,-25 s (6, −25) | step 2 10]]",
         "c": "All four points are on the screen."
        },
        {
         "k": "Each of the points $(1, 0)$, $(11, 0)$, $(0, 11)$ and $(6, -25)$ fits inside those edges."
        },
        {
         "n": "Other windows are correct if they contain all four points and do not make the graph too small to read."
        }
       ],
       "ans": "For example $-2 \\le x \\le 14$, $-30 \\le y \\le 20$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p16-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A model rocket",
     "stem": "A model rocket leaves a platform. Its height in meters after $t$ seconds is $h(t) = -4.9t^2 + 24.5t + 1.8$, until it lands.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write down a viewing window that shows the whole flight.",
       "sol": [
        {
         "p": "Time starts at zero and height is never negative, so only the right edge and the top edge need work."
        },
        {
         "w": "$t = -\\dfrac{24.5}{2(-4.9)} = 2.5$ and $h(2.5) = 32.4$ $(32.425)$",
         "r": "Find the highest point.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -4.9$, $b = 24.5$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$0 \\le x \\le 6$",
         "r": "The flight rises for $2.5$ s, so it lasts a little more than $5$ s.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "rising and falling back take equal times"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "$0 \\le y \\le 40$",
         "r": "Reach past the greatest height.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "outputs run from $0$ to $32.4$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "f": "[[plot 0 6 0 40 | fn -4.9*x^2+24.5*x+1.8 ; 0 5.07 | pt 2.5,32.4 n (2.5, 32.4) | xl time t (s) | yl height h (m) | step 1 10]]",
         "c": ""
        },
        {
         "k": "At $t = 6$ the formula gives about $-28$, so the landing comes before the right edge."
        },
        {
         "n": "Other windows are correct if the start, the highest point and the landing are all visible."
        }
       ],
       "ans": "For example $0 \\le x \\le 6$, $0 \\le y \\le 40$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the graph to find when the rocket lands. Give your answer to 3 significant figures.",
       "sol": [
        {
         "p": "Landing means height zero, so read the root on the right of the screen."
        },
        {
         "w": "G-Solv, ROOT on $y = -4.9x^2 + 24.5x + 1.8$",
         "r": "Find where the graph meets the $x$-axis.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$h(t) = 0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 5.07$ $(5.0724\\ldots)$ s",
         "r": "Read the positive root.",
         "m": "A1"
        },
        {
         "k": "It is a little more than twice $2.5$ s, as expected for a start above the ground."
        }
       ],
       "ans": "$5.07$ s"
      }
     ],
     "marks": 5
    },
    {
     "id": "u3-p16-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A window that misleads",
     "stem": "The cost, in dollars, of making $x$ bags in a day is $C(x) = 0.02x^2 - 6x + 700$, for $0 \\le x \\le 300$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A student uses the window $0 \\le x \\le 100$, $0 \\le y \\le 700$ and says, \"The more bags we make, the lower the cost.\" Explain what is wrong.",
       "sol": [
        {
         "p": "Find where the parabola turns and compare that with the edge of the student's screen."
        },
        {
         "f": "[[plot 0 100 0 700 | fn 0.02*x^2-6*x+700 | step 20 100 | xl bags x | yl cost C (dollars)]]",
         "c": "On this screen the graph only falls."
        },
        {
         "w": "$x = -\\dfrac{-6}{2(0.02)} = 150$",
         "r": "Find the axis of symmetry.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 0.02$, $b = -6$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "The cost rises again after $150$ bags, which is outside the window",
         "r": "Compare $150$ with the edge at $100$.",
         "m": "R1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "inputs go up to $300$, not $100$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "k": "$C(100) = 300$, $C(150) = 250$ and $C(200) = 300$, so the cost falls and then rises."
        }
       ],
       "ans": "The lowest cost is at $150$ bags, outside the window. After that the cost rises."
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down a window that shows the graph for the whole domain.",
       "sol": [
        {
         "p": "The domain gives the $x$ values. The outputs run from the lowest point to the higher of the two ends."
        },
        {
         "w": "$0 \\le x \\le 300$",
         "r": "Use the domain.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "$x$ from $0$ to $300$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "w": "$C(150) = 250$ and $C(0) = C(300) = 700$, so $0 \\le y \\le 800$",
         "r": "Cover the lowest and highest outputs.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "outputs run from $250$ to $700$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "f": "[[plot 0 300 0 800 | fn 0.02*x^2-6*x+700 | pt 150,250 s (150, 250) | step 50 200 | xl bags x | yl cost C (dollars)]]",
         "c": ""
        },
        {
         "k": "Both ends and the lowest point are inside the screen."
        }
       ],
       "ans": "For example $0 \\le x \\le 300$, $0 \\le y \\le 800$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "For which numbers of bags is the cost less than $400$ dollars?",
       "sol": [
        {
         "p": "Add the line at height $400$ and find where the curve is below it. A number of bags is a whole number."
        },
        {
         "w": "Graph $y = 0.02x^2 - 6x + 700$ and $y = 400$, then use G-Solv, ISCT",
         "r": "Find both crossings.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = C(x)$, $g(x) = 400$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = 63.4$ $(63.397\\ldots)$ and $x = 237$ $(236.602\\ldots)$",
         "r": "Read both points.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 300 0 800 | fn 0.02*x^2-6*x+700 | dash 0,400 | dots 63.4,400 236.6,400 | tag 63.4,400 ne 63.4 | tag 236.6,400 nw 236.6 | step 50 200 | xl bags x | yl cost C (dollars)]]",
         "c": "The curve is below the dashed line between the crossings."
        },
        {
         "w": "From $64$ to $236$ bags",
         "r": "Take the whole numbers between the crossings.",
         "m": "A1"
        },
        {
         "k": "$C(63) = 401.38$ is too high, and $C(64) = 397.92$ is low enough."
        }
       ],
       "ans": "From $64$ to $236$ bags"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Quadratics on the calculator",
   "skills": "3.18, 3.19",
   "topic": "Graphical applications of quadratics",
   "uses": [
    8
   ],
   "goal": "Use the calculator to find the vertex and roots of a parabola, and read them correctly.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p10-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $h(t) = -5t^2 + 20t + 1$, uses G-Solv, MAX, and says the greatest height is $2$ m. What went wrong?",
     "opts": [
      {
       "t": "$2$ is the time; the height is the $y$-value",
       "fb": "MAX shows both coordinates, and the height is the second one.",
       "ok": true
      },
      {
       "t": "The height is $1$ m, the constant term",
       "fb": "That is the height at $t = 0$.",
       "ok": false,
       "y": "Took the starting height for the greatest one."
      },
      {
       "t": "The command should be MIN",
       "fb": "Look at which way the parabola opens.",
       "ok": false,
       "y": "Chose the command for the lowest point."
      },
      {
       "t": "The calculator cannot find a maximum for a negative $a$",
       "fb": "A parabola that opens downward has a highest point.",
       "ok": false,
       "y": "Blamed the tool instead of reading the screen."
      }
     ],
     "sol": [
      {
       "p": "Decide what each coordinate of the point on the screen measures."
      },
      {
       "f": "[[plot 0 5 0 25 | fn -5*x^2+20*x+1 ; 0 4.05 | guide 2,0 2,21 | guide 0,21 2,21 | pt 2,21 ne (2, 21) | xl time t (s) | yl height h (m)]]",
       "c": "The time is read on the horizontal axis and the height on the vertical axis."
      },
      {
       "w": "The maximum is at $(2, 21)$, so the height is $21$ m after $2$ s",
       "r": "Take the second coordinate as the height.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$a = -5 < 0$, so the vertex is the highest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "Substituting, $h(2) = -20 + 40 + 1 = 21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p10-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which G-Solv command finds the $x$-intercepts of a graph on the calculator?",
     "opts": [
      {
       "t": "ROOT",
       "fb": "A root is an input that gives $y = 0$.",
       "ok": true
      },
      {
       "t": "MAX",
       "fb": "This finds the highest point.",
       "ok": false,
       "y": "Confused the intercepts with the turning point."
      },
      {
       "t": "ISCT",
       "fb": "This finds where two graphs cross.",
       "ok": false,
       "y": "Used the command for two graphs on one."
      },
      {
       "t": "Y-CAL",
       "fb": "This finds $y$ for a chosen $x$.",
       "ok": false,
       "y": "Chose the command that goes from $x$ to $y$."
      }
     ],
     "sol": [
      {
       "p": "An intercept on the $x$-axis is where the function equals zero."
      },
      {
       "f": "[[plot -3 6 -6 6 | grid | fn (x+1)*(x-4)*0.7 | pt -1,0 ne ROOT | pt 4,0 nw ROOT]]",
       "c": "ROOT finds the points where a graph crosses the $x$-axis."
      },
      {
       "w": "Use ROOT",
       "r": "It finds the inputs with output zero.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "ROOT looks for $f(x) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "For $y = x - 3$ the command reports $x = 3$, its only intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p10-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to solve $x^2 - 3x = 10$ with the root command of the calculator. What do you graph first?",
     "opts": [
      {
       "t": "$y = x^2 - 3x$",
       "fb": "The roots of that graph solve a different equation.",
       "ok": false,
       "y": "Left the $10$ behind."
      },
      {
       "t": "$y = x^2 - 3x - 10$",
       "fb": "Its roots are the solutions of the equation.",
       "ok": true
      },
      {
       "t": "$y = x^2 - 3x + 10$",
       "fb": "Move the $10$ to the left and check its sign.",
       "ok": false,
       "y": "Added the $10$ instead of subtracting it."
      },
      {
       "t": "$y = 10$",
       "fb": "A single flat line has no roots.",
       "ok": false,
       "y": "Graphed only one side of the equation."
      }
     ],
     "sol": [
      {
       "p": "The root command finds where a graph has height zero, so make one side of the equation zero."
      },
      {
       "w": "$x^2 - 3x - 10 = 0$",
       "r": "Subtract $10$ from both sides.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "ROOT looks for $y = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "f": "[[plot -5 8 -14 10 | grid | fn x^2-3*x-10 | pt -2,0 ne (−2, 0) | pt 5,0 nw (5, 0)]]",
       "c": "The roots of this graph are the solutions."
      },
      {
       "k": "At $x = 5$ and $x = -2$ the new expression is $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Vertex and roots",
     "stem": "Let $f(x) = x^2 - 7x + 4$. Use a graphing calculator. Give answers to 3 significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of the vertex.",
       "sol": [
        {
         "p": "The lowest point of an upward parabola is found with the minimum command."
        },
        {
         "w": "Graph $y = x^2 - 7x + 4$ and use G-Solv, MIN",
         "r": "Enter the function and find the lowest point.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "$a = 1 > 0$, so the vertex is a minimum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$(3.50, -8.25)$",
         "r": "Read the coordinates.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 8 -10 6 | fn x^2-7x+4 | pt 3.5,-8.25 s (3.5, −8.25)]]",
         "c": ""
        },
        {
         "k": "The formula $-\\tfrac{b}{2a}$ gives $3.5$ as well."
        }
       ],
       "ans": "$(3.50, -8.25)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the roots.",
       "sol": [
        {
         "p": "The roots are the two places where the graph crosses the $x$-axis."
        },
        {
         "w": "Use G-Solv, ROOT, then move right for the second",
         "r": "Read each crossing in turn.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the same graph as before"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$x = 0.628$ $(0.62771\\ldots)$ and $x = 6.37$ $(6.37228\\ldots)$",
         "r": "Round to 3 significant figures.",
         "m": "A1"
        },
        {
         "k": "The two roots add to $7$, which is $-\\tfrac{b}{a}$."
        }
       ],
       "ans": "$x = 0.628$ or $x = 6.37$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A thrown ball",
     "stem": "The height of a ball in meters after $t$ seconds is $h(t) = -4.9t^2 + 14t + 1.5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the maximum height of the ball and when it occurs.",
       "sol": [
        {
         "p": "The highest point of the graph gives both numbers at once."
        },
        {
         "w": "Graph $h$ with $t$ from $0$ to $4$ and use G-Solv, MAX",
         "r": "Choose a window that shows the peak.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "$a < 0$, so the vertex is a maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$11.5$ m at $t = 1.43$ s",
         "r": "Read the point.",
         "m": "A1"
        },
        {
         "k": "The formula gives $t = \\tfrac{14}{9.8}$, the same time."
        }
       ],
       "ans": "$11.5$ m after $1.43$ s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When does the ball hit the ground? Round to two decimal places.",
       "sol": [
        {
         "p": "The ground is height zero, and only a positive time makes sense."
        },
        {
         "w": "Use G-Solv, ROOT: $t = -0.104$ or $t = 2.96$ $(2.96059\\ldots)$",
         "r": "Find where the height is $0$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$h(t) = 0$ at ground level"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 2.96$ s; reject the negative time",
         "r": "The ball is thrown at $t = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 3.5 -2 14 | fn -4.9x^2+14x+1.5 ; 0 2.96 | pt 1.4286,11.5 n (1.43, 11.5) | pt 2.96,0 ne 2.96 | xl t (s) | yl h (m) | step 1 2]]",
         "c": ""
        },
        {
         "k": "Putting $t = 2.96$ into the formula gives a height near $0$."
        }
       ],
       "ans": "$2.96$ s"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Profit from a stall",
     "stem": "A stall's daily profit in dollars at a price of $p$ dollars is $P(p) = -0.8p^2 + 96p - 1500$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the profit at a price of $40$ dollars and at a price of $80$ dollars.",
       "sol": [
        {
         "p": "Each price goes into the same rule."
        },
        {
         "w": "$P(40) = -0.8(1600) + 96(40) - 1500 = 1060$",
         "r": "Substitute $p = 40$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$P(40)$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$P(80) = -0.8(6400) + 96(80) - 1500 = 1060$",
         "r": "Substitute $p = 80$.",
         "m": "A1"
        },
        {
         "k": "The two prices are $20$ each side of $60$, so a parabola gives them the same profit."
        }
       ],
       "ans": "$\\$1060$ at both prices"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the greatest profit and the price that gives it.",
       "sol": [
        {
         "p": "The maximum command on the calculator locates the top of the hill."
        },
        {
         "w": "G-Solv, MAX on $y = -0.8x^2 + 96x - 1500$",
         "r": "Find the highest point.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "maximum, since $a = -0.8$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Profit $1380$ dollars at a price of $60$ dollars",
         "r": "Read the coordinates.",
         "m": "A1"
        },
        {
         "k": "The axis $-\\tfrac{96}{2(-0.8)} = 60$ agrees with the calculator."
        }
       ],
       "ans": "$\\$1380$ at $\\$60$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which prices does the stall break even? Give answers to the nearest cent.",
       "sol": [
        {
         "p": "Breaking even means a profit of exactly zero."
        },
        {
         "w": "G-Solv, ROOT: $p = 18.47$ and $p = 101.53$",
         "r": "Find both crossings of the price axis.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$P(p) = 0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "Prices $18.47$ dollars and $101.53$ dollars",
         "r": "State both prices.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 125 -300 1700 | fn -0.8x^2+96x-1500 | pt 60,1380 n (60, 1380) | pt 18.47,0 nw 18.47 | pt 101.53,0 ne 101.53 | step 20 500]]",
         "c": ""
        },
        {
         "k": "The two prices are equally far from $60$, about $41.53$ each."
        }
       ],
       "ans": "$\\$18.47$ and $\\$101.53$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 11,
   "title": "Intervals and systems with parabolas",
   "skills": "3.20, 3.21, 3.22",
   "topic": "Graphical applications of quadratics",
   "uses": [
    10,
    4
   ],
   "goal": "Find when a quadratic is above or below a value, and where parabolas meet lines or each other.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The height of a model rocket is $h(t) = -5t^2 + 20t$ meters. For which times is it higher than $15$ m?",
     "opts": [
      {
       "t": "$1 < t < 3$",
       "fb": "The graph is above the line $y = 15$ between the two crossings.",
       "ok": true
      },
      {
       "t": "$t = 1$ and $t = 3$ only",
       "fb": "At those instants it is exactly $15$ m.",
       "ok": false,
       "y": "Gave the crossing times instead of the interval."
      },
      {
       "t": "$t > 1$",
       "fb": "After $t = 3$ it is below $15$ m again.",
       "ok": false,
       "y": "Forgot that the rocket comes down."
      },
      {
       "t": "$t < 1$ or $t > 3$",
       "fb": "Outside the crossings the rocket is lower.",
       "ok": false,
       "y": "Took the region below the line."
      }
     ],
     "sol": [
      {
       "p": "Compare the parabola with a horizontal line at the given height."
      },
      {
       "w": "$-5t^2 + 20t = 15$ gives $t = 1$ or $t = 3$",
       "r": "Find where the height is exactly $15$ m.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(t) = -5t^2 + 20t$, $g(t) = 15$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "f": "[[plot 0 5 0 24 | fn -5*x^2+20*x ; 0 4 | ha 15 | guide 1,0 1,15 | guide 3,0 3,15 | pt 1,15 nw (1, 15) | pt 3,15 ne (3, 15) | xl time t (s) | yl height h (m)]]",
       "c": "The rocket is above the dashed line between the two times."
      },
      {
       "w": "Higher than $15$ m for $1 < t < 3$",
       "r": "The parabola opens downward, so it is above the line between the crossings.",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "the difference $h - 15$ is positive between its roots"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "At $t = 2$ the height is $20$ m, above $15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p11-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many points can a straight line and a parabola have in common?",
     "opts": [
      {
       "t": "Up to $4$",
       "fb": "Solving gives a quadratic equation, with at most two roots.",
       "ok": false,
       "y": "Counted as if the line bent."
      },
      {
       "t": "$0$ or $2$ only",
       "fb": "A tangent line meets it once.",
       "ok": false,
       "y": "Forgot the tangent case."
      },
      {
       "t": "Exactly $2$",
       "fb": "A line far below a parabola that opens upward misses it.",
       "ok": false,
       "y": "Assumed every line crosses twice."
      },
      {
       "t": "$0$, $1$ or $2$",
       "fb": "A line can miss it, touch it, or cross it twice.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Setting the two expressions equal gives a quadratic equation, so count its possible roots."
      },
      {
       "f": "[[plot -4 5 -4 9 | grid | fn x^2 | fd x+2 | fd 2*x-1 | fd x-3 | tag -3.2,-1.4 se two | tag 4.1,7.8 nw one | tag 2,-1.3 se none]]",
       "c": "Three dashed lines: one meets the curve twice, one touches it and one misses it."
      },
      {
       "w": "Parabola $=$ line is a quadratic equation, such as $x^2 = 2x + 3$",
       "r": "Set the parabola equal to the line.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "zero, one or two real roots"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "With $y = x^2$, the lines $y = -1$, $y = 0$ and $y = 1$ give $0$, $1$ and $2$ points."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Where do $y = x^2$ and $y = 8 - x^2$ meet?",
     "opts": [
      {
       "t": "Only $(2, 4)$",
       "fb": "Squaring to $4$ has two answers.",
       "ok": false,
       "y": "Took only the positive root."
      },
      {
       "t": "$(-4, 16)$ and $(4, 16)$",
       "fb": "$2x^2 = 8$ gives $x^2 = 4$.",
       "ok": false,
       "y": "Forgot to halve before taking the root."
      },
      {
       "t": "$(4, 2)$ and $(4, -2)$",
       "fb": "The first coordinate is $x$.",
       "ok": false,
       "y": "Swapped the coordinates."
      },
      {
       "t": "$(-2, 4)$ and $(2, 4)$",
       "fb": "Both values of $x$ give the same height.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "At a meeting point the two heights are equal, so set the expressions equal."
      },
      {
       "f": "[[plot -5 5 -2 10 | grid | fn x^2 | fd 8-x^2 | pt -2,4 w (−2, 4) | pt 2,4 e (2, 4)]]",
       "c": "The two parabolas meet twice."
      },
      {
       "w": "$x^2 = 8 - x^2$, so $x^2 = 4$ and $x = \\pm 2$",
       "r": "Solve the resulting equation.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$x^2 = 4$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "Each point satisfies $y = 8 - x^2$: $8 - 4 = 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A parabola and a line",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $y = x^2 - 2x - 3$ and $y = x + 1$.",
       "sol": [
        {
         "p": "Both equations give $y$, so set the right sides equal."
        },
        {
         "h": "Method 1: Algebra"
        },
        {
         "w": "$x^2 - 2x - 3 = x + 1$",
         "r": "Equate the two expressions.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y = x + 1$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$x^2 - 3x - 4 = 0$, so $x = -1$ or $x = 4$",
         "r": "Collect terms and factor.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$(x + 1)(x - 4) = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "Points $(-1, 0)$ and $(4, 5)$",
         "r": "Find each $y$ from the line.",
         "m": "A1"
        },
        {
         "h": "Method 2: Calculator"
        },
        {
         "w": "Graph both and use G-Solv, ISCT",
         "r": "Find each intersection.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = x^2 - 2x - 3$, $g(x) = x + 1$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$(-1, 0)$",
         "r": "Read the first point.",
         "m": "A1"
        },
        {
         "w": "$(4, 5)$",
         "r": "Move right and read the second.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -3 6 -5 8 | fn x^2-2x-3 | line 1,1 | pt -1,0 nw (−1, 0) | pt 4,5 se (4, 5)]]",
         "c": ""
        },
        {
         "k": "Both points make $y = x + 1$ and the quadratic equal: at $x = 4$ each is $5$."
        }
       ],
       "ans": "$(-1, 0)$ and $(4, 5)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A drone",
     "stem": "A drone's height in meters after $t$ seconds is $h(t) = -2t^2 + 16t + 3$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For how long is the drone higher than $27$ m?",
       "sol": [
        {
         "p": "Find the two times at exactly $27$ m, then measure the stretch of time between them."
        },
        {
         "f": "[[plot -1 9 -5 40 | fn -2x^2+16x+3 | dash 0,27 | dots 2,27 6,27 | xl t (s) | yl h (m) | step 2 10]]",
         "c": "The drone is higher than $27$ m between the two marked times."
        },
        {
         "w": "$-2t^2 + 16t + 3 = 27$, so $t^2 - 8t + 12 = 0$",
         "r": "Set the height equal to $27$ and simplify by $-2$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "dividing by $-2$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$t = 2$ or $t = 6$",
         "r": "Factor, or use G-Solv, ISCT.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$(t - 2)(t - 6) = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$6 - 2 = 4$ seconds",
         "r": "The height is above $27$ m between these times.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$h - 27$ is positive between its roots"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "k": "At $t = 4$ the drone is at $35$ m, above $27$."
        }
       ],
       "ans": "$4$ seconds"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two parabolas",
     "stem": "Let $f(x) = x^2 - 4x + 1$ and $g(x) = -x^2 + 2x + 9$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the points where the two graphs meet.",
       "sol": [
        {
         "p": "Equal heights means the expressions are equal, which leaves a quadratic."
        },
        {
         "f": "[[plot -3 6 -5 13 | fn x^2-4x+1 | fd -x^2+2x+9 | dots -1,6 4,1 | tag 5.2,8.5 w f | tag 3.4,6.3 e g]]",
         "c": "$f$ opens upward and $g$ opens downward, so expect two meeting points."
        },
        {
         "w": "$x^2 - 4x + 1 = -x^2 + 2x + 9$",
         "r": "Set the two functions equal.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = g(x)$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x^2 - 3x - 4 = 0$, so $x = -1$ or $x = 4$",
         "r": "Collect terms, divide by $2$ and factor.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$(x + 1)(x - 4) = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$(-1, 6)$ and $(4, 1)$",
         "r": "Substitute into $f$.",
         "m": "A1"
        },
        {
         "k": "$g(-1) = 6$ and $g(4) = 1$ agree with $f$."
        }
       ],
       "ans": "$(-1, 6)$ and $(4, 1)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest vertical distance between the graphs for $-1 \\le x \\le 4$.",
       "sol": [
        {
         "p": "Subtract the lower graph from the upper one; the result is a parabola with a highest point."
        },
        {
         "f": "[[plot -3 6 -5 13 | fn x^2-4x+1 | fd -x^2+2x+9 | dots -1,6 4,1 | seg 1,-2 1,10 cc | tag 1,4 e d(x) | tag 5.2,8.5 w f | tag 3.4,6.3 e g]]",
         "c": "Between the meeting points $g$ is above $f$, so subtract $f$ from $g$."
        },
        {
         "w": "$d(x) = g(x) - f(x) = -2x^2 + 6x + 8$",
         "r": "Let $d$ be the vertical distance. Form the difference, with $g$ on top.",
         "m": "M1",
         "rules": [
          [
           "Vertical distance",
           "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
           "$g$ is above $f$ between the meeting points"
          ]
         ],
         "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
        },
        {
         "w": "$x = -\\dfrac{6}{2(-2)} = 1.5$",
         "r": "Find the axis of the difference.",
         "m": "A1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$, $b = 6$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$d(1.5) = 12.5$",
         "r": "Evaluate at the axis.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ the gap is $12$, slightly less than $12.5$."
        }
       ],
       "ans": "$12.5$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "Quadratic inequalities",
   "skills": "3.23, 3.24",
   "topic": "Linear and quadratic inequalities",
   "uses": [
    8,
    "u1.8"
   ],
   "goal": "Solve quadratic inequalities with a graph or a sign diagram, and write the answer in three ways.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which describes the solutions of $(x - 2)(x + 5) < 0$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$x < 2$",
       "fb": "At $x = -10$ the product is positive.",
       "ok": false,
       "y": "Used one factor only."
      },
      {
       "t": "$x < -5$ or $x > 2$",
       "fb": "There both factors have the same sign, so the product is positive.",
       "ok": false,
       "y": "Took the outside of the roots."
      },
      {
       "t": "$-5 < x < 2$",
       "fb": "The product is negative between the two roots.",
       "ok": true
      },
      {
       "t": "$-2 < x < 5$",
       "fb": "The roots are $2$ and $-5$.",
       "ok": false,
       "y": "Changed the signs of the roots."
      }
     ],
     "sol": [
      {
       "p": "Mark the roots and decide on which side of them the product is negative."
      },
      {
       "f": "[[plot -7 4 -14 8 | 1,3,-10 | pt -5,0 ne −5 | pt 2,0 nw 2]]",
       "c": "The graph is below the x-axis between the roots."
      },
      {
       "w": "Roots $-5$ and $2$; negative between them",
       "r": "Read where each factor is zero.",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$a = 1 > 0$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "At $x = 0$ the product is $-10$, which is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p12-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the solution of $x^2 > 9$?",
     "opts": [
      {
       "t": "$-3 < x < 3$",
       "fb": "There the squares are smaller than $9$.",
       "ok": false,
       "y": "Chose the inside instead of the outside."
      },
      {
       "t": "$x < -3$ or $x > 3$",
       "fb": "Numbers far from zero in either direction have large squares.",
       "ok": true
      },
      {
       "t": "$x > 3$",
       "fb": "$(-4)^2 = 16$ is also greater than $9$.",
       "ok": false,
       "y": "Took square roots as if only positive numbers existed."
      },
      {
       "t": "$x > \\pm 3$",
       "fb": "That is not a single statement.",
       "ok": false,
       "y": "Wrote the roots into the inequality."
      }
     ],
     "sol": [
      {
       "p": "Treat the two roots as the borders and test each region."
      },
      {
       "w": "$x^2 - 9 = (x - 3)(x + 3)$",
       "r": "Move $9$ across and factor.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 3$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "f": "[[plot -6 6 -11 14 | grid | fn x^2-9 | pt -3,0 ne −3 | pt 3,0 nw 3 | tag -4.8,5 e + | tag 4.8,5 w + | tag 0.6,-4 e −]]",
       "c": "The graph of $y = x^2 - 9$ is above the axis outside the roots."
      },
      {
       "w": "Positive outside the roots",
       "r": "The parabola opens upward.",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "roots $-3$ and $3$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "$x = -5$ gives $25 > 9$, and $x = 0$ does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p12-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the solution set of $x^2 + 4 < 0$?",
     "opts": [
      {
       "t": "$-2 < x < 2$",
       "fb": "These values make $x^2 + 4$ positive.",
       "ok": false,
       "y": "Solved $x^2 - 4 < 0$ instead."
      },
      {
       "t": "$x < -2$",
       "fb": "A square is never negative.",
       "ok": false,
       "y": "Took $x^2 = -4$ to have a negative root."
      },
      {
       "t": "No solutions",
       "fb": "The left side is at least $4$.",
       "ok": true
      },
      {
       "t": "All real numbers",
       "fb": "At $x = 0$ the value is $4$, which is not below $0$.",
       "ok": false,
       "y": "Reversed the meaning of the inequality."
      }
     ],
     "sol": [
      {
       "p": "Ask what values $x^2$ can take before solving anything."
      },
      {
       "f": "[[plot -4 4 -2 12 | grid | fn x^2+4 | pt 0,4 e (0, 4)]]",
       "c": "The graph of $y = x^2 + 4$ is never below the $x$-axis."
      },
      {
       "w": "$x^2 + 4 \\ge 4 > 0$",
       "r": "A square is at least zero.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "The graph of $y = x^2 + 4$ stays wholly above the $x$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor and sign",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^2 - 7x + 10 \\le 0$.",
       "sol": [
        {
         "p": "Find where the expression is zero, then keep the side that matches the sign."
        },
        {
         "w": "$(x - 2)(x - 5) \\le 0$",
         "r": "Factor the left side.",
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
         "w": "Zeros at $x = 2$ and $x = 5$",
         "r": "Read each factor.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "each factor gives one zero"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[nl 0 7 | [2,5]]]",
         "c": ""
        },
        {
         "w": "$2 \\le x \\le 5$, or $[2, 5]$",
         "r": "A parabola opening upward is below zero between its zeros.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1 > 0$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "k": "At $x = 3$ the value is $-2$, and at $x = 6$ it is $4$."
        }
       ],
       "ans": "$2 \\le x \\le 5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use a sign diagram",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^2 + 2x - 15 > 0$ using a sign diagram.",
       "sol": [
        {
         "p": "The expression changes sign only at its zeros, so test one value in each region."
        },
        {
         "w": "$(x + 5)(x - 3) > 0$, zeros $-5$ and $3$",
         "r": "Factor and find the zeros.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "factors $x + 5$ and $x - 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "Test $x = -6$: $(-1)(-9) = 9 > 0$",
         "r": "Sample the left region.",
         "m": "A1",
         "rules": [
          [
           "Test point",
           "a point that makes the inequality true lies in the shaded region",
           "one value shows the sign of its region"
          ]
         ],
         "y": "The boundary splits the plane, and all points on one side give the same result."
        },
        {
         "w": "Test $x = 0$: $-15 < 0$; test $x = 4$: $9 > 0$",
         "r": "Sample the other regions.",
         "m": "A1",
         "rules": [
          [
           "Test point",
           "a point that makes the inequality true lies in the shaded region",
           "the sign can change only at a zero"
          ]
         ],
         "y": "The boundary splits the plane, and all points on one side give the same result."
        },
        {
         "w": "$x < -5$ or $x > 3$, or $(-\\infty, -5) \\cup (3, \\infty)$",
         "r": "Keep the positive regions.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "round brackets leave out $-5$ and $3$"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -8 6 | (-oo,-5) U (3,oo)]]",
         "c": ""
        },
        {
         "k": "The value $x = -5$ gives exactly $0$, so it is correctly left out."
        }
       ],
       "ans": "$x < -5$ or $x > 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Negative leading coefficient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $-2x^2 + 3x + 5 \\ge 0$.",
       "sol": [
        {
         "p": "A negative leading coefficient turns the parabola over, so check which side is positive."
        },
        {
         "w": "$2x^2 - 3x - 5 \\le 0$",
         "r": "Multiply by $-1$ and reverse the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -1$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "f": "[[plot -4 5 -8 8 | grid | fn -2*x^2+3*x+5 | pt -1,0 nw −1 | pt 2.5,0 ne 5/2]]",
         "c": "The graph of $y = -2x^2 + 3x + 5$ is above the axis between the zeros."
        },
        {
         "w": "$(2x - 5)(x + 1) \\le 0$, zeros $-1$ and $\\dfrac52$",
         "r": "Factor and find the zeros.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$2x - 5 = 0$ or $x + 1 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$-1 \\le x \\le \\dfrac52$",
         "r": "Keep the region between the zeros.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$2x^2 - 3x - 5$ is negative between its zeros"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "k": "At $x = 0$ the original gives $5 \\ge 0$, and at $x = 3$ it gives $-4$."
        }
       ],
       "ans": "$-1 \\le x \\le \\dfrac52$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A rectangle has width $x$ cm and length $x + 4$ cm. Its area must be less than $45$ cm². Which widths are possible?",
       "sol": [
        {
         "p": "Write the area condition as an inequality, and remember that a width is positive."
        },
        {
         "w": "$x(x + 4) < 45$, so $x^2 + 4x - 45 < 0$",
         "r": "Form the inequality and bring everything left.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = x + 4$, $w = x$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "f": "[[plot -12 8 -55 40 | grid | fn x^2+4*x-45 | pt -9,0 ne −9 | pt 5,0 nw 5]]",
         "c": "The graph of $y = x^2 + 4x - 45$ is below the axis between the roots."
        },
        {
         "w": "$(x + 9)(x - 5) < 0$, so $-9 < x < 5$",
         "r": "Factor and pick the negative region.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "negative between $-9$ and $5$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "w": "$0 < x < 5$",
         "r": "A width must be greater than zero.",
         "m": "A1"
        },
        {
         "k": "A width of $4$ gives area $32 < 45$, and $5$ gives exactly $45$."
        }
       ],
       "ans": "$0 < x < 5$ (cm)"
      }
     ],
     "marks": 6
    },
    {
     "id": "u3-p12-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two conditions at once",
     "stem": "Let $f(x) = x^2 - 2x - 8$ and $g(x) = x + 10$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $f(x) \\ge 0$.",
       "sol": [
        {
         "p": "Factor to find the zeros, then keep the parts where the parabola is on or above the axis."
        },
        {
         "w": "$(x - 4)(x + 2) \\ge 0$, zeros $-2$ and $4$",
         "r": "Factor and find the zeros.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x - 4 = 0$ or $x + 2 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x \\le -2$ or $x \\ge 4$",
         "r": "Keep the regions outside the zeros.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1 > 0$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "k": "Test a point in each region: $f(-3) = 7$, $f(0) = -8$ and $f(5) = 7$."
        }
       ],
       "ans": "$x \\le -2$ or $x \\ge 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $f(x) \\le g(x)$.",
       "sol": [
        {
         "p": "Compare the difference of the two functions with zero, and it becomes an ordinary quadratic inequality."
        },
        {
         "w": "$x^2 - 2x - 8 \\le x + 10$, so $x^2 - 3x - 18 \\le 0$",
         "r": "Subtract $x + 10$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $x + 10$ keeps $\\le$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$(x - 6)(x + 3) \\le 0$, zeros $-3$ and $6$",
         "r": "Factor and find the zeros.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x - 6 = 0$ or $x + 3 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$-3 \\le x \\le 6$",
         "r": "Keep the region between the zeros.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1 > 0$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "k": "At $x = 0$: $-8 \\le 10$ is true. At $x = 7$: $27 \\le 17$ is false."
        }
       ],
       "ans": "$-3 \\le x \\le 6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Hence find all values of $x$ for which $0 \\le f(x) \\le g(x)$.",
       "sol": [
        {
         "p": "The statement joins two conditions with \"and\", so only values in both answers count."
        },
        {
         "f": "[[nl -5 8 | (-oo,-2] U [4,oo)]]",
         "c": "Answer to (a), where $f(x) \\ge 0$."
        },
        {
         "f": "[[nl -5 8 | [-3,6]]]",
         "c": "Answer to (b), where $f(x) \\le g(x)$."
        },
        {
         "f": "[[nl -5 8 | [-3,-2] U [4,6]]]",
         "c": "The overlap of the two."
        },
        {
         "w": "Both conditions must be true, so take the overlap",
         "r": "Combine the answers to (a) and (b).",
         "m": "M1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "this is an AND statement"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "$-3 \\le x \\le -2$ or $4 \\le x \\le 6$",
         "r": "Write the two pieces.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "the overlap is in two pieces"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "f": "[[plot -5 8 -11 22 | grid | fd x^2-2*x-8 | line 1,10 | fn x^2-2*x-8 ; -3 -2 | fn x^2-2*x-8 ; 4 6 | dots -3,7 -2,0 4,0 6,16 | step 1 5]]",
         "c": "In the two solid pieces the parabola is on or above the $x$-axis and on or below the line."
        },
        {
         "k": "$x = 5$ gives $0 \\le 7 \\le 15$, true. $x = 0$ gives $f(0) = -8$, which fails."
        }
       ],
       "ans": "$-3 \\le x \\le -2$ or $4 \\le x \\le 6$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "The discriminant and missing numbers",
   "skills": "3.25",
   "topic": "Discriminant applications",
   "uses": [
    8,
    "u2.10"
   ],
   "goal": "Use the discriminant to count solutions and to find missing coefficients.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p13-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many $x$-intercepts does $y = 4x^2 - 12x + 9$ have?",
     "opts": [
      {
       "t": "One",
       "fb": "The discriminant is zero, so the graph touches the axis.",
       "ok": true
      },
      {
       "t": "None",
       "fb": "That needs a negative discriminant.",
       "ok": false,
       "y": "Read a zero discriminant as negative."
      },
      {
       "t": "Infinitely many",
       "fb": "Only a line along the axis would do that.",
       "ok": false,
       "y": "Confused a touching point with a whole segment."
      },
      {
       "t": "Two",
       "fb": "That needs a positive discriminant.",
       "ok": false,
       "y": "Assumed every quadratic crosses twice."
      }
     ],
     "sol": [
      {
       "p": "Count roots without solving: the discriminant does that."
      },
      {
       "f": "[[plot -2 5 -2 12 | grid | fn 4*x^2-12*x+9 | dots 1.5,0]]",
       "c": "The graph touches the $x$-axis once."
      },
      {
       "w": "$(-12)^2 - 4(4)(9) = 144 - 144 = 0$",
       "r": "Compute the discriminant.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 4$, $b = -12$, $c = 9$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "The expression is $(2x - 3)^2$, zero only at $x = 1.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p13-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For which values of $k$ does $x^2 + 6x + k = 0$ have two different real solutions?",
     "opts": [
      {
       "t": "$k < 36$",
       "fb": "The factor $4$ multiplies $k$.",
       "ok": false,
       "y": "Left out the $4$ in the discriminant."
      },
      {
       "t": "$k > 9$",
       "fb": "Then $36 - 4k$ is negative.",
       "ok": false,
       "y": "Turned the inequality the wrong way."
      },
      {
       "t": "$k = 9$",
       "fb": "That gives a repeated root.",
       "ok": false,
       "y": "Gave the boundary case."
      },
      {
       "t": "$k < 9$",
       "fb": "The discriminant $36 - 4k$ is positive.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two solutions means the discriminant is positive, which becomes an inequality in $k$."
      },
      {
       "w": "$36 - 4k > 0$, so $k < 9$",
       "r": "Set up and solve the inequality.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = 6$, $c = k$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -8 2 -6 10 | grid | fd (x+3)^2 | fn (x+3)^2-4 | tag -1.4,8 w k = 9 | tag -4.4,-3 w k = 5]]",
       "c": "With $k = 9$ the graph touches the axis. A smaller $k$ moves it down, so it crosses twice."
      },
      {
       "k": "With $k = 8$ the roots are $-2$ and $-4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the discriminant of $x^2 - 3x - 5 = 0$?",
     "opts": [
      {
       "t": "$29$",
       "fb": "$(-3)^2 - 4(1)(-5) = 9 + 20$.",
       "ok": true
      },
      {
       "t": "$14$",
       "fb": "The formula squares $b$.",
       "ok": false,
       "y": "Doubled $b$ instead of squaring it."
      },
      {
       "t": "$-29$",
       "fb": "The square of $-3$ is positive.",
       "ok": false,
       "y": "Took $(-3)^2$ as negative."
      },
      {
       "t": "$-11$",
       "fb": "The product $-4 \\times 1 \\times (-5)$ is positive.",
       "ok": false,
       "y": "Lost a negative sign from $c$."
      }
     ],
     "sol": [
      {
       "p": "Put each coefficient with its own sign into the formula."
      },
      {
       "w": "$(-3)^2 - 4(1)(-5) = 29$",
       "r": "Substitute carefully.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$b = -3$, $c = -5$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -4 7 -9 9 | grid | fn x^2-3*x-5 | dots -1.193,0 4.193,0]]",
       "c": "The discriminant is positive, and the graph crosses the $x$-axis twice."
      },
      {
       "k": "A positive value agrees with the graph crossing the axis on both sides of zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Count the roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Without solving, find how many real solutions $3x^2 + 2x + 5 = 0$ has.",
       "sol": [
        {
         "p": "The number of real roots is decided by the sign of one expression."
        },
        {
         "w": "$2^2 - 4(3)(5) = -56$",
         "r": "Compute the discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 3$, $b = 2$, $c = 5$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "f": "[[plot -4 4 -2 16 | grid | fn 3*x^2+2*x+5]]",
         "c": "The graph of $y = 3x^2 + 2x + 5$ never reaches the $x$-axis."
        },
        {
         "w": "No real solutions, because $-56 < 0$",
         "r": "Interpret the sign.",
         "m": "A1"
        },
        {
         "k": "The smallest value of $3x^2 + 2x + 5$ is above zero, at $x = -\\tfrac13$."
        }
       ],
       "ans": "None"
      }
     ],
     "marks": 2
    },
    {
     "id": "u3-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two different roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the values of $k$ for which $kx^2 - 6x + 3 = 0$ has two different real solutions.",
       "sol": [
        {
         "p": "The unknown sits in the leading coefficient, so it must stay nonzero too."
        },
        {
         "w": "$(-6)^2 - 4(k)(3) = 36 - 12k$",
         "r": "Write the discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = k$, $b = -6$, $c = 3$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$36 - 12k > 0$",
         "r": "Require two solutions.",
         "m": "A1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "two solutions need a positive value"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$k < 3$",
         "r": "Solve the inequality.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "dividing by $-12$ reverses the sign"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "f": "[[plot -1 4 -4 7 | grid | fn -6*x+3 | pt 0.5,0 ne (1/2, 0)]]",
         "c": "With $k = 0$ the equation is only $-6x + 3 = 0$. A line crosses the axis once, so $0$ is left out."
        },
        {
         "w": "$k < 3$ and $k \\ne 0$",
         "r": "With $k = 0$ there is no $x^2$ term, only one root.",
         "m": "R1"
        },
        {
         "k": "For $k = 2$ the discriminant is $12$; for $k = 4$ it is $-12$."
        }
       ],
       "ans": "$k < 3$, $k \\ne 0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A quadratic inequality in m",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Find the values of $m$ for which $x^2 + (m - 2)x + 4 = 0$ has two different real solutions. Show your method with a diagram.",
       "sol": [
        {
         "p": "The condition on the discriminant is itself a quadratic inequality in $m$."
        },
        {
         "w": "$(m - 2)^2 - 4(1)(4) = (m - 2)^2 - 16$",
         "r": "Write the discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = m - 2$, $c = 4$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$(m - 2)^2 - 16 > 0$",
         "r": "Two different solutions need it positive.",
         "m": "A1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "the strict sign keeps the roots different"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$(m - 6)(m + 2) > 0$",
         "r": "Factor as a difference of squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$(m - 2)^2 - 4^2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "[[plot -5 9 -20 24 | 1,-4,-12 | pt -2,0 ne −2 | pt 6,0 nw 6 | xl m | step 2 8]]",
         "r": "The discriminant is positive where this graph is above the axis.",
         "m": "A1"
        },
        {
         "w": "$m < -2$ or $m > 6$",
         "r": "Keep the outside of the zeros.",
         "m": "A1"
        },
        {
         "k": "At $m = 0$ the discriminant is $-12$, and at $m = 8$ it is $20$."
        }
       ],
       "ans": "$m < -2$ or $m > 6$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Tangent lines and the discriminant",
   "skills": "3.26",
   "topic": "Discriminant applications",
   "uses": [
    13,
    4
   ],
   "goal": "A line that touches a parabola gives an equation with one repeated solution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u3-p14-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A line is a tangent to a parabola. What is true of the equation that gives their meeting points?",
     "opts": [
      {
       "t": "Its discriminant is zero",
       "fb": "There is exactly one meeting point.",
       "ok": true
      },
      {
       "t": "Its constant term is zero",
       "fb": "The constant depends on where the line is.",
       "ok": false,
       "y": "Looked at one coefficient instead of the whole test."
      },
      {
       "t": "Its discriminant is negative",
       "fb": "That gives no meeting point.",
       "ok": false,
       "y": "Chose the case of a line that misses."
      },
      {
       "t": "Its discriminant is positive",
       "fb": "That gives two meeting points.",
       "ok": false,
       "y": "Chose the case of a line that cuts through."
      }
     ],
     "sol": [
      {
       "p": "Touching means meeting once, so think about how many roots are allowed."
      },
      {
       "f": "[[plot -4 5 -3 9 | grid | fn x^2 | fd 2*x-1 | pt 1,1 e (1, 1)]]",
       "c": "For example, this line touches the parabola at one point."
      },
      {
       "w": "One meeting point means one root",
       "r": "Link the picture to the equation.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$b^2 - 4ac = 0$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "The line $y = 0$ touches $y = (x - 3)^2$ once, and $(x - 3)^2 = 0$ has discriminant $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p14-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For which $c$ is the line $y = 4x + c$ a tangent to $y = x^2$?",
     "opts": [
      {
       "t": "$c = -16$",
       "fb": "The discriminant is $16 + 4c$.",
       "ok": false,
       "y": "Left out the factor $4$."
      },
      {
       "t": "$c = 4$",
       "fb": "Moving $c$ across changes its sign.",
       "ok": false,
       "y": "Kept the sign of $c$ when moving it."
      },
      {
       "t": "$c = -4$",
       "fb": "$x^2 - 4x - c = 0$ then has discriminant $0$.",
       "ok": true
      },
      {
       "t": "$c = 0$",
       "fb": "That line cuts the parabola twice.",
       "ok": false,
       "y": "Assumed a tangent must pass through the origin."
      }
     ],
     "sol": [
      {
       "p": "Put the line into the parabola and demand a repeated root."
      },
      {
       "w": "$x^2 = 4x + c$, so $x^2 - 4x - c = 0$",
       "r": "Equate and rearrange.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y = 4x + c$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$16 + 4c = 0$, so $c = -4$",
       "r": "Set the discriminant to zero.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -4$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -4 6 -6 12 | grid | fn x^2 | fd 4*x-4 | pt 2,4 e (2, 4)]]",
       "c": "The line touches the parabola at one point."
      },
      {
       "k": "Then $x^2 - 4x + 4 = (x - 2)^2$, one root."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p14-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The line $y = mx$ touches $y = x^2 + 1$. What can $m$ be?",
     "opts": [
      {
       "t": "$2$ only",
       "fb": "A negative slope also works, by symmetry.",
       "ok": false,
       "y": "Took only the positive root."
      },
      {
       "t": "$1$ or $-1$",
       "fb": "Then $m^2 - 4 < 0$, so there is no meeting.",
       "ok": false,
       "y": "Chose slopes that miss the curve."
      },
      {
       "t": "$2$ or $-2$",
       "fb": "The discriminant $m^2 - 4$ is zero.",
       "ok": true
      },
      {
       "t": "$4$ only",
       "fb": "$m^2 = 4$, not $m = 4$.",
       "ok": false,
       "y": "Stopped at the square."
      }
     ],
     "sol": [
      {
       "p": "Meeting once means the equation from equating both has a zero discriminant."
      },
      {
       "w": "$x^2 - mx + 1 = 0$",
       "r": "Equate the line and the parabola.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y = mx$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$m^2 - 4 = 0$, so $m = \\pm 2$",
       "r": "Set the discriminant to zero.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$b = -m$, $c = 1$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -4 4 -3 8 | grid | fn x^2+1 | fd 2*x | fd -2*x | pt 1,2 e (1, 2) | pt -1,2 w (−1, 2)]]",
       "c": "There is one tangent through the origin on each side."
      },
      {
       "k": "With $m = 2$ the equation is $(x - 1)^2 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u3-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Show it touches",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $y = 2x - 1$ is a tangent to $y = x^2$, and find the point of contact.",
       "sol": [
        {
         "p": "Show that the two equations have exactly one common solution."
        },
        {
         "w": "$x^2 = 2x - 1$, so $x^2 - 2x + 1 = 0$",
         "r": "Equate and rearrange.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y = 2x - 1$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$(x - 1)^2 = 0$: a repeated root, so the line is a tangent",
         "r": "Factor and conclude.",
         "m": "R1",
         "rules": [
          [
           "Discriminant",
           "$b^2 - 4ac = 0$ gives one repeated root",
           "$(-2)^2 - 4 = 0$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
        },
        {
         "w": "Point $(1, 1)$",
         "r": "Put $x = 1$ into the line.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 4 -3 8 | 1,0,0 | line 2,-1 | pt 1,1 se (1, 1)]]",
         "c": ""
        },
        {
         "k": "The point $(1, 1)$ is on both graphs."
        }
       ],
       "ans": "Tangent at $(1, 1)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u3-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find c",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $c$ so that $y = -4x + c$ is a tangent to $y = x^2 + 2x + 5$, and give the point of contact.",
       "sol": [
        {
         "p": "Collect everything on one side, then the repeated-root condition fixes $c$."
        },
        {
         "w": "$x^2 + 6x + 5 - c = 0$",
         "r": "Equate the line and the curve.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y = -4x + c$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$36 - 4(5 - c) = 0$",
         "r": "Set the discriminant to zero.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = 6$, $c$ term $5 - c$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$c = -4$",
         "r": "Solve $16 + 4c = 0$.",
         "m": "A1"
        },
        {
         "w": "$(x + 3)^2 = 0$, so $x = -3$ and $y = 8$",
         "r": "Find the point.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 4 -3 20 | grid | fn x^2+2*x+5 | fd -4*x-4 | pt -3,8 w (−3, 8)]]",
         "c": "The line touches the parabola at $(-3, 8)$."
        },
        {
         "k": "The curve at $x = -3$ is $9 - 6 + 5 = 8$, the same as the line $12 - 4$."
        }
       ],
       "ans": "$c = -4$, point $(-3, 8)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u3-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two tangents through a point",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the two values of $m$ for which $y = mx - 7$ is a tangent to $y = x^2 - 5x + 2$.",
       "sol": [
        {
         "p": "The unknown slope appears in the middle coefficient, giving two possible lines."
        },
        {
         "w": "$x^2 - (5 + m)x + 9 = 0$",
         "r": "Equate and collect.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y = mx - 7$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$(5 + m)^2 - 36 = 0$",
         "r": "Set the discriminant to zero.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$b = -(5 + m)$, $c = 9$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$5 + m = \\pm 6$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$(5 + m)^2 = 36$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$m = 1$ or $m = -11$",
         "r": "Subtract $5$.",
         "m": "A1"
        },
        {
         "k": "With $m = 1$ the equation is $(x - 3)^2 = 0$, a single root."
        }
       ],
       "ans": "$m = 1$ or $m = -11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the point where each of these two lines touches the curve.",
       "sol": [
        {
         "p": "Each slope turns the equation into a perfect square."
        },
        {
         "w": "$m = 1$: $x = 3$, $y = -4$",
         "r": "Solve $(x - 3)^2 = 0$ and use the line.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$y = 1(3) - 7$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$m = -11$: $x = -3$, $y = 26$",
         "r": "Solve $(x + 3)^2 = 0$ and use the line.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$y = -11(-3) - 7$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "f": "[[plot -6 8 -12 34 | 1,-5,2 | line 1,-7 | line -11,-7 | pt 3,-4 se (3, −4) | pt -3,26 ne (−3, 26) | step 2 5]]",
         "c": ""
        },
        {
         "k": "The curve gives $9 - 15 + 2 = -4$ and $9 + 15 + 2 = 26$."
        }
       ],
       "ans": "$(3, -4)$ and $(-3, 26)$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "u3-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A line passes through $(0, -3)$ and rises $2$ units for every $5$ units to the right. Which is its equation?",
   "opts": [
    {
     "t": "$y = -3x + \\dfrac25$",
     "fb": "The slope multiplies $x$.",
     "ok": false,
     "y": "Exchanged the slope and the intercept."
    },
    {
     "t": "$y = \\dfrac25x + 3$",
     "fb": "The line crosses the $y$-axis below the origin.",
     "ok": false,
     "y": "Lost the sign of the intercept."
    },
    {
     "t": "$y = \\dfrac52x - 3$",
     "fb": "Slope is rise divided by run.",
     "ok": false,
     "y": "Divided run by rise."
    },
    {
     "t": "$y = \\dfrac25x - 3$",
     "fb": "The slope is rise over run, and the line starts at $-3$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The two facts in words are the slope and the starting height of the line."
    },
    {
     "f": "[[plot -3 8 -5 3 | grid | fn 0.4*x-3 | slope 0,-3 5,-1 | pt 0,-3 se | pt 5,-1 nw]]",
     "c": ""
    },
    {
     "w": "$y = \\dfrac25x + (-3)$",
     "r": "Put rise over run in front of $x$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = \\tfrac25$, $b = -3$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "Moving $5$ right from $(0, -3)$ reaches $(5, -1)$, which is $2$ higher."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is $y - 2 = \\dfrac13(x + 6)$ in standard form?",
   "opts": [
    {
     "t": "$x - 3y = 0$",
     "fb": "$3y - 6 = x + 6$ gives $12$ between the sides.",
     "ok": false,
     "y": "Cancelled the two constants although they have opposite effects."
    },
    {
     "t": "$x - 3y = -12$",
     "fb": "Multiply by $3$, then collect the variables on one side.",
     "ok": true
    },
    {
     "t": "$x - 3y = -8$",
     "fb": "The $-2$ is also multiplied by $3$.",
     "ok": false,
     "y": "Left one constant unmultiplied."
    },
    {
     "t": "$x + 3y = -12$",
     "fb": "Moving $3y$ across changes its sign.",
     "ok": false,
     "y": "Kept the sign of the $y$-term."
    }
   ],
   "sol": [
    {
     "p": "Remove the fraction before moving terms."
    },
    {
     "w": "$3y - 6 = x + 6$",
     "r": "Multiply both sides by $3$.",
     "rules": [
      [
       "Scaling an equation",
       "multiplying both sides by the same nonzero number keeps the solutions",
       "the multiplier is $3$"
      ]
     ],
     "y": "A balance stays level when everything on both sides is scaled alike."
    },
    {
     "w": "$x - 3y = -12$",
     "r": "Collect the variables on the left.",
     "rules": [
      [
       "Standard form of a line",
       "$Ax + By = C$",
       "$A = 1$, $B = -3$"
      ]
     ],
     "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
    },
    {
     "k": "The point $(-6, 2)$ satisfies both forms."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Line $p$ is $y = \\dfrac34x + 1$ and line $q$ is $4x + 3y = 9$. How are they related?",
   "opts": [
    {
     "t": "The same line",
     "fb": "The intercepts differ, and so do the slopes.",
     "ok": false,
     "y": "Assumed matching numbers mean the same line."
    },
    {
     "t": "Perpendicular",
     "fb": "Their slopes $\\dfrac34$ and $-\\dfrac43$ multiply to $-1$.",
     "ok": true
    },
    {
     "t": "Parallel",
     "fb": "The slopes are different.",
     "ok": false,
     "y": "Compared the numbers $3$ and $4$ rather than the slopes."
    },
    {
     "t": "Crossing, but not at a right angle",
     "fb": "Multiply the slopes.",
     "ok": false,
     "y": "Did not test the product of the slopes."
    }
   ],
   "sol": [
    {
     "p": "Put the second line in slope form and multiply the slopes."
    },
    {
     "w": "$y = -\\dfrac43x + 3$",
     "r": "Solve the second equation for $y$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = -\\tfrac43$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "w": "$\\dfrac34 \\times \\left(-\\dfrac43\\right) = -1$",
     "r": "Multiply the slopes.",
     "rules": [
      [
       "Perpendicular lines",
       "$m_1 \\times m_2 = -1$",
       "$m_1 = \\tfrac34$, $m_2 = -\\tfrac43$"
      ]
     ],
     "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
    },
    {
     "f": "[[plot -5 7 -5 7 | grid | fn 0.75*x+1 | fd -4*x/3+3 | tag 4.4,4.2 nw p | tag 4.4,-2.8 e q]]",
     "c": "The lines meet at a right angle."
    },
    {
     "k": "A right triangle with legs $3$ and $4$ turned a quarter swaps rise and run."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want to solve $5x + 2y = 7$ and $3x - 2y = 9$ without graphing. What is the best first step?",
   "opts": [
    {
     "t": "Add the two equations",
     "fb": "The terms in $y$ are opposites.",
     "ok": true
    },
    {
     "t": "Multiply the first equation by $3$",
     "fb": "The $y$-terms already match.",
     "ok": false,
     "y": "Scaled an equation that needs no scaling."
    },
    {
     "t": "Subtract the second from the first",
     "fb": "Then $y$ is not removed: it becomes $4y$.",
     "ok": false,
     "y": "Subtracted when the signs already cancel."
    },
    {
     "t": "Solve the first for $x$",
     "fb": "This works, but creates fractions.",
     "ok": false,
     "y": "Chose substitution when a term already cancels."
    }
   ],
   "sol": [
    {
     "p": "Look for a variable with coefficients that are already opposites."
    },
    {
     "w": "$8x = 16$",
     "r": "Add the equations.",
     "rules": [
      [
       "Adding equations",
       "if $p = q$ and $r = s$, then $p + r = q + s$",
       "$+2y$ and $-2y$ cancel"
      ]
     ],
     "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
    },
    {
     "f": "[[plot -2 6 -6 4 | grid | fn -2.5*x+3.5 | fd 1.5*x-4.5 | pt 2,-1.5 e (2, −3/2)]]",
     "c": "The graphs meet at the same point."
    },
    {
     "k": "Then $x = 2$ and $y = -1.5$ satisfy both equations."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m5",
   "type": "mcq",
   "kind": "Definition",
   "stem": "The graph of $y = |x|$ is moved $5$ units left and $2$ units down. Which is its equation?",
   "opts": [
    {
     "t": "$y = |x + 5| + 2$",
     "fb": "Down subtracts from the output.",
     "ok": false,
     "y": "Moved the graph up instead of down."
    },
    {
     "t": "$y = |x + 5| - 2$",
     "fb": "Left is $+5$ inside and down is $-2$ outside.",
     "ok": true
    },
    {
     "t": "$y = |x + 2| - 5$",
     "fb": "The horizontal move goes inside the bars.",
     "ok": false,
     "y": "Put each move in the wrong place."
    },
    {
     "t": "$y = |x - 5| - 2$",
     "fb": "That moves it right.",
     "ok": false,
     "y": "Read the sign inside the bars as the direction."
    }
   ],
   "sol": [
    {
     "p": "Sideways moves change the input; up and down moves change the output."
    },
    {
     "f": "[[plot -10 5 -4 7 | grid | abs 1,-5,-2 | fd (x^2)^0.5 | pt 0,0 se (0, 0) | pt -5,-2 s (−5, −2) | guide 0,0 -5,0 | guide -5,0 -5,-2]]",
     "c": "The vertex moves $5$ left and $2$ down."
    },
    {
     "w": "$y = |x - (-5)| + (-2)$",
     "r": "Write each move in the general form.",
     "rules": [
      [
       "Absolute value graph",
       "$y = a|x - h| + k$ has vertex $(h, k)$",
       "$h = -5$, $k = -2$"
      ]
     ],
     "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
    },
    {
     "k": "The vertex $(-5, -2)$ gives $|-5 + 5| - 2 = -2$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graphs of $y = |x - 1|$ and $y = k$ meet exactly once. What is $k$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$1$",
     "fb": "That gives two meeting points, $x = 0$ and $x = 2$.",
     "ok": false,
     "y": "Took the horizontal position of the vertex."
    },
    {
     "t": "Any positive number",
     "fb": "Those meet the V twice.",
     "ok": false,
     "y": "Confused one meeting with two."
    },
    {
     "t": "$-1$",
     "fb": "An absolute value is never negative, so there is no point.",
     "ok": false,
     "y": "Chose a height the graph cannot reach."
    },
    {
     "t": "$0$",
     "fb": "Only the vertex touches the line.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A horizontal line meets a V once only at its corner."
    },
    {
     "f": "[[plot -3 5 -2 4 | abs 1,1,0 | dash 0,0 | pt 1,0 s (1, 0)]]",
     "c": ""
    },
    {
     "w": "$k = 0$",
     "r": "Read the height of the vertex.",
     "rules": [
      [
       "Absolute value graph",
       "$y = a|x - h| + k$ has vertex $(h, k)$",
       "vertex $(1, 0)$"
      ]
     ],
     "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
    },
    {
     "k": "$|x - 1| = 0$ has the single solution $x = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the axis of symmetry of $y = 3x^2 + 18x - 1$?",
   "opts": [
    {
     "t": "$x = -3$",
     "fb": "$-\\dfrac{18}{6} = -3$.",
     "ok": true
    },
    {
     "t": "$x = 3$",
     "fb": "The formula has a minus sign.",
     "ok": false,
     "y": "Dropped the minus in front of $b$."
    },
    {
     "t": "$x = -6$",
     "fb": "The denominator is $2a = 6$.",
     "ok": false,
     "y": "Divided by $a$ instead of $2a$."
    },
    {
     "t": "$x = -9$",
     "fb": "Both $2$ and $a$ divide $b$.",
     "ok": false,
     "y": "Left out the $a$ in the denominator."
    }
   ],
   "sol": [
    {
     "p": "Only the first two coefficients decide the axis."
    },
    {
     "w": "$x = -\\dfrac{18}{2(3)} = -3$",
     "r": "Substitute into the formula.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = 3$, $b = 18$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "f": "[[plot -8 2 -32 12 | grid | fn 3*x^2+18*x-1 | vd -3 | pt -3,-28 e (−3, −28)]]",
     "c": ""
    },
    {
     "k": "The values at $x = -2$ and $x = -4$ are both $-25$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The parabola $y = x^2 + 2$ and the line $y = 2x + 1$ are drawn. How many points do they share?",
   "opts": [
    {
     "t": "Three",
     "fb": "A quadratic has at most two roots.",
     "ok": false,
     "y": "Counted more points than the equation allows."
    },
    {
     "t": "None",
     "fb": "$x = 1$ satisfies both.",
     "ok": false,
     "y": "Read a repeated root as no root."
    },
    {
     "t": "Two",
     "fb": "The two roots are equal.",
     "ok": false,
     "y": "Assumed a quadratic always gives two points."
    },
    {
     "t": "One",
     "fb": "The equation $x^2 - 2x + 1 = 0$ has one repeated root.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Set the right sides equal and count the roots of the equation."
    },
    {
     "w": "$x^2 + 2 = 2x + 1$, so $(x - 1)^2 = 0$",
     "r": "Collect on one side and factor.",
     "rules": [
      [
       "Discriminant test",
       "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
       "$b^2 - 4ac = 4 - 4 = 0$"
      ]
     ],
     "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
    },
    {
     "f": "[[plot -4 5 -3 9 | grid | fn x^2+2 | fd 2*x+1 | pt 1,3 e (1, 3)]]",
     "c": "The line touches the parabola at one point."
    },
    {
     "k": "At $x = 1$ both give $3$, and elsewhere the parabola is above the line."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u3-a-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which inequality has the solution set $-4 < x < 1$?",
   "opts": [
    {
     "t": "$(x + 4)(x - 1) < 0$",
     "fb": "The product is negative between the roots $-4$ and $1$.",
     "ok": true
    },
    {
     "t": "$(x - 4)(x + 1) < 0$",
     "fb": "Its roots are $4$ and $-1$.",
     "ok": false,
     "y": "Changed the signs of the roots."
    },
    {
     "t": "$x + 4 < 0 < x - 1$",
     "fb": "No number satisfies both.",
     "ok": false,
     "y": "Wrote a pair of conditions that cannot both hold."
    },
    {
     "t": "$(x + 4)(x - 1) > 0$",
     "fb": "That holds outside the roots.",
     "ok": false,
     "y": "Chose the positive region."
    }
   ],
   "sol": [
    {
     "p": "Turn the two ends into factors and ask where their product is negative."
    },
    {
     "f": "[[plot -7 4 -8 8 | grid | fn (x+4)*(x-1) | pt -4,0 ne −4 | pt 1,0 nw 1 | tag -1.5,-3 n −]]",
     "c": "The graph of $y = (x + 4)(x - 1)$ is below the axis between the zeros."
    },
    {
     "w": "$(x + 4)(x - 1) < 0$",
     "r": "Use the roots $-4$ and $1$.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "negative between the roots when $a > 0$"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "k": "The value at $x = 0$ is $-4$, negative, and $0$ is inside the interval."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "To find the value of $c$ that makes $y = x + c$ a tangent to $y = x^2 - 3x$, what comes first?",
   "opts": [
    {
     "t": "Set $x^2 - 3x = x + c$ and collect terms",
     "fb": "The discriminant of the result must be zero.",
     "ok": true
    },
    {
     "t": "Set $x = 0$ in both",
     "fb": "That only compares the $y$-intercepts.",
     "ok": false,
     "y": "Looked at one point instead of the meeting points."
    },
    {
     "t": "Set the slope $1$ equal to $-3$",
     "fb": "These slopes describe different things.",
     "ok": false,
     "y": "Compared coefficients that are not related."
    },
    {
     "t": "Put $c = 0$",
     "fb": "The value of $c$ is what you are finding.",
     "ok": false,
     "y": "Guessed the unknown first."
    }
   ],
   "sol": [
    {
     "p": "A tangent is a meeting that happens once, so start from the meeting equation."
    },
    {
     "w": "$x^2 - 4x - c = 0$",
     "r": "Combine the two expressions.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$y = x + c$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "f": "[[plot -3 7 -6 8 | grid | fn x^2-3*x | fd x-4 | pt 2,-2 se (2, −2)]]",
     "c": "At the right $c$ the line touches the parabola once, so this equation has one root."
    },
    {
     "k": "With $c = -4$ this becomes $(x - 2)^2 = 0$, one point."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m11",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The system $3x - 2y = 6$ and $9x - 6y = k$ has infinitely many solutions. What is $k$?",
   "opts": [
    {
     "t": "Any number except $18$",
     "fb": "Those systems have parallel lines.",
     "ok": false,
     "y": "Gave the values that leave no solution."
    },
    {
     "t": "$18$",
     "fb": "The second equation is then three times the first.",
     "ok": true
    },
    {
     "t": "$6$",
     "fb": "The left side has been multiplied, so the right side must be too.",
     "ok": false,
     "y": "Copied the constant without scaling it."
    },
    {
     "t": "$2$",
     "fb": "Compare which way the second equation was scaled.",
     "ok": false,
     "y": "Divided the constant instead of multiplying."
    }
   ],
   "sol": [
    {
     "p": "The two equations must be the same line, so find the multiplier."
    },
    {
     "w": "$3(3x - 2y) = 3(6)$, so $9x - 6y = 18$",
     "r": "Multiply the first equation by $3$.",
     "rules": [
      [
       "Number of solutions of a system",
       "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
       "the same line"
      ]
     ],
     "y": "Each solution is a point that the two lines share."
    },
    {
     "f": "[[plot -3 6 -6 6 | grid | fn 1.5*x-3 | pt 0,-3 e (0, −3) | pt 2,0 se (2, 0)]]",
     "c": "With this $k$ both equations draw the same line."
    },
    {
     "k": "Both lines cross the $y$-axis at $-3$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m12",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which point is **not** on the graph of $y = (x + 2)(x - 4)$?",
   "opts": [
    {
     "t": "$(0, -8)$",
     "fb": "Substitute $x = 0$.",
     "ok": false,
     "y": "Did not check the $y$-intercept."
    },
    {
     "t": "$(2, 0)$",
     "fb": "At $x = 2$ the value is $-8$.",
     "ok": true
    },
    {
     "t": "$(1, -9)$",
     "fb": "Substitute $x = 1$.",
     "ok": false,
     "y": "Did not recognize the vertex."
    },
    {
     "t": "$(4, 0)$",
     "fb": "Which bracket is zero here?",
     "ok": false,
     "y": "Read the intercept with the wrong sign."
    }
   ],
   "sol": [
    {
     "p": "Put each $x$-value into the equation."
    },
    {
     "f": "[[plot -4 6 -11 9 | grid | fn (x+2)*(x-4) | pt -2,0 ne | pt 4,0 nw | pt 2,-8 e (2, −8)]]",
     "c": ""
    },
    {
     "w": "$(2 + 2)(2 - 4) = -8$, not $0$",
     "r": "Test the point.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = -2$, $q = 4$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "k": "The intercepts are $-2$ and $4$, so $2$ is not one."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-m13",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which window shows the vertex and both $x$-intercepts of $y = -x^2 + 60x - 500$?",
   "opts": [
    {
     "t": "$-10 \\le x \\le 10$, $-10 \\le y \\le 10$",
     "fb": "The vertex is at $x = 30$.",
     "ok": false,
     "y": "Kept the standard window."
    },
    {
     "t": "$0 \\le x \\le 60$, $-100 \\le y \\le 500$",
     "fb": "The intercepts are $10$ and $50$, and the vertex is $(30, 400)$.",
     "ok": true
    },
    {
     "t": "$0 \\le x \\le 40$, $-100 \\le y \\le 500$",
     "fb": "Where is the second intercept?",
     "ok": false,
     "y": "Stopped before the graph comes back down."
    },
    {
     "t": "$0 \\le x \\le 60$, $-100 \\le y \\le 300$",
     "fb": "Work out the height at $x = 30$.",
     "ok": false,
     "y": "Covered the inputs but cut off the top."
    }
   ],
   "sol": [
    {
     "p": "Find the three points that must be visible, then test each window against them."
    },
    {
     "w": "$-(x - 10)(x - 50) = 0$ gives $x = 10$ and $x = 50$",
     "r": "Factor to find the intercepts.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$x - 10 = 0$ or $x - 50 = 0$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "w": "The vertex is at $x = 30$, where $y = -900 + 1800 - 500 = 400$",
     "r": "Go halfway between the intercepts.",
     "rules": [
      [
       "Symmetry of a parabola",
       "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
       "$p = 10$, $q = 50$"
      ],
      [
       "Viewing window",
       "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
       "$x$ from $0$ to $60$, $y$ from $-100$ to $500$"
      ]
     ],
     "y": "A parabola folds onto itself along its axis, so each point has a partner straight across.\nThe screen shows only the part of the graph inside the window, so features outside it are invisible."
    },
    {
     "f": "[[plot 0 60 -100 500 | fn -x^2+60*x-500 | pt 10,0 nw 10 | pt 50,0 ne 50 | pt 30,400 n (30, 400) | step 10 100]]",
     "c": "Only this window contains all three points."
    },
    {
     "k": "At $x = 60$ the height is $-500$, so the graph has already come down past the second intercept."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": true
  },
  {
   "id": "u3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two points",
   "stem": "A line passes through $(-3, 11)$ and $(5, -5)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope.",
     "sol": [
      {
       "p": "Compare the change in height with the change in $x$."
      },
      {
       "f": "[[plot -6 8 -8 15 | grid | fn -2*x+5 | slope -3,11 5,-5 | pt -3,11 ne | pt 5,-5 ne]]",
       "c": "The line goes down $16$ while it goes across $8$."
      },
      {
       "w": "Slope $= \\dfrac{-5 - 11}{5 - (-3)}$",
       "r": "Substitute the two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (-3, 11)$, $(x_2, y_2) = (5, -5)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$\\dfrac{-16}{8} = -2$",
       "r": "Divide the change in $y$ by the change in $x$.",
       "m": "A1"
      },
      {
       "k": "Going from $-3$ to $5$ is $8$ steps, and $8 \\times (-2) = -16$."
      }
     ],
     "ans": "$-2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the equation in slope-intercept form.",
     "sol": [
      {
       "p": "Point-slope form is quickest to start, then it can be tidied."
      },
      {
       "w": "$y - 11 = -2(x + 3)$",
       "r": "Use one of the points with the slope.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = -2$, $x_1 = -3$, $y_1 = 11$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = -2x + 5$",
       "r": "Expand and add $11$.",
       "m": "A1"
      },
      {
       "k": "The other point fits: $-2(5) + 5 = -5$."
      }
     ],
     "ans": "$y = -2x + 5$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f2",
   "type": "frq",
   "level": "Basic",
   "title": "Intercepts and a graph",
   "stem": "A line has equation $4x + 3y = 24$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its intercepts.",
     "sol": [
      {
       "p": "Each axis has one coordinate equal to zero."
      },
      {
       "w": "$x = 0$: $\\; 3y = 24$, $y = 8$",
       "r": "Find the $y$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$x = 0$ on the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$y = 0$: $\\; 4x = 24$, $x = 6$",
       "r": "Find the $x$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$y = 0$ on the $x$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "Both points, $(0, 8)$ and $(6, 0)$, satisfy the equation."
      }
     ],
     "ans": "$(6, 0)$ and $(0, 8)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the line.",
     "sol": [
      {
       "p": "Two intercepts fix a straight line."
      },
      {
       "w": "Plot $(6, 0)$ and $(0, 8)$",
       "r": "Mark the two intercepts.",
       "m": "M1",
       "rules": [
        [
         "Standard form of a line",
         "$Ax + By = C$",
         "$A = 4$, $B = 3$, $C = 24$"
        ]
       ],
       "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
      },
      {
       "w": "[[plot -2 9 -2 10 | seg 0,8 6,0 cc | line -1.3333,8 | pt 6,0 ne (6, 0) | pt 0,8 ne (0, 8)]]",
       "r": "Draw the line through them.",
       "m": "A1"
      },
      {
       "k": "The slope of the drawn line is $-\\tfrac43$, the value from $y = -\\tfrac43x + 8$."
      }
     ],
     "ans": "A line through $(6, 0)$ and $(0, 8)$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Perpendicular through a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the equation of the line through $(-4, 3)$ that is perpendicular to $y = \\dfrac23x - 5$.",
     "sol": [
      {
       "p": "Flip and negate the slope, then anchor the line at the point."
      },
      {
       "w": "The given slope is $\\dfrac23$",
       "r": "Read it from the equation.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\tfrac23$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "f": "[[plot -9 7 -9 9 | grid | fd 2*x/3-5 | fn -1.5*x-3 | pt -4,3 ne (−4, 3)]]",
       "c": "The new line meets the dashed line at a right angle."
      },
      {
       "w": "The perpendicular slope is $-\\dfrac32$",
       "r": "Flip the fraction and change its sign.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$\\tfrac23 \\times \\left(-\\tfrac32\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y - 3 = -\\dfrac32(x + 4)$",
       "r": "Use the point $(-4, 3)$.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = -\\tfrac32$, $x_1 = -4$, $y_1 = 3$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = -\\dfrac32x - 3$",
       "r": "Expand and add $3$.",
       "m": "A1"
      },
      {
       "k": "At $x = -4$ this gives $6 - 3 = 3$."
      }
     ],
     "ans": "$y = -\\dfrac32x - 3$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Eliminate",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $5x + 2y = 4$ and $3x - 4y = 18$.",
     "sol": [
      {
       "p": "One equation can be doubled to make the $y$-terms opposite."
      },
      {
       "w": "$10x + 4y = 8$",
       "r": "Multiply the first equation by $2$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "the multiplier is $2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$13x = 26$, so $x = 2$",
       "r": "Add it to the second equation.",
       "m": "A1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$+4y$ and $-4y$ cancel"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$5(2) + 2y = 4$",
       "r": "Substitute $x = 2$ into the first equation.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 2$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = -3$",
       "r": "Subtract $10$ and divide by $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 6 -7 4 | grid | fn -2.5*x+2 | fd 0.75*x-4.5 | pt 2,-3 e (2, −3)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "Putting both values into $3x - 4y$ returns $6 + 12 = 18$."
      }
     ],
     "ans": "$x = 2$, $y = -3$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Coffee and muffins",
   "stem": "At a café, $4$ coffees and $3$ muffins cost $390$ baht, and $2$ coffees and $5$ muffins cost $370$ baht.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the price of a coffee and of a muffin.",
     "sol": [
      {
       "p": "Two purchases give two equations in the same two prices."
      },
      {
       "w": "Let $c$ be the price of a coffee and $m$ of a muffin: $4c + 3m = 390$ and $2c + 5m = 370$",
       "r": "Translate both purchases.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "one pair of prices fits both"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$4c + 10m = 740$, so $7m = 350$",
       "r": "Double the second equation and subtract the first.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "multiply by $2$ to match $4c$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$m = 50$ and $c = 60$",
       "r": "Solve and substitute back.",
       "m": "A1"
      },
      {
       "k": "$4 \\times 60 + 3 \\times 50 = 390$ and $2 \\times 60 + 5 \\times 50 = 370$."
      }
     ],
     "ans": "Coffee $60$ baht, muffin $50$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Noi has $500$ baht and buys $4$ coffees. Write an inequality for the number $n$ of muffins she can also buy, and find the greatest $n$.",
     "sol": [
      {
       "p": "The coffees use part of the money; the muffins must fit inside what is left."
      },
      {
       "w": "$240 + 50n \\le 500$",
       "r": "Add the cost of the muffins to the coffees.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at most $500$ baht"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$n \\le 5.2$, so the greatest $n$ is $5$",
       "r": "Solve and round down to a whole number.",
       "m": "A1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$n$ counts muffins, so it is a whole number"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "Five muffins cost $490$ baht in total with the coffees, six would cost $540$."
      }
     ],
     "ans": "$240 + 50n \\le 500$; $5$ muffins"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Below a height",
   "stem": "Let $f(x) = 2|x - 3| - 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write down the vertex of the graph of $f$.",
     "sol": [
      {
       "p": "Look for the number that makes the bars zero."
      },
      {
       "w": "$(3, -4)$",
       "r": "Read $h$ and $k$.",
       "m": "A1",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$h = 3$, $k = -4$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "k": "At $x = 0$ the value is $2$, above the lowest value $-4$."
      }
     ],
     "ans": "$(3, -4)$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve $f(x) \\le 2$. Give your answer as an inequality, in interval notation and on a number line.",
     "sol": [
      {
       "p": "Isolate the absolute value, then read it as a distance from $3$."
      },
      {
       "w": "$2|x - 3| \\le 6$, so $|x - 3| \\le 3$",
       "r": "Add $4$ and divide by $2$.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $4$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$-3 \\le x - 3 \\le 3$",
       "r": "Write the bars as a compound inequality.",
       "m": "M1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = x - 3$, $k = 3$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$0 \\le x \\le 6$, or $[0, 6]$",
       "r": "Add $3$ to all three parts.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "both ends are included"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "[[nl -2 8 | [0,6]]]",
       "r": "Shade the closed interval.",
       "m": "A1"
      },
      {
       "k": "At $x = 0$ and $x = 6$ the value is exactly $2$, and at $x = 3$ it is $-4$."
      }
     ],
     "ans": "$0 \\le x \\le 6$, $[0, 6]$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Both cases",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $|3x - 6| = x + 2$. Check your answers.",
     "sol": [
      {
       "p": "Solve with each sign of the inside, then test in the original equation."
      },
      {
       "w": "$3x - 6 = x + 2$, so $x = 4$",
       "r": "Solve the positive case.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 3x - 6$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$3x - 6 = -(x + 2)$, so $x = 1$",
       "r": "Solve the negative case.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the minus sign reaches both terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "f": "[[plot -3 7 -2 10 | grid | abs 3,2,0 | fd x+2 | pt 4,6 e (4, 6) | pt 1,3 w (1, 3)]]",
       "c": "The graphs of the two sides meet twice."
      },
      {
       "w": "$x = 4$: $|6| = 6$, and $x = 1$: $|-3| = 3$",
       "r": "Substitute both values.",
       "m": "A1",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "test each in the first equation"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "w": "Both are solutions",
       "r": "State the result.",
       "m": "A1"
      },
      {
       "k": "The graphs of $|3x - 6|$ and $x + 2$ cross at heights $6$ and $3$."
      }
     ],
     "ans": "$x = 4$ or $x = 1$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Vertex form",
   "stem": "Let $f(x) = 2x^2 + 12x + 11$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ in the form $a(x - h)^2 + k$.",
     "sol": [
      {
       "p": "Factor the leading coefficient out of the two terms in $x$ first."
      },
      {
       "f": "[[area x 3 | x 3 | x² 3x ; 3x ?]]",
       "c": "Inside the bracket, share $6x$ between two boxes. The missing corner is $9$."
      },
      {
       "w": "$2(x^2 + 6x) + 11$",
       "r": "Factor $2$ from the terms in $x$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ is common to $2x^2$ and $12x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2[(x + 3)^2 - 9] + 11$",
       "r": "Complete the square inside.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 6$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$2(x + 3)^2 - 7$",
       "r": "Multiply out and collect.",
       "m": "A1"
      },
      {
       "k": "Expanding again, $2x^2 + 12x + 18 - 7$ gives back $f(x)$."
      }
     ],
     "ans": "$2(x + 3)^2 - 7$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write down the range of $f$.",
     "sol": [
      {
       "p": "The sign of the leading coefficient says which way the graph opens."
      },
      {
       "f": "[[plot -7 1 -9 9 | grid | fn 2*(x+3)^2-7 | ha -7 | pt -3,-7 se (−3, −7)]]",
       "c": "No part of the graph is below the dashed line."
      },
      {
       "w": "$f(x) \\ge -7$",
       "r": "The vertex is the lowest point.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$a = 2 > 0$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "Both $f(0) = 11$ and $f(-6) = 11$ are above $-7$."
      }
     ],
     "ans": "$f(x) \\ge -7$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "State the equation of the axis of symmetry.",
     "sol": [
      {
       "p": "The axis runs through the vertex."
      },
      {
       "w": "$x = -3$",
       "r": "Read it from the completed square.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -3$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "The formula $-\\tfrac{12}{2 \\times 2}$ gives the same value."
      }
     ],
     "ans": "$x = -3$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Intercepts given",
   "stem": "The graph of $f(x) = a(x + 2)(x - 5)$ passes through $(3, -20)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$.",
     "sol": [
      {
       "p": "One known point gives one equation for the one unknown."
      },
      {
       "f": "[[plot -4 7 -28 14 | grid | fn 2*(x+2)*(x-5) | pt -2,0 ne (−2, 0) | pt 5,0 nw (5, 0) | pt 3,-20 e (3, −20)]]",
       "c": ""
      },
      {
       "w": "$-20 = a(3 + 2)(3 - 5)$",
       "r": "Substitute the point.",
       "m": "M1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = -2$, $q = 5$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$-20 = -10a$, so $a = 2$",
       "r": "Divide both sides by $-10$.",
       "m": "A1"
      },
      {
       "k": "Then $f(3) = 2 \\times 5 \\times (-2) = -20$."
      }
     ],
     "ans": "$a = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $y$-intercept.",
     "sol": [
      {
       "p": "The $y$-intercept is the value when the input is zero."
      },
      {
       "w": "$f(0) = 2(0 + 2)(0 - 5)$",
       "r": "Put $x = 0$.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$-20$",
       "r": "Multiply the three factors.",
       "m": "A1"
      },
      {
       "k": "The points $x = 0$ and $x = 3$ are symmetric about $1.5$, so their values match."
      }
     ],
     "ans": "$(0, -20)$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A kicked ball",
   "stem": "The height in meters of a ball $t$ seconds after it is kicked is $h(t) = -4.9t^2 + 12t + 1.2$. Use a graphing calculator.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the maximum height.",
     "sol": [
      {
       "p": "The highest point of the graph is the answer."
      },
      {
       "w": "Graph $h$ and use G-Solv, MAX",
       "r": "Choose a window from $0$ to $3$ seconds.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$a < 0$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$8.55$ m",
       "r": "Read the height and round.",
       "m": "A1"
      },
      {
       "k": "The time $\\tfrac{12}{9.8} = 1.22$ s gives the same height in the formula."
      }
     ],
     "ans": "$8.55$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find when the ball lands.",
     "sol": [
      {
       "p": "Landing means height zero, taking the positive time."
      },
      {
       "w": "G-Solv, ROOT on the graph of $h$",
       "r": "Find the roots.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$h(t) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$t = 2.55$ s",
       "r": "Reject the negative root.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.3 3 -1 10 | fn -4.9x^2+12x+1.2 ; 0 2.55 | pt 1.22,8.55 n (1.22, 8.55) | pt 2.55,0 ne 2.55 | xl t (s) | yl h (m) | step 1 2]]",
       "c": ""
      },
      {
       "k": "A time of $2.55$ s put into $h$ gives about $0$."
      }
     ],
     "ans": "$2.55$ s"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "u3-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Parabola and line",
   "stem": "Consider $y = x^2 - 6x + 5$ and $y = 2x - 7$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the points of intersection.",
     "sol": [
      {
       "p": "Equate the two expressions for $y$."
      },
      {
       "w": "$x^2 - 6x + 5 = 2x - 7$",
       "r": "Set them equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y = 2x - 7$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x^2 - 8x + 12 = 0$, so $x = 2$ or $x = 6$",
       "r": "Collect and factor.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$(x - 2)(x - 6) = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$(2, -3)$ and $(6, 5)$",
       "r": "Use the line for $y$.",
       "m": "A1"
      },
      {
       "k": "The parabola at $x = 6$ is $36 - 36 + 5 = 5$."
      }
     ],
     "ans": "$(2, -3)$ and $(6, 5)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $x$ is the parabola below the line?",
     "sol": [
      {
       "p": "The graphs swap order only at the meeting points."
      },
      {
       "w": "[[plot -1 8 -6 8 | fn x^2-6x+5 | line 2,-7 | pt 2,-3 sw (2, −3) | pt 6,5 se (6, 5)]]",
       "r": "Between the crossings the curve dips under the line.",
       "m": "M1"
      },
      {
       "w": "$2 < x < 6$",
       "r": "Read the interval.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$x^2 - 8x + 12 < 0$ between its roots"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "At $x = 4$ the curve is $-3$ and the line is $1$."
      }
     ],
     "ans": "$2 < x < 6$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u3-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Greater than or equal",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^2 - 3x - 18 \\ge 0$. Give your answer in interval notation and on a number line.",
     "sol": [
      {
       "p": "Find the zeros first, then decide which regions are non-negative."
      },
      {
       "w": "$(x - 6)(x + 3) \\ge 0$",
       "r": "Find two numbers with product $-18$ and sum $-3$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -6$, $q = 3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "Zeros $-3$ and $6$",
       "r": "Set each factor to zero.",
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
       "w": "$x \\le -3$ or $x \\ge 6$, or $(-\\infty, -3] \\cup [6, \\infty)$",
       "r": "Keep the outer regions.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$a = 1 > 0$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "w": "[[nl -6 9 | (-oo,-3] U [6,oo)]]",
       "r": "Use closed dots at the zeros.",
       "m": "A1"
      },
      {
       "k": "At $x = 0$ the value is $-18$, so the middle is correctly left out."
      }
     ],
     "ans": "$(-\\infty, -3] \\cup [6, \\infty)$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "A repeated root",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "The equation $x^2 + kx + 2k - 3 = 0$ has a repeated root. Find the possible values of $k$.",
     "sol": [
      {
       "p": "A repeated root means the discriminant is zero, which gives an equation in $k$."
      },
      {
       "w": "$k^2 - 4(1)(2k - 3)$",
       "r": "Write the discriminant.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = k$, $c = 2k - 3$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$k^2 - 8k + 12 = 0$",
       "r": "Set it to zero.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "one real solution"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$(k - 2)(k - 6) = 0$",
       "r": "Find two numbers with product $12$ and sum $-8$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "one factor must be zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$k = 2$ or $k = 6$",
       "r": "Set each factor to zero.",
       "m": "A1"
      },
      {
       "f": "[[plot -7 3 -3 10 | grid | fn (x+1)^2 | fd (x+3)^2 | tag 1.4,6 e k = 2 | tag -5.6,7 w k = 6]]",
       "c": "For both values the graph only touches the $x$-axis."
      },
      {
       "k": "Both values work: $k = 2$ gives $(x + 1)^2 = 0$ and $k = 6$ gives $(x + 3)^2 = 0$."
      }
     ],
     "ans": "$k = 2$ or $k = 6$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Find the tangent",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $c$ so that $y = 3x + c$ is a tangent to $y = x^2 - x + 7$, and give the point of contact.",
     "sol": [
      {
       "p": "Put both into one equation and require one repeated root."
      },
      {
       "w": "$x^2 - 4x + 7 - c = 0$",
       "r": "Equate and collect.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y = 3x + c$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$16 - 4(7 - c) = 0$",
       "r": "Set the discriminant to zero.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -4$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$c = 3$",
       "r": "Solve $4c - 12 = 0$.",
       "m": "A1"
      },
      {
       "w": "$(x - 2)^2 = 0$, point $(2, 9)$",
       "r": "Find the point of contact.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 7 -2 18 | grid | fn x^2-x+7 | fd 3*x+3 | pt 2,9 e (2, 9)]]",
       "c": "The line touches the parabola at $(2, 9)$."
      },
      {
       "k": "At $x = 2$ the curve and the line are both $9$."
      }
     ],
     "ans": "$c = 3$, point $(2, 9)$"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f19",
   "type": "frq",
   "level": "On-level",
   "title": "Sketch from factors",
   "stem": "Let $k(x) = -(x - 2)(x - 6)$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the $x$-intercepts, the $y$-intercept and the vertex.",
     "sol": [
      {
       "p": "The factors give the intercepts, and the vertex lies halfway between them."
      },
      {
       "w": "$(2, 0)$ and $(6, 0)$",
       "r": "Set each factor to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 2 = 0$ or $x - 6 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$k(0) = -12$, so $(0, -12)$",
       "r": "Substitute $x = 0$.",
       "m": "A1"
      },
      {
       "w": "Vertex: $k(4) = 4$, so $(4, 4)$",
       "r": "Average the intercepts and substitute.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = 2$, $q = 6$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "k": "The values at $x = 3$ and $x = 5$ are both $3$."
      }
     ],
     "ans": "$(2, 0)$, $(6, 0)$, $(0, -12)$; vertex $(4, 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw the graph of $k$.\n\n[[plot -1 9 -14 7 | grid | step 1 2]]",
     "sol": [
      {
       "p": "Plot the points found, and let the negative sign set which way the curve opens."
      },
      {
       "w": "Plot $(2, 0)$, $(6, 0)$, $(4, 4)$ and $(0, -12)$",
       "r": "Mark the key points.",
       "m": "M1"
      },
      {
       "w": "[[plot -1 9 -14 7 | grid | fn -(x-2)(x-6) | pt 2,0 nw 2 | pt 6,0 ne 6 | pt 4,4 n (4, 4) | pt 0,-12 e (0, −12) | step 1 2]]",
       "r": "Draw a smooth curve that opens downward.",
       "m": "A1",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "$a = -1$"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "k": "The point $(8, -12)$ mirrors $(0, -12)$."
      }
     ],
     "ans": "A downward parabola with vertex $(4, 4)$ through $(2, 0)$ and $(6, 0)$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f20",
   "type": "frq",
   "level": "On-level",
   "title": "Set the window, then read it",
   "stem": "Let $f(x) = 0.5x^2 - 20x + 150$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write down a viewing window that shows the vertex and both $x$-intercepts.",
     "sol": [
      {
       "p": "Work out the key points first. They tell you how far the screen must reach."
      },
      {
       "w": "Intercepts $10$ and $30$, vertex $(20, -50)$",
       "r": "Solve $x^2 - 40x + 300 = 0$, then use the axis $x = 20$.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$(x - 10)(x - 30) = 0$"
        ],
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 0.5$, $b = -20$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero.\nThe two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$0 \\le x \\le 40$",
       "r": "Reach past $10$ and $30$.",
       "m": "A1",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "inputs from $10$ to $30$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "w": "$-60 \\le y \\le 160$",
       "r": "Reach below $-50$ and above $0$.",
       "m": "A1",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "outputs from $-50$ up"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "f": "[[plot 0 40 -60 160 | fn 0.5*x^2-20*x+150 | pt 10,0 sw 10 | pt 30,0 se 30 | pt 20,-50 n (20, −50) | step 10 20]]",
       "c": ""
      },
      {
       "k": "All three points lie inside the four edges."
      },
      {
       "n": "Other windows are correct if they show all three points clearly."
      }
     ],
     "ans": "For example $0 \\le x \\le 40$, $-60 \\le y \\le 160$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the values of $x$ for which $f(x) = 40$. Give your answers to 3 significant figures.",
     "sol": [
      {
       "p": "Draw a line at height $40$ on the same screen and read the crossings."
      },
      {
       "w": "Graph $y = 0.5x^2 - 20x + 150$ and $y = 40$, then use G-Solv, ISCT",
       "r": "Find both crossings.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$g(x) = 40$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 6.58$ $(6.5835\\ldots)$ or $x = 33.4$ $(33.416\\ldots)$",
       "r": "Read both.",
       "m": "A1"
      },
      {
       "k": "The two values add to $40$, twice the axis value $20$."
      }
     ],
     "ans": "$x = 6.58$ or $x = 33.4$"
    }
   ],
   "marks": 5,
   "pages": [
    16
   ],
   "calc": true
  },
  {
   "id": "u3-a-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A foot of a perpendicular",
   "stem": "The line $L$ passes through $A(0, 2)$ and $B(6, 5)$. The point $C$ is $(7, -2)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of $L$.",
     "sol": [
      {
       "p": "One of the given points sits on the $y$-axis, which gives the intercept."
      },
      {
       "f": "[[plot -2 9 -4 8 | grid | line 0.5,2 | slope 0,2 6,5 | pt 0,2 nw A | pt 6,5 nw B | pt 7,-2 ne C]]",
       "c": "Plot the points and draw $L$. The dashed lines show the run and the rise."
      },
      {
       "w": "Slope $= \\dfrac{5 - 2}{6 - 0} = \\dfrac12$",
       "r": "Find the slope.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$A(0, 2)$ and $B(6, 5)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = \\dfrac12x + 2$",
       "r": "Use the intercept at $A$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\tfrac12$, $b = 2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 6$ the line is at height $5$, which is point $B$."
      }
     ],
     "ans": "$y = \\dfrac12x + 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the equation of the line through $C$ perpendicular to $L$.",
     "sol": [
      {
       "p": "Turn the slope over, then fix the line at $C$."
      },
      {
       "f": "[[plot -2 9 -4 8 | grid | line 0.5,2 | dash -2,12 | pt 0,2 nw A | pt 6,5 nw B | pt 7,-2 ne C]]",
       "c": "The new line goes through $C$ and meets $L$ at a right angle."
      },
      {
       "w": "$y + 2 = -2(x - 7)$",
       "r": "Use slope $-2$ through $C$.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$\\tfrac12 \\times (-2) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y = -2x + 12$",
       "r": "Simplify the bracket and the constant.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = -2$, $x_1 = 7$, $y_1 = -2$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "Point $C$ lies on it, because $-14 + 12 = -2$."
      }
     ],
     "ans": "$y = -2x + 12$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the point where the two lines meet.",
     "sol": [
      {
       "p": "Set the two expressions for $y$ equal."
      },
      {
       "f": "[[plot -2 9 -4 8 | line 0.5,2 | line -2,12 | pt 0,2 nw A | pt 6,5 nw B | pt 7,-2 ne C | pt 4,4 n ?]]",
       "c": ""
      },
      {
       "w": "$\\dfrac12x + 2 = -2x + 12$",
       "r": "Equate the lines.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the point is on both"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$\\dfrac52x = 10$, so $x = 4$",
       "r": "Collect the terms in $x$.",
       "m": "A1"
      },
      {
       "w": "$y = 4$, point $(4, 4)$",
       "r": "Substitute back.",
       "m": "A1"
      },
      {
       "k": "Using $y = -2x + 12$ at $x = 4$ also yields $4$."
      }
     ],
     "ans": "$(4, 4)$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "A curve and a family of lines",
   "stem": "Let $f(x) = x^2 - 8x + 19$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ in vertex form and state the range of $f$.",
     "sol": [
      {
       "p": "Completing the square shows the lowest value straight away."
      },
      {
       "w": "$(x - 4)^2 - 16 + 19$",
       "r": "Halve $-8$ and square it.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -8$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$f(x) = (x - 4)^2 + 3$",
       "r": "Collect the constants.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 9 -1 13 | grid | fn (x-4)^2+3 | pt 4,3 s (4, 3)]]",
       "c": "The vertex is the lowest point."
      },
      {
       "w": "Range $f(x) \\ge 3$",
       "r": "The square is at least zero.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x - 4$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "The value $f(4) = 3$ is the smallest, and $f(3) = f(5) = 4$."
      }
     ],
     "ans": "$(x - 4)^2 + 3$; range $f(x) \\ge 3$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "The line $y = c - 2x$ meets the graph of $f$ at two different points. Find the set of possible values of $c$, in interval notation.",
     "sol": [
      {
       "p": "Two meeting points need a positive discriminant in the combined equation."
      },
      {
       "w": "$x^2 - 8x + 19 = c - 2x$",
       "r": "Set the two expressions equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y = c - 2x$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x^2 - 6x + (19 - c) = 0$",
       "r": "Bring every term to one side.",
       "m": "A1"
      },
      {
       "w": "$36 - 4(19 - c) > 0$",
       "r": "Require two different roots.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -6$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -1 9 -4 15 | grid | fn (x-4)^2+3 | fd 10-2*x | fd 14-2*x | pt 3,4 sw (3, 4) | tag 1,8.2 w c = 10 | tag 6.4,1.4 e c = 14]]",
       "c": "The line with $c = 10$ is the tangent. A larger $c$ moves the line up, so it cuts the curve twice."
      },
      {
       "w": "$c > 10$, or $(10, \\infty)$",
       "r": "Solve $4c - 40 > 0$.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$10$ itself gives a tangent"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "With $c = 11$ the equation $x^2 - 6x + 8 = 0$ has roots $2$ and $4$."
      }
     ],
     "ans": "$c > 10$, $(10, \\infty)$"
    }
   ],
   "marks": 7,
   "pages": [
    8,
    14
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A transformed V",
   "stem": "The graph of $y = |x|$ is reflected in the $x$-axis, stretched vertically by a factor of $3$, then moved $2$ units right and $8$ units up. The result is $y = g(x)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down $g(x)$.",
     "sol": [
      {
       "p": "Apply the changes to the output first, then shift."
      },
      {
       "w": "Reflect and stretch: $-3|x|$",
       "r": "The sign and the factor go in front of the bars.",
       "m": "M1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = -3$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "$g(x) = -3|x - 2| + 8$",
       "r": "Move right $2$ and up $8$.",
       "m": "A1",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$h = 2$, $k = 8$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "k": "The vertex is $(2, 8)$ and the graph opens downward."
      }
     ],
     "ans": "$g(x) = -3|x - 2| + 8$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the points where the graph of $g$ meets the line $y = x$.",
     "sol": [
      {
       "p": "The line can cross each arm of the V, so solve each side separately."
      },
      {
       "w": "For $x \\ge 2$: $-3x + 14 = x$, so $x = 3.5$",
       "r": "Remove the bars for the right arm.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "the inside is $x - 2 \\ge 0$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "For $x < 2$: $3x + 2 = x$, so $x = -1$",
       "r": "Remove the bars for the left arm.",
       "m": "M1"
      },
      {
       "w": "$(3.5, 3.5)$ and $(-1, -1)$",
       "r": "Use $y = x$.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 6 -4 10 | abs -3,2,8 | line 1,0 | pt 3.5,3.5 ne (3.5, 3.5) | pt -1,-1 se (−1, −1)]]",
       "c": ""
      },
      {
       "k": "$g(-1) = -9 + 8 = -1$ and $g(3.5) = -4.5 + 8 = 3.5$."
      }
     ],
     "ans": "$(-1, -1)$ and $(3.5, 3.5)$"
    }
   ],
   "marks": 5,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "u3-a-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "Two jets of water",
   "stem": "The height in meters of a drop of water $t$ seconds after it leaves a fountain is $h(t) = -4.9t^2 + 14.7t + 0.5$. Use a graphing calculator.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the greatest height of the drop, and the time at which it lands.",
     "sol": [
      {
       "p": "One graph gives both: its top and its positive crossing of the axis."
      },
      {
       "w": "Graph $h$ and use G-Solv, MAX",
       "r": "Find the highest point.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$a < 0$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$11.5$ m at $t = 1.5$ s",
       "r": "Read the maximum.",
       "m": "A1"
      },
      {
       "w": "G-Solv, ROOT",
       "r": "Find where the height is zero.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$h(t) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$t = 3.03$ s",
       "r": "Keep the positive root.",
       "m": "A1"
      },
      {
       "k": "The landing time is close to double the time of the peak, as the launch is near the ground."
      }
     ],
     "ans": "$11.5$ m; lands at $3.03$ s"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A second drop leaves $0.5$ seconds after the first and follows the same path, so its height is $h(t - 0.5)$. When are the two drops at the same height, and what is that height?",
     "sol": [
      {
       "p": "Graph both heights and find their crossing, which sits just after the first drop's peak."
      },
      {
       "w": "Graph $h(t)$ and $h(t - 0.5)$ for $t \\ge 0.5$",
       "r": "Enter the second function with $t - 0.5$.",
       "m": "M1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "the graph moves $0.5$ right"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "G-Solv, ISCT: $t = 1.75$",
       "r": "Find the crossing.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$h(t) = h(t - 0.5)$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "Height $11.2$ m",
       "r": "Read the $y$-value.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.3 4 -1 13 | fn -4.9x^2+14.7x+0.5 ; 0 3.03 | fd -4.9(x-0.5)^2+14.7(x-0.5)+0.5 ; 0.5 3.53 | pt 1.75,11.2 ne (1.75, 11.2) | xl t (s) | yl h (m) | step 1 2]]",
       "c": "The second drop is dashed."
      },
      {
       "k": "The crossing is halfway between the two peaks, at $1.5$ s and $2$ s."
      }
     ],
     "ans": "$t = 1.75$ s at about $11.2$ m"
    }
   ],
   "marks": 7,
   "pages": [
    10,
    11
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "u3-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The table shows points on a line.\n\n| $x$ ¦ $0$ ¦ $3$ ¦ $6$\n| $y$ ¦ $5$ ¦ $-1$ ¦ $-7$\n\nWhich equation fits the table?",
   "opts": [
    {
     "t": "$y = -6x + 5$",
     "fb": "The drop of $6$ happens over $3$ steps of $x$.",
     "ok": false,
     "y": "Took the change in $y$ as the slope."
    },
    {
     "t": "$y = 2x + 5$",
     "fb": "The values go down, so the slope is negative.",
     "ok": false,
     "y": "Ignored that the outputs decrease."
    },
    {
     "t": "$y = -2x + 5$",
     "fb": "The value falls by $6$ for every $3$ steps, starting at $5$.",
     "ok": true
    },
    {
     "t": "$y = -\\dfrac12x + 5$",
     "fb": "Slope is change in $y$ over change in $x$.",
     "ok": false,
     "y": "Turned the slope upside down."
    }
   ],
   "sol": [
    {
     "p": "The value at $x = 0$ is in the table, and equal jumps reveal the slope."
    },
    {
     "f": "[[plot -2 6 -6 8 | grid | fn -2*x+5 | slope 0,5 3,-1 | pt 0,5 ne | pt 3,-1 ne]]",
     "c": "The table gives these two points."
    },
    {
     "w": "Slope $= \\dfrac{-1 - 5}{3 - 0} = -2$",
     "r": "Divide the change in $y$ by the change in $x$.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "use the first two columns"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "$y = -2x + 5$",
     "r": "Use the value at $x = 0$ as the intercept.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = -2$, $b = 5$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "At $x = 6$ the rule gives $-7$, as in the table."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A line has $x$-intercept $6$ and $y$-intercept $-4$. Which is its equation in standard form?",
   "opts": [
    {
     "t": "$3x - 2y = 12$",
     "fb": "At $y = 0$ this gives $x = 4$.",
     "ok": false,
     "y": "Matched each intercept with the wrong variable."
    },
    {
     "t": "$2x + 3y = 12$",
     "fb": "At $x = 0$ this gives $y = 4$, not $-4$.",
     "ok": false,
     "y": "Lost the sign of the $y$-intercept."
    },
    {
     "t": "$2x - 3y = 12$",
     "fb": "Both intercepts satisfy it.",
     "ok": true
    },
    {
     "t": "$6x - 4y = 12$",
     "fb": "At $y = 0$ this gives $x = 2$.",
     "ok": false,
     "y": "Used the intercepts themselves as coefficients."
    }
   ],
   "sol": [
    {
     "p": "Test each intercept in turn: a correct line must pass through both."
    },
    {
     "f": "[[plot -2 8 -6 3 | grid | fn 2*x/3-4 | pt 6,0 nw (6, 0) | pt 0,-4 e (0, −4)]]",
     "c": "Both points have to fit the equation."
    },
    {
     "w": "$2(6) - 3(0) = 12$ and $2(0) - 3(-4) = 12$",
     "r": "Substitute the two points.",
     "rules": [
      [
       "Point on a line",
       "a point is on a line when its coordinates make the equation true",
       "the points $(6, 0)$ and $(0, -4)$"
      ]
     ],
     "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
    },
    {
     "k": "The slope between them is $\\tfrac{4}{6} = \\tfrac23$, the slope of $2x - 3y = 12$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The points $A(1, 2)$, $B(4, 8)$ and $C(3, -3)$ are given. Line $AB$ and a line through $C$ with slope $-\\dfrac12$ are",
   "opts": [
    {
     "t": "crossing at $45^\\circ$",
     "fb": "The product of slopes is $-1$.",
     "ok": false,
     "y": "Judged the angle by the look of the numbers."
    },
    {
     "t": "parallel",
     "fb": "The slopes are not equal.",
     "ok": false,
     "y": "Assumed lines through different points must be parallel."
    },
    {
     "t": "the same line",
     "fb": "The slopes differ.",
     "ok": false,
     "y": "Confused a shared plane with a shared line."
    },
    {
     "t": "perpendicular",
     "fb": "The slope of $AB$ is $2$, and $2 \\times (-\\tfrac12) = -1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the slope of $AB$ and compare it with the given slope."
    },
    {
     "f": "[[plot -4 9 -6 11 | grid | fn 2*x | fd -0.5*x-1.5 | slope 1,2 4,8 | pt 1,2 nw A | pt 4,8 nw B | pt 3,-3 ne C]]",
     "c": ""
    },
    {
     "w": "Slope of $AB = \\dfrac{8 - 2}{4 - 1} = 2$",
     "r": "Use points $A$ and $B$.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "$(1, 2)$ and $(4, 8)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "$2 \\times \\left(-\\dfrac12\\right) = -1$",
     "r": "Multiply the slopes.",
     "rules": [
      [
       "Perpendicular lines",
       "$m_1 \\times m_2 = -1$",
       "the product is $-1$"
      ]
     ],
     "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
    },
    {
     "k": "A line rising $2$ for $1$ turns into one falling $1$ for $2$ after a quarter turn."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want to solve $y = 3x - 2$ and $2x + 5y = 7$. What is the best first step?",
   "opts": [
    {
     "t": "Multiply the first equation by $2$",
     "fb": "That does not remove any variable.",
     "ok": false,
     "y": "Scaled without a plan to cancel."
    },
    {
     "t": "Replace $x$ in the first equation with $7$",
     "fb": "The $7$ is not the value of $x$.",
     "ok": false,
     "y": "Took a constant as a solution."
    },
    {
     "t": "Replace $y$ in the second equation with $3x - 2$",
     "fb": "One variable is already isolated.",
     "ok": true
    },
    {
     "t": "Add the equations as written",
     "fb": "The terms in $y$ are not opposites.",
     "ok": false,
     "y": "Added equations that do not cancel."
    }
   ],
   "sol": [
    {
     "p": "One equation hands you $y$, so substitute it."
    },
    {
     "w": "$2x + 5(3x - 2) = 7$",
     "r": "Substitute for $y$.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$y = 3x - 2$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "f": "[[plot -3 5 -3 5 | grid | fn 3*x-2 | fd -0.4*x+1.4 | pt 1,1 e (1, 1)]]",
     "c": "The graphs meet at the same point."
    },
    {
     "k": "Solving gives $17x = 17$, so $x = 1$ and $y = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m5",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which graph does $y = -|x - 4| + 3$ describe?",
   "opts": [
    {
     "t": "A V that opens upward with vertex $(4, 3)$",
     "fb": "The coefficient is $-1$.",
     "ok": false,
     "y": "Missed the negative sign."
    },
    {
     "t": "A V that opens downward with vertex $(-4, 3)$",
     "fb": "The bars are zero at $x = 4$.",
     "ok": false,
     "y": "Changed the sign of the horizontal shift."
    },
    {
     "t": "A V that opens downward with vertex $(4, 3)$",
     "fb": "The minus sign turns the V over.",
     "ok": true
    },
    {
     "t": "A V that opens downward with vertex $(3, 4)$",
     "fb": "The number inside gives the first coordinate.",
     "ok": false,
     "y": "Swapped the coordinates."
    }
   ],
   "sol": [
    {
     "p": "Compare with $a|x - h| + k$ one number at a time."
    },
    {
     "f": "[[plot -2 10 -5 5 | grid | noxt | noyt | abs -1,4,3 | pt 4,3 n (h, k) | tag 6.6,0.8 ne a < 0]]",
     "c": "Let $h$ and $k$ be the coordinates of the vertex and $a$ the number in front of the bars."
    },
    {
     "w": "$a = -1$, $h = 4$, $k = 3$",
     "r": "Match each number.",
     "rules": [
      [
       "Absolute value graph",
       "$y = a|x - h| + k$ has vertex $(h, k)$",
       "vertex $(h, k)$"
      ]
     ],
     "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
    },
    {
     "k": "At $x = 4$ the value is $3$ and at $x = 6$ it is $1$, lower."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "For which value of $k$ does $|x + 3| = k$ have two solutions?",
   "hint": "sketch",
   "opts": [
    {
     "t": "No value of $k$",
     "fb": "Every positive $k$ works.",
     "ok": false,
     "y": "Thought a V meets a line only once."
    },
    {
     "t": "$k = -2$",
     "fb": "An absolute value cannot be negative.",
     "ok": false,
     "y": "Chose a value below the graph."
    },
    {
     "t": "$k = 0$",
     "fb": "Only the vertex, $x = -3$, gives zero.",
     "ok": false,
     "y": "Counted a single touching point as two."
    },
    {
     "t": "$k = 5$",
     "fb": "A positive number is reached on both arms.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Think of the V with its vertex on the axis and slide a horizontal line."
    },
    {
     "f": "[[plot -10 5 -2 8 | abs 1,-3,0 | dash 0,5 | dots -8,5 2,5 | tag 4,5 n y = k]]",
     "c": "A horizontal line above the corner meets both arms."
    },
    {
     "w": "$k > 0$, such as $5$: $\\; x = 2$ or $x = -8$",
     "r": "Solve for one positive value.",
     "rules": [
      [
       "Absolute value equation",
       "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
       "$A = x + 3$, $k = 5$"
      ]
     ],
     "y": "Two numbers are $k$ units from zero, one on each side."
    },
    {
     "k": "Both $|2 + 3|$ and $|-8 + 3|$ equal $5$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the vertex form of $y = x^2 + 8x + 1$?",
   "opts": [
    {
     "t": "$(x + 4)^2 + 17$",
     "fb": "The $16$ added inside must be subtracted.",
     "ok": false,
     "y": "Added the square again instead of removing it."
    },
    {
     "t": "$(x + 4)^2 - 15$",
     "fb": "Halve $8$, square it, and subtract it back.",
     "ok": true
    },
    {
     "t": "$(x + 8)^2 - 63$",
     "fb": "Take half of $8$ first.",
     "ok": false,
     "y": "Did not halve the coefficient."
    },
    {
     "t": "$(x - 4)^2 - 15$",
     "fb": "The sign inside follows the sign of $8x$.",
     "ok": false,
     "y": "Used the wrong sign inside the bracket."
    }
   ],
   "sol": [
    {
     "p": "Build the square from half the coefficient of $x$, then repair the constant."
    },
    {
     "f": "[[area x 4 | x 4 | x² 4x ; 4x ?]]",
     "c": "Share $8x$ between two boxes. The missing corner is $16$."
    },
    {
     "w": "$x^2 + 8x + 16 - 16 + 1$",
     "r": "Add and subtract $16$.",
     "rules": [
      [
       "Completing the square",
       "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
       "$b = 8$"
      ]
     ],
     "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
    },
    {
     "k": "At $x = 0$ the value is $16 - 15 = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $y = -x^2 + 4x$ is crossed by the line $y = 5$. How many points do they share?",
   "opts": [
    {
     "t": "Four",
     "fb": "A parabola and line share at most two points.",
     "ok": false,
     "y": "Counted more points than possible."
    },
    {
     "t": "Two",
     "fb": "The curve never reaches $5$.",
     "ok": false,
     "y": "Assumed a parabola and a line always cross."
    },
    {
     "t": "One",
     "fb": "That needs the line to touch at $y = 4$.",
     "ok": false,
     "y": "Placed the line at the vertex."
    },
    {
     "t": "None",
     "fb": "The highest value of the parabola is $4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the top of the parabola and compare it with the line's height."
    },
    {
     "f": "[[plot -2 6 -4 7 | grid | fn -x^2+4*x | ha 5 | pt 2,4 s (2, 4)]]",
     "c": "The dashed line is above the vertex."
    },
    {
     "w": "Vertex at $x = 2$, $y = 4$",
     "r": "Use the axis of symmetry.",
     "rules": [
      [
       "Vertex of a parabola",
       "opens upward: the vertex is the lowest point; opens downward: the highest",
       "$a = -1 < 0$"
      ]
     ],
     "y": "A parabola turns only once, and it turns at its vertex."
    },
    {
     "k": "The equation $x^2 - 4x + 5 = 0$ has discriminant $-4$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u3-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The solution set of a quadratic inequality is $x < 2$ or $x > 7$. Which inequality is it?",
   "opts": [
    {
     "t": "$(x - 2)(x - 7) > 0$",
     "fb": "The product is positive outside the zeros.",
     "ok": true
    },
    {
     "t": "$(x + 2)(x + 7) > 0$",
     "fb": "Its zeros are $-2$ and $-7$.",
     "ok": false,
     "y": "Changed the signs of the zeros."
    },
    {
     "t": "$(x - 2)(x - 7) \\ge 0$",
     "fb": "The ends $2$ and $7$ are not included.",
     "ok": false,
     "y": "Used a sign that includes the ends."
    },
    {
     "t": "$(x - 2)(x - 7) < 0$",
     "fb": "That holds between the zeros.",
     "ok": false,
     "y": "Chose the inside region."
    }
   ],
   "sol": [
    {
     "p": "Turn the ends into factors and check which side and which symbol are needed."
    },
    {
     "f": "[[plot -1 10 -8 9 | grid | fn (x-2)*(x-7) | pt 2,0 ne 2 | pt 7,0 nw 7 | tag 0.2,3 e + | tag 8.8,3 w +]]",
     "c": "The graph of $y = (x - 2)(x - 7)$ is above the axis outside the zeros."
    },
    {
     "w": "$(x - 2)(x - 7) > 0$",
     "r": "Keep the zeros $2$ and $7$ out.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "positive outside the roots when $a > 0$"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "k": "At $x = 0$ the product is $14 > 0$, and $0$ lies in the set."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "A line $y = mx - 9$ touches the parabola $y = x^2$. What equation in $m$ do you get first?",
   "opts": [
    {
     "t": "$m^2 - 36 = 0$",
     "fb": "The combined equation $x^2 - mx + 9 = 0$ has discriminant $m^2 - 36$.",
     "ok": true
    },
    {
     "t": "$m - 9 = 0$",
     "fb": "The slope does not have to equal the constant.",
     "ok": false,
     "y": "Matched two unrelated numbers."
    },
    {
     "t": "$m^2 + 36 = 0$",
     "fb": "The product $4 \\times 1 \\times 9$ is subtracted.",
     "ok": false,
     "y": "Added the last term in the discriminant."
    },
    {
     "t": "$m^2 - 9 = 0$",
     "fb": "The discriminant has $4ac$.",
     "ok": false,
     "y": "Left out the factor $4$."
    }
   ],
   "sol": [
    {
     "p": "Equate the line and the curve, then apply the one-root condition."
    },
    {
     "f": "[[plot -6 6 -11 14 | grid | fn x^2 | fd 6*x-9 | pt 0,-9 e (0, −9) | pt 3,9 w (3, 9)]]",
     "c": "One such line. It goes through $(0, -9)$ and touches the curve."
    },
    {
     "w": "$x^2 - mx + 9 = 0$",
     "r": "Rearrange the meeting equation.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$y = mx - 9$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "w": "$(-m)^2 - 36 = 0$",
     "r": "Set the discriminant to zero.",
     "rules": [
      [
       "Discriminant test",
       "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
       "$b = -m$, $c = 9$"
      ]
     ],
     "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
    },
    {
     "k": "With $m = 6$ the equation is $(x - 3)^2 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "How many solutions does the system $x + 2y = 5$ and $2x + 4y = 7$ have?",
   "opts": [
    {
     "t": "Infinitely many",
     "fb": "Double the first equation and compare the right sides.",
     "ok": false,
     "y": "Compared only the left sides."
    },
    {
     "t": "None",
     "fb": "The left side doubles but the right side does not.",
     "ok": true
    },
    {
     "t": "Two",
     "fb": "Two straight lines cannot cross twice.",
     "ok": false,
     "y": "Counted the equations as solutions."
    },
    {
     "t": "One",
     "fb": "Compare the two slopes.",
     "ok": false,
     "y": "Assumed two different-looking equations always cross."
    }
   ],
   "sol": [
    {
     "p": "Compare the two lines after making the left sides match."
    },
    {
     "w": "$2x + 4y = 10$ and $2x + 4y = 7$",
     "r": "Double the first equation.",
     "rules": [
      [
       "Number of solutions of a system",
       "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
       "the same slope, different intercepts"
      ]
     ],
     "y": "Each solution is a point that the two lines share."
    },
    {
     "f": "[[plot -3 7 -3 5 | grid | fn -0.5*x+2.5 | fd -0.5*x+1.75]]",
     "c": "The lines are parallel."
    },
    {
     "k": "Subtracting the two equations gives $3 = 0$, which is false."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m12",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation matches the graph shown?\n\n[[plot -6 4 -6 5 | grid | fn (x+1)^2-4 | pt -1,-4 s (−1, −4) | pt -3,0 sw −3 | pt 1,0 se 1]]",
   "opts": [
    {
     "t": "$y = -(x + 1)^2 - 4$",
     "fb": "Look at which way it opens.",
     "ok": false,
     "y": "Added a reflection that is not there."
    },
    {
     "t": "$y = (x + 1)^2 + 4$",
     "fb": "Is the lowest point above or below the axis?",
     "ok": false,
     "y": "Gave the vertex the wrong sign up and down."
    },
    {
     "t": "$y = (x + 1)^2 - 4$",
     "fb": "The vertex is $(-1, -4)$ and it opens upward.",
     "ok": true
    },
    {
     "t": "$y = (x - 1)^2 - 4$",
     "fb": "Find the $x$ that makes the bracket zero.",
     "ok": false,
     "y": "Gave the vertex the wrong sign across."
    }
   ],
   "sol": [
    {
     "p": "Read the vertex and the direction from the graph."
    },
    {
     "w": "Vertex $(-1, -4)$, opens upward",
     "r": "Read the graph.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = -1$, $k = -4$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "k": "The graph crosses the axis at $1$, and the equation gives $0$ there."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-m13",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student graphs the profit $P(x) = -x^2 + 100x - 900$ with $0 \\le x \\le 40$ and says the profit never stops rising. Which change to the window shows the mistake?",
   "opts": [
    {
     "t": "Make the largest $y$ value $5000$",
     "fb": "That shows the same inputs.",
     "ok": false,
     "y": "Changed the heights when the inputs were too few."
    },
    {
     "t": "Make the largest $x$ value $45$",
     "fb": "Where is the axis of symmetry?",
     "ok": false,
     "y": "Widened the window, but not past the turning point."
    },
    {
     "t": "Make the largest $x$ value $100$",
     "fb": "The graph turns at $x = 50$ and comes down after it.",
     "ok": true
    },
    {
     "t": "Make the smallest $x$ value $-40$",
     "fb": "The turning point is to the right.",
     "ok": false,
     "y": "Looked on the wrong side."
    }
   ],
   "sol": [
    {
     "p": "Find where the parabola turns and check which windows include that place."
    },
    {
     "w": "$x = -\\dfrac{100}{2(-1)} = 50$",
     "r": "Find the axis of symmetry.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = -1$, $b = 100$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "f": "[[plot 0 100 -1000 2000 | fn -x^2+100*x-900 | pt 50,1600 n (50, 1600) | vd 40 | step 20 500]]",
     "c": "The student's screen stops at the dashed line, before the turn."
    },
    {
     "w": "The window must go well past $x = 50$",
     "r": "Choose the largest $x$ value.",
     "rules": [
      [
       "Viewing window",
       "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
       "inputs on both sides of $50$"
      ]
     ],
     "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
    },
    {
     "k": "$P(40) = 1500$, $P(50) = 1600$ and $P(60) = 1500$, so the profit does fall."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": true
  },
  {
   "id": "u3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Missing coordinate",
   "stem": "A line has slope $-3$ and passes through $(4, -2)$ and $(1, q)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $q$.",
     "sol": [
      {
       "p": "Slope connects the two points, leaving one unknown."
      },
      {
       "f": "[[plot -2 7 -6 12 | grid | fn -3*x+10 | slope 1,7 4,-2 | pt 1,7 ne (1, q) | pt 4,-2 ne (4, −2)]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{q - (-2)}{1 - 4} = -3$",
       "r": "Write the slope between the points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "points $(4, -2)$ and $(1, q)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$q + 2 = 9$, so $q = 7$",
       "r": "Multiply both sides by $-3$.",
       "m": "A1"
      },
      {
       "k": "From $x = 4$ back to $1$ is $3$ steps, and the line climbs $9$ from $-2$ to $7$."
      }
     ],
     "ans": "$q = 7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the equation of the line in slope-intercept form.",
     "sol": [
      {
       "p": "With slope and a point, point-slope form gets there fast."
      },
      {
       "w": "$y + 2 = -3(x - 4)$",
       "r": "Use the point $(4, -2)$.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = -3$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = -3x + 10$",
       "r": "Expand and subtract $2$.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ this gives $7$, the value of $q$."
      }
     ],
     "ans": "$y = -3x + 10$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f2",
   "type": "frq",
   "level": "Basic",
   "title": "From intercepts",
   "stem": "The line shown crosses the axes at $(-3, 0)$ and $(0, 6)$.\n\n[[plot -6 4 -2 9 | line 2,6 | pt -3,0 nw (−3, 0) | pt 0,6 se (0, 6)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its equation in slope-intercept form.",
     "sol": [
      {
       "p": "The $y$-intercept is shown, and the two points give the slope."
      },
      {
       "f": "[[plot -6 4 -2 9 | grid | line 2,6 | slope -3,0 0,6 | pt -3,0 nw (−3, 0) | pt 0,6 nw (0, 6)]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{6 - 0}{0 - (-3)} = 2$",
       "r": "Divide rise by run.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(-3, 0)$ and $(0, 6)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 2x + 6$",
       "r": "Add the intercept.",
       "m": "A1"
      },
      {
       "k": "At $x = -3$ the value is $0$."
      }
     ],
     "ans": "$y = 2x + 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write it in standard form with $A > 0$.",
     "sol": [
      {
       "p": "Move the $x$-term over and then fix the sign."
      },
      {
       "w": "$-2x + y = 6$",
       "r": "Subtract $2x$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $-2x$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$2x - y = -6$",
       "r": "Multiply every term by $-1$.",
       "m": "A1",
       "rules": [
        [
         "Standard form of a line",
         "$Ax + By = C$",
         "$A = 2$, $B = -1$"
        ]
       ],
       "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
      },
      {
       "k": "Both intercepts satisfy $2x - y = -6$."
      }
     ],
     "ans": "$2x - y = -6$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Is it a right angle",
   "stem": "",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "The points $P(-2, 1)$, $Q(2, 9)$ and $R(6, -3)$ form a triangle. Decide whether the angle at $P$ is a right angle.",
     "sol": [
      {
       "p": "The sides from $P$ are perpendicular exactly when their slopes multiply to $-1$."
      },
      {
       "f": "[[plot -4 8 -5 11 | grid | seg -2,1 2,9 | seg -2,1 6,-3 | seg 2,9 6,-3 | pt -2,1 w P | pt 2,9 n Q | pt 6,-3 s R]]",
       "c": "The angle at $P$ is between $PQ$ and $PR$, so compare those two slopes."
      },
      {
       "w": "Slope of $PQ = \\dfrac{9 - 1}{2 + 2} = 2$",
       "r": "Find the first slope from $P$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$P(-2, 1)$ and $Q(2, 9)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope of $PR = \\dfrac{-3 - 1}{6 + 2} = -\\dfrac12$",
       "r": "Find the second slope from $P$.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$P(-2, 1)$ and $R(6, -3)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$2 \\times \\left(-\\dfrac12\\right) = -1$",
       "r": "Multiply the slopes.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "the product is $-1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "Yes, the angle at $P$ is $90^\\circ$",
       "r": "State the conclusion.",
       "m": "R1"
      },
      {
       "k": "By distances, $PQ^2 + PR^2 = 80 + 80 = 160 = QR^2$."
      }
     ],
     "ans": "Yes, it is a right angle."
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Read and solve",
   "stem": "Two lines are shown. One passes through $(0, 1)$ and $(2, 5)$. The other passes through $(0, 7)$ and $(7, 0)$.\n\n[[plot -1 8 -2 9 | line 2,1 | line -1,7 | pt 0,1 nw (0, 1) | pt 2,5 nw (2, 5) | pt 0,7 ne (0, 7) | pt 7,0 ne (7, 0)]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Write the equations of the lines and solve the system.",
     "sol": [
      {
       "p": "Each line has a $y$-intercept in the picture, so only the slopes must be computed."
      },
      {
       "f": "[[plot -1 8 -2 9 | grid | line 2,1 | line -1,7 | slope 0,1 2,5 | slope 4,3 7,0 | pt 0,1 nw (0, 1) | pt 2,5 n (2, 5) | pt 0,7 ne (0, 7) | pt 7,0 ne (7, 0)]]",
       "c": "The first line goes up $4$ for $2$ across. The second goes down $3$ for $3$ across."
      },
      {
       "w": "$y = 2x + 1$",
       "r": "Use the slope $\\dfrac{5 - 1}{2 - 0}$ and the intercept.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2$, $b = 1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = -x + 7$",
       "r": "Use the slope $\\dfrac{0 - 7}{7 - 0}$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -1$, $b = 7$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$2x + 1 = -x + 7$, so $x = 2$",
       "r": "Set the lines equal.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the crossing point"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$(2, 5)$",
       "r": "Put $x = 2$ into a line.",
       "m": "A1"
      },
      {
       "k": "The point $(2, 5)$ is one of the given points on the first line."
      }
     ],
     "ans": "$(2, 5)$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two phone plans",
   "stem": "Plan A costs $200$ baht a month plus $3$ baht a minute. Plan B costs $320$ baht a month plus $1.5$ baht a minute.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the number of minutes at which the plans cost the same, and that cost.",
     "sol": [
      {
       "p": "Write each cost as a line in the minutes and find where they are equal."
      },
      {
       "f": "[[plot 0 140 0 700 | fn 3*x+200 | fd 1.5*x+320 | pt 80,440 se (?, ?) | tag 120,560 w A | tag 120,500 se B | xl minutes n | yl cost (baht)]]",
       "c": "The plans cost the same where the lines cross."
      },
      {
       "w": "$200 + 3n = 320 + 1.5n$",
       "r": "Let $n$ be the number of minutes, and set the two costs equal.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "equal cost for equal minutes"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$1.5n = 120$, so $n = 80$",
       "r": "Subtract $1.5n$ and $200$ from both sides, then divide.",
       "m": "A1"
      },
      {
       "w": "Cost $440$ baht",
       "r": "Substitute into either plan.",
       "m": "A1"
      },
      {
       "k": "Plan B gives $320 + 120 = 440$ too."
      }
     ],
     "ans": "$80$ minutes, $440$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Ken wants to use plan A and spend no more than $500$ baht. Write an inequality and find the most whole minutes he can use.",
     "sol": [
      {
       "p": "The fixed charge takes part of the budget and the minutes take the rest."
      },
      {
       "f": "[[plot 0 140 0 700 | fn 3*x+200 | ha 500 | guide 100,0 100,500 | pt 100,500 nw (?, 500) | xl minutes n | yl cost (baht)]]",
       "c": "The cost is at most $500$ up to the crossing."
      },
      {
       "w": "$200 + 3n \\le 500$",
       "r": "Compare the plan A cost with $500$.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "no more than: $\\le$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$n \\le 100$, so $100$ minutes",
       "r": "Subtract $200$ and divide by $3$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $3$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "A hundred minutes cost exactly $500$ baht."
      }
     ],
     "ans": "$200 + 3n \\le 500$; $100$ minutes"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Graph to equation",
   "stem": "The graph of an absolute value function $y = f(x)$ is shown. It has vertex $(-1, 5)$ and passes through $(1, 1)$.\n\n[[plot -6 4 -5 7 | abs -2,-1,5 | pt -1,5 n (−1, 5) | pt 1,1 ne (1, 1)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the function in the form $a|x - h| + k$.",
     "sol": [
      {
       "p": "The vertex gives $h$ and $k$, and the other point gives the stretch."
      },
      {
       "f": "[[plot -6 4 -5 7 | abs -2,-1,5 | name -3.5,6 y = a ∣x + 1∣ + 5 | pt 1,1 ne (1, 1)]]",
       "c": ""
      },
      {
       "w": "$1 = 2a + 5$",
       "r": "Let $a$ be the stretch factor, then use the vertex and the point.",
       "m": "M1",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "vertex $(-1, 5)$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "w": "$a = -2$, so $f(x) = -2|x + 1| + 5$",
       "r": "Solve for $a$.",
       "m": "A1"
      },
      {
       "k": "At $x = -3$ the value is $1$, matching the point's mirror image."
      }
     ],
     "ans": "$f(x) = -2|x + 1| + 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $f(x) > 1$. Give your answer as an inequality and in interval notation.",
     "sol": [
      {
       "p": "The graph is above height $1$ between two symmetric points."
      },
      {
       "w": "$-2|x + 1| + 5 > 1$, so $|x + 1| < 2$",
       "r": "Isolate the bars, reversing the sign.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "dividing by $-2$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$-2 < x + 1 < 2$",
       "r": "Write as a compound inequality.",
       "m": "M1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = x + 1$, $k = 2$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$-3 < x < 1$, or $(-3, 1)$",
       "r": "Subtract $1$.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "the ends are not included"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "At $x = -1$ the value is $5 > 1$, and at $x = 2$ it is $-1$."
      }
     ],
     "ans": "$-3 < x < 1$, $(-3, 1)$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Reject an answer",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "A student solves $|x + 1| = 2x - 4$ and writes $x = 5$ and $x = 1$. Show which values are correct.",
     "sol": [
      {
       "p": "Solve both cases, then test each result in the original equation."
      },
      {
       "w": "$x + 1 = 2x - 4$, so $x = 5$",
       "r": "Solve the positive case.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x + 1$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x + 1 = -(2x - 4)$, so $x = 1$",
       "r": "Solve the negative case.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the minus sign reaches both terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "f": "[[plot -5 8 -7 9 | grid | abs 1,-1,0 | fd 2*x-4 | pt 5,6 e (5, 6)]]",
       "c": "The V and the line meet only once."
      },
      {
       "w": "$x = 5$: $|6| = 6$",
       "r": "Test the first value.",
       "m": "M1",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "test in the first equation"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "w": "$x = 1$: $|2| = 2$ but $2(1) - 4 = -2$, so only $x = 5$",
       "r": "Test the second value.",
       "m": "R1"
      },
      {
       "k": "On a graph the line reaches the V only once, at $x = 5$."
      }
     ],
     "ans": "Only $x = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Back to other forms",
   "stem": "A quadratic function is $f(x) = -(x - 4)^2 + 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write it in standard form.",
     "sol": [
      {
       "p": "Expand the square first, then apply the minus sign."
      },
      {
       "w": "$-(x^2 - 8x + 16) + 9$",
       "r": "Expand $(x - 4)^2$.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 4$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$-x^2 + 8x - 7$",
       "r": "Distribute the minus and collect.",
       "m": "A1"
      },
      {
       "k": "At $x = 0$ both forms give $-7$."
      }
     ],
     "ans": "$-x^2 + 8x - 7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write it in intercept form.",
     "sol": [
      {
       "p": "The zeros come quickly from the vertex form."
      },
      {
       "w": "$(x - 4)^2 = 9$, so $x = 1$ or $x = 7$",
       "r": "Solve $f(x) = 0$.",
       "m": "M1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$x - 4 = \\pm 3$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$f(x) = -(x - 1)(x - 7)$",
       "r": "Keep the leading coefficient $-1$.",
       "m": "A1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$a = -1$, $p = 1$, $q = 7$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "f": "[[plot -1 9 -9 11 | grid | fn -(x-4)^2+9 | pt 4,9 n (4, 9) | pt 1,0 nw (1, 0) | pt 7,0 ne (7, 0)]]",
       "c": "Each form shows different points of the same graph."
      },
      {
       "k": "At $x = 4$ the new form gives $-(3)(-3) = 9$."
      }
     ],
     "ans": "$-(x - 1)(x - 7)$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "State the $y$-intercept.",
     "sol": [
      {
       "p": "Set the input to zero in any form."
      },
      {
       "w": "$(0, -7)$",
       "r": "Read the constant of the standard form.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "The vertex form gives $-16 + 9 = -7$."
      }
     ],
     "ans": "$(0, -7)$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Vertex given",
   "stem": "The graph of $f(x) = a(x - 3)^2 + 8$ passes through $(1, -4)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$.",
     "sol": [
      {
       "p": "The vertex is built in, so the other point fixes the stretch."
      },
      {
       "f": "[[plot -2 8 -14 11 | grid | fn -3*(x-3)^2+8 | pt 3,8 n (3, 8) | pt 1,-4 w (1, −4)]]",
       "c": ""
      },
      {
       "w": "$-4 = a(1 - 3)^2 + 8$",
       "r": "Substitute the point.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 3$, $k = 8$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$a = -3$",
       "r": "Solve $4a = -12$.",
       "m": "A1"
      },
      {
       "k": "Then $f(1) = -12 + 8 = -4$."
      }
     ],
     "ans": "$a = -3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value of $f(4)$.",
     "sol": [
      {
       "p": "With $a$ known, only substitution is left."
      },
      {
       "f": "[[plot -2 8 -14 11 | grid | fn -3*(x-3)^2+8 | pt 3,8 n (3, 8) | pt 4,5 e (4, ?)]]",
       "c": ""
      },
      {
       "w": "$f(4) = -3(1)^2 + 8$",
       "r": "Substitute $x = 4$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$f(4)$ is the value at $4$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$5$",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "The points $x = 2$ and $x = 4$ are symmetric about $3$, so both give $5$."
      }
     ],
     "ans": "$5$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Cheapest to make",
   "stem": "The cost in dollars of making $x$ toys is $C(x) = 0.5x^2 - 30x + 700$. Use a graphing calculator.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the lowest cost and how many toys give it.",
     "sol": [
      {
       "p": "The lowest point of the graph answers both parts."
      },
      {
       "w": "Graph $C$ and use G-Solv, MIN",
       "r": "Choose a window from $0$ to $60$.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$a > 0$, so there is a minimum"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$250$ dollars for $30$ toys",
       "r": "Read the point.",
       "m": "A1"
      },
      {
       "k": "The axis $-\\tfrac{-30}{2(0.5)} = 30$ agrees."
      }
     ],
     "ans": "$250$ dollars at $30$ toys"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which numbers of toys is the cost $400$ dollars? Give answers to 3 significant figures.",
     "sol": [
      {
       "p": "Find where the graph meets the horizontal line at $400$."
      },
      {
       "w": "Graph $y = 400$ too and use G-Solv, ISCT",
       "r": "Find both crossings.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$C(x) = 400$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 12.7$ and $x = 47.3$",
       "r": "Read the two values.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 65 -50 750 | fn 0.5x^2-30x+700 ; 0 60 | dash 0,400 | pt 30,250 s (30, 250) | pt 12.7,400 ne 12.7 | pt 47.3,400 nw 47.3 | step 10 200]]",
       "c": ""
      },
      {
       "k": "The two values are equally far from $30$, about $17.3$ each."
      }
     ],
     "ans": "$12.7$ and $47.3$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "u3-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Above a level",
   "stem": "The height in meters of a ball at horizontal distance $x$ m is $h(x) = -x^2 + 6x + 1$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For which distances is the ball higher than $6$ m?",
     "sol": [
      {
       "p": "Find where the height is exactly $6$, then keep the part above it."
      },
      {
       "f": "[[plot -1 8 -2 13 | fn -x^2+6x+1 ; 0 6.162 | dash 0,6 | dots 1,6 5,6 | xl x (m) | yl h (m)]]",
       "c": "The ball is higher than $6$ m between the two marked points."
      },
      {
       "w": "$-x^2 + 6x + 1 = 6$, so $x^2 - 6x + 5 = 0$",
       "r": "Set the height equal to $6$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "move all terms"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$x = 1$ or $x = 5$",
       "r": "Factor into $(x - 1)(x - 5) = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$(x - 1)(x - 5) = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$1 < x < 5$",
       "r": "The parabola is above the line between the roots.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "opens downward"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "At $x = 3$ the height is $10$ m."
      }
     ],
     "ans": "$1 < x < 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Does the graph meet the line $y = 10.5$? Explain.",
     "sol": [
      {
       "p": "Compare the line with the highest point of the curve."
      },
      {
       "f": "[[plot -1 8 -2 13 | fn -x^2+6x+1 ; 0 6.162 | dash 0,10.5 | pt 3,10 s | xl x (m) | yl h (m)]]",
       "c": "Compare the highest point with the line."
      },
      {
       "w": "Vertex at $x = 3$, $h(3) = 10$",
       "r": "Find the maximum.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -1$, $b = 6$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "No: the greatest height $10$ is below $10.5$",
       "r": "Compare.",
       "m": "R1"
      },
      {
       "k": "The equation $x^2 - 6x + 9.5 = 0$ has discriminant $-2$."
      }
     ],
     "ans": "No, because the highest point is $10$ m."
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u3-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Positive region",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $-x^2 + 8x - 12 > 0$. Give your answer as an inequality and on a number line.",
     "sol": [
      {
       "p": "Make the leading coefficient positive first, reversing the sign."
      },
      {
       "w": "$x^2 - 8x + 12 < 0$",
       "r": "Multiply by $-1$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "the inequality turns"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$(x - 2)(x - 6) < 0$",
       "r": "Factor the left side.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -2$, $q = -6$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$2 < x < 6$",
       "r": "Keep the region between the zeros.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "negative between the roots"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "w": "[[nl 0 8 | (2,6)]]",
       "r": "Use open circles at the ends.",
       "m": "A1"
      },
      {
       "k": "At $x = 4$ the original expression is $4 > 0$."
      }
     ],
     "ans": "$2 < x < 6$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "No real roots",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the values of $k$ for which $x^2 - kx + k + 8 = 0$ has no real solutions.",
     "sol": [
      {
       "p": "No real solutions means a negative discriminant, which gives an inequality in $k$."
      },
      {
       "w": "$k^2 - 4(k + 8)$",
       "r": "Write the discriminant.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$b = -k$, $c = k + 8$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$k^2 - 4k - 32 < 0$",
       "r": "Require it to be negative.",
       "m": "A1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "no real solutions"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -7 11 -42 30 | fn x^2-4*x-32 | pt -4,0 ne −4 | pt 8,0 nw 8 | xl k | yl discriminant]]",
       "c": "The discriminant is a quadratic in $k$. It is negative between $-4$ and $8$."
      },
      {
       "w": "$(k - 8)(k + 4) < 0$",
       "r": "Find two numbers with product $-32$ and sum $-4$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-32$, sum $-4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$-4 < k < 8$",
       "r": "Keep the region between the zeros.",
       "m": "A1"
      },
      {
       "k": "With $k = 2$ the equation $x^2 - 2x + 10 = 0$ has discriminant $-36$."
      }
     ],
     "ans": "$-4 < k < 8$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Tangents from a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Two lines through $(0, -4)$ are tangent to $y = x^2$. Find their equations.",
     "sol": [
      {
       "p": "Both lines start at the same height, and a tangent makes the combined equation have one root."
      },
      {
       "f": "[[plot -5 5 -7 10 | grid | fn x^2 | fd 4*x-4 | fd -4*x-4 | pt 0,-4 e (0, −4) | tag 1.5,1 se slope m]]",
       "c": "Let $m$ be the slope of a tangent. There is one tangent on each side."
      },
      {
       "w": "$x^2 - mx + 4 = 0$",
       "r": "Let $m$ be the slope, so the line is $y = mx - 4$; equate it with the curve.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y = mx - 4$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$m^2 - 16 = 0$",
       "r": "Set the discriminant to zero.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$b = -m$, $c = 4$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$m = \\pm 4$",
       "r": "Take square roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$m^2 = 16$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$y = 4x - 4$ and $y = -4x - 4$",
       "r": "Write both lines.",
       "m": "A1"
      },
      {
       "k": "For $m = 4$ the equation is $(x - 2)^2 = 0$."
      }
     ],
     "ans": "$y = 4x - 4$ and $y = -4x - 4$"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f19",
   "type": "frq",
   "level": "On-level",
   "title": "A wide parabola",
   "stem": "Let $p(x) = \\dfrac{1}{2}(x - 2)^2 - 8$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the vertex, the $y$-intercept and the $x$-intercepts.",
     "sol": [
      {
       "p": "The form shows the vertex. Zero inputs and zero outputs give the intercepts."
      },
      {
       "w": "Vertex $(2, -8)$",
       "r": "Read it from the equation.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = \\tfrac12$, $h = 2$, $k = -8$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$p(0) = -6$, so $(0, -6)$",
       "r": "Substitute $x = 0$.",
       "m": "A1"
      },
      {
       "w": "$(x - 2)^2 = 16$, so $x = 6$ or $x = -2$",
       "r": "Set $p(x) = 0$ and take square roots.",
       "m": "A1",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "$(x - 2)^2 = 16$"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "k": "The intercepts are each $4$ from the axis $x = 2$."
      }
     ],
     "ans": "Vertex $(2, -8)$; $(0, -6)$; $(-2, 0)$ and $(6, 0)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw the graph of $p$.\n\n[[plot -5 9 -10 5 | grid | step 1 2]]",
     "sol": [
      {
       "p": "Plot the four points and join them with a wide, smooth curve."
      },
      {
       "w": "Plot $(2, -8)$, $(0, -6)$, $(-2, 0)$ and $(6, 0)$",
       "r": "Mark the key points.",
       "m": "M1"
      },
      {
       "w": "[[plot -5 9 -10 5 | grid | fn 0.5(x-2)^2-8 | pt 2,-8 s (2, −8) | pt -2,0 sw −2 | pt 6,0 se 6 | pt 0,-6 w (0, −6) | step 1 2]]",
       "r": "Draw the curve through them.",
       "m": "A1",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "$a = \\tfrac12$"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "k": "Halfway between $x = 0$ and $x = 4$ is the axis, so both have height $-6$."
      }
     ],
     "ans": "An upward parabola with vertex $(2, -8)$ through $(-2, 0)$, $(0, -6)$ and $(6, 0)$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f20",
   "type": "frq",
   "level": "On-level",
   "title": "The path of a kick",
   "stem": "A ball is kicked from a low wall. When it has traveled $x$ meters across the ground its height in meters is $y = -0.02x^2 + 1.2x + 1$, until it lands.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write down a viewing window that shows the whole path.",
     "sol": [
      {
       "p": "Distance and height both start from zero or above, so find the highest point and judge how far the ball goes."
      },
      {
       "w": "$x = -\\dfrac{1.2}{2(-0.02)} = 30$ and $y = -18 + 36 + 1 = 19$",
       "r": "Find the highest point.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -0.02$, $b = 1.2$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$0 \\le x \\le 70$",
       "r": "The way down is a little longer than the $30$ m on the way up.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the ball is back at $1$ m when $x = 60$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$0 \\le y \\le 25$",
       "r": "Reach past $19$ m.",
       "m": "A1",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "outputs from $0$ to $19$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "f": "[[plot 0 70 0 25 | fn -0.02*x^2+1.2*x+1 ; 0 60.82 | pt 30,19 n (30, 19) | xl distance x (m) | yl height y (m) | step 10 5]]",
       "c": ""
      },
      {
       "k": "At $x = 70$ the formula gives $-13$, so the ball lands before the right edge."
      },
      {
       "n": "Other windows are correct if the start, the top and the landing are all visible."
      }
     ],
     "ans": "For example $0 \\le x \\le 70$, $0 \\le y \\le 25$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How far does the ball travel before it lands? Give your answer to 3 significant figures.",
     "sol": [
      {
       "p": "The ball lands where the graph meets the $x$-axis on the right."
      },
      {
       "w": "G-Solv, ROOT on $y = -0.02x^2 + 1.2x + 1$",
       "r": "Find where the height is zero.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "height $0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$60.8$ $(60.822\\ldots)$ m",
       "r": "Read the positive root.",
       "m": "A1"
      },
      {
       "k": "It is a little more than $60$ m, the distance at which the ball is back at $1$ m."
      }
     ],
     "ans": "$60.8$ m"
    }
   ],
   "marks": 5,
   "pages": [
    16
   ],
   "calc": true
  },
  {
   "id": "u3-b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A parallel through a crossing",
   "stem": "The lines $2x + y = 7$ and $x - y = 2$ meet at point $P$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P$.",
     "sol": [
      {
       "p": "The $y$-terms have opposite signs, so adding removes them."
      },
      {
       "w": "$3x = 9$, so $x = 3$",
       "r": "Add the equations.",
       "m": "M1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$+y$ and $-y$ cancel"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$y = 1$, so $P(3, 1)$",
       "r": "Put $x$ back into the second equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 7 -3 5 | grid | fn -2*x+7 | fd 1*x-2 | pt 3,1 e (3, 1)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The first equation gives $6 + 1 = 7$."
      }
     ],
     "ans": "$P(3, 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the equation of the line through $P$ parallel to $y = \\dfrac12x + 6$.",
     "sol": [
      {
       "p": "Parallel lines share their slope, so only the intercept changes."
      },
      {
       "f": "[[plot -5 8 -4 9 | grid | fd 0.5*x+6 | fn 0.5*x-0.5 | pt 3,1 se P]]",
       "c": "The new line goes through $P$ and is parallel to the dashed line."
      },
      {
       "w": "$y - 1 = \\dfrac12(x - 3)$",
       "r": "Use the slope through $P$.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m = \\tfrac12$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "$y = \\dfrac12x - \\dfrac12$",
       "r": "Simplify the constants.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$x_1 = 3$, $y_1 = 1$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "At $x = 3$ this gives $1$."
      }
     ],
     "ans": "$y = \\dfrac12x - \\dfrac12$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find where that line meets $2x + y = 7$ again, or explain why there is only one point.",
     "sol": [
      {
       "p": "Put the new line into the equation and see how many solutions appear."
      },
      {
       "w": "$2x + \\dfrac12x - \\dfrac12 = 7$",
       "r": "Substitute for $y$.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the new line"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$\\dfrac52x = \\dfrac{15}{2}$, so $x = 3$",
       "r": "Add $\\tfrac12$ to both sides and divide by $\\tfrac52$.",
       "m": "A1"
      },
      {
       "w": "Only one point, $P$ itself, because the slopes $-2$ and $\\tfrac12$ differ",
       "r": "State the reason.",
       "m": "R1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "different slopes: one point"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "The point is $(3, 1)$, the same as part (a)."
      }
     ],
     "ans": "Only $P(3, 1)$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "A line that misses",
   "stem": "Let $f(x) = -x^2 + 10x - 21$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ in vertex form and state the range of $f$.",
     "sol": [
      {
       "p": "Take out the negative sign before completing the square."
      },
      {
       "w": "$-(x^2 - 10x) - 21$",
       "r": "Factor $-1$ from the terms in $x$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$f(x) = -(x - 5)^2 + 4$",
       "r": "Complete the square and collect.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 -9 7 | grid | fn -(x-5)^2+4 | pt 5,4 n (5, 4)]]",
       "c": "The vertex is the highest point."
      },
      {
       "w": "Range $f(x) \\le 4$",
       "r": "The square is subtracted, so $4$ is the top.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x - 5$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "$f(5) = 4$, and $f(3) = 0$ is lower."
      }
     ],
     "ans": "$-(x - 5)^2 + 4$; range $f(x) \\le 4$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "The line $y = 2x + c$ does not meet the graph of $f$. Find the set of possible values of $c$, in interval notation.",
     "sol": [
      {
       "p": "No meeting point means the combined equation has a negative discriminant."
      },
      {
       "w": "$-x^2 + 10x - 21 = 2x + c$",
       "r": "Set the two expressions equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y = 2x + c$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x^2 - 8x + (21 + c) = 0$",
       "r": "Rearrange with a positive $x^2$.",
       "m": "A1"
      },
      {
       "w": "$64 - 4(21 + c) < 0$",
       "r": "Require no real roots.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$b = -8$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -1 10 -10 14 | grid | fn -(x-5)^2+4 | fd 2*x-5 | fd 2*x | pt 4,3 se (4, 3) | tag 1.2,2.6 w c = 0 | tag 8.4,11.4 e c = −5]]",
       "c": "The line with $c = -5$ is the tangent. A larger $c$ moves the line up, away from the curve."
      },
      {
       "w": "$c > -5$, or $(-5, \\infty)$",
       "r": "Solve $-20 - 4c < 0$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "dividing by $-4$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "k": "With $c = -5$ the line touches the curve at $x = 4$."
      }
     ],
     "ans": "$c > -5$, $(-5, \\infty)$"
    }
   ],
   "marks": 7,
   "pages": [
    8,
    14
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A V and a level",
   "stem": "Let $g(x) = 0.5|x + 4| - 3$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe how the graph of $y = |x|$ becomes the graph of $g$.",
     "sol": [
      {
       "p": "Read each number as one change to the parent graph."
      },
      {
       "f": "[[plot -11 7 -5 7 | fd abs(x) | abs 0.5,-4,-3 | arr 0,0 -3.8,-2.9 | pt -4,-3 s (−4, −3)]]",
       "c": "The dashed graph is $y = |x|$. The arrow shows where its corner goes."
      },
      {
       "w": "Stretched vertically by $0.5$",
       "r": "Read the coefficient.",
       "m": "A1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = 0.5$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "Moved $4$ units left and $3$ units down",
       "r": "Read the two shifts.",
       "m": "A1",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$h = -4$, $k = -3$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "k": "The vertex $(-4, -3)$ follows from both shifts."
      }
     ],
     "ans": "Stretched by $0.5$, then $4$ left and $3$ down"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The line $y = k$ meets the graph of $g$ at two points that are $16$ units apart. Find $k$.",
     "sol": [
      {
       "p": "The two points are symmetric about the vertex, so each is $8$ units from it."
      },
      {
       "f": "[[plot -15 8 -5 4 | abs 0.5,-4,-3 | dash 0,1 | pt -12,1 nw ? | pt 4,1 ne ? | step 4 1]]",
       "c": "The two points are the same distance from the axis $x = -4$, so each is $8$ away."
      },
      {
       "w": "Points at $x = -4 \\pm 8$, that is $x = 4$ and $x = -12$",
       "r": "Use the symmetry of the V.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "two points at equal distance"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$k = g(4) = 0.5(8) - 3$",
       "r": "Substitute one of them.",
       "m": "M1"
      },
      {
       "w": "$k = 1$",
       "r": "Evaluate the expression.",
       "m": "A1"
      },
      {
       "k": "The other point gives $g(-12) = 4 - 3 = 1$ too."
      }
     ],
     "ans": "$k = 1$"
    }
   ],
   "marks": 5,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "u3-b-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "Two arrows",
   "stem": "An arrow's height in meters $t$ seconds after it is shot is $h(t) = -5t^2 + 20t + 1$. Use a graphing calculator where it helps.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "When is the arrow higher than $16$ m?",
     "sol": [
      {
       "p": "Find the times at exactly $16$ m and keep the interval between them."
      },
      {
       "w": "$-5t^2 + 20t + 1 = 16$, so $t^2 - 4t + 3 = 0$",
       "r": "Set the height to $16$ and divide by $-5$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "divide by $-5$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$t = 1$ or $t = 3$",
       "r": "Factor into $(t - 1)(t - 3) = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$(t - 1)(t - 3) = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$1 < t < 3$",
       "r": "The curve is above the line between them.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "opens downward"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "At $t = 2$ the arrow is at $21$ m."
      }
     ],
     "ans": "$1 < t < 3$ seconds"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "A second arrow is shot the same way $c$ seconds later, so its height is $h(t - c)$. The two arrows are at the same height when $t = 3$. Find $c$ and that height.",
     "sol": [
      {
       "p": "At $t = 3$ the second arrow has flown for less time, at the same height as the first."
      },
      {
       "w": "$h(3) = 16$",
       "r": "Find the first arrow's height at $t = 3$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$h(3)$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$h(3 - c) = 16$, so $3 - c = 1$ or $3$",
       "r": "The height $16$ occurs at $t = 1$ and $t = 3$.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $t = 2$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$c = 2$",
       "r": "Reject $c = 0$, which is the same arrow.",
       "m": "A1"
      },
      {
       "w": "Height $16$ m",
       "r": "State the shared height.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.3 6.5 -2 24 | fn -5x^2+20x+1 ; 0 4.05 | fd -5(x-2)^2+20(x-2)+1 ; 2 6.05 | pt 3,16 ne (3, 16) | xl t (s) | yl h (m) | step 1 5]]",
       "c": "The second arrow is dashed."
      },
      {
       "k": "The second arrow has flown $1$ s at $t = 3$, and $h(1) = 16$."
      }
     ],
     "ans": "$c = 2$, height $16$ m"
    }
   ],
   "marks": 7,
   "pages": [
    10,
    11
   ],
   "calc": true
  }
 ]
};
