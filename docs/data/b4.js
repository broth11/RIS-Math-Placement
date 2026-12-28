window.UNITS=window.UNITS||{};
window.UNITS.b4={
 "id": "b4",
 "no": 4,
 "title": "Linear Models, Sequences and Piecewise Functions",
 "pages": [
  {
   "n": 1,
   "title": "Three forms of a line",
   "skills": "4.01",
   "topic": "Writing linear equations",
   "uses": [
    "b3.5",
    "b3.6",
    "b3.7"
   ],
   "goal": "Recognize each form, read what it shows, and change one form into another.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which equation is in standard form?",
     "opts": [
      {
       "t": "$y = 12$",
       "fb": "This is a horizontal line, and it has no $x$-term to show the pattern.",
       "ok": false,
       "y": "Chose the shortest equation."
      },
      {
       "t": "$y - 3 = -\\dfrac32(x - 2)$",
       "fb": "This is point-slope form.",
       "ok": false,
       "y": "Mixed up the names of the forms."
      },
      {
       "t": "$y = -\\dfrac32 x + 6$",
       "fb": "This is slope-intercept form.",
       "ok": false,
       "y": "Mixed up the names of the forms."
      },
      {
       "t": "$3x + 2y = 12$",
       "fb": "Both variables are on one side, and $A$, $B$ and $C$ are whole numbers.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at where $x$ and $y$ are. Each form has its own pattern."
      },
      {
       "w": "$Ax + By = C$",
       "r": "Recall the pattern of standard form.",
       "rules": [
        [
         "Standard form of a line",
         "$Ax + By = C$",
         "$A = 3$, $B = 2$, $C = 12$"
        ]
       ],
       "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
      },
      {
       "k": "The point $(2, 3)$ is on all of the first three lines: $3(2) + 2(3) = 12$. They are one line in three forms."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What can you read directly from $y - 7 = 4(x + 2)$?",
     "opts": [
      {
       "t": "The slope is $4$ and the $y$-intercept is $7$",
       "fb": "$7$ is the $y$-coordinate of a point, not the intercept.",
       "ok": false,
       "y": "Read it as $y = mx + b$."
      },
      {
       "t": "The slope is $4$ and the point $(2, -7)$ is on the line",
       "fb": "Both signs are the wrong way around.",
       "ok": false,
       "y": "Took both signs as they are."
      },
      {
       "t": "The slope is $4$ and the point $(2, 7)$ is on the line",
       "fb": "$x + 2 = x - (-2)$, so $x_1$ is $-2$.",
       "ok": false,
       "y": "Took the sign in the bracket as it is."
      },
      {
       "t": "The slope is $4$ and the point $(-2, 7)$ is on the line",
       "fb": "$x + 2$ means $x - (-2)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The equation has the point-slope pattern. Compare it with the general form, and watch the signs."
      },
      {
       "w": "$y - 7 = 4(x - (-2))$",
       "r": "Write both brackets as subtractions.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 4$, $(x_1, y_1) = (-2, 7)$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "Put $(-2, 7)$ into the equation: $7 - 7 = 0$ and $4(-2 + 2) = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student changes $2x - 5y = 20$ to slope-intercept form and gets $y = -\\dfrac25 x - 4$. What went wrong?",
     "opts": [
      {
       "t": "$-2x$ divided by $-5$ is $+\\dfrac25 x$",
       "fb": "Two negative signs give a positive result.",
       "ok": true
      },
      {
       "t": "The slope should be $\\dfrac52$",
       "fb": "The number with $x$ is divided by the number with $y$.",
       "ok": false,
       "y": "Turned the fraction upside down."
      },
      {
       "t": "Nothing went wrong",
       "fb": "Check a point: $(10, 0)$ is on $2x - 5y = 20$, but the answer gives $y = -8$ there.",
       "ok": false,
       "y": "Did not test the answer."
      },
      {
       "t": "$20$ divided by $-5$ is $4$",
       "fb": "A positive number divided by a negative number is negative, so $-4$ is right.",
       "ok": false,
       "y": "Doubted the part that was right."
      }
     ],
     "sol": [
      {
       "p": "Do the change yourself, one step at a time, and compare."
      },
      {
       "w": "$-5y = -2x + 20$",
       "r": "Subtract $2x$ from both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$y = \\dfrac{-2}{-5}x + \\dfrac{20}{-5} = \\dfrac{2}{5}x - 4$",
       "r": "Divide every term by $-5$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\tfrac25$, $b = -4$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "$(10, 0)$ fits the original, since $2(10) = 20$. It fits the new form too: $\\dfrac25(10) - 4 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One line, three forms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $y - 5 = 2(x - 3)$ in slope-intercept form.",
       "sol": [
        {
         "p": "Remove the bracket, then get $y$ alone."
        },
        {
         "w": "$y - 5 = 2x - 6$",
         "r": "Multiply both terms in the bracket by $2$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2$ times $x$ and $2$ times $-3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = 2x - 1$",
         "r": "Add $5$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 2$, $b = -1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The point $(3, 5)$ from the first form fits the new one: $2(3) - 1 = 5$."
        }
       ],
       "ans": "$y = 2x - 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $y = -4x + 9$ in standard form.",
       "sol": [
        {
         "p": "Standard form has both variables on the same side."
        },
        {
         "w": "$4x + y = -4x + 9 + 4x$",
         "r": "Add $4x$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$4x + y = 9$",
         "r": "The $x$-terms on the right cancel.",
         "m": "A1",
         "rules": [
          [
           "Standard form of a line",
           "$Ax + By = C$",
           "$A = 4$, $B = 1$, $C = 9$"
          ]
         ],
         "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
        },
        {
         "k": "At $x = 2$ the first form gives $y = 1$, and $4(2) + 1 = 9$."
        }
       ],
       "ans": "$4x + y = 9$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Which form helps?",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $y + 1 = \\dfrac{1}{3}(x - 6)$ in slope-intercept form, and then in standard form with whole numbers.",
       "sol": [
        {
         "p": "Remove the bracket first. For whole numbers, multiply by the denominator at the end."
        },
        {
         "w": "$y + 1 = \\dfrac13 x - 2$",
         "r": "Multiply both terms in the bracket by $\\dfrac13$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$\\tfrac13 \\cdot x$ and $\\tfrac13 \\cdot 6$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = \\dfrac13 x - 3$",
         "r": "Subtract $1$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac13$, $b = -3$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$3y = x - 9$, so $x - 3y = 9$",
         "r": "Multiply by $3$, then put the variables on one side.",
         "m": "A1",
         "rules": [
          [
           "Standard form of a line",
           "$Ax + By = C$",
           "$A = 1$, $B = -3$, $C = 9$"
          ]
         ],
         "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
        },
        {
         "k": "The point $(6, -1)$ fits the last form: $6 - 3(-1) = 9$."
        }
       ],
       "ans": "$y = \\dfrac13 x - 3$ and $x - 3y = 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which of the two forms shows the $y$-intercept without working? Write it down.",
       "sol": [
        {
         "p": "Look for the form with a number that stands alone for the $y$-intercept."
        },
        {
         "w": "Slope-intercept form",
         "r": "In $y = mx + b$, the number $b$ is the $y$-intercept.",
         "m": "R1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$b = -3$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "The $y$-intercept is $-3$",
         "r": "Read $b$.",
         "m": "A1"
        },
        {
         "k": "Put $x = 0$ into $x - 3y = 9$: then $-3y = 9$ and $y = -3$."
        }
       ],
       "ans": "Slope-intercept form; $-3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction slope",
     "stem": "A line has slope $-\\dfrac{3}{4}$ and passes through $(8, -1)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write it in point-slope and slope-intercept form.",
       "sol": [
        {
         "p": "Write the form that needs a point first, then expand it."
        },
        {
         "w": "$y + 1 = -\\dfrac34 (x - 8)$",
         "r": "Substitute the point and slope.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$x_1 = 8$, $y_1 = -1$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y = -\\dfrac34 x + 5$",
         "r": "Multiply out and subtract $1$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-\\tfrac34$ multiplies $x$ and $-8$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "Three quarters of $8$ is $6$, and $-6 + 5 = -1$."
        }
       ],
       "ans": "$y = -\\dfrac34 x + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find where it crosses the $x$-axis.",
       "sol": [
        {
         "p": "On the $x$-axis the height is zero."
        },
        {
         "w": "$0 = -\\dfrac34 x + 5$",
         "r": "Set $y = 0$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = \\dfrac{20}{3}$",
         "r": "Multiply by $4$ and divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -3 6 | grid | line -0.75,5 | pt 8,-1 ne (8, −1) | pt 6.667,0 ne (6⅔, 0)]]",
         "c": ""
        },
        {
         "k": "The crossing is a little to the left of the point at $x = 8$, as a falling line needs."
        }
       ],
       "ans": "$\\left(\\dfrac{20}{3}, 0\\right)$"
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
   "title": "Writing an equation from facts",
   "skills": "4.03, 4.05",
   "topic": "Writing linear equations",
   "uses": [
    1,
    "b3.8"
   ],
   "goal": "Choose the quickest form for the facts that you are given.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know that a line passes through $(4, -3)$ and is parallel to $y = 5x + 1$. What do you use first?",
     "opts": [
      {
       "t": "The slope is $-\\dfrac34$",
       "fb": "Dividing the coordinates of one point does not give the slope.",
       "ok": false,
       "y": "Used one point as rise over run."
      },
      {
       "t": "The $y$-intercept is $1$",
       "fb": "Parallel lines cross the $y$-axis at different places.",
       "ok": false,
       "y": "Copied the whole equation."
      },
      {
       "t": "The slope is $5$, because parallel lines have equal slopes",
       "fb": "Then use the point.",
       "ok": true
      },
      {
       "t": "The slope is $-\\dfrac15$",
       "fb": "That is the slope of a perpendicular line.",
       "ok": false,
       "y": "Mixed up parallel and perpendicular."
      }
     ],
     "sol": [
      {
       "p": "To write a line, you need a slope and a point. The point is given, so look for the slope."
      },
      {
       "w": "$m = 5$",
       "r": "Read the slope of the given line and keep it.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes are $5$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "With the point, $y + 3 = 5(x - 4)$, which is $y = 5x - 23$. It has the same slope as $y = 5x + 1$ but another intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which line passes through $(6, 2)$ and is perpendicular to $y = 3x - 4$?",
     "opts": [
      {
       "t": "$y = \\dfrac13 x$",
       "fb": "The point fits, but the slope also needs the other sign.",
       "ok": false,
       "y": "Forgot to change the sign."
      },
      {
       "t": "$y = -\\dfrac13 x + 4$",
       "fb": "The slopes multiply to $-1$, and $(6, 2)$ fits.",
       "ok": true
      },
      {
       "t": "$y = -3x + 20$",
       "fb": "The point fits, but the slope needs to be turned upside down too.",
       "ok": false,
       "y": "Changed only the sign."
      },
      {
       "t": "$y = 3x - 16$",
       "fb": "This line is parallel to the first one.",
       "ok": false,
       "y": "Used the same slope."
      }
     ],
     "sol": [
      {
       "p": "Find the perpendicular slope. Then use the point to find the intercept."
      },
      {
       "w": "$m = -\\dfrac{1}{3}$",
       "r": "Turn $3$ upside down and change its sign.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$3 \\times \\left(-\\tfrac13\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$2 = -\\dfrac13(6) + b$, so $b = 4$",
       "r": "Put the point into $y = mx + b$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\tfrac13$, $x = 6$, $y = 2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "$-\\dfrac13(6) + 4 = 2$, so $(6, 2)$ is on the line."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line passes through $(-2, 5)$ and $(7, 5)$. What is its equation?",
     "opts": [
      {
       "t": "$y = 5$",
       "fb": "Both points have the same height, so the line is horizontal.",
       "ok": true
      },
      {
       "t": "$x = 5$",
       "fb": "This is a vertical line.",
       "ok": false,
       "y": "Mixed up the two kinds of line."
      },
      {
       "t": "$y = 5x$",
       "fb": "At $x = 7$ this gives $35$, not $5$.",
       "ok": false,
       "y": "Used the shared number as a slope."
      },
      {
       "t": "$y = 9x + 5$",
       "fb": "The run is $9$, but the rise is $0$.",
       "ok": false,
       "y": "Used the run as the slope."
      }
     ],
     "sol": [
      {
       "p": "Look at the two points before you calculate. Their $y$-coordinates are equal."
      },
      {
       "w": "$\\text{slope} = \\dfrac{5 - 5}{7 - (-2)} = 0$",
       "r": "Find the slope.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise $0$, run $9$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 5$",
       "r": "A line with slope $0$ stays at one height.",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "every $y$ is $5$"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "Both points have $y = 5$, so both are on the line."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Slope and a point",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation of the line with slope $-3$ through $(2, 1)$, in slope-intercept form.",
       "sol": [
        {
         "p": "The slope and a point are given, so point-slope form is quick."
        },
        {
         "w": "$y - 1 = -3(x - 2)$",
         "r": "Put the facts into the form.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -3$, $(x_1, y_1) = (2, 1)$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y = -3x + 7$",
         "r": "Expand, then add $1$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -3$, $b = 7$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $x = 2$: $-6 + 7 = 1$."
        }
       ],
       "ans": "$y = -3x + 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the equation of the line through $(1, 4)$ and $(5, 12)$, in slope-intercept form.",
       "sol": [
        {
         "p": "Find the slope from the two points. Then use one of the points."
        },
        {
         "w": "$m = \\dfrac{12 - 4}{5 - 1} = 2$",
         "r": "Divide the change in $y$ by the change in $x$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(1, 4)$ and $(5, 12)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y - 4 = 2(x - 1)$",
         "r": "Use the slope and the first point.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = 2$, $(x_1, y_1) = (1, 4)$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y = 2x + 2$",
         "r": "Expand and add $4$.",
         "m": "A1"
        },
        {
         "k": "The other point fits too: $2(5) + 2 = 12$."
        }
       ],
       "ans": "$y = 2x + 2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Parallel, then perpendicular",
     "stem": "A line $L$ has the equation $2x + y = 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the equation of the line parallel to $L$ through $(3, -5)$.",
       "sol": [
        {
         "p": "Get the slope of $L$ from slope-intercept form. Parallel lines share it."
        },
        {
         "w": "$y = -2x + 8$, so the slope is $-2$",
         "r": "Subtract $2x$ from both sides of $L$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y + 5 = -2(x - 3)$",
         "r": "Use the same slope with the new point.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "both slopes are $-2$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$y = -2x + 1$",
         "r": "Expand and subtract $5$.",
         "m": "A1"
        },
        {
         "k": "$-2(3) + 1 = -5$, so the point is on the line, and its intercept is not $8$."
        }
       ],
       "ans": "$y = -2x + 1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the equation of the line perpendicular to $L$ through $(4, 3)$.",
       "sol": [
        {
         "p": "Turn the slope of $L$ upside down and change its sign."
        },
        {
         "w": "$m = \\dfrac{1}{2}$",
         "r": "The two slopes must multiply to $-1$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$-2 \\times \\tfrac12 = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$y - 3 = \\dfrac12(x - 4)$",
         "r": "Use the slope and the point.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = \\tfrac12$, $(x_1, y_1) = (4, 3)$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y = \\dfrac12 x + 1$",
         "r": "Expand and add $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -3 6 | grid | step 1 1 | line -2,8 | line 0.5,1 | pt 4,3 nw (4, 3) | name 0.5,5.5 L]]",
         "c": "Draw both lines to see the result."
        },
        {
         "k": "$\\dfrac12(4) + 1 = 3$, so $(4, 3)$ is on the line. The picture shows a right angle where the lines meet."
        }
       ],
       "ans": "$y = \\dfrac12 x + 1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A line with a letter",
     "stem": "The line $kx + 3y = 12$ has a number $k$ that can change.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write its slope and $y$-intercept.",
       "sol": [
        {
         "p": "Solve for $y$ to see the slope and the intercept."
        },
        {
         "w": "$3y = -kx + 12$",
         "r": "Subtract $kx$ from both sides.",
         "m": "M1"
        },
        {
         "w": "slope $-\\dfrac k3$, $y$-intercept $4$",
         "r": "Divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$y = -\\tfrac{k}{3}x + 4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "Setting $x = 0$ in the first equation also gives $y = 4$."
        }
       ],
       "ans": "slope $-\\dfrac{k}{3}$, intercept $4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $k$ so that the line is parallel to $y = 2x$.",
       "sol": [
        {
         "p": "Parallel means equal slopes. The line $y = 2x$ has slope $2$."
        },
        {
         "f": "[[plot -5 5 -5 9 | grid | fn 2*x | fd 2*x+4 | pt 0,4 e (0, 4)]]",
         "c": "The dashed line always crosses the $y$-axis at $4$. Here it has turned until it is parallel."
        },
        {
         "w": "$-\\dfrac k3 = 2$",
         "r": "Set the two slopes equal.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$m_1 = 2$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$k = -6$",
         "r": "Multiply by $-3$.",
         "m": "A1"
        },
        {
         "k": "The line becomes $-6x + 3y = 12$, which is $y = 2x + 4$."
        }
       ],
       "ans": "$k = -6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $k$ so that the line is perpendicular to $y = 2x$.",
       "sol": [
        {
         "p": "Perpendicular slopes are negative reciprocals, and the other slope is $2$."
        },
        {
         "f": "[[plot -5 5 -5 9 | grid | fn 2*x | fd 4-0.5*x | pt 0,4 ne (0, 4)]]",
         "c": "Now the dashed line has turned until it meets $y = 2x$ at a right angle."
        },
        {
         "w": "$-\\dfrac k3 = -\\dfrac12$",
         "r": "The slopes must multiply to $-1$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = 2$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$k = \\dfrac32$",
         "r": "Multiply by $-3$.",
         "m": "A1"
        },
        {
         "k": "With $k = 1.5$ the slope is $-\\tfrac12$, and $-\\tfrac12 \\times 2 = -1$."
        }
       ],
       "ans": "$k = \\dfrac32$"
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
   "title": "Linear models in real life",
   "skills": "4.02, 4.04",
   "topic": "Writing linear equations",
   "uses": [
    2
   ],
   "goal": "Turn a situation into a linear equation, and say what its numbers mean.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A gym costs $800$ baht to join and $450$ baht each month. Which equation gives the total cost $C$ after $m$ months?",
     "opts": [
      {
       "t": "$C = 1250m$",
       "fb": "This also pays the joining fee every month.",
       "ok": false,
       "y": "Added the two prices before multiplying."
      },
      {
       "t": "$C = 800m + 450$",
       "fb": "This pays the joining fee every month.",
       "ok": false,
       "y": "Swapped the rate and the start."
      },
      {
       "t": "$C = 450m + 800$",
       "fb": "The monthly price is the slope and the joining fee is the start.",
       "ok": true
      },
      {
       "t": "$C = 450m - 800$",
       "fb": "The fee is paid, so it is added.",
       "ok": false,
       "y": "Took the fee as money back."
      }
     ],
     "sol": [
      {
       "p": "Look for the number that repeats each month and the number that is paid once."
      },
      {
       "w": "Rate: $450$ baht each month. Start: $800$ baht",
       "r": "Sort the two numbers."
      },
      {
       "w": "$C = 450m + 800$",
       "r": "The rate is multiplied by $m$, and the start is added.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 450$, $b = 800$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "After $2$ months: $800 + 450 + 450 = 1700$, and $450(2) + 800 = 1700$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A plant is $14$ cm tall after $3$ weeks and $26$ cm tall after $7$ weeks. It grows at a constant rate. What do you find first to write an equation?",
     "opts": [
      {
       "t": "$\\dfrac{26}{7}$",
       "fb": "The plant did not have to start at $0$ cm.",
       "ok": false,
       "y": "Assumed that the height is proportional to the time."
      },
      {
       "t": "$\\dfrac{7 - 3}{26 - 14}$",
       "fb": "This is weeks for each centimeter.",
       "ok": false,
       "y": "Turned the slope upside down."
      },
      {
       "t": "The growth each week, $\\dfrac{26 - 14}{7 - 3}$",
       "fb": "This rate is the slope.",
       "ok": true
      },
      {
       "t": "The average height, $\\dfrac{14 + 26}{2}$",
       "fb": "An average height is not a rate.",
       "ok": false,
       "y": "Averaged the two values."
      }
     ],
     "sol": [
      {
       "p": "The facts are two points, $(3, 14)$ and $(7, 26)$, and the rate is constant. That describes a line."
      },
      {
       "w": "$\\dfrac{26 - 14}{7 - 3} = 3$ cm each week",
       "r": "Divide the change in height by the change in time.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(3, 14)$ and $(7, 26)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "From week $3$, four weeks of $3$ cm give $14 + 12 = 26$ cm."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The value of a computer, in baht, after $t$ years is $V = 24\\,000 - 4000t$. Which statement is **false**?",
     "opts": [
      {
       "t": "The computer cost $24\\,000$ baht when it was new",
       "fb": "At $t = 0$ the value is $24\\,000$.",
       "ok": false,
       "y": "Did not read the starting value."
      },
      {
       "t": "The computer is worth $4000$ baht after one year",
       "fb": "It loses $4000$ baht and is worth $20\\,000$ baht.",
       "ok": true
      },
      {
       "t": "The value falls by the same amount each year",
       "fb": "The slope is constant.",
       "ok": false,
       "y": "Did not connect a line with a constant change."
      },
      {
       "t": "The value is $0$ after $6$ years",
       "fb": "$24\\,000 \\div 4000 = 6$.",
       "ok": false,
       "y": "Did not check the point where $V = 0$."
      }
     ],
     "sol": [
      {
       "p": "Read the two numbers of the model: the start and the change for each year. Then test each statement."
      },
      {
       "w": "$V = 24\\,000 - 4000(1) = 20\\,000$",
       "r": "Put $t = 1$ into the model.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$t = 1$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "k": "$24\\,000 - 4000(6) = 0$ and $V$ is $24\\,000$ at the start, so the other statements are true."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Printing shirts",
     "stem": "A shop charges a fee of $600$ baht for a design, and then $120$ baht for each shirt.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for the total cost $C$ of $n$ shirts.",
       "sol": [
        {
         "p": "The fee is paid once. The other price is paid for every shirt."
        },
        {
         "w": "The rate is $120$ and the start is $600$",
         "r": "Sort the two numbers.",
         "m": "M1"
        },
        {
         "w": "$C = 120n + 600$",
         "r": "Multiply the rate by $n$ and add the fee.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 120$, $b = 600$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "One shirt costs $120 + 600 = 720$ baht."
        }
       ],
       "ans": "$C = 120n + 600$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A class pays $3000$ baht. How many shirts did it buy?",
       "sol": [
        {
         "p": "The total is known, so put it in for $C$ and solve."
        },
        {
         "w": "$120n + 600 = 3000$",
         "r": "Substitute the total.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$C = 3000$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$n = \\dfrac{2400}{120} = 20$",
         "r": "Subtract $600$, then divide by $120$.",
         "m": "A1"
        },
        {
         "k": "$20 \\times 120 = 2400$, and with the fee it is $3000$ baht."
        }
       ],
       "ans": "$20$ shirts"
      }
     ],
     "marks": 4
    },
    {
     "id": "b4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A slow puncture",
     "stem": "The pressure in a bicycle tire falls at a constant rate. It is $58$ psi after $2$ hours and $46$ psi after $8$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write an equation for the pressure $P$ after $t$ hours.",
       "sol": [
        {
         "p": "The two facts are points on a line. Find the slope, then work back to the start."
        },
        {
         "w": "$\\dfrac{46 - 58}{8 - 2} = -2$",
         "r": "Divide the change in pressure by the change in time.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(2, 58)$ and $(8, 46)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$58 = -2(2) + b$, so $b = 62$",
         "r": "Put one point into $P = -2t + b$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$, $t = 2$, $P = 58$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$P = -2t + 62$",
         "r": "Write the model.",
         "m": "A1"
        },
        {
         "k": "The other point fits: $-2(8) + 62 = 46$."
        }
       ],
       "ans": "$P = -2t + 62$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What do the slope and the $P$-intercept mean here?",
       "sol": [
        {
         "p": "Read each number with its units."
        },
        {
         "w": "The slope, $-2$: the pressure falls by $2$ psi each hour",
         "r": "The units are psi for each hour.",
         "m": "A1"
        },
        {
         "w": "The intercept, $62$: the pressure was $62$ psi at the start",
         "r": "This is the value at $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$, $b = 62$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "From $62$ psi, two hours of losing $2$ psi give $58$ psi, as in the question."
        }
       ],
       "ans": "It loses $2$ psi each hour; it started at $62$ psi"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The tire is not safe below $40$ psi. After how many hours does it reach $40$ psi?",
       "sol": [
        {
         "p": "Put $P = 40$ into the model and solve for $t$."
        },
        {
         "w": "$-2t + 62 = 40$",
         "r": "Substitute the pressure.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$P = 40$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$t = 11$",
         "r": "Subtract $62$, then divide by $-2$.",
         "m": "A1"
        },
        {
         "k": "From $46$ psi at $8$ hours, it needs to lose $6$ psi more. That takes $3$ hours, and $8 + 3 = 11$."
        }
       ],
       "ans": "$11$ hours"
      }
     ],
     "marks": 7
    },
    {
     "id": "b4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A model from data",
     "stem": "A pool is being drained. It holds $5400$ L after $3$ minutes and $3900$ L after $8$ minutes, at a steady rate.\n\n[[plot 0 24 0 7000 | dots 3,5400 8,3900 | xl time (minutes) | yl volume (L)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $V$ as a function of $t$.",
       "sol": [
        {
         "p": "A steady rate means a straight line. The two readings give its slope and then its starting value."
        },
        {
         "w": "Rate $= \\dfrac{3900 - 5400}{8 - 3} = -300$",
         "r": "Find the change in volume each minute.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(3, 5400)$ and $(8, 3900)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$5400 = -300(3) + 6300$",
         "r": "Substitute a point to find the starting volume.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $-300$ and intercept $6300$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$V = -300t + 6300$",
         "r": "Write the function.",
         "m": "A1"
        },
        {
         "k": "The second reading fits too: $6300 - 2400 = 3900$."
        }
       ],
       "ans": "$V = 6300 - 300t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When is the pool empty?",
       "sol": [
        {
         "p": "An empty pool has volume zero, so solve for the time."
        },
        {
         "w": "$0 = 6300 - 300t$",
         "r": "Set $V = 0$.",
         "m": "M1"
        },
        {
         "w": "$t = 21$ minutes",
         "r": "Divide $6300$ by $300$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 24 0 7000 | fn 6300-300x ; 0 21 | pt 3,5400 ne (3, 5400) | pt 8,3900 ne (8, 3900) | pt 21,0 ne (21, 0) | xl time (minutes) | yl volume (L)]]",
         "c": ""
        },
        {
         "k": "Draining $300$ L for $21$ minutes removes all $6300$ L."
        }
       ],
       "ans": "$21$ minutes"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Scatter plots and correlation",
   "skills": "4.07, 4.08",
   "topic": "Lines and data",
   "uses": [],
   "goal": "Describe the direction and the strength of a pattern, and read $r$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p4-m1",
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
     "id": "b4-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $30$ towns, the correlation between distance from the sea and average rainfall is $r = -0.91$. What does this mean?",
     "opts": [
      {
       "t": "Each extra kilometer lowers the rainfall by $0.91$ mm.",
       "fb": "That would be a slope.",
       "ok": false,
       "y": "Took the correlation as a slope."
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
       "t": "$91\\%$ of the towns have less rain than average.",
       "fb": "$r$ is not a percent of anything.",
       "ok": false,
       "y": "Read $r$ as a percent."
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
     "id": "b4-p4-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Match the graphs with the correlations $0.77$, $-0.39$ and $-0.997$.\n\n[[scatter 0 10 2 0 10 2 | dots 1,9 2,7.8 3,7.4 4,6 5,5.2 6,4.5 7,3.1 8,2.4 9,1.2 | xl Graph P]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,6 2,8 3,3.5 4,7 5,4.5 6,7 7,3 8,6 9,4 | xl Graph Q]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,3 2,2 3,4.5 4,3 5,6 6,4 7,7.5 8,5 9,7 | xl Graph R]]",
     "opts": [
      {
       "t": "P: $-0.997$, Q: $0.77$, R: $-0.39$",
       "fb": "Q drifts down and R goes up.",
       "ok": false,
       "y": "Checked only the strongest graph."
      },
      {
       "t": "P: $-0.39$, Q: $-0.997$, R: $0.77$",
       "fb": "P is much closer to a line than Q.",
       "ok": false,
       "y": "Took the largest scatter for the largest value."
      },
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
     "id": "b4-p4-f1",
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
     "id": "b4-p4-f2",
     "type": "frq",
     "level": "On-level",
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
     "id": "b4-p4-f3",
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
   "n": 5,
   "title": "Line of best fit and predictions",
   "skills": "4.06, 4.09",
   "topic": "Lines and data",
   "uses": [
    4
   ],
   "goal": "Find the line with technology, say what it means, and predict with it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p5-m1",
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
       "t": "$\\hat{y} = 0.995x + 72$",
       "fb": "$0.995$ is the correlation.",
       "ok": false,
       "y": "Used $r$ as the slope."
      },
      {
       "t": "$\\hat{y} = 0.226x + 14.3$",
       "fb": "This line predicts temperature from sales.",
       "ok": false,
       "y": "Entered the lists the wrong way around."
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
     "id": "b4-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The regression line for the mass of a puppy is predicted mass $= 1.2 + 0.45(\\text{age})$, with mass in kilograms and age in weeks. What does $0.45$ mean?",
     "opts": [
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
       "t": "The correlation between age and mass is $0.45$.",
       "fb": "The slope has units and $r$ does not.",
       "ok": false,
       "y": "Took the slope as the correlation."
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
     "id": "b4-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line is fitted to the heights of children from $2$ to $10$ years old: predicted height $= 77 + 6.2(\\text{age})$, in centimeters. It gives $201$ cm for a person of $20$. What should you conclude?",
     "opts": [
      {
       "t": "The prediction cannot be trusted, because $20$ is far outside the ages in the data.",
       "fb": "Children stop growing, so the pattern changes.",
       "ok": true
      },
      {
       "t": "The arithmetic must be wrong.",
       "fb": "$77 + 6.2(20) = 201$.",
       "ok": false,
       "y": "Looked for a mistake in the calculation instead of in the use."
      },
      {
       "t": "People of $20$ are about $201$ cm tall.",
       "fb": "This is far above a usual adult height.",
       "ok": false,
       "y": "Used the line without checking the range."
      },
      {
       "t": "The line is wrong for children too.",
       "fb": "It may be very good between $2$ and $10$ years.",
       "ok": false,
       "y": "Threw away the model because of a bad use of it."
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
     "id": "b4-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Study time",
     "stem": "Six students' study hours $x$ and test scores $y$ are shown.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| $y$ ¦ $52$ ¦ $57$ ¦ $65$ ¦ $68$ ¦ $74$ ¦ $79$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the line of best fit, to 3 significant figures.",
       "sol": [
        {
         "p": "The calculator fits a line once the two lists are entered."
        },
        {
         "w": "In STAT, enter List 1 and List 2, then CALC, REG, X, ax+b",
         "r": "Run linear regression.",
         "m": "M1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "the model is a straight line"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$y = 5.40x + 46.9$",
         "r": "Round the coefficients.",
         "m": "A1"
        },
        {
         "k": "At the middle $x = 3.5$ the line gives $65.8$, close to the mean score $65.8$."
        }
       ],
       "ans": "$y = 5.40x + 46.9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State $r$ and describe the relationship.",
       "sol": [
        {
         "p": "The same regression screen reports the correlation."
        },
        {
         "w": "$r = 0.996$",
         "r": "Read $r$ from the output.",
         "m": "A1",
         "rules": [
          [
           "Correlation coefficient",
           "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
           "$r = 0.996$"
          ]
         ],
         "y": "It measures how closely the points gather around one straight line."
        },
        {
         "w": "A very strong positive linear relationship",
         "r": "Interpret the sign and size.",
         "m": "A1",
         "rules": [
          [
           "Association",
           "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
           "$y$ rises with $x$"
          ]
         ],
         "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
        },
        {
         "k": "The plotted points rise almost in a straight line."
        }
       ],
       "ans": "$r = 0.996$, very strong and positive"
      }
     ],
     "marks": 4
    },
    {
     "id": "b4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Drinks and heat",
     "stem": "The table shows the temperature $x$ in °C and the number $y$ of cold drinks sold.\n\n| $x$ ¦ $20$ ¦ $23$ ¦ $25$ ¦ $28$ ¦ $31$ ¦ $34$\n| $y$ ¦ $41$ ¦ $52$ ¦ $60$ ¦ $69$ ¦ $83$ ¦ $94$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the line of best fit, to 3 significant figures.",
       "sol": [
        {
         "p": "Enter the two lists and ask for a linear model."
        },
        {
         "w": "Run linear regression on the two lists",
         "r": "Use STAT, CALC, REG, X.",
         "m": "M1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "a constant change for each degree"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$y = 3.79x - 35.1$",
         "r": "Record the coefficients.",
         "m": "A1"
        },
        {
         "k": "The slope means about $3.8$ more drinks for each extra degree."
        }
       ],
       "ans": "$y = 3.79x - 35.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Estimate the sales at $27$ °C and say whether this is interpolation.",
       "sol": [
        {
         "p": "Substitute into the model and compare the input with the data."
        },
        {
         "w": "$3.79(27) - 35.1 = 67.2$, so about $67$ drinks",
         "r": "Substitute $x = 27$.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "on the line of fit"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "Interpolation, since $27$ is between $20$ and $34$",
         "r": "State why.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "inside the data range"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "The value lies between the sales at $25$ and $28$ °C."
        }
       ],
       "ans": "About $67$ drinks; interpolation"
      }
     ],
     "marks": 4
    },
    {
     "id": "b4-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Deliveries by bicycle",
     "stem": "A shop delivers food by bicycle. The table shows the distance $x$ in kilometers and the time $y$ in minutes for $6$ deliveries.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $4$ ¦ $5$ ¦ $7$ ¦ $9$\n| $y$ ¦ $9$ ¦ $12$ ¦ $19$ ¦ $21$ ¦ $29$ ¦ $34$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the regression line of $y$ on $x$, with both numbers to $3$ significant figures.",
       "sol": [
        {
         "p": "Enter the distances in List 1 and the times in List 2, then use linear regression."
        },
        {
         "w": "[[scatter 0 10 1 0 40 10 | dots 1,9 2,12 4,19 5,21 7,29 9,34 | line 3.184,5.809 | xl Distance (km) | yl Time (min)]]",
         "r": "The points are close to a line, so a linear model is suitable.",
         "m": "M1",
         "rules": [
          [
           "Line from the calculator",
           "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
           "$a = 3.1838\\ldots$ is the slope, $b = 5.8088\\ldots$ the intercept"
          ]
         ],
         "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
        },
        {
         "w": "$y = 3.18x + 5.81$",
         "r": "Round only when you write the answer.",
         "m": "A1"
        },
        {
         "k": "At $x = 5$ the line gives $21.7$, close to the $21$ in the table."
        }
       ],
       "ans": "$y = 3.18x + 5.81$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Explain what the slope and the intercept mean here.",
       "sol": [
        {
         "p": "The slope goes with the distance. The intercept is the time for $0$ km."
        },
        {
         "w": "Slope: each extra kilometer adds about $3.18$ minutes",
         "r": "Use the units minutes per kilometer.",
         "m": "A1",
         "rules": [
          [
           "Slope of a regression line",
           "the predicted change in $y$ for each increase of $1$ in $x$",
           "$3.18$ minutes for each kilometer"
          ]
         ],
         "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
        },
        {
         "w": "Intercept: a delivery of $0$ km would take about $5.81$ minutes",
         "r": "Put $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercept of a regression line",
           "the predicted $y$ when $x = 0$",
           "$5.81$ minutes at $x = 0$"
          ]
         ],
         "y": "The term $bx$ is $0$ there, so only $a$ is left."
        },
        {
         "w": "This can be the time to collect the food and find the customer",
         "r": "Say if the number makes sense here.",
         "m": "R1"
        },
        {
         "k": "A $1$ km delivery took $9$ minutes, and $5.81 + 3.18 = 8.99$."
        }
       ],
       "ans": "Slope: about $3.18$ min for each extra km. Intercept: about $5.81$ min that does not depend on the distance"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Predict the time for $6$ km and for $30$ km. Which prediction do you trust more, and why?",
       "sol": [
        {
         "p": "Use the unrounded line for both, then compare each distance with the data."
        },
        {
         "w": "$6$ km: $24.9$ minutes",
         "r": "$3.1838\\ldots(6) + 5.8088\\ldots$",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "use the regression equation stored in the calculator"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$30$ km: $101$ minutes",
         "r": "$3.1838\\ldots(30) + 5.8088\\ldots$",
         "m": "A1"
        },
        {
         "w": "Trust $6$ km more: it is inside the data, from $1$ to $9$ km, and $30$ km is far outside",
         "r": "A long ride may be slower, because the rider gets tired.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "the data range is $1$ to $9$ km"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "$24.9$ is between the times for $5$ km and $7$ km, $21$ and $29$ minutes."
        }
       ],
       "ans": "$24.9$ min and $101$ min; $6$ km is more reliable because it is an interpolation"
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
   "title": "Residuals",
   "skills": "4.10",
   "topic": "Lines and data",
   "uses": [
    5
   ],
   "goal": "Compare a real value with the value that the line predicts.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p6-m1",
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
       "t": "$-3$",
       "fb": "Actual minus predicted is $41 - 44$.",
       "ok": true
      },
      {
       "t": "$41$",
       "fb": "This is the actual value.",
       "ok": false,
       "y": "Gave $y$ in place of the gap to the line."
      },
      {
       "t": "$44$",
       "fb": "This is the predicted value.",
       "ok": false,
       "y": "Stopped after the prediction."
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
     "id": "b4-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph shows a line of best fit and four data points. Which point has a positive residual?\n\n[[plot 0 10 0 10 | grid | step 1 1 | line 0.5,3 | pt 2,2.5 s A | pt 4,7 n B | pt 6,6 se C | pt 8,5 s D]]",
     "opts": [
      {
       "t": "$B$",
       "fb": "It is above the line, so the real value is larger than the prediction.",
       "ok": true
      },
      {
       "t": "$D$",
       "fb": "It is below the line, although it is far to the right.",
       "ok": false,
       "y": "Looked at $x$ in place of the height."
      },
      {
       "t": "$C$",
       "fb": "It is on the line, so its residual is $0$.",
       "ok": false,
       "y": "Took a positive $y$-value for a positive residual."
      },
      {
       "t": "$A$",
       "fb": "It is below the line.",
       "ok": false,
       "y": "Mixed up above and below."
      }
     ],
     "sol": [
      {
       "p": "A residual compares the point with the line at the same $x$. Look for the point above the line."
      },
      {
       "w": "At $x = 4$ the line has height $0.5(4) + 3 = 5$",
       "r": "Find the prediction under $B$.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 4$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$7 - 5 = 2$",
       "r": "Subtract the prediction from the real value.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $7$, predicted value $5$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "For $A$ it is $2.5 - 4 = -1.5$, for $C$ it is $0$ and for $D$ it is $5 - 7 = -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A line of best fit is $y = 2.4x + 15$. You want the residual of the point $(10, 36)$. What do you do first?",
     "opts": [
      {
       "t": "Find $36 - 10$",
       "fb": "The residual compares two $y$-values, not $y$ with $x$.",
       "ok": false,
       "y": "Subtracted the coordinates."
      },
      {
       "t": "Find $36 - 15$",
       "fb": "The intercept is the prediction only at $x = 0$.",
       "ok": false,
       "y": "Used the intercept as the prediction."
      },
      {
       "t": "Solve $2.4x + 15 = 36$",
       "fb": "This finds an $x$-value.",
       "ok": false,
       "y": "Put the $y$-value into the line."
      },
      {
       "t": "Find $2.4(10) + 15$",
       "fb": "This is the predicted value.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A residual needs the real value and the predicted value. The real one is given."
      },
      {
       "w": "$2.4(10) + 15 = 39$",
       "r": "Put $x = 10$ into the line.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 10$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$36 - 39 = -3$",
       "r": "Subtract the prediction from the real value.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $36$, predicted value $39$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "The residual is negative, so the point is below the line, and $36$ is less than $39$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p6-f1",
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
     "id": "b4-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Study cards",
     "stem": "The line of best fit $y = 6x + 40$ predicts a quiz score from the number of hours of study, $x$. The table shows three students.\n\n| Student ¦ Ann ¦ Boss ¦ Chai |\n| Hours ¦ $3$ ¦ $5$ ¦ $8$ |\n| Score ¦ $62$ ¦ $64$ ¦ $88$ |",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the residual for each student.",
       "sol": [
        {
         "p": "For each student, find the score that the line predicts. Then subtract it from the real score."
        },
        {
         "w": "Predictions: $6(3) + 40 = 58$, $\\; 6(5) + 40 = 70$, $\\; 6(8) + 40 = 88$",
         "r": "Put each number of hours into the line.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 3$, $5$ and $8$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "Ann: $62 - 58 = 4$",
         "r": "Real minus predicted.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value $62$, predicted value $58$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "Boss: $64 - 70 = -6$",
         "r": "Real minus predicted.",
         "m": "A1"
        },
        {
         "w": "Chai: $88 - 88 = 0$",
         "r": "Real minus predicted.",
         "m": "A1"
        },
        {
         "k": "Add each residual to its prediction: $58 + 4$, $70 - 6$ and $88 + 0$ give the scores in the table."
        }
       ],
       "ans": "Ann $4$, Boss $-6$, Chai $0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Who did better than the line predicted? How would that point look on the graph?",
       "sol": [
        {
         "p": "The sign of a residual tells you which side of the line the point is on."
        },
        {
         "w": "Ann, because $4$ is positive",
         "r": "Look for a positive residual.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value larger than the predicted value"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "The point is $4$ units above the line",
         "r": "The residual is a vertical distance.",
         "m": "R1"
        },
        {
         "k": "Boss has a negative residual, so that point is below the line, and Chai's point is on it."
        }
       ],
       "ans": "Ann; the point is $4$ units above the line"
      }
     ],
     "marks": 6
    },
    {
     "id": "b4-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing measurement",
     "stem": "A line of best fit for the length of a snake is $y = 1.5x + 22$, where $x$ is its age in months and $y$ is its length in centimeters.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A snake of age $12$ months has a residual of $-2.5$ cm. Find its real length.",
       "sol": [
        {
         "p": "Work backwards. The real length is the prediction with the residual added."
        },
        {
         "w": "$1.5(12) + 22 = 40$",
         "r": "Find the predicted length.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 12$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$40 + (-2.5) = 37.5$ cm",
         "r": "Add the residual to the prediction.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value $=$ predicted value $+$ residual"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "k": "$37.5 - 40 = -2.5$, which is the residual that was given."
        }
       ],
       "ans": "$37.5$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A snake that is $49$ cm long has a residual of $3$ cm. Find its age.",
       "sol": [
        {
         "p": "Find the predicted length first. Then use the line to get the age."
        },
        {
         "w": "The predicted length is $49 - 3 = 46$",
         "r": "Subtract the residual from the real length.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value $49$, residual $3$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$1.5x + 22 = 46$",
         "r": "Set the line equal to the prediction.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{24}{1.5} = 16$ months",
         "r": "Subtract $22$, then divide by $1.5$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "$1.5(16) + 22 = 46$, and $49$ is $3$ more than that."
        }
       ],
       "ans": "$16$ months"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Correlation and causation",
   "skills": "4.11",
   "topic": "Lines and data",
   "uses": [
    4
   ],
   "goal": "Decide if one thing causes another, or if they only go together.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p7-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Ice cream sales and sunburns are strongly correlated. What follows?",
     "opts": [
      {
       "t": "There is no link at all",
       "fb": "The data show a link.",
       "ok": false,
       "y": "Rejected the correlation itself."
      },
      {
       "t": "A third factor, such as hot weather, may explain both",
       "fb": "Correlation alone does not show cause.",
       "ok": true
      },
      {
       "t": "Ice cream causes sunburn",
       "fb": "Eating does not burn skin.",
       "ok": false,
       "y": "Treated correlation as cause."
      },
      {
       "t": "Sunburn causes ice cream sales",
       "fb": "Neither direction is shown.",
       "ok": false,
       "y": "Reversed an unsupported cause."
      }
     ],
     "sol": [
      {
       "p": "Ask what else changes when both quantities rise."
      },
      {
       "w": "Hot, sunny days raise both",
       "r": "Look for a shared cause.",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "correlation is not cause"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "On cold days both would fall together."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p7-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a seaside town, the daily number of ice creams sold and the daily number of swimmers who need help have correlation $r = 0.84$. What is the best explanation?",
     "opts": [
      {
       "t": "Hot days bring more people to the beach, so both numbers rise.",
       "fb": "A third variable is behind both.",
       "ok": true
      },
      {
       "t": "Swimmers who need help buy more ice cream.",
       "fb": "This is also a claim of cause.",
       "ok": false,
       "y": "Turned the cause around."
      },
      {
       "t": "The value must be a mistake, because ice cream has nothing to do with swimming.",
       "fb": "A strong correlation without a direct link is possible.",
       "ok": false,
       "y": "Thought that correlation always needs a cause."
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
     "id": "b4-p7-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which pair of quantities has a correlation, and also a clear cause?",
     "opts": [
      {
       "t": "The number of umbrellas sold and the number of car accidents",
       "fb": "Rain explains both.",
       "ok": false,
       "y": "Took a link for a cause."
      },
      {
       "t": "The shoe size of children and how well they read",
       "fb": "Older children have larger feet and read better. Age explains both.",
       "ok": false,
       "y": "Took a link for a cause."
      },
      {
       "t": "The number of hours a lamp is on and the electricity it uses",
       "fb": "Leaving the lamp on is what uses the electricity.",
       "ok": true
      },
      {
       "t": "The number of fans running and the number of cold drinks sold",
       "fb": "Hot weather explains both.",
       "ok": false,
       "y": "Took a link for a cause."
      }
     ],
     "sol": [
      {
       "p": "For each pair, ask what would happen if you changed only the first quantity."
      },
      {
       "w": "More hours of the lamp use more electricity",
       "r": "Change only the hours, and the electricity must change.",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "the lamp uses electricity directly"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "Buying children larger shoes would not help them to read, so the second pair is not a cause."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Cause or not?",
     "stem": "For each pair, there is a positive correlation. Say if the first causes the second. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The amount of water given to rice plants (up to a limit) and how much they grow.",
       "sol": [
        {
         "p": "Ask if changing only the water would change the growth."
        },
        {
         "w": "Yes, it is a cause",
         "r": "Plants need water in order to grow.",
         "m": "A1",
         "rules": [
          [
           "Association and cause",
           "an association alone does not show that one quantity causes the other",
           "water acts directly on the plant"
          ]
         ],
         "y": "A third thing can push both quantities the same way, with no link between the two themselves."
        },
        {
         "w": "With more water and everything else the same, the plants grow more",
         "r": "Say why the change comes from the water.",
         "m": "R1"
        },
        {
         "k": "You could test this: grow two groups of plants that differ only in their water."
        }
       ],
       "ans": "Yes: water makes the plants grow"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The number of fire trucks at a fire and the damage from the fire.",
       "sol": [
        {
         "p": "Ask what else could make both numbers large."
        },
        {
         "w": "No, it is not a cause",
         "r": "The trucks do not make the damage.",
         "m": "A1",
         "rules": [
          [
           "Association and cause",
           "an association alone does not show that one quantity causes the other",
           "another quantity can explain both"
          ]
         ],
         "y": "A third thing can push both quantities the same way, with no link between the two themselves."
        },
        {
         "w": "A larger fire needs more trucks, and it also does more damage",
         "r": "Name the quantity behind both.",
         "m": "R1"
        },
        {
         "k": "Sending fewer trucks to the same fire would not make the damage smaller."
        }
       ],
       "ans": "No: the size of the fire explains both"
      }
     ],
     "marks": 4
    },
    {
     "id": "b4-p7-f2",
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
     "id": "b4-p7-f3",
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
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Values of a piecewise function",
   "skills": "4.12",
   "topic": "Piecewise functions",
   "uses": [
    "b1.7"
   ],
   "goal": "Choose the right rule for each input, from an equation or a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $f(x) = \\begin{cases} 2x & x < 3 \\\\ x - 1 & x \\ge 3 \\end{cases}$, what is $f(3)$?",
     "opts": [
      {
       "t": "$6$",
       "fb": "$x < 3$ does not include $3$.",
       "ok": false,
       "y": "Used the rule that excludes the input."
      },
      {
       "t": "$4$",
       "fb": "Adding or mixing the rules is not allowed.",
       "ok": false,
       "y": "Combined the two outputs."
      },
      {
       "t": "Both $6$ and $2$",
       "fb": "A function gives one value.",
       "ok": false,
       "y": "Applied both rules."
      },
      {
       "t": "$2$",
       "fb": "$3$ belongs to the second rule.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Check which inequality the input satisfies before substituting."
      },
      {
       "w": "$3 \\ge 3$, so $f(3) = 3 - 1 = 2$",
       "r": "Pick the second piece.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$x \\ge 3$ contains $3$"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "f": "[[plot -2 6 -4 7 | grid | fn 2*x ; -2 3 | open 3,6 | fn x-1 ; 3 6 | pt 3,2 se (3, 2)]]",
       "c": "At $x = 3$ only the second piece has a filled point."
      },
      {
       "k": "Just below $3$ the other rule gives about $6$, a jump down to $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $g(x) = \\begin{cases} 5 - x & x < 2 \\\\ 2x - 1 & x \\ge 2 \\end{cases}$, how many solutions does $g(x) = 1$ have?",
     "opts": [
      {
       "t": "Two",
       "fb": "Test $4 < 2$ and $1 \\ge 2$.",
       "ok": false,
       "y": "Counted roots without testing them."
      },
      {
       "t": "One, $x = 1$",
       "fb": "$1$ is not at least $2$.",
       "ok": false,
       "y": "Accepted the other rejected answer."
      },
      {
       "t": "None",
       "fb": "The first piece gives $x = 4$ and the second $x = 1$, both outside their own pieces.",
       "ok": true
      },
      {
       "t": "One, $x = 4$",
       "fb": "$4$ is not less than $2$.",
       "ok": false,
       "y": "Accepted an answer outside its domain."
      }
     ],
     "sol": [
      {
       "p": "Solve both rules and then ask whether each result is allowed."
      },
      {
       "w": "$x = 4$ from $5 - x = 1$, rejected; $x = 1$ from $2x - 1 = 1$, rejected",
       "r": "Test each against its domain.",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "an answer outside its piece is rejected"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "f": "[[plot -3 6 -1 9 | grid | fn 5-x ; -3 2 | fn 2*x-1 ; 2 5 | ha 1 | pt 2,3 s (2, 3)]]",
       "c": "The whole graph is above the dashed line $y = 1$."
      },
      {
       "k": "The lowest value of $g$ is above $1$: the first piece stays above $3$ and the second starts at $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p8-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $f$ is shown. What is $f(1)$?\n\n[[plot -4 5 -3 5 | seg -3,-1 1,3 co | seg 1,-2 4,1 cc | step 1 1]]",
     "opts": [
      {
       "t": "Both $3$ and $-2$",
       "fb": "A function has only one output for each input.",
       "ok": false,
       "y": "Used both ends."
      },
      {
       "t": "$0$",
       "fb": "The graph is not at height $0$ when $x = 1$.",
       "ok": false,
       "y": "Read where the graph crosses an axis."
      },
      {
       "t": "$-2$",
       "fb": "The closed circle at $x = 1$ is at height $-2$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "The circle at $(1, 3)$ is open, so that point is not on the graph.",
       "ok": false,
       "y": "Read the open circle."
      }
     ],
     "sol": [
      {
       "p": "Go to $x = 1$ and look for the filled point."
      },
      {
       "w": "The filled point above or below $x = 1$ is $(1, -2)$",
       "r": "An open circle marks a point that is left out.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = 1$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "k": "The open point $(1, 3)$ belongs to the left piece, which stops just before $x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Three inputs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For $f(x) = \\begin{cases} x + 5 & x < -1 \\\\ x^2 & -1 \\le x \\le 3 \\\\ 2x & x > 3 \\end{cases}$, find $f(-3)$, $f(0)$ and $f(6)$.",
       "sol": [
        {
         "p": "Place each input in its interval before substituting."
        },
        {
         "f": "[[plot -5 8 -2 14 | grid | fn x+5 ; -5 -1 | open -1,4 | fn x^2 ; -1 3 | dots -1,1 3,9 | fn 2*x ; 3 7 | open 3,6 | pt -3,2 nw (−3, ?) | pt 0,0 se (0, ?) | pt 6,12 e (6, ?)]]",
         "c": "Each input is on a different piece."
        },
        {
         "w": "$f(-3) = -3 + 5 = 2$",
         "r": "$-3$ is less than $-1$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "first piece"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(0) = 0^2 = 0$",
         "r": "$0$ lies between $-1$ and $3$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "second piece"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(6) = 2(6) = 12$",
         "r": "$6$ is greater than $3$.",
         "m": "A1"
        },
        {
         "k": "Each input was checked against the three conditions before use."
        }
       ],
       "ans": "$f(-3) = 2$, $f(0) = 0$, $f(6) = 12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b4-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Which rule applies?",
     "stem": "$$f(x) = \\begin{cases} -2x + 1 & x \\le 0 \\\\ x + 4 & 0 < x < 5 \\\\ 10 & x \\ge 5 \\end{cases}$$",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $f(-3)$, $f(0)$, $f(2)$ and $f(5)$.",
       "sol": [
        {
         "p": "For each input, look at the conditions first. Then use only the rule that goes with it."
        },
        {
         "w": "$f(-3) = -2(-3) + 1 = 7$",
         "r": "$-3 \\le 0$, so use the first line.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$-3 \\le 0$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(0) = -2(0) + 1 = 1$",
         "r": "$0 \\le 0$ is true, so $0$ also uses the first line.",
         "m": "A1"
        },
        {
         "w": "$f(2) = 2 + 4 = 6$",
         "r": "$2$ is between $0$ and $5$, so use the second line.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$0 < 2 < 5$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(5) = 10$",
         "r": "$5 \\ge 5$, so use the third line, which is always $10$.",
         "m": "A1"
        },
        {
         "k": "Each input fits only one condition, so there is only one value for each."
        }
       ],
       "ans": "$7$, $1$, $6$ and $10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $x$ in the second piece for which $f(x) = 7$.",
       "sol": [
        {
         "p": "Use only the second rule, then check that the answer is in its domain."
        },
        {
         "w": "$x + 4 = 7$, so $x = 3$",
         "r": "Set the second rule equal to $7$ and solve.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the output is $7$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$0 < 3 < 5$, so $x = 3$ is allowed",
         "r": "Compare it with the condition.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$0 < 3 < 5$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "k": "Put $3$ back into the function: $f(3) = 3 + 4$, which is $7$, and the first and third lines do not apply to $3$."
        }
       ],
       "ans": "$x = 3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b4-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The price of electricity",
     "stem": "A town charges for electricity in steps. Let $C(x)$ be the monthly cost, in baht, for $x$ units:\n$$C(x) = \\begin{cases} 4x & 0 \\leq x \\leq 50 \\\\ 200 + 6(x - 50) & x > 50 \\end{cases}$$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the cost of $30$ units and of $80$ units.",
       "sol": [
        {
         "p": "Choose the rule for each input before you calculate."
        },
        {
         "w": "$C(30) = 4(30) = 120$ baht",
         "r": "$30$ is not more than $50$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$30 \\leq 50$, so use $4x$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$C(80) = 200 + 6(80 - 50) = 380$ baht",
         "r": "$80$ is more than $50$.",
         "m": "A1"
        },
        {
         "k": "The first $50$ units cost $200$ baht and the other $30$ cost $180$ baht, which is $380$ in total."
        }
       ],
       "ans": "$120$ baht and $380$ baht"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A family pays $500$ baht. How many units did they use?",
       "sol": [
        {
         "p": "Find which rule can give $500$, then solve."
        },
        {
         "w": "$4x$ gives at most $4(50) = 200$",
         "r": "So $500$ comes from the other rule.",
         "m": "R1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$4x$ with $0 \\leq x \\leq 50$ has outputs from $0$ to $200$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$200 + 6(x - 50) = 500$",
         "r": "Set the cost equal to $500$.",
         "m": "M1"
        },
        {
         "w": "$x - 50 = 50$, so $x = 100$ units",
         "r": "Subtract $200$, then divide by $6$.",
         "m": "A1"
        },
        {
         "k": "$100$ is more than $50$, so the second rule was the right one, and $200 + 6(50) = 500$."
        }
       ],
       "ans": "$100$ units"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Another company charges $4.8$ baht for every unit. For how many units, more than $0$, do the two cost the same?",
       "sol": [
        {
         "p": "Compare $4.8x$ with each rule. Below $50$ units the town charges only $4$ baht a unit."
        },
        {
         "w": "[[plot 0 120 0 600 | seg 0,0 50,200 cc | seg 50,200 110,560 cn | fd 4.8x ; 0 115 | pt 83.3,400 nw (83.3, 400) | xl x | yl Cost | step 20 100]]",
         "r": "The dashed line is the other company.",
         "m": "M1"
        },
        {
         "w": "$4.8x = 200 + 6(x - 50)$",
         "r": "They can be equal only on the second rule.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "$C(x) = 4.8x$ with $x > 50$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$100 = 1.2x$, so $x = 83.3$ units",
         "r": "Expand, then collect like terms.",
         "m": "A1"
        },
        {
         "k": "The town charges $200 + 6(33.3) = 400$ baht and the other company $4.8(83.3) = 400$ baht."
        }
       ],
       "ans": "About $83.3$ units"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Graphs and domains of piecewise functions",
   "skills": "4.12",
   "topic": "Piecewise functions",
   "uses": [
    8,
    "b3.5"
   ],
   "goal": "Draw each piece only on its own part of the $x$-axis.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "On the graph of $f(x) = \\begin{cases} x + 1 & x < 2 \\\\ 5 & x \\ge 2 \\end{cases}$, how is the end of each piece drawn at $x = 2$?",
     "opts": [
      {
       "t": "Closed circle at both points",
       "fb": "That would give $f(2)$ two values.",
       "ok": false,
       "y": "Included the boundary in both pieces."
      },
      {
       "t": "Closed circle at $(2, 3)$ and open circle at $(2, 5)$",
       "fb": "$x < 2$ does not include $2$.",
       "ok": false,
       "y": "Swapped which piece owns the boundary."
      },
      {
       "t": "Open circle at both points",
       "fb": "One piece must give $f(2)$.",
       "ok": false,
       "y": "Left $f(2)$ without a value."
      },
      {
       "t": "Open circle at $(2, 3)$ and closed circle at $(2, 5)$",
       "fb": "Only $x \\ge 2$ includes the input $2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at which inequality includes the boundary."
      },
      {
       "f": "[[plot -2 6 -1 8 | seg -2,-1 2,3 co | seg 2,5 6,5 cc | tag 2,3 se (2, 3) | pt 2,5 nw (2, 5)]]",
       "c": ""
      },
      {
       "w": "$x < 2$ excludes $2$, so $(2, 3)$ is open; $x \\ge 2$ includes it, so $(2, 5)$ is closed",
       "r": "Read both conditions.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "the input $2$ belongs to the second piece"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "$f(2) = 5$ is one single value, as a function needs."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p9-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which function has this graph?\n\n[[plot -4 5 -2 6 | seg -3,3 0,0 co | seg 0,1 4,3 cc | pt -3,3 nw (−3, 3) | pt 4,3 ne (4, 3)]]",
     "opts": [
      {
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x < 0 \\\\ \\dfrac12x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "Both pieces match the slopes and the endpoints.",
       "ok": true
      },
      {
       "t": "$f(x) = \\begin{cases} x & -3 \\le x < 0 \\\\ \\dfrac12x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "The left piece goes down to the right.",
       "ok": false,
       "y": "Lost the negative slope of the left piece."
      },
      {
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x < 0 \\\\ 2x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "At $x = 4$ that gives $9$, not $3$.",
       "ok": false,
       "y": "Turned the slope of the right piece upside down."
      },
      {
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x \\le 0 \\\\ \\dfrac12x + 1 & 0 < x \\le 4 \\end{cases}$",
       "fb": "The filled dot at $x = 0$ is on the right piece.",
       "ok": false,
       "y": "Gave the boundary to the wrong piece."
      }
     ],
     "sol": [
      {
       "p": "Treat each segment separately: its slope, its intercept and its ends."
      },
      {
       "f": "[[plot -4 5 -2 6 | seg -3,3 0,0 co | seg 0,1 4,3 cc | slope 0,1 4,3 | slope -3,3 0,0 | pt -3,3 nw (−3, 3) | pt 4,3 ne (4, 3)]]",
       "c": ""
      },
      {
       "w": "Left: slope $-1$ through $(0, 0)$; right: slope $\\dfrac12$ from $(0, 1)$",
       "r": "Find each line.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$b = 0$ and $b = 1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = -3$ the first rule gives $3$, and at $x = 4$ the second gives $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p9-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to write a rule for this graph. What do you do first?\n\n[[plot -5 6 -3 5 | seg -4,-2 -1,4 co | seg -1,1 5,1 cc | step 1 1]]",
     "opts": [
      {
       "t": "Find one line through all the points",
       "fb": "One line cannot fit two pieces.",
       "ok": false,
       "y": "Treated it as one function rule."
      },
      {
       "t": "Split the graph at $x = 0$",
       "fb": "The graph does not change there.",
       "ok": false,
       "y": "Used the $y$-axis as the split."
      },
      {
       "t": "Split the domain at $x = -1$, where the graph changes",
       "fb": "Each piece needs its own rule and its own part of the domain.",
       "ok": true
      },
      {
       "t": "Find the $y$-intercept of the whole graph",
       "fb": "This gives one point, not the pieces.",
       "ok": false,
       "y": "Started as for one line."
      }
     ],
     "sol": [
      {
       "p": "Look for the $x$-value where one piece ends and the next begins."
      },
      {
       "w": "The left piece stops at $x = -1$ and the right piece starts there",
       "r": "Look at the circles.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "one rule for each part of the domain"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "After the split, the left part has slope $2$ and the right part is flat, so two rules are enough."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Draw two pieces",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Graph $f(x) = \\begin{cases} x + 2 & x < 1 \\\\ 4 & x \\ge 1 \\end{cases}$.",
       "sol": [
        {
         "p": "Draw each piece only on its own part of the axis, marking the ends."
        },
        {
         "w": "Left piece: a line to $(1, 3)$ with an open circle",
         "r": "Substitute $x = 1$ into $x + 2$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$x < 1$ excludes $1$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "Right piece: a flat ray from $(1, 4)$ with a closed circle",
         "r": "Use the constant rule.",
         "m": "A1",
         "rules": [
          [
           "Vertical and horizontal lines",
           "$x = c$ is vertical, and $y = c$ is horizontal",
           "$y = 4$"
          ]
         ],
         "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
        },
        {
         "w": "[[plot -4 6 -3 7 | seg -4,-2 1,3 co | seg 1,4 6,4 cc | tag 1,3 se (1, 3) | pt 1,4 nw (1, 4)]]",
         "r": "Show both pieces on one set of axes.",
         "m": "A1"
        },
        {
         "k": "Each input has exactly one point above or below it."
        }
       ],
       "ans": "Line up to an open circle at $(1, 3)$; flat from a closed circle at $(1, 4)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b4-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write each domain",
     "stem": "The graph of a function with three pieces is shown.\n\n[[plot -7 8 -5 6 | grid | step 1 1 | seg -6,2 -2,2 cc | seg -2,-4 3,1 oc | seg 3,5 7,3 oc | pt -6,2 n (−6, 2) | pt -2,2 n (−2, 2) | tag -2,-4 w (−2, −4) | pt 3,1 e (3, 1) | tag 3,5 n (3, 5) | pt 7,3 ne (7, 3)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the domain of each piece as an inequality.",
       "sol": [
        {
         "p": "Read each piece from left to right along the $x$-axis. A closed circle is included and an open one is not."
        },
        {
         "w": "Left piece: $-6 \\le x \\le -2$",
         "r": "Both circles are closed.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$x$ from $-6$ to $-2$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Middle piece: $-2 < x \\le 3$",
         "r": "Open at $-2$ and closed at $3$.",
         "m": "A1"
        },
        {
         "w": "Right piece: $3 < x \\le 7$",
         "r": "Open at $3$ and closed at $7$.",
         "m": "A1"
        },
        {
         "k": "$-2$ and $3$ are each used by only one piece, so this is a function."
        }
       ],
       "ans": "$-6 \\le x \\le -2$, $\\; -2 < x \\le 3$, $\\; 3 < x \\le 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f(-2)$ and $f(3)$.",
       "sol": [
        {
         "p": "At each of these inputs, look for the closed circle."
        },
        {
         "w": "$f(-2) = 2$",
         "r": "The closed circle at $x = -2$ is at height $2$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$-2$ belongs to the left piece"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(3) = 1$",
         "r": "The closed circle at $x = 3$ is at height $1$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$3$ belongs to the middle piece"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "k": "The open circles, at heights $-4$ and $5$, are not values of the function."
        }
       ],
       "ans": "$f(-2) = 2$ and $f(3) = 1$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Write the rule for the middle piece.",
       "sol": [
        {
         "p": "The middle piece is part of a line, so find its slope from its two ends."
        },
        {
         "w": "$\\dfrac{1 - (-4)}{3 - (-2)} = 1$",
         "r": "Find the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(-2, -4)$ and $(3, 1)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y - 1 = 1(x - 3)$",
         "r": "Use the point $(3, 1)$.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = 1$, $(x_1, y_1) = (3, 1)$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$f(x) = x - 2$ for $-2 < x \\le 3$",
         "r": "Add $1$ and write the domain.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ the rule gives $-2$, and the graph crosses the $y$-axis at $-2$."
        }
       ],
       "ans": "$f(x) = x - 2$"
      }
     ],
     "marks": 8
    },
    {
     "id": "b4-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Parking",
     "stem": "A car park charges $40$ baht for up to $1$ hour, $70$ baht for more than $1$ hour and up to $3$ hours, and $120$ baht for more than $3$ hours and up to $8$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the cost $C$ baht as a piecewise function of the time $t$ hours.",
       "sol": [
        {
         "p": "There are three prices, so there are three pieces. Decide where each end belongs."
        },
        {
         "w": "$40$ for $0 < t \\leq 1$",
         "r": "\"Up to $1$ hour\" includes $1$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "one constant for each time interval"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$70$ for $1 < t \\leq 3$",
         "r": "\"More than $1$\" does not include $1$.",
         "m": "A1"
        },
        {
         "w": "$120$ for $3 < t \\leq 8$",
         "r": "Each time belongs to only one piece.",
         "m": "A1"
        },
        {
         "k": "Test an end: $t = 3$ is only in the second piece, so $3$ hours costs $70$ baht."
        }
       ],
       "ans": "$C(t) = \\begin{cases} 40 & 0 < t \\leq 1 \\\\ 70 & 1 < t \\leq 3 \\\\ 120 & 3 < t \\leq 8 \\end{cases}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Draw the graph of $C$.",
       "sol": [
        {
         "p": "Each piece is horizontal, with an open left end and a closed right end."
        },
        {
         "w": "Heights: $40$, then $70$, then $120$",
         "r": "The cost stays the same inside each part.",
         "m": "A1"
        },
        {
         "w": "Left ends open, right ends closed",
         "r": "Look at each inequality sign.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$<$ gives an open end, $\\leq$ a closed end"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "w": "[[plot 0 9 0 140 | seg 0,40 1,40 oc | seg 1,70 3,70 oc | seg 3,120 8,120 oc | xl t (hours) | yl C (baht) | step 1 20]]",
         "r": "Three separate steps.",
         "m": "A1"
        },
        {
         "k": "A vertical line at $t = 1$ or $t = 3$ meets only one filled point, so this is a function."
        }
       ],
       "ans": "Three steps at $40$, $70$ and $120$, open on the left and closed on the right"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sam needs $3$ hours in town. Is one visit of $3$ hours cheaper than two visits of $1.5$ hours? By how much?",
       "sol": [
        {
         "p": "Find the cost of each choice from the graph."
        },
        {
         "w": "two visits: $70 + 70 = 140$ baht; one visit: $70$ baht",
         "r": "$1.5$ and $3$ are both on the second step.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$C(1.5) = 70$ and $C(3) = 70$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "One visit is $70$ baht cheaper",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "One visit costs half as much as two visits at the same price."
        }
       ],
       "ans": "Yes, $70$ baht cheaper"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Arithmetic sequences",
   "skills": "Arithmetic sequences",
   "topic": "Sequences",
   "uses": [
    3
   ],
   "goal": "Find the common difference, write the $n$th term, and use it to find a far term.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b4-p10-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A sequence is arithmetic when",
     "opts": [
      {
       "t": "the terms get larger",
       "fb": "A negative difference makes them smaller.",
       "ok": false,
       "y": "Required growth, although a difference can be negative."
      },
      {
       "t": "each term is the previous one times the same number",
       "fb": "That is geometric.",
       "ok": false,
       "y": "Described a sequence with a constant ratio, which is geometric."
      },
      {
       "t": "each term differs from the previous one by the same amount",
       "fb": "That amount is the common difference.",
       "ok": true
      },
      {
       "t": "the terms are all positive",
       "fb": "Terms may be negative.",
       "ok": false,
       "y": "Linked the name with the signs of the terms."
      }
     ],
     "sol": [
      {
       "p": "Think about how you get from one term to the next."
      },
      {
       "w": "$a_{n} - a_{n-1} = d$",
       "r": "Recall the definition.",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "each step adds $d$"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "k": "The list $10, 7, 4$ is arithmetic with a step of $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p10-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the $n$th term of $9, 17, 25, \\ldots$, first find",
     "opts": [
      {
       "t": "the ratio $\\dfrac{17}{9}$",
       "fb": "The sequence adds, it does not multiply.",
       "ok": false,
       "y": "Looked for a ratio, which belongs to multiplying patterns."
      },
      {
       "t": "the common difference $8$",
       "fb": "Then use $a_n = a_1 + (n - 1)d$.",
       "ok": true
      },
      {
       "t": "the sum of the terms",
       "fb": "The sum is not needed.",
       "ok": false,
       "y": "Looked for a total, which the term formula never uses."
      },
      {
       "t": "the largest term",
       "fb": "There is no largest term.",
       "ok": false,
       "y": "Looked for a largest term in an endless list."
      }
     ],
     "sol": [
      {
       "p": "The formula for the $n$th term needs a start and a step."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 1 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 9 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 17 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 25 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 33 | seg 12,-0.15 12,0.15 | name 12,-0.65 41 | arr 2.4,0.75 4.8,0.75 | name 3.6,1.25 +8 | arr 4.8,0.75 7.2,0.75 | name 6,1.25 +8 | dash 4.8,0 4.8,0.75 | arr 7.2,0.75 9.6,0.75 | name 8.4,1.25 +8 | dash 7.2,0 7.2,0.75 | arr 9.6,0.75 12,0.75 | name 10.8,1.25 +8 | dash 9.6,0 9.6,0.75 | dot 2.4,0 | dot 4.8,0 | dot 7.2,0]]",
       "c": "Every jump is the same size."
      },
      {
       "w": "$17 - 9 = 25 - 17 = 8$",
       "r": "Subtract consecutive terms.",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "$a_1 = 9$"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "k": "Adding $8$ to $25$ continues the list with $33$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $5, 9, 13, \\ldots$ a student writes $a_n = 4n + 5$. What is wrong?",
     "opts": [
      {
       "t": "The difference is $5$",
       "fb": "The difference is $4$.",
       "ok": false,
       "y": "Took the first term for the common difference."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $n = 1$.",
       "ok": false,
       "y": "Did not test the rule at the first term."
      },
      {
       "t": "Then $a_1 = 9$; it should be $a_n = 4n + 1$",
       "fb": "Use $a_1 + 4(n - 1)$.",
       "ok": true
      },
      {
       "t": "The rule should use $n^2$",
       "fb": "The differences are constant.",
       "ok": false,
       "y": "Squared although the differences are constant."
      }
     ],
     "sol": [
      {
       "p": "Test the student's rule at $n = 1$, then build the right one."
      },
      {
       "f": "[[plot 0 5 0 20 | dots 1,5 2,9 3,13 | open 0,1 | fd 4x+1]]",
       "c": "Going back one step from 5 gives 1, not 5, so the rule is 4n + 1."
      },
      {
       "w": "$a_n = 5 + 4(n - 1) = 4n + 1$",
       "r": "Use the first term and difference.",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "$a_1 = 5$, $d = 4$"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "k": "The corrected rule gives $5$ at $n = 1$ and $13$ at $n = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b4-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Next terms",
     "stem": "The sequence is $2, -5, -12, -19, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the common difference.",
       "sol": [
        {
         "p": "The difference is any term minus the one before it."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −33 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 −26 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 −19 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 −12 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 −5 | seg 12,-0.15 12,0.15 | name 12,-0.65 2 | arr 12,0.75 9.6,0.75 | name 10.8,1.25 d | arr 9.6,0.75 7.2,0.75 | name 8.4,1.25 d | dash 9.6,0 9.6,0.75 | arr 7.2,0.75 4.8,0.75 | name 6,1.25 d | dash 7.2,0 7.2,0.75 | arr 4.8,0.75 2.4,0.75 | name 3.6,1.25 d | dash 4.8,0 4.8,0.75 | arr 2.4,0.75 0,0.75 | name 1.2,1.25 d | dash 2.4,0 2.4,0.75 | dot 12,0 | dot 9.6,0 | dot 7.2,0 | dot 4.8,0]]",
         "c": "Let $d$ be the common difference. The jumps go to the left, so it is negative."
        },
        {
         "w": "$d = -5 - 2 = -7$",
         "r": "Let $d$ be the common difference, and subtract consecutive terms.",
         "m": "A1",
         "rules": [
          [
           "Arithmetic sequence",
           "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
           "$d$ is the step"
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
        },
        {
         "k": "The next pair agrees: $-12 - (-5) = -7$."
        }
       ],
       "ans": "$-7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the next two terms.",
       "sol": [
        {
         "p": "Keep adding the difference to the last term."
        },
        {
         "w": "$-19 - 7 = -26$",
         "r": "Add the difference once.",
         "m": "A1"
        },
        {
         "w": "$-26 - 7 = -33$",
         "r": "Add it again.",
         "m": "A1"
        },
        {
         "k": "Both new terms are $7$ lower than the one before."
        }
       ],
       "ans": "$-26, -33$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b4-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The nth term",
     "stem": "The sequence is $7, 13, 19, 25, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $a_n$ and find $a_{30}$.",
       "sol": [
        {
         "p": "Find the step, put it into the $n$th term formula, then use $n = 30$."
        },
        {
         "w": "Common difference $= 6$",
         "r": "Subtract consecutive terms.",
         "m": "A1"
        },
        {
         "w": "$a_n = 7 + 6(n - 1) = 6n + 1$",
         "r": "Use $a_1 + (n - 1)d$.",
         "m": "M1",
         "rules": [
          [
           "Arithmetic sequence",
           "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
           "$a_1 = 7$ and a step of $6$"
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
        },
        {
         "w": "$a_{30} = 181$",
         "r": "Put $n = 30$ into the expression.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 6 0 32 | dots 1,7 2,13 3,19 4,25 | fd 6x+1 | xl n | yl term]]",
         "c": "The terms lie on a line with slope 6."
        },
        {
         "k": "From term $1$ there are $29$ steps of $6$, which is $174$, plus $7$."
        }
       ],
       "ans": "$a_n = 6n + 1$, $181$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b4-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the terms",
     "stem": "An arithmetic sequence has $a_4 = 2$ and $a_{10} = -13$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $d$ and $a_1$.",
       "sol": [
        {
         "p": "The two known terms are a whole number of steps apart. That gives the step, then the first term."
        },
        {
         "w": "$6d = -13 - 2 = -15$",
         "r": "From term $4$ to term $10$ there are $6$ steps.",
         "m": "M1",
         "rules": [
          [
           "Arithmetic sequence",
           "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
           "$a_{10} = a_4 + 6d$"
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
        },
        {
         "w": "$d = -\\dfrac52$",
         "r": "Divide by $6$.",
         "m": "A1"
        },
        {
         "w": "$a_1 = 2 - 3d = \\dfrac{19}{2}$",
         "r": "Step back three times.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 -16 12 | dots 1,9.5 2,7 3,4.5 4,2 5,-0.5 6,-3 7,-5.5 8,-8 9,-10.5 10,-13 | pt 4,2 ne (4, 2) | pt 10,-13 ne (10, −13)]]",
         "c": "From term 4 to term 10 there are 6 equal steps."
        },
        {
         "k": "Nine steps of $-2.5$ from $9.5$ reach $-13$."
        }
       ],
       "ans": "$d = -2.5$, $a_1 = 9.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $-58$ a term?",
       "sol": [
        {
         "p": "A number is a term only if its position comes out as a whole number."
        },
        {
         "w": "$-58 = \\dfrac{19}{2} - \\dfrac52 (n - 1)$",
         "r": "Set the rule equal to $-58$.",
         "m": "M1",
         "rules": [
          [
           "Arithmetic sequence",
           "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
           "$a_1 = \\tfrac{19}{2}$, $d = -\\tfrac52$"
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
        },
        {
         "w": "$n = 28$, so yes",
         "r": "Solve; $n$ is a whole number.",
         "m": "A1"
        },
        {
         "k": "There are $27$ steps of $2.5$ down from $9.5$, a drop of $67.5$."
        }
       ],
       "ans": "Yes, term $28$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "b4-a-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation is the same line as $4x + 2y = 10$?",
   "opts": [
    {
     "t": "$y = -2x + 10$",
     "fb": "The $10$ is divided by $2$ as well.",
     "ok": false,
     "y": "Divided only one term."
    },
    {
     "t": "$y = -4x + 5$",
     "fb": "The $x$-term is divided by $2$ as well.",
     "ok": false,
     "y": "Divided only one term."
    },
    {
     "t": "$y = -2x + 5$",
     "fb": "Subtract $4x$, then divide every term by $2$.",
     "ok": true
    },
    {
     "t": "$y = 2x + 5$",
     "fb": "$4x$ changes sign when it moves to the other side.",
     "ok": false,
     "y": "Lost the negative sign."
    }
   ],
   "sol": [
    {
     "p": "Change the standard form into slope-intercept form, since every option has that form."
    },
    {
     "w": "$2y = -4x + 10$",
     "r": "Subtract $4x$ from both sides.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       ""
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "w": "$y = -2x + 5$",
     "r": "Divide every term by $2$.",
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
     "k": "$(1, 3)$ is on both: $4 + 6 = 10$, and $-2 + 5 = 3$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "You know two points on a line, $(-3, 8)$ and $(5, 4)$. What is the slope?",
   "opts": [
    {
     "t": "$-\\dfrac{4}{2}$",
     "fb": "$5 - (-3)$ is $8$, not $2$.",
     "ok": false,
     "y": "Lost the negative sign in $-3$."
    },
    {
     "t": "$\\dfrac12$",
     "fb": "The line goes down to the right.",
     "ok": false,
     "y": "Subtracted in a different order on the top and the bottom."
    },
    {
     "t": "$-\\dfrac12$",
     "fb": "The rise is $-4$ and the run is $8$.",
     "ok": true
    },
    {
     "t": "$-2$",
     "fb": "Slope is the change in $y$ divided by the change in $x$.",
     "ok": false,
     "y": "Turned the slope upside down."
    }
   ],
   "sol": [
    {
     "p": "Use the slope formula, and take care with $-(-3)$."
    },
    {
     "w": "$\\dfrac{4 - 8}{5 - (-3)} = \\dfrac{-4}{8}$",
     "r": "Substitute both points in the same order.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "$(-3, 8)$ and $(5, 4)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "$-\\dfrac12$",
     "r": "Divide the top and bottom by $4$."
    },
    {
     "k": "From $(-3, 8)$, a run of $8$ changes $y$ by $8 \\times \\left(-\\dfrac12\\right) = -4$, and $8 - 4 = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A swimming pool has $30$ m³ of water. A pump adds $2.5$ m³ each hour. In the equation $V = 2.5h + 30$, what does $30$ mean?",
   "opts": [
    {
     "t": "The number of hours to fill the pool",
     "fb": "Hours are the variable $h$.",
     "ok": false,
     "y": "Mixed up the input and a constant."
    },
    {
     "t": "The amount of water in a full pool",
     "fb": "The equation does not say when the pool is full.",
     "ok": false,
     "y": "Assumed something that is not given."
    },
    {
     "t": "The amount of water added each hour",
     "fb": "That is $2.5$.",
     "ok": false,
     "y": "Swapped the slope and the intercept."
    },
    {
     "t": "The amount of water when the pump starts",
     "fb": "It is the value at $h = 0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "In $y = mx + b$, the number without a variable is the value at the start."
    },
    {
     "w": "$V = 2.5(0) + 30 = 30$",
     "r": "Put $h = 0$ into the equation.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = 2.5$, $b = 30$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "After one hour, $V = 32.5$. The change, $2.5$, belongs to the slope."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The scatterplot shows $9$ days at a farm: hours of sun and kilograms of fruit dried.\n\n[[scatter 0 12 2 0 60 10 | dots 1,6 2,13 3,14 4,22 5,24 6,33 7,34 8,43 9,45 | xl Sun (hours) | yl Dried fruit (kg)]]\n\nWhich description is best?",
   "opts": [
    {
     "t": "Strong, negative and linear",
     "fb": "The points rise from left to right.",
     "ok": false,
     "y": "Mixed up the direction."
    },
    {
     "t": "Weak, positive and linear",
     "fb": "The points are close to a line.",
     "ok": false,
     "y": "Judged the strength by the direction."
    },
    {
     "t": "Strong, positive and linear",
     "fb": "The points rise close to a line.",
     "ok": true
    },
    {
     "t": "Strong, positive and curved",
     "fb": "The rise is about the same everywhere.",
     "ok": false,
     "y": "Took small ups and downs as a curve."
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
    4
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A line that predicts the monthly water bill $y$, in baht, from the number of people $x$ in a home is $\\hat{y} = 85 + 62x$. Which statement is right?",
   "opts": [
    {
     "t": "Each extra person raises the predicted bill by $62$ baht.",
     "fb": "The slope is the change for $1$ more person.",
     "ok": true
    },
    {
     "t": "$62\\%$ of the homes have a bill above $85$ baht.",
     "fb": "The line says nothing about percents of homes.",
     "ok": false,
     "y": "Read the slope as a percent."
    },
    {
     "t": "A home with $1$ person has a predicted bill of $62$ baht.",
     "fb": "It is $85 + 62 = 147$ baht.",
     "ok": false,
     "y": "Left out the intercept."
    },
    {
     "t": "Each extra person raises the predicted bill by $85$ baht.",
     "fb": "$85$ is the prediction for $0$ people.",
     "ok": false,
     "y": "Swapped slope and intercept."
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
   "id": "b4-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "A regression line predicts the mass of a melon in kilograms from its width in centimeters. A melon has a residual of $0.4$ kg, and its predicted mass is $2.9$ kg. How do you find its actual mass?",
   "opts": [
    {
     "t": "$2.9 + 0.4$",
     "fb": "Actual is predicted plus residual.",
     "ok": true
    },
    {
     "t": "$2.9 \\times 0.4$",
     "fb": "The residual is a difference, not a factor.",
     "ok": false,
     "y": "Multiplied in place of adding."
    },
    {
     "t": "$0.4 - 2.9$",
     "fb": "A mass cannot be negative.",
     "ok": false,
     "y": "Subtracted in the wrong direction."
    },
    {
     "t": "$2.9 - 0.4$",
     "fb": "This gives a melon below the line.",
     "ok": false,
     "y": "Used the wrong order in the residual."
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
    6
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "For $50$ countries, the number of televisions per person and the average length of life have $r = 0.80$. Which statement is right?",
   "opts": [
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
    },
    {
     "t": "Countries with more televisions per person tend to have longer lives, but televisions need not be the cause.",
     "fb": "Income could explain both.",
     "ok": true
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
    7
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "For $h(x) = \\begin{cases} 3x & x < 1 \\\\ x + 4 & x \\ge 1 \\end{cases}$, what is $h(1)$?",
   "opts": [
    {
     "t": "Undefined",
     "fb": "$x = 1$ lies in the second domain.",
     "ok": false,
     "y": "Thought the boundary belongs to neither."
    },
    {
     "t": "$5$",
     "fb": "The second rule includes $x = 1$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "The first rule is only for $x < 1$.",
     "ok": false,
     "y": "Used the piece with the open end."
    },
    {
     "t": "$8$",
     "fb": "Only one piece applies.",
     "ok": false,
     "y": "Added the two pieces."
    }
   ],
   "sol": [
    {
     "p": "Look at which condition the number satisfies."
    },
    {
     "w": "$1 \\ge 1$, so $h(1) = 1 + 4 = 5$",
     "r": "Use the second rule.",
     "rules": [
      [
       "Piecewise function",
       "use the rule whose part of the domain contains the input",
       "the sign $\\ge$ includes the boundary"
      ]
     ],
     "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
    },
    {
     "f": "[[plot -2 4 -5 9 | grid | fn 3*x ; -1.6 1 | open 1,3 | fn x+4 ; 1 4 | pt 1,5 nw (1, 5)]]",
     "c": "At $x = 1$ only the second piece has a filled point."
    },
    {
     "k": "The first rule would need a number smaller than $1$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "A taxi costs $50$ baht for the first $2$ km, then $8$ baht for each extra kilometer. What is the rule for the cost when $x > 2$?",
   "opts": [
    {
     "t": "$8(x - 2)$",
     "fb": "The first $50$ baht is missing.",
     "ok": false,
     "y": "Left out the fixed cost."
    },
    {
     "t": "$58x$",
     "fb": "The $50$ baht is paid once, not for each kilometer.",
     "ok": false,
     "y": "Added the two prices."
    },
    {
     "t": "$50 + 8x$",
     "fb": "The first $2$ km are already paid for.",
     "ok": false,
     "y": "Charged for every kilometer."
    },
    {
     "t": "$50 + 8(x - 2)$",
     "fb": "Only the kilometers after the first $2$ cost extra.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Count how many kilometers cost extra."
    },
    {
     "w": "extra kilometers $= x - 2$",
     "r": "Take away the first $2$ km."
    },
    {
     "w": "cost $= 50 + 8(x - 2)$",
     "r": "Add the fixed cost.",
     "rules": [
      [
       "Piecewise function",
       "use the rule whose part of the domain contains the input",
       "the rule for the part $x > 2$"
      ]
     ],
     "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
    },
    {
     "k": "A $3$ km ride has one extra kilometer: $50 + 8(1) = 58$ baht."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-m10",
   "type": "mcq",
   "kind": "Common difference",
   "stem": "Which sequence is arithmetic?",
   "opts": [
    {
     "t": "$10, 7, 4, 1$",
     "fb": "It goes down by $3$ each time.",
     "ok": true
    },
    {
     "t": "$2, 4, 8, 16$",
     "fb": "It doubles each time.",
     "ok": false,
     "y": "This list multiplies by $2$."
    },
    {
     "t": "$1, 1, 2, 3$",
     "fb": "The differences are $0, 1, 1$.",
     "ok": false,
     "y": "These differences are not all equal."
    },
    {
     "t": "$1, 4, 9, 16$",
     "fb": "The differences are not equal.",
     "ok": false,
     "y": "The gaps between these squares keep growing."
    }
   ],
   "sol": [
    {
     "p": "Subtract neighbors in each list and look for one constant step."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −2 | seg 1,-0.15 1,0.15 | name 1,-0.65 −1 | seg 2,-0.15 2,0.15 | name 2,-0.65 0 | seg 3,-0.15 3,0.15 | name 3,-0.65 1 | seg 4,-0.15 4,0.15 | name 4,-0.65 2 | seg 5,-0.15 5,0.15 | name 5,-0.65 3 | seg 6,-0.15 6,0.15 | name 6,-0.65 4 | seg 7,-0.15 7,0.15 | name 7,-0.65 5 | seg 8,-0.15 8,0.15 | name 8,-0.65 6 | seg 9,-0.15 9,0.15 | name 9,-0.65 7 | seg 10,-0.15 10,0.15 | name 10,-0.65 8 | seg 11,-0.15 11,0.15 | name 11,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 12,0.75 9,0.75 | name 10.5,1.25 −3 | arr 9,0.75 6,0.75 | name 7.5,1.25 −3 | dash 9,0 9,0.75 | arr 6,0.75 3,0.75 | name 4.5,1.25 −3 | dash 6,0 6,0.75 | arr 3,0.75 0,0.75 | name 1.5,1.25 −3 | dash 3,0 3,0.75 | dot 12,0 | dot 9,0 | dot 6,0 | dot 3,0]]",
     "c": "Every jump is the same size."
    },
    {
     "w": "$7 - 10 = 4 - 7 = 1 - 4 = -3$",
     "r": "An arithmetic sequence has a common difference.",
     "rules": [
      [
       "Arithmetic sequence",
       "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
       "$d = -3$"
      ]
     ],
     "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
    },
    {
     "k": "Continuing the list gives $-2$ next."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two points",
   "stem": "A line passes through $(-4, 5)$ and $(8, -4)$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write its equation in slope-intercept form.",
     "sol": [
      {
       "p": "Find the slope first. Then one point gives the intercept."
      },
      {
       "f": "[[plot -7 11 -6 8 | grid | fn -0.75*x+2 | slope -4,5 8,-4 | pt -4,5 ne (−4, 5) | pt 8,-4 ne (8, −4) | pt 0,2 ne (0, b)]]",
       "c": "Let $b$ be the $y$-intercept."
      },
      {
       "w": "Slope $= \\dfrac{-4 - 5}{8 - (-4)} = -\\dfrac34$",
       "r": "Use the two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "from $(-4, 5)$ to $(8, -4)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$5 = -\\dfrac34 (-4) + b$",
       "r": "Substitute one point into $y = mx + b$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$x = -4$ and $y = 5$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = -\\dfrac34 x + 2$",
       "r": "Solve for $b = 2$.",
       "m": "A1"
      },
      {
       "k": "The second point fits: $-6 + 2 = -4$."
      }
     ],
     "ans": "$y = -\\dfrac34 x + 2$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the $x$-intercept.",
     "sol": [
      {
       "p": "The $x$-intercept is where the height is zero."
      },
      {
       "w": "$x = \\dfrac83$",
       "r": "Solve $0 = -\\dfrac34 x + 2$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $x$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "Three quarters of $\\tfrac83$ is $2$, which cancels the $+2$."
      }
     ],
     "ans": "$\\left(\\dfrac83, 0\\right)$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Lines through a point",
   "stem": "Every line in this question passes through $(6, -2)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "One line has slope $\\dfrac{2}{3}$. Write its equation in slope-intercept form.",
     "sol": [
      {
       "p": "A slope and a point are given, so start with point-slope form."
      },
      {
       "w": "$y + 2 = \\dfrac23(x - 6)$",
       "r": "Put the facts into the form.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = \\tfrac23$, $(x_1, y_1) = (6, -2)$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = \\dfrac23 x - 6$",
       "r": "Expand, then subtract $2$.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac23(6) - 6 = -2$."
      }
     ],
     "ans": "$y = \\dfrac23 x - 6$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Another line is perpendicular to $y = 2x + 9$. Write its equation in slope-intercept form.",
     "sol": [
      {
       "p": "Turn the slope $2$ upside down and change its sign, then use the point."
      },
      {
       "w": "$m = -\\dfrac12$",
       "r": "The slopes must multiply to $-1$.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$2 \\times \\left(-\\tfrac12\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y + 2 = -\\dfrac12(x - 6)$",
       "r": "Use the point.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = -\\tfrac12$, $(x_1, y_1) = (6, -2)$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = -\\dfrac12 x + 1$",
       "r": "Expand, then subtract $2$.",
       "m": "A1"
      },
      {
       "k": "$-\\dfrac12(6) + 1 = -2$, and $2 \\times \\left(-\\dfrac12\\right) = -1$."
      }
     ],
     "ans": "$y = -\\dfrac12 x + 1$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "A third line is vertical. Write its equation.",
     "sol": [
      {
       "p": "On a vertical line, one coordinate never changes."
      },
      {
       "w": "$x = 6$",
       "r": "Every point has the same $x$-coordinate as $(6, -2)$.",
       "m": "A1",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "every $x$ is $6$"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "$(6, -2)$ and $(6, 5)$ are both on it, one above the other."
      }
     ],
     "ans": "$x = 6$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Tile pattern",
   "stem": "A pattern uses $7$ tiles in step $1$, $10$ in step $2$ and $13$ in step $3$.\n\n[[plot 0 6 0 24 | dots 1,7 2,10 3,13 | xl step n | yl tiles T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the tiles $T$ in step $n$.",
     "sol": [
      {
       "p": "The same number of tiles is added each step, which gives the slope. One step fixes the rest."
      },
      {
       "w": "The number goes up by $3$ each step, so $T = 3n$ plus a starting number",
       "r": "Find the rate of change.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "equal steps in $n$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$T = 3n + 4$",
       "r": "Use $7 = 3(1) + 4$ to fix the starting number.",
       "m": "A1"
      },
      {
       "k": "Step $3$ gives $9 + 4 = 13$ tiles, as in the picture."
      }
     ],
     "ans": "$T = 3n + 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which step uses $40$ tiles?",
     "sol": [
      {
       "p": "Put $40$ in place of $T$."
      },
      {
       "w": "$3n + 4 = 40$",
       "r": "Set $T = 40$.",
       "m": "M1"
      },
      {
       "w": "$n = 12$",
       "r": "Solve the equation.",
       "m": "A1"
      },
      {
       "k": "Step $12$ has $36 + 4$ tiles."
      }
     ],
     "ans": "step $12$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Height of a plant",
   "stem": "The height of a plant, $y$ cm, was recorded $x$ weeks after planting.\n\n| $x$ ¦ $2$ ¦ $4$ ¦ $5$ ¦ $7$ ¦ $9$ ¦ $10$\n| $y$ ¦ $15$ ¦ $21$ ¦ $26$ ¦ $31$ ¦ $38$ ¦ $43$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of the regression line of $y$ on $x$.",
     "sol": [
      {
       "p": "Let the calculator fit a straight line to the six pairs."
      },
      {
       "w": "Run STAT, CALC, REG, X, ax+b",
       "r": "Enter the data in two lists.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$y = ax + b$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$y = 3.42x + 7.93$",
       "r": "Round to 3 significant figures.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 13 0 55 | line 3.42,7.93 | dots 2,15 4,21 5,26 7,31 9,38 10,43 | xl x (weeks) | yl y (cm) | step 2 10]]",
       "c": ""
      },
      {
       "k": "The line passes close to all six dots."
      }
     ],
     "ans": "$y = 3.42x + 7.93$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the value of $r$ and describe the association.",
     "sol": [
      {
       "p": "Read the second number on the output screen."
      },
      {
       "w": "$r = 0.997$, strong and positive",
       "r": "Read and describe.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "close to $1$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "Taller plants go with later weeks in every step of the table."
      }
     ],
     "ans": "$r = 0.997$, a strong positive linear association"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What does the number $3.42$ mean here?",
     "sol": [
      {
       "p": "The coefficient of $x$ is a rate."
      },
      {
       "w": "The plant grows about $3.42$ cm each week",
       "r": "Read the slope with units.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "cm per week"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "From week $2$ to week $10$ the rise is $28$ cm, about $3.5$ each week."
      }
     ],
     "ans": "It grows about $3.42$ cm per week"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Predict the height at $12$ weeks and comment on its reliability.",
     "sol": [
      {
       "p": "Substitute, then ask whether the week is inside the data."
      },
      {
       "w": "$3.416(12) + 7.93 = 48.9$ cm",
       "r": "Use the unrounded line.",
       "m": "A1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = 12$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "Less reliable, since $12$ weeks is outside $2$ to $10$",
       "r": "State the range of the data.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "beyond the data"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "The prediction is a little above the last reading of $43$ cm."
      }
     ],
     "ans": "About $48.9$ cm; an extrapolation, so less reliable"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Boat trips",
   "stem": "The line $y = 4x + 25$ predicts the number of passengers on a boat trip from the temperature, $x$ degrees above $20^\\circ$C.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "When $x = 9$, there are $57$ passengers. Find the residual.",
     "sol": [
      {
       "p": "Compare the real number with the number that the line predicts."
      },
      {
       "w": "$4(9) + 25 = 61$",
       "r": "Find the prediction.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 9$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$57 - 61 = -4$",
       "r": "Subtract the prediction from the real value.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $57$, predicted value $61$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$61 - 4 = 57$, the number of passengers that was counted."
      }
     ],
     "ans": "$-4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What does your answer tell the boat company?",
     "sol": [
      {
       "p": "The sign shows if the real number is above or below the prediction."
      },
      {
       "w": "There were $4$ passengers fewer than the line predicts",
       "r": "The residual is negative.",
       "m": "R1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value smaller than the predicted value"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$57$ is less than $61$, by $4$."
      }
     ],
     "ans": "$4$ fewer passengers than predicted"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "On another day the residual is $6$ and $x = 5$. How many passengers were there?",
     "sol": [
      {
       "p": "Find the prediction, then add the residual."
      },
      {
       "w": "$4(5) + 25 = 45$",
       "r": "Put $x = 5$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 5$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$45 + 6 = 51$",
       "r": "The real value is above the prediction.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "predicted value $45$, residual $6$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$51$ is more than the $45$ on the line, as a positive residual should give."
      }
     ],
     "ans": "$51$ passengers"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Phones and sleep",
   "stem": "A school asks $80$ students how long they use a phone in the evening and how long they sleep. The correlation is $r = -0.72$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the correlation in context.",
     "sol": [
      {
       "p": "Say the direction, the strength, and what they mean for the students."
      },
      {
       "w": "It is negative and fairly strong",
       "r": "The sign is negative, and $0.72$ is closer to $1$ than to $0$.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "$r = -0.72$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "w": "Students who use a phone longer tend to sleep less",
       "r": "Put the direction into words.",
       "m": "A1"
      },
      {
       "k": "A positive value would mean that phone use and sleep go up together, and that is not what is described."
      }
     ],
     "ans": "Negative and fairly strong: more phone use goes with less sleep"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A teacher says, \"This proves that phones cause students to lose sleep.\" Do you agree? Explain.",
     "sol": [
      {
       "p": "Ask if something else could explain both quantities."
      },
      {
       "w": "No, a correlation alone does not prove a cause",
       "r": "The study only recorded what the students did.",
       "m": "A1",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "$r = -0.72$ shows a link only"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "w": "For example, students with a lot of homework may use a phone late and sleep less",
       "r": "Give another quantity that could explain both.",
       "m": "R1"
      },
      {
       "k": "The cause might even go the other way: students who cannot sleep may pick up a phone."
      }
     ],
     "ans": "No; another quantity, such as homework, could explain both"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Rule and graph",
   "stem": "Let $f(x) = \\begin{cases} 2x + 5 & x < -1 \\\\ 3 - x & -1 \\leq x < 4 \\\\ 2 & x \\geq 4 \\end{cases}$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f(-3)$, $f(-1)$ and $f(4)$.",
     "sol": [
      {
       "p": "Decide which condition each input satisfies before you substitute."
      },
      {
       "w": "$f(-3) = 2(-3) + 5 = -1$",
       "r": "$-3 < -1$.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "choose the rule by the input"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$f(-1) = 3 - (-1) = 4$",
       "r": "$-1 \\leq -1 < 4$.",
       "m": "A1"
      },
      {
       "w": "$f(4) = 2$",
       "r": "$4 \\geq 4$.",
       "m": "A1"
      },
      {
       "k": "Each input satisfies only one condition, so each has only one output."
      }
     ],
     "ans": "$f(-3) = -1$, $f(-1) = 4$, $f(4) = 2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $f(x) = 1$.",
     "sol": [
      {
       "p": "Solve with each rule, then keep a solution only if it fits the condition of its rule."
      },
      {
       "w": "$2x + 5 = 1$ gives $x = -2$",
       "r": "$-2 < -1$, so keep it.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "test each solution against its condition"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$3 - x = 1$ gives $x = 2$",
       "r": "$-1 \\leq 2 < 4$, so keep it.",
       "m": "A1"
      },
      {
       "w": "The third rule gives $2$, never $1$",
       "r": "No more solutions.",
       "m": "R1"
      },
      {
       "f": "[[plot -5 7 -4 6 | seg -4.5,-4 -1,3 no | seg -1,4 4,-1 co | seg 4,2 6.5,2 cn | fd 1 | pt -2,1 nw (−2, 1) | pt 2,1 ne (2, 1) | step 1 1]]",
       "c": "The dashed line $y = 1$ meets the graph twice."
      },
      {
       "k": "Substitute back: $2(-2) + 5 = 1$ and $3 - 2 = 1$."
      }
     ],
     "ans": "$x = -2$ and $x = 2$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Three pieces to draw",
   "stem": "$$f(x) = \\begin{cases} x + 4 & x < -1 \\\\ x^2 & -1 \\le x \\le 2 \\\\ 4 & x > 2 \\end{cases}$$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Sketch the graph of $f$.",
     "sol": [
      {
       "p": "Draw each rule only over its own set of inputs."
      },
      {
       "w": "Line up to an open circle at $(-1, 3)$",
       "r": "Draw the first piece.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$x < -1$ leaves the end open"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "Parabola from $(-1, 1)$ to $(2, 4)$, both closed",
       "r": "Draw the middle piece.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "lowest point $(0, 0)$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "[[plot -5 6 -2 6 | seg -5,-1 -1,3 co | fn x^2 ; -1 2 | seg 2,4 6,4 oc | tag -1,3 nw (−1, 3) | pt -1,1 sw (−1, 1) | pt 2,4 n (2, 4)]]",
       "r": "Add the flat line.",
       "m": "A1"
      },
      {
       "k": "The parabola and the flat line join at $(2, 4)$ with no gap."
      }
     ],
     "ans": "Line, then parabola, then horizontal line, with a jump at $x = -1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range, and say at which $x$-value the graph has a jump.",
     "sol": [
      {
       "p": "Collect the heights that any piece reaches."
      },
      {
       "w": "Range $y \\le 4$",
       "r": "The first piece covers all heights below $3$.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "highest height $4$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Jump at $x = -1$",
       "r": "The two rules give $3$ and $1$ there.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "compare the rules at the boundary"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "At $x = 2$ the parabola gives $4$, so there is no jump there."
      }
     ],
     "ans": "Range $y \\le 4$; jump at $x = -1$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A sequence",
   "stem": "An arithmetic sequence starts $6, 11, 16, 21, \\ldots$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a rule for the $n$th term.",
     "sol": [
      {
       "p": "Use the formula for the $n$th term with the first term and step."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 1 | seg 2,-0.15 2,0.15 | name 2,-0.65 6 | seg 4,-0.15 4,0.15 | name 4,-0.65 11 | seg 6,-0.15 6,0.15 | name 6,-0.65 16 | seg 8,-0.15 8,0.15 | name 8,-0.65 21 | seg 10,-0.15 10,0.15 | name 10,-0.65 26 | seg 12,-0.15 12,0.15 | name 12,-0.65 31 | arr 2,0.75 4,0.75 | name 3,1.25 +d | arr 4,0.75 6,0.75 | name 5,1.25 +d | dash 4,0 4,0.75 | arr 6,0.75 8,0.75 | name 7,1.25 +d | dash 6,0 6,0.75 | arr 8,0.75 10,0.75 | name 9,1.25 +d | dash 8,0 8,0.75 | dot 2,0 | name 2,-1.4 a₁ | dot 4,0 | dot 6,0 | dot 8,0]]",
       "c": "Let $a_1$ be the first term and $d$ be the common difference."
      },
      {
       "w": "$a_n = a_1 + (n - 1)d$ with $a_1 = 6$, $d = 5$",
       "r": "Use the arithmetic sequence formula.",
       "m": "M1",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "$a_1 = 6$, $d = 5$"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "w": "$a_n = 5n + 1$",
       "r": "Multiply out and collect $6 + 5(n - 1)$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$5$ multiplies $n$ and $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "The rule gives $21$ for the fourth term, matching the list."
      }
     ],
     "ans": "$a_n = 5n + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $30$th term.",
     "sol": [
      {
       "p": "Put $30$ into the rule from (a)."
      },
      {
       "w": "$a_{30} = 5(30) + 1$",
       "r": "Put $n = 30$.",
       "m": "M1"
      },
      {
       "w": "$151$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "There are $29$ steps of $5$ after $6$, giving $151$."
      }
     ],
     "ans": "$151$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f11",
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
    4,
    5,
    7
   ],
   "calc": true
  },
  {
   "id": "b4-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Rows of seats",
   "stem": "A hall has $14$ seats in the first row and $3$ more seats in each row after that.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the seats $s$ in row $n$.",
     "sol": [
      {
       "p": "Row $1$ has $14$ seats and each later row adds $3$."
      },
      {
       "w": "$s = 14 + 3(n - 1)$",
       "r": "Start with $14$ and add $3$ for each row after the first.",
       "m": "M1",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "$a_1 = 14$, $d = 3$"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "w": "$s = 3n + 11$",
       "r": "Multiply out and collect the terms.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ multiplies $n$ and $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Row $2$ gives $17$ seats."
      }
     ],
     "ans": "$s = 3n + 11$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which row has $50$ seats?",
     "sol": [
      {
       "p": "The seats are known and the row number is not."
      },
      {
       "w": "$3n + 11 = 50$",
       "r": "Set $s = 50$.",
       "m": "M1"
      },
      {
       "w": "$n = 13$",
       "r": "Solve the equation.",
       "m": "A1"
      },
      {
       "k": "Twelve rows after the first add $36$ seats to $14$."
      }
     ],
     "ans": "row $13$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is the number of seats a linear function of the row number? Is the domain discrete?",
     "sol": [
      {
       "p": "Look at the change from row to row, then at the values $n$ can take."
      },
      {
       "f": "[[plot 0 9 0 42 | dots 1,14 2,17 3,20 4,23 5,26 6,29 7,32 8,35 | xl row n | yl seats s]]",
       "c": "The points are on a line, but there is nothing between them."
      },
      {
       "w": "Linear, because it goes up by $3$ each row",
       "r": "A constant change means linear.",
       "m": "A1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "the change is always $3$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "Discrete, because $n$ is a whole number",
       "r": "There is no row $1.5$.",
       "m": "A1",
       "rules": [
        [
         "Discrete or continuous",
         "separate values only: discrete; every value in an interval: continuous",
         "rows are counted"
        ]
       ],
       "y": "Ask whether a value halfway between two inputs would make sense."
      },
      {
       "k": "The graph would be separate points on a line."
      }
     ],
     "ans": "linear and discrete"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    10
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "b4-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation is the point-slope form of the line with slope $-2$ through $(5, -1)$?",
   "opts": [
    {
     "t": "$y - 5 = -2(x + 1)$",
     "fb": "This line passes through $(-1, 5)$.",
     "ok": false,
     "y": "Swapped the two coordinates."
    },
    {
     "t": "$y + 1 = -2(x + 5)$",
     "fb": "This line passes through $(-5, -1)$.",
     "ok": false,
     "y": "Changed the sign of $x$ in the wrong way."
    },
    {
     "t": "$y + 1 = -2(x - 5)$",
     "fb": "$y - (-1)$ is $y + 1$.",
     "ok": true
    },
    {
     "t": "$y - 1 = -2(x + 5)$",
     "fb": "This line passes through $(-5, 1)$.",
     "ok": false,
     "y": "Used the signs of the coordinates as they are."
    }
   ],
   "sol": [
    {
     "p": "Put the point into the general form. Both coordinates are subtracted."
    },
    {
     "w": "$y - (-1) = -2(x - 5)$",
     "r": "Substitute the slope and the point.",
     "rules": [
      [
       "Point-slope form",
       "$y - y_1 = m(x - x_1)$",
       "$m = -2$, $(x_1, y_1) = (5, -1)$"
      ]
     ],
     "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
    },
    {
     "w": "$y + 1 = -2(x - 5)$",
     "r": "Subtracting $-1$ is the same as adding $1$."
    },
    {
     "k": "At $(5, -1)$ both sides are $0$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which line is parallel to $x + 2y = 6$?",
   "opts": [
    {
     "t": "$y = -\\dfrac12 x + 9$",
     "fb": "Both lines have slope $-\\dfrac12$.",
     "ok": true
    },
    {
     "t": "$y = x + 3$",
     "fb": "The number in front of $x$ in standard form is not the slope.",
     "ok": false,
     "y": "Read the slope from standard form."
    },
    {
     "t": "$y = 2x + 9$",
     "fb": "This line is perpendicular to the first one.",
     "ok": false,
     "y": "Mixed up parallel and perpendicular."
    },
    {
     "t": "$y = \\dfrac12 x - 3$",
     "fb": "The slope of the first line is negative.",
     "ok": false,
     "y": "Lost the negative sign."
    }
   ],
   "sol": [
    {
     "p": "You can compare slopes only when both lines are in slope-intercept form."
    },
    {
     "w": "$2y = -x + 6$, so $y = -\\dfrac12 x + 3$",
     "r": "Get $y$ alone in the first line.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = -\\tfrac12$, $b = 3$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "w": "The slope must be $-\\dfrac12$",
     "r": "Look for the same slope with another intercept.",
     "rules": [
      [
       "Parallel lines",
       "$m_2 = m_1$",
       "both slopes are $-\\tfrac12$"
      ]
     ],
     "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
    },
    {
     "k": "On $x + 2y = 6$, going from $(0, 3)$ to $(6, 0)$ is a fall of $3$ for a run of $6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m3",
   "type": "mcq",
   "kind": "Table to rule",
   "stem": "Which rule fits the table?\n\n| $x$ ¦ $0$ ¦ $2$ ¦ $4$ |\n| $y$ ¦ $12$ ¦ $8$ ¦ $4$ |",
   "opts": [
    {
     "t": "$y = -2x + 12$",
     "fb": "$y$ falls $4$ when $x$ rises $2$.",
     "ok": true
    },
    {
     "t": "$y = 2x + 12$",
     "fb": "$y$ is going down.",
     "ok": false,
     "y": "Used a rising line for falling values."
    },
    {
     "t": "$y = -4x + 12$",
     "fb": "The change is $4$ for every $2$ in $x$, so the slope is $-2$.",
     "ok": false,
     "y": "Used the change in $y$ without dividing by the change in $x$."
    },
    {
     "t": "$y = 12x - 2$",
     "fb": "This gives $-2$ when $x = 0$.",
     "ok": false,
     "y": "Swapped the slope and the starting value."
    }
   ],
   "sol": [
    {
     "p": "The table starts at $x = 0$, so the constant is visible. Find the slope from any two columns."
    },
    {
     "w": "Slope $= \\dfrac{8 - 12}{2} = -2$, starting value $12$",
     "r": "Divide the change in $y$ by the change in $x$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "slope $-2$ and intercept $12$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "The third column fits: $-2(4) + 12 = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m4",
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
     "t": "Kit is the slowest of all.",
     "fb": "One person takes $44$ seconds.",
     "ok": false,
     "y": "Read \"far from the pattern\" as \"largest value\"."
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
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A regression line is found from data with $x$ between $5$ and $20$. For which $x$ is its prediction least reliable?",
   "opts": [
    {
     "t": "$x = 12$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought the middle is uncertain."
    },
    {
     "t": "$x = 19$",
     "fb": "That is still inside the range.",
     "ok": false,
     "y": "Took any value near the edge as outside."
    },
    {
     "t": "$x = 6$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought small inputs are unreliable."
    },
    {
     "t": "$x = 60$",
     "fb": "This is far beyond the data.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare each value with the range of the data."
    },
    {
     "f": "[[geo auto 330 90 | arr 0,0 13,0 | seg 0,-0.15 0,0.15 | name 0,-0.75 0 | seg 2,-0.15 2,0.15 | name 2,-0.75 10 | seg 4,-0.15 4,0.15 | name 4,-0.75 20 | seg 6,-0.15 6,0.15 | name 6,-0.75 30 | seg 8,-0.15 8,0.15 | name 8,-0.75 40 | seg 10,-0.15 10,0.15 | name 10,-0.75 50 | seg 12,-0.15 12,0.15 | name 12,-0.75 60 | part 1,0.25 4,0.25 4,1.05 1,1.05 | name 2.5,0.65 data | dot 12,0 | name 12,0.7 60]]",
     "c": "The farther from the data, the less reliable the prediction."
    },
    {
     "w": "$60 > 20$, so it is an extrapolation",
     "r": "Find which value lies outside.",
     "rules": [
      [
       "Interpolation and extrapolation",
       "inside the data range: interpolation. Outside: extrapolation",
       "data from $5$ to $20$"
      ]
     ],
     "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
    },
    {
     "k": "The other three values all lie between $5$ and $20$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "On a graph with a regression line, a data point is $3$ units directly below the line. What is its residual?",
   "opts": [
    {
     "t": "$-3$",
     "fb": "The actual value is $3$ less than the predicted value.",
     "ok": true
    },
    {
     "t": "$\\dfrac13$",
     "fb": "The residual is a difference, not a ratio.",
     "ok": false,
     "y": "Divided in place of subtracting."
    },
    {
     "t": "$3$",
     "fb": "A point below the line has a negative residual.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "It cannot be found without the equation",
     "fb": "The vertical distance from the line is enough.",
     "ok": false,
     "y": "Thought that both values are needed."
    }
   ],
   "sol": [
    {
     "p": "The residual is the signed vertical distance from the line to the point."
    },
    {
     "w": "actual $=$ predicted $- 3$",
     "r": "The point is below the line.",
     "rules": [
      [
       "Residual",
       "residual $=$ actual value $-$ predicted value",
       "actual minus predicted $= -3$"
      ]
     ],
     "y": "It is the vertical gap between a data point and the model."
    },
    {
     "k": "If the prediction is $10$, the point is at $7$, and $7 - 10 = -3$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "In $25$ cities, the number of cafes and the number of schools have $r = 0.94$. Which conclusion is best?",
   "opts": [
    {
     "t": "Schools and cafes have no connection",
     "fb": "$0.94$ is close to $1$, so the link is strong.",
     "ok": false,
     "y": "Thought that \"no cause\" means \"no link\"."
    },
    {
     "t": "Building cafes makes a city build schools",
     "fb": "A strong correlation is not a proof of a cause.",
     "ok": false,
     "y": "Took a link for a cause."
    },
    {
     "t": "Cities with more cafes tend to have more schools, probably because they have more people",
     "fb": "The size of the city explains both numbers.",
     "ok": true
    },
    {
     "t": "$94\\%$ of the cities have a school near a cafe",
     "fb": "$r$ is not a percent of the cities.",
     "ok": false,
     "y": "Read $r$ as a percent."
    }
   ],
   "sol": [
    {
     "p": "First describe the link. Then ask what could make both numbers large."
    },
    {
     "w": "Strong and positive: more cafes go with more schools",
     "r": "$0.94$ is positive and close to $1$.",
     "rules": [
      [
       "Correlation coefficient",
       "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
       "$r = 0.94$"
      ]
     ],
     "y": "It measures how closely the points gather around one straight line."
    },
    {
     "w": "A city with more people needs more of both",
     "r": "Name another quantity that explains the link.",
     "rules": [
      [
       "Association and cause",
       "an association alone does not show that one quantity causes the other",
       "population can explain both"
      ]
     ],
     "y": "A third thing can push both quantities the same way, with no link between the two themselves."
    },
    {
     "k": "If one city opened $50$ cafes tomorrow, it would not gain a school because of them."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$h(x) = \\begin{cases} x - 1 & x < 4 \\\\ 2x & x \\ge 4 \\end{cases}$. Which values of $x$ give $h(x) = 8$?",
   "opts": [
    {
     "t": "$x = 4$ and $x = 9$",
     "fb": "$h(9) = 18$.",
     "ok": false,
     "y": "Kept a root that belongs to no piece."
    },
    {
     "t": "$x = 9$ only",
     "fb": "$9$ is not less than $4$.",
     "ok": false,
     "y": "Used a rule outside its interval."
    },
    {
     "t": "No value",
     "fb": "$x = 4$ lies in the second interval.",
     "ok": false,
     "y": "Left the boundary out."
    },
    {
     "t": "$x = 4$ only",
     "fb": "$2(4) = 8$ and $4 \\ge 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Solve each rule, then test the answer against its interval."
    },
    {
     "w": "$x - 1 = 8$ gives $9$, rejected; $2x = 8$ gives $4$, kept",
     "r": "Check each root.",
     "rules": [
      [
       "Piecewise function",
       "use the rule whose part of the domain contains the input",
       "the interval decides which root counts"
      ]
     ],
     "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
    },
    {
     "f": "[[plot -1 7 -3 13 | grid | fn x-1 ; -1 4 | open 4,3 | fn 2*x ; 4 6.4 | ha 8 | pt 4,8 nw (4, 8)]]",
     "c": "The dashed line $y = 8$ meets only the second piece."
    },
    {
     "k": "Substituting $4$ into the second rule gives $8$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "A printer charges $3$ baht a page for up to $20$ pages. For more than $20$ pages, every page costs $2$ baht. Which condition goes with the rule $C = 2n$?",
   "opts": [
    {
     "t": "$n \\geq 20$",
     "fb": "Exactly $20$ pages is still \"up to $20$\".",
     "ok": false,
     "y": "Put the end in the wrong piece."
    },
    {
     "t": "$n > 0$",
     "fb": "Then small orders would have two prices.",
     "ok": false,
     "y": "Did not split the domain."
    },
    {
     "t": "$n \\leq 20$",
     "fb": "Those pages cost $3$ baht each.",
     "ok": false,
     "y": "Swapped the two rules."
    },
    {
     "t": "$n > 20$",
     "fb": "The lower price is only for more than $20$ pages.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Read the words \"up to\" and \"more than\"."
    },
    {
     "w": "\"More than $20$\" means $n > 20$",
     "r": "$20$ is not included.",
     "rules": [
      [
       "Circles on a number line",
       "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
       "$>$ does not include $20$"
      ]
     ],
     "y": "A closed circle marks an end value that is itself a solution."
    },
    {
     "k": "For $n = 20$ the price is $3(20) = 60$ baht, from the first rule only."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-m10",
   "type": "mcq",
   "kind": "Term",
   "stem": "An arithmetic sequence has first term $20$ and common difference $-4$. The $6$th term is",
   "opts": [
    {
     "t": "$4$",
     "fb": "That is the $5$th term.",
     "ok": false,
     "y": "Gave the fifth term."
    },
    {
     "t": "$0$",
     "fb": "$20 + 5(-4) = 0$.",
     "ok": true
    },
    {
     "t": "$44$",
     "fb": "The difference is negative.",
     "ok": false,
     "y": "Used a positive difference."
    },
    {
     "t": "$-4$",
     "fb": "Only five differences are added to the first term.",
     "ok": false,
     "y": "Added six differences instead of five."
    }
   ],
   "sol": [
    {
     "p": "From the first term to the sixth there are five steps."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 2,-0.15 2,0.15 | name 2,-0.65 0 | seg 4,-0.15 4,0.15 | name 4,-0.65 4 | seg 6,-0.15 6,0.15 | name 6,-0.65 8 | seg 8,-0.15 8,0.15 | name 8,-0.65 12 | seg 10,-0.15 10,0.15 | name 10,-0.65 16 | seg 12,-0.15 12,0.15 | name 12,-0.65 20 | arr 12,0.75 10,0.75 | name 11,1.25 −4 | arr 10,0.75 8,0.75 | name 9,1.25 −4 | dash 10,0 10,0.75 | arr 8,0.75 6,0.75 | name 7,1.25 −4 | dash 8,0 8,0.75 | arr 6,0.75 4,0.75 | name 5,1.25 −4 | dash 6,0 6,0.75 | arr 4,0.75 2,0.75 | name 3,1.25 −4 | dash 4,0 4,0.75 | dot 12,0 | name 12,-1.4 a₁]]",
     "c": "The first term $a_1$ is already there, so the $6$th term is only $5$ jumps away."
    },
    {
     "w": "$a_6 = 20 + (6 - 1)(-4) = 0$",
     "r": "Add $d$ five times to $a_1$.",
     "rules": [
      [
       "Arithmetic sequence",
       "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
       "$a_1 = 20$, $d = -4$"
      ]
     ],
     "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
    },
    {
     "k": "Listing them: $20, 16, 12, 8, 4, 0$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Changing forms",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A line has the equation $y - 4 = -\\dfrac{3}{2}(x + 2)$. Write it in standard form with whole numbers.",
     "sol": [
      {
       "p": "Remove the bracket, clear the fraction, then put both variables on one side."
      },
      {
       "w": "$y - 4 = -\\dfrac32 x - 3$",
       "r": "Multiply both terms in the bracket by $-\\dfrac32$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-\\tfrac32 \\cdot x$ and $-\\tfrac32 \\cdot 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2y - 8 = -3x - 6$",
       "r": "Multiply every term by $2$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$3x + 2y = 2$",
       "r": "Add $3x$ and add $8$.",
       "m": "A1",
       "rules": [
        [
         "Standard form of a line",
         "$Ax + By = C$",
         "$A = 3$, $B = 2$, $C = 2$"
        ]
       ],
       "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
      },
      {
       "k": "The point $(-2, 4)$ from the first form fits: $3(-2) + 2(4) = 2$."
      }
     ],
     "ans": "$3x + 2y = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write down the slope and find the $y$-intercept.",
     "sol": [
      {
       "p": "The slope is easy to read in the first form. For the intercept, put $x = 0$ into standard form."
      },
      {
       "w": "The slope is $-\\dfrac32$",
       "r": "Read the number in front of the bracket.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = -\\tfrac32$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$2y = 2$, so the $y$-intercept is $1$",
       "r": "Put $x = 0$ into $3x + 2y = 2$.",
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
       "k": "From $(-2, 4)$, a run of $2$ changes $y$ by $-3$, which gives $(0, 1)$."
      }
     ],
     "ans": "Slope $-\\dfrac32$, $y$-intercept $1$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Is it a rectangle",
   "stem": "A shape has corners $A(0, 0)$, $B(4, 2)$, $C(3, 4)$ and $D(-1, 2)$.\n\n[[plot -3 6 -1 6 | grid | seg 0,0 4,2 cc | seg 4,2 3,4 cc | seg 3,4 -1,2 cc | seg -1,2 0,0 cc | pt 0,0 s A | pt 4,2 e B | pt 3,4 n C | pt -1,2 w D]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slopes of all four sides.",
     "sol": [
      {
       "p": "Find the rise over run for every side, going round the shape."
      },
      {
       "f": "[[plot -3 6 -1 6 | grid | poly 0,0 4,2 3,4 -1,2 | guide 0,0 4,0 | guide 4,0 4,2 | pt 0,0 sw A | pt 4,2 e B | pt 3,4 n C | pt -1,2 w D | tag 2,0 s 4 | tag 4,1 e 2]]",
       "c": "The slope of $AB$ is its rise over its run."
      },
      {
       "w": "$AB = \\dfrac12$, $DC = \\dfrac12$",
       "r": "Use the slope formula on one pair of opposite sides.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$AB$ rises $2$ over $4$, and so does $DC$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$BC = -2$, $AD = -2$",
       "r": "Do the same for the other pair.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$BC$ rises $2$ while moving $1$ left"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Each pair of opposite sides looks parallel in the figure."
      }
     ],
     "ans": "$\\dfrac12, -2, \\dfrac12, -2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Decide whether $ABCD$ is a rectangle. Explain.",
     "sol": [
      {
       "p": "A rectangle needs right angles, which show up as slopes that multiply to $-1$."
      },
      {
       "w": "Opposite sides are parallel, and $\\dfrac12 \\times (-2) = -1$",
       "r": "Compare the slopes of neighboring sides.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac12$ and $m_2 = -2$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "Yes, it is a rectangle",
       "r": "All its corners are right angles.",
       "m": "R1"
      },
      {
       "k": "Both diagonals run a length of $5$, as they must in a rectangle."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Saving table",
   "stem": "A table shows savings of $250$, $400$ and $550$ baht after $1$, $2$ and $3$ weeks.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the savings $S$ after $w$ weeks.",
     "sol": [
      {
       "p": "The weekly rise is the slope. One row of the table then gives the starting amount."
      },
      {
       "f": "[[plot 0 4 0 650 | step 1 100 | fn 150*x+100 | slope 1,250 2,400 | pt 1,250 nw (1, 250) | pt 2,400 nw (2, 400) | xl weeks | yl savings (baht)]]",
       "c": ""
      },
      {
       "w": "The savings rise $150$ each week, so $S = 150w$ plus a starting amount",
       "r": "Find the rate of change.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "equal weeks, equal rises"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$S = 150w + 100$",
       "r": "Use $250 = 150(1) + 100$.",
       "m": "A1"
      },
      {
       "k": "Week $2$ gives $400$ baht, matching the table."
      }
     ],
     "ans": "$S = 150w + 100$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much was there at the start, and after $10$ weeks?",
     "sol": [
      {
       "p": "The start is at zero weeks. Then put $10$ in for $w$."
      },
      {
       "w": "Start: $100$ baht",
       "r": "Put $w = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "where $w = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$150(10) + 100 = 1600$ baht",
       "r": "Put $w = 10$.",
       "m": "A1"
      },
      {
       "k": "Seven weeks after week $3$ add $1050$ to $550$."
      }
     ],
     "ans": "$100$ baht; $1600$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f5",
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
   "id": "b4-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Second-hand books",
   "stem": "The line $y = -8x + 180$ predicts the price of a second-hand book, in baht, from its age, $x$ years.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A book that is $5$ years old costs $152$ baht. Find its residual.",
     "sol": [
      {
       "p": "Find the price on the line for the same age. Then subtract it from the real price."
      },
      {
       "w": "$-8(5) + 180 = 140$",
       "r": "Find the predicted price.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 5$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$152 - 140 = 12$",
       "r": "Real price minus predicted price.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $152$, predicted value $140$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$140 + 12 = 152$ baht, which is the real price."
      }
     ],
     "ans": "$12$ baht"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is the point for this book above or below the line?",
     "sol": [
      {
       "p": "Look at the sign of the residual."
      },
      {
       "w": "Above, because the residual is positive",
       "r": "The real price is higher than the prediction.",
       "m": "R1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "positive for a point above the line"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$152$ is greater than $140$."
      }
     ],
     "ans": "Above the line"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Another book is $10$ years old, and its residual is $-15$. What does it cost?",
     "sol": [
      {
       "p": "Start from the prediction and add the residual."
      },
      {
       "w": "$-8(10) + 180 = 100$",
       "r": "Put $x = 10$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 10$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$100 + (-15) = 85$ baht",
       "r": "The real price is below the line.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "predicted value $100$, residual $-15$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "A negative residual means a point below the line, and $85$ is less than $100$."
      }
     ],
     "ans": "$85$ baht"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Music lessons",
   "stem": "In a group of $60$ children, those who take more music lessons tend to have higher math scores.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Is the correlation positive or negative?",
     "sol": [
      {
       "p": "Ask if the two quantities move the same way or opposite ways."
      },
      {
       "w": "Positive",
       "r": "When one goes up, the other tends to go up.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "$r > 0$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "On a scatter plot the points would rise from left to right."
      }
     ],
     "ans": "Positive"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give a reason why the music lessons may not be the cause of the higher scores.",
     "sol": [
      {
       "p": "Look for something that could lead to more lessons and also to higher scores."
      },
      {
       "w": "Another quantity can explain both",
       "r": "A correlation does not show which thing acts on which.",
       "m": "M1",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "the study shows a link only"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "w": "For example, some families have more money for both music lessons and math help",
       "r": "Name one and say how it affects both.",
       "m": "R1"
      },
      {
       "k": "Compare children from similar families. If the difference gets much smaller, then the family was the reason."
      }
     ],
     "ans": "For example, family income can affect both"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What could the researchers do to test if lessons are a cause?",
     "sol": [
      {
       "p": "Change only one thing, and keep the groups as similar as possible."
      },
      {
       "w": "Choose at random which children get lessons, then compare the scores",
       "r": "Random groups should be alike in everything else.",
       "m": "R1",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "an experiment can show a cause"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "With random groups, rich and poor families should be about equally common in each."
      }
     ],
     "ans": "Give lessons to a random half of the children and compare"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Reading a graph in pieces",
   "stem": "The graph of $f$ is shown.\n\n[[plot -6 7 -4 6 | seg -5,-3 -2,3 co | seg -2,1 2,1 cc | seg 2,1 6,5 cc | grid | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f(-5)$, $f(-2)$ and $f(4)$.",
     "sol": [
      {
       "p": "Go to each $x$-value and read the height of the filled point or line."
      },
      {
       "w": "$f(-5) = -3$",
       "r": "The left end is closed.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input on the $x$-axis, output on the $y$-axis"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$f(-2) = 1$",
       "r": "At $x = -2$ the circle at height $3$ is open.",
       "m": "A1"
      },
      {
       "w": "$f(4) = 3$",
       "r": "Read the last piece.",
       "m": "A1"
      },
      {
       "k": "The last piece goes up $1$ for each $1$ across, so from $(2, 1)$ it reaches $(4, 3)$."
      }
     ],
     "ans": "$f(-5) = -3$, $f(-2) = 1$, $f(4) = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find all the values of $x$ for which $f(x) = 5$, and all for which $f(x) = -1$.",
     "sol": [
      {
       "p": "Follow the horizontal lines $y = 5$ and $y = -1$ to the graph."
      },
      {
       "w": "$f(x) = 5$ at $x = 6$",
       "r": "The right end is closed.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "graph of $f$ and a horizontal line"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$f(x) = -1$ at $x = -4$",
       "r": "Only the first piece goes below the axis.",
       "m": "A1"
      },
      {
       "k": "The first piece has slope $\\dfrac{3 - (-3)}{3} = 2$, so one step after $(-5, -3)$ is $(-4, -1)$."
      }
     ],
     "ans": "$x = 6$; $x = -4$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write down all the values of $x$ for which $f(x) = 1$.",
     "sol": [
      {
       "p": "Two different pieces of the graph reach the height $1$."
      },
      {
       "w": "$-2 \\leq x \\leq 2$",
       "r": "The whole flat piece has the output $1$.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "graph of $f$ and the line $y = 1$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$x = -3$",
       "r": "The first piece also passes through height $1$.",
       "m": "A1"
      },
      {
       "k": "On the first piece, $(-3, 1)$ is two steps after $(-5, -3)$: $-3 + 2(2) = 1$."
      }
     ],
     "ans": "$x = -3$ and $-2 \\leq x \\leq 2$"
    }
   ],
   "marks": 7,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Write the rule",
   "stem": "The graph of $f$ is shown.\n\n[[plot -6 9 -3 5 | seg -4,-1 0,3 co | seg 0,1 4,-1 cc | seg 4,2 7,2 oc | pt -4,-1 sw (−4, −1) | tag 0,3 nw (0, 3) | pt 0,1 sw (0, 1) | pt 4,-1 se (4, −1) | tag 4,2 nw (4, 2) | pt 7,2 ne (7, 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f$ as a piecewise function.",
     "sol": [
      {
       "p": "Find each line from two of its points and note which end is filled."
      },
      {
       "f": "[[plot -6 9 -3 5 | seg -4,-1 0,3 co | seg 0,1 4,-1 cc | seg 4,2 7,2 oc | slope -4,-1 0,3 | slope 0,1 4,-1 | pt -4,-1 sw (−4, −1) | tag 0,3 nw (0, 3) | pt 0,1 sw (0, 1) | pt 4,-1 se (4, −1) | tag 4,2 nw (4, 2) | pt 7,2 ne (7, 2)]]",
       "c": ""
      },
      {
       "w": "$x + 3$ for $-4 \\le x < 0$",
       "r": "Slope $1$, meeting the axis at $3$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 1$, $b = 3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$1 - \\dfrac12x$ for $0 \\le x \\le 4$",
       "r": "The line falls $2$ over $4$.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(0, 1)$ and $(4, -1)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$2$ for $4 < x \\le 7$",
       "r": "Read the flat part.",
       "m": "A1",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "a constant height"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "At $x = 0$ only the second rule claims the point, so it is a function."
      }
     ],
     "ans": "$f(x) = x + 3$, $1 - \\dfrac12x$, $2$ on their intervals"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range.",
     "sol": [
      {
       "p": "Combine the heights each piece covers."
      },
      {
       "w": "The pieces give $[-1, 3)$, $[-1, 1]$ and $\\{2\\}$",
       "r": "List the heights.",
       "m": "M1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "heights from each piece"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$-1 \\le y < 3$",
       "r": "Combine them.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$3$ is never reached"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The flat height $2$ already sits inside the first interval."
      }
     ],
     "ans": "$-1 \\le y < 3$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A missing term",
   "stem": "An arithmetic sequence has $a_3 = 17$ and $a_7 = 41$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the common difference.",
     "sol": [
      {
       "p": "Count the steps between the two terms."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 17 | seg 3,-0.15 3,0.15 | seg 6,-0.15 6,0.15 | seg 9,-0.15 9,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 41 | arr 0,0.75 3,0.75 | name 1.5,1.25 +d | arr 3,0.75 6,0.75 | name 4.5,1.25 +d | dash 3,0 3,0.75 | arr 6,0.75 9,0.75 | name 7.5,1.25 +d | dash 6,0 6,0.75 | arr 9,0.75 12,0.75 | name 10.5,1.25 +d | dash 9,0 9,0.75 | dot 0,0 | dot 12,0]]",
       "c": "Let $d$ be the common difference. From the $3$rd term to the $7$th there are $4$ equal jumps."
      },
      {
       "w": "$41 - 17 = 4d$",
       "r": "There are four steps from the $3$rd term to the $7$th.",
       "m": "M1",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "$d$ is the common step"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "w": "$d = 6$",
       "r": "Divide by $4$.",
       "m": "A1"
      },
      {
       "k": "Going $17, 23, 29, 35, 41$ takes four steps."
      }
     ],
     "ans": "$d = 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the first term and a rule for $a_n$.",
     "sol": [
      {
       "p": "Go back from the third term to the first, then write the rule."
      },
      {
       "w": "$a_1 = 17 - 2(6) = 5$",
       "r": "Go back two steps from $a_3$.",
       "m": "M1"
      },
      {
       "w": "$a_n = 6n - 1$",
       "r": "Multiply out and collect $5 + 6(n - 1)$.",
       "m": "A1",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "$a_1 = 5$, $d = 6$"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "k": "The rule gives $17$ at $n = 3$ and $41$ at $n = 7$."
      }
     ],
     "ans": "$a_1 = 5$, $a_n = 6n - 1$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "Typing practice",
   "stem": "A student practices typing. The table shows the number of weeks of practice $x$ and the speed $y$ in words per minute.\n\n| $x$ ¦ $5$ ¦ $8$ ¦ $10$ ¦ $12$ ¦ $15$ ¦ $18$\n| $y$ ¦ $34$ ¦ $41$ ¦ $44$ ¦ $50$ ¦ $57$ ¦ $66$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the regression line of $y$ on $x$ and the value of $r$, to $3$ significant figures. Describe the relationship.",
     "sol": [
      {
       "p": "Use the lists and the linear regression command, then read all three values."
      },
      {
       "w": "$y = 2.44x + 21.0$",
       "r": "The calculator gives $2.4401\\ldots$ and $21.011\\ldots$.",
       "m": "A1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         "$a$ is the slope, $b$ the intercept"
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "$r = 0.997$",
       "r": "Read it from the same screen.",
       "m": "A1"
      },
      {
       "w": "Very strong, positive and linear",
       "r": "$r$ is close to $1$.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "$r = 0.997$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "Test the line at $x = 10$: $2.44(10) + 21.0 = 45.4$, close to $44$."
      }
     ],
     "ans": "$y = 2.44x + 21.0$, $r = 0.997$: very strong, positive and linear"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What does the slope mean?",
     "sol": [
      {
       "p": "Say what happens to the speed for one more week."
      },
      {
       "w": "Each extra week adds about $2.44$ words per minute",
       "r": "Use the units of both quantities.",
       "m": "A1",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$2.44$ words per minute for each week"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "k": "From week $5$ to week $18$ the speed went up $32$ in $13$ weeks, about $2.46$ each week."
      }
     ],
     "ans": "The speed goes up by about $2.44$ words per minute each week"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Predict the speed after $9$ weeks and after $60$ weeks. Which one is reliable? Explain.",
     "sol": [
      {
       "p": "Use the line from (a), then compare with the weeks in the table."
      },
      {
       "w": "$43.0$ and $167$ words per minute",
       "r": "$2.44(9) + 21.0$ and $2.44(60) + 21.0$.",
       "m": "A1"
      },
      {
       "w": "Only $9$ weeks is reliable, because it is between $5$ and $18$",
       "r": "Improvement slows down, so $167$ is not realistic.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "data range $5$ to $18$ weeks"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "$43.0$ is between the speeds for $8$ and $10$ weeks, $41$ and $44$."
      }
     ],
     "ans": "$43.0$ and $167$; only the first, because it is an interpolation"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the residual for $12$ weeks. Is the point above or below the line? Use your line from (a).",
     "sol": [
      {
       "p": "Actual minus predicted. The sign tells you above or below."
      },
      {
       "w": "$50 - (2.44(12) + 21.0) = 50 - 50.28 = -0.28$",
       "r": "Predict, then subtract.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $50$, predicted $50.28$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "The point is just below the line",
       "r": "The residual is negative.",
       "m": "A1"
      },
      {
       "f": "[[scatter 0 20 5 0 80 20 | dots 5,34 8,41 10,44 15,57 18,66 | open 12,50 | line 2.44,21.0 | xl Weeks | yl Words per minute]]",
       "c": "The open point is very close to the line."
      },
      {
       "k": "A residual of $-0.28$ is much smaller than the speeds, so the point looks as if it is on the line."
      }
     ],
     "ans": "$-0.28$; just below the line"
    }
   ],
   "marks": 8,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "b4-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Matchstick squares",
   "stem": "A row of squares is made from matches: $4$ for one square, $7$ for two, $10$ for three.\n\n[[geo auto 260 90 | poly 0,0 3,0 3,3 0,3 | poly 3,0 6,0 6,3 3,3 | poly 6,0 9,0 9,3 6,3]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the matches $m$ for $s$ squares.",
     "sol": [
      {
       "p": "The first square takes $4$ matches and every further one takes the same extra number."
      },
      {
       "w": "Each new square needs $3$ more",
       "r": "Find the common difference.",
       "m": "M1",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         "$a_1 = 4$, $d = 3$"
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "w": "$m = 3s + 1$",
       "r": "Use $4 = 3(1) + 1$.",
       "m": "A1"
      },
      {
       "k": "Three squares use $10$, as in the picture."
      }
     ],
     "ans": "$m = 3s + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many squares can be made with $100$ matches?",
     "sol": [
      {
       "p": "The number of matches is known and the number of squares is not."
      },
      {
       "w": "$3s + 1 = 100$",
       "r": "Set $m = 100$.",
       "m": "M1"
      },
      {
       "w": "$s = 33$",
       "r": "Solve the equation.",
       "m": "A1"
      },
      {
       "k": "Three times $33$ is $99$, plus the first match."
      }
     ],
     "ans": "$33$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many matches are left over if $150$ are used to make as many squares as possible?",
     "sol": [
      {
       "p": "Find the most whole squares, then count what is not used."
      },
      {
       "w": "$3s + 1 \\le 150$ gives $s \\le 49.\\overline6$",
       "r": "Solve the inequality.",
       "m": "M1",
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
       "w": "$49$ squares use $148$, leaving $2$",
       "r": "Use a whole number of squares.",
       "m": "A1"
      },
      {
       "k": "A fiftieth square would need $151$ matches."
      }
     ],
     "ans": "$2$"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    10
   ],
   "calc": true
  }
 ]
};
