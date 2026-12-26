window.UNITS=window.UNITS||{};
window.UNITS.f2={
 "id": "f2",
 "no": 2,
 "title": "Graphing and Writing Linear Equations",
 "pages": [
  {
   "n": 1,
   "title": "Graphing linear equations",
   "skills": "Graphing linear equations",
   "topic": "Graphing lines",
   "uses": [],
   "goal": "Draw and read the graph of a linear equation, including with fractions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f2-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point is on the graph of $y = 2x - 3$?",
     "opts": [
      {
       "t": "$(-1, -1)$",
       "fb": "$x = -1$ gives $y = -5$.",
       "ok": false,
       "y": "Lost track of the signs after substituting."
      },
      {
       "t": "$(4, 5)$",
       "fb": "$2(4) - 3 = 5$.",
       "ok": true
      },
      {
       "t": "$(5, 4)$",
       "fb": "The coordinates are reversed. $x = 5$ gives $y = 7$.",
       "ok": false,
       "y": "Read the pair as $(y, x)$."
      },
      {
       "t": "$(0, 3)$",
       "fb": "$x = 0$ gives $y = -3$.",
       "ok": false,
       "y": "Took the constant as positive."
      }
     ],
     "sol": [
      {
       "p": "A point is on a graph when its two coordinates make the equation true."
      },
      {
       "f": "[[plot -2 7 -5 8 | grid | line 2,-3 | pt 4,5 w (4, 5)]]",
       "c": ""
      },
      {
       "w": "$x = 4$: $y = 2(4) - 3 = 5$",
       "r": "Substitute the $x$-value and compare with the $y$-value."
      },
      {
       "k": "The other three pairs give a different $y$ from the one listed."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p1-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does the graph of $x = -2$ look like?",
     "opts": [
      {
       "t": "A single point $(-2, 0)$",
       "fb": "The equation allows any value of $y$.",
       "ok": false,
       "y": "Thought an equation in one letter names one point."
      },
      {
       "t": "A vertical line through $(-2, 0)$",
       "fb": "Every point on it has $x = -2$.",
       "ok": true
      },
      {
       "t": "A line through the origin with slope $-2$",
       "fb": "That is $y = -2x$.",
       "ok": false,
       "y": "Took a number in the equation to be a slope."
      },
      {
       "t": "A horizontal line through $(0, -2)$",
       "fb": "That is $y = -2$.",
       "ok": false,
       "y": "Swapped the roles of $x$ and $y$."
      }
     ],
     "sol": [
      {
       "p": "The equation fixes one coordinate and says nothing about the other. Ask which points are allowed."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | vl -2 | pt -2,0 nw (−2, 0)]]",
       "c": "Every point with x = −2 is on this vertical line."
      },
      {
       "w": "$x$ is always $-2$, $y$ can be any number",
       "r": "Read what the equation fixes."
      },
      {
       "k": "The points $(-2, 0)$, $(-2, 3)$ and $(-2, -5)$ all stack above one another."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To graph $y = -x + 4$, a student plots $(0, 4)$ and $(1, 5)$. What is wrong?",
     "opts": [
      {
       "t": "$(0, 4)$ should be $(0, -4)$",
       "fb": "$-0 + 4 = 4$.",
       "ok": false,
       "y": "Changed the sign of a point that was already right."
      },
      {
       "t": "Two points are not enough to draw a line",
       "fb": "Two correct points are enough.",
       "ok": false,
       "y": "Thought a straight line needs a third point to exist."
      },
      {
       "t": "At $x = 1$, $y$ should be $3$",
       "fb": "$-1 + 4 = 3$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-1 + 4$ is not $5$.",
       "ok": false,
       "y": "Did not test the second point."
      }
     ],
     "sol": [
      {
       "p": "Test each of the student's points in the equation."
      },
      {
       "f": "[[plot -2 6 -1 6 | grid | line -1,4 | pt 0,4 ne (0, 4) | pt 1,3 ne (1, 3)]]",
       "c": ""
      },
      {
       "w": "$y = -(1) + 4 = 3$",
       "r": "Substitute $x = 1$."
      },
      {
       "w": "The second point is $(1, 3)$",
       "r": "Plot the corrected point."
      },
      {
       "k": "The slope is $-1$, so one step right must go one down, from $4$ to $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Make a table",
     "stem": "For $y = 2x + 1$:",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $y$ when $x = -1$, $0$ and $2$.",
       "sol": [
        {
         "p": "Each value of $x$ goes into the equation and produces one value of $y$."
        },
        {
         "w": "$y = 2(-1) + 1 = -1$ and $y = 2(0) + 1 = 1$",
         "r": "Substitute each value of $x$.",
         "m": "M1"
        },
        {
         "w": "$y = 2(2) + 1 = 5$",
         "r": "Do the same for $x = 2$.",
         "m": "A1"
        },
        {
         "k": "Going from $x = 0$ to $x = 2$ adds $4$, two steps of $2$."
        }
       ],
       "ans": "$-1$, $1$ and $5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is the point $(3, 6)$ on the line? Explain.",
       "sol": [
        {
         "p": "Find the height of the line at $x = 3$ and compare it with the point."
        },
        {
         "w": "$2(3) + 1 = 7 \\ne 6$, so no",
         "r": "Substitute $x = 3$ and compare with $6$.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 6 -3 9 | grid | line 2,1 | dots -1,-1 0,1 2,5 | pt 3,6 se (3, 6)]]",
         "c": "(3, 6) is just below the line. The line passes through (3, 7)."
        },
        {
         "k": "The point sits $1$ unit below the line."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 3
    },
    {
     "id": "f2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read a graph",
     "stem": "The graph shows a line.\n\n[[plot -4 6 -4 8 | grid | 2,-2 | @ 0,-2 3,4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which equation matches the graph: $y = 2x - 2$, $y = x - 2$ or $y = -2x + 2$? Explain.",
       "sol": [
        {
         "p": "Take two clear points from the graph. The right equation must work for both of them."
        },
        {
         "w": "Points $(0, -2)$ and $(3, 4)$",
         "r": "Read two points from the graph.",
         "m": "M1"
        },
        {
         "w": "$y = 2x - 2$, because $2(3) - 2 = 4$ and $2(0) - 2 = -2$",
         "r": "Check both points in the equation.",
         "m": "A1"
        },
        {
         "k": "The other two choices give $1$ and $-4$ at $x = 3$, not $4$."
        }
       ],
       "ans": "$y = 2x - 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $x$ where the line crosses the $x$-axis.",
       "sol": [
        {
         "p": "Every point on the $x$-axis has height zero, so set $y$ to $0$."
        },
        {
         "w": "$0 = 2x - 2$",
         "r": "On the $x$-axis, $y = 0$.",
         "m": "M1"
        },
        {
         "w": "$x = 1$",
         "r": "Add $2$ to both sides, then divide by $2$.",
         "m": "A1"
        },
        {
         "k": "The graph crosses the axis halfway between $0$ and $2$."
        }
       ],
       "ans": "$x = 1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p1-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point is on the line $y = -\\dfrac{3}{4}x + 2$?",
     "opts": [
      {
       "t": "$(4, 1)$",
       "fb": "$-\\tfrac34(4) + 2 = -1$.",
       "ok": false,
       "y": "Lost the minus sign on the $y$-value."
      },
      {
       "t": "$(8, -4)$",
       "fb": "$-\\tfrac34(8) + 2 = -4$.",
       "ok": true
      },
      {
       "t": "$(2, 1)$",
       "fb": "$-\\tfrac34(2) + 2 = \\tfrac12$.",
       "ok": false,
       "y": "Picked a nearby point without substituting."
      },
      {
       "t": "$(-4, -1)$",
       "fb": "$-\\tfrac34(-4) + 2 = 5$.",
       "ok": false,
       "y": "Kept the slope term negative although $x$ is negative too."
      }
     ],
     "sol": [
      {
       "p": "A point is on the line only if its two numbers fit the equation, so substitute each $x$ and compare $y$."
      },
      {
       "f": "[[plot -3 10 -6 5 | grid | line -0.75,2 | pt 8,-4 ne (8, −4) | pt 0,2 ne (0, 2)]]",
       "c": "From (0, 2), go 8 right and 6 down."
      },
      {
       "w": "$y = -\\dfrac34(8) + 2 = -4$",
       "r": "Substitute $x = 8$.",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = 8$ and $y = -4$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "k": "From $(0, 2)$, a run of $8$ at slope $-\\tfrac34$ drops $6$, ending at $-4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction coefficients",
     "stem": "The line is $y = \\dfrac12 x - \\dfrac34$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $y$ when $x = -\\dfrac32$.",
       "sol": [
        {
         "p": "The value of $x$ is given, so put it in and work with the fractions."
        },
        {
         "w": "$y = \\dfrac12 \\times \\left(-\\dfrac32\\right) - \\dfrac34$",
         "r": "Substitute the value of $x$.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac32$",
         "r": "Add $-\\tfrac34$ and $-\\tfrac34$.",
         "m": "A1"
        },
        {
         "k": "The line meets the $y$-axis at $-\\tfrac34$ and is $\\tfrac34$ lower again here."
        }
       ],
       "ans": "$y = -\\dfrac32$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find where the line crosses each axis.",
       "sol": [
        {
         "p": "On each axis one coordinate is zero. Use that to find the other one."
        },
        {
         "w": "$x = 0$ gives $y = -\\dfrac34$",
         "r": "Set $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "first the $y$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$0 = \\dfrac12 x - \\dfrac34$",
         "r": "Set $y = 0$.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac32$",
         "r": "Add $\\tfrac34$, then multiply by $2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 4 -2 2.5 | line 0.5,-0.75 | pt 0,-0.75 se (0, −¾) | pt 1.5,0 nw (1½, 0)]]",
         "c": ""
        },
        {
         "k": "Going from the first point to the second rises $\\tfrac34$ over $\\tfrac32$, a slope of $\\tfrac12$."
        }
       ],
       "ans": "$(0, -\\tfrac34)$ and $(\\tfrac32, 0)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Slope of a line",
   "skills": "Slope of a line",
   "topic": "Graphing lines",
   "uses": [
    1
   ],
   "goal": "Find and use slope, including with fractions and unknown coordinates.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f2-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The slope of a line is",
     "opts": [
      {
       "t": "the change in $x$ divided by the change in $y$",
       "fb": "This is run over rise.",
       "ok": false,
       "y": "Turned the ratio upside down."
      },
      {
       "t": "the point where the line crosses the $y$-axis",
       "fb": "That is the $y$-intercept.",
       "ok": false,
       "y": "Described one point, not how steep the line is."
      },
      {
       "t": "the change in $y$ plus the change in $x$",
       "fb": "Slope is a ratio, not a sum.",
       "ok": false,
       "y": "Added the changes instead of comparing them."
      },
      {
       "t": "the change in $y$ divided by the change in $x$",
       "fb": "Rise over run.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Slope measures steepness: how far up for each step across."
      },
      {
       "f": "[[plot -1 7 -1 6 | grid | line 0.6,1 | slope 0,1 5,4 | tag 2.5,2.5 nw m = 0.6]]",
       "c": "Here the slope is 3 ÷ 5."
      },
      {
       "w": "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "r": "Let $m$ be the slope, the change in $y$ over the change in $x$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         ""
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "A flat line has no change on top, and its steepness is indeed zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $(2, 3)$ and $(6, 11)$ a student writes $m = \\dfrac{6 - 2}{11 - 3} = \\dfrac12$. What is wrong?",
     "opts": [
      {
       "t": "The fraction is upside down",
       "fb": "The change in $y$ goes on top: $\\dfrac{8}{4} = 2$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The change in $y$ is $8$, not $4$.",
       "ok": false,
       "y": "Computed the right numbers but put the run on top."
      },
      {
       "t": "Slope uses a sum, not a difference",
       "fb": "It uses differences.",
       "ok": false,
       "y": "Added coordinates, which is not how change is measured."
      },
      {
       "t": "The points must be swapped",
       "fb": "Either order works if it is used for both top and bottom.",
       "ok": false,
       "y": "Thought the order of the points decides the answer."
      }
     ],
     "sol": [
      {
       "p": "Work out how much each coordinate changes, then see where the student put them."
      },
      {
       "f": "[[plot 0 8 0 13 | line 2,-1 | slope 2,3 6,11 | pt 2,3 nw (2, 3) | pt 6,11 nw (6, 11)]]",
       "c": "The rise is 8 and the run is 4, so the slope is 2."
      },
      {
       "w": "$m = \\dfrac{11 - 3}{6 - 2} = 2$",
       "r": "Let $m$ be the slope, with the change in $y$ on top.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(2, 3)$ and $(6, 11)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "From $(2, 3)$, going $4$ right at slope $2$ rises $8$, reaching $11$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which line has slope $0$?",
     "opts": [
      {
       "t": "$y = x$",
       "fb": "Its slope is $1$.",
       "ok": false,
       "y": "Chose the line through the origin that rises one for one."
      },
      {
       "t": "$y = 4$",
       "fb": "It is horizontal, so $y$ never changes.",
       "ok": true
      },
      {
       "t": "$y = 4x$",
       "fb": "Its slope is $4$.",
       "ok": false,
       "y": "Took the $4$ as making the line flat."
      },
      {
       "t": "$x = 4$",
       "fb": "A vertical line has no slope (undefined).",
       "ok": false,
       "y": "Confused a vertical line with a horizontal one."
      }
     ],
     "sol": [
      {
       "p": "A slope of zero means no rise at all. Which line stays level?"
      },
      {
       "f": "[[plot -6 6 -2 7 | grid | line 0,4 | tag 3,4 n y = 4]]",
       "c": "A horizontal line does not rise, so its slope is 0."
      },
      {
       "w": "$y = 4$ has the same $y$ everywhere",
       "r": "The change in $y$ is $0$, so the slope is $0$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the top of the fraction is $0$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Two of its points, $(0, 4)$ and $(5, 4)$, are at the same height."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From two points",
     "stem": "Find the slope of the line through each pair of points.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(1, 2)$ and $(5, 14)$",
       "sol": [
        {
         "p": "Compare how far the second point is above the first with how far it is to the right."
        },
        {
         "f": "[[plot 0 7 0 16 | line 3,-1 | slope 1,2 5,14 | pt 1,2 w (1, 2) | pt 5,14 w (5, 14) | tag 4,11 w slope m]]",
         "c": ""
        },
        {
         "w": "$m = \\dfrac{14 - 2}{5 - 1}$",
         "r": "Let $m$ be the slope, change in $y$ over change in $x$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(1, 2)$ and $(5, 14)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$m = 3$",
         "r": "Divide $12$ by $4$.",
         "m": "A1"
        },
        {
         "k": "Four steps of $3$ from a height of $2$ reach $14$."
        }
       ],
       "ans": "$3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(-3, 5)$ and $(1, -3)$",
       "sol": [
        {
         "p": "The line may fall, so keep the signs and subtract in the same order twice."
        },
        {
         "f": "[[plot -5 3 -5 7 | grid | line -2,-1 | slope -3,5 1,-3 | pt -3,5 e (−3, 5) | pt 1,-3 e (1, −3)]]",
         "c": "The line falls 8 units over a run of 4."
        },
        {
         "w": "$m = \\dfrac{-3 - 5}{1 - (-3)}$",
         "r": "Let $m$ be the slope, and take the second point minus the first.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(-3, 5)$ and $(1, -3)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$m = \\dfrac{-8}{4} = -2$",
         "r": "Carry out the division.",
         "m": "A1"
        },
        {
         "k": "A negative result suits a line that drops from left to right."
        }
       ],
       "ans": "$-2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Slope from a graph",
     "stem": "[[plot -2 8 -2 8 | grid | 0.5,2 | @ 0,2 4,4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the slope of the line.",
       "sol": [
        {
         "p": "Choose two points where the line passes exactly through grid corners."
        },
        {
         "w": "Points $(0, 2)$ and $(4, 4)$",
         "r": "Read two points on grid corners.",
         "m": "M1"
        },
        {
         "f": "[[plot -2 8 -2 8 | grid | fn 0.5*x+2 | slope 0,2 4,4 | pt 0,2 nw (0, 2) | pt 4,4 nw (4, 4)]]",
         "c": "The rise is $2$ and the run is $4$."
        },
        {
         "w": "$\\dfrac{4 - 2}{4 - 0} = \\dfrac12$",
         "r": "Divide the rise by the run.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "rise $2$ over run $4$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "k": "The line climbs gently, one up for every two across."
        }
       ],
       "ans": "$\\dfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A ramp rises $2$ m over a run of $10$ m. A second ramp rises $1.5$ m over a run of $6$ m. Which is steeper?\n\n[[geo auto 340 120 | poly 0,0 10,0 10,2 | poly 14,0 20,0 20,1.5 | side 10,0 0,0 10 m | side 10,2 10,0 2 m | side 20,0 14,0 6 m | side 20,1.5 20,0 1.5 m]]",
       "sol": [
        {
         "p": "Steepness compares rise with run, so a shorter ramp can still be steeper."
        },
        {
         "w": "$\\dfrac{2}{10} = 0.2$ and $\\dfrac{1.5}{6} = 0.25$",
         "r": "Find each slope as rise over run.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$2$ over $10$, and $1.5$ over $6$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "The second ramp is steeper, because $0.25 > 0.2$",
         "r": "Compare the two slopes.",
         "m": "R1"
        },
        {
         "k": "Over a shared run of $30$ m they would rise $6$ m and $7.5$ m."
        }
       ],
       "ans": "The second ramp"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p2-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the slope of the line through $\\left(\\dfrac12, 1\\right)$ and $\\left(\\dfrac52, -2\\right)$?",
     "opts": [
      {
       "t": "$-\\dfrac32$",
       "fb": "$\\dfrac{-2 - 1}{2} = -\\dfrac32$.",
       "ok": true
      },
      {
       "t": "$-\\dfrac23$",
       "fb": "This is run over rise.",
       "ok": false,
       "y": "Divided the run by the rise."
      },
      {
       "t": "$-6$",
       "fb": "The run is $2$, not $\\tfrac12$.",
       "ok": false,
       "y": "Used $\\tfrac12$ as the run instead of $2$."
      },
      {
       "t": "$\\dfrac32$",
       "fb": "The change in $y$ is negative.",
       "ok": false,
       "y": "Lost the minus sign of the fall."
      }
     ],
     "sol": [
      {
       "p": "Slope is rise over run. Subtract the two points in the same order for both."
      },
      {
       "f": "[[plot -1 5 -4 3 | line -1.5,1.75 | slope 0.5,1 2.5,-2 | pt 0.5,1 w | pt 2.5,-2 e]]",
       "c": "The run is 2 and the line falls 3."
      },
      {
       "w": "Slope $= \\dfrac{-2 - 1}{\\frac52 - \\frac12} = -\\dfrac32$",
       "r": "Subtract in the same order, top and bottom.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "from $(\\tfrac12, 1)$ to $(\\tfrac52, -2)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "The graph falls from left to right, so a negative slope fits."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Collinear points",
     "stem": "The points $(-2, 7)$, $(1, k)$ and $(4, -5)$ are on one line.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "Two points are complete, so they give the slope. The same slope must reach the middle point."
        },
        {
         "w": "Slope $= \\dfrac{-5 - 7}{4 - (-2)} = -2$",
         "r": "Find the slope from the two known points.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "from $(-2, 7)$ to $(4, -5)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$\\dfrac{k - 7}{1 - (-2)} = -2$",
         "r": "The same slope joins $(-2, 7)$ and $(1, k)$.",
         "m": "M1"
        },
        {
         "w": "$k = 1$",
         "r": "Multiply by $3$ and add $7$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 7 -8 10 | line -2,3 | pt -2,7 e (−2, 7) | pt 1,1 e (1, k) | pt 4,-5 e (4, −5)]]",
         "c": ""
        },
        {
         "k": "From $(1, 1)$ to $(4, -5)$ the line drops $6$ over $3$, again slope $-2$."
        }
       ],
       "ans": "$k = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A line has slope $\\dfrac{2}{3}$. If $x$ increases by $7.5$, how much does $y$ change?",
       "sol": [
        {
         "p": "Slope is the change in $y$ for each $1$ unit of $x$, so scale it up."
        },
        {
         "w": "$\\Delta y = \\dfrac23 \\times 7.5$",
         "r": "Multiply the slope by the change in $x$, where $\\Delta$ means \"change in\".",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "rearranged to give the change in $y$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$\\Delta y = 5$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Dividing $5$ by $7.5$ gives back $\\tfrac23$."
        }
       ],
       "ans": "Increases by $5$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Slope-intercept form",
   "skills": "Graphing linear equations in slope-intercept form",
   "topic": "Graphing lines",
   "uses": [
    2
   ],
   "goal": "Read and graph $y = mx + b$, rearranging when needed.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f2-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In $y = mx + b$, what is $b$?",
     "opts": [
      {
       "t": "The $x$-intercept",
       "fb": "That is where $y = 0$.",
       "ok": false,
       "y": "Confused the two intercepts."
      },
      {
       "t": "The change in $y$",
       "fb": "The change in $y$ per step is $m$.",
       "ok": false,
       "y": "Described the slope instead of the constant."
      },
      {
       "t": "The $y$-intercept",
       "fb": "The value of $y$ when $x = 0$.",
       "ok": true
      },
      {
       "t": "The slope",
       "fb": "The slope is $m$.",
       "ok": false,
       "y": "Named the number that multiplies $x$."
      }
     ],
     "sol": [
      {
       "p": "Put $x = 0$ into the equation and see what is left."
      },
      {
       "w": "$x = 0$ gives $y = m(0) + b = b$",
       "r": "Substitute $x = 0$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$b$ is the constant term"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "In $y = 2x + 7$ the graph crosses the vertical axis at $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the slope and $y$-intercept of $y = -3x + 5$?",
     "opts": [
      {
       "t": "Slope $-3$, $y$-intercept $5$",
       "fb": "Read $m$ and $b$ from $y = mx + b$.",
       "ok": true
      },
      {
       "t": "Slope $-3$, $y$-intercept $-5$",
       "fb": "The sign of $5$ is positive.",
       "ok": false,
       "y": "Attached the minus sign to both numbers."
      },
      {
       "t": "Slope $5$, $y$-intercept $-3$",
       "fb": "The two numbers are swapped.",
       "ok": false,
       "y": "Swapped the slope with the intercept."
      },
      {
       "t": "Slope $3$, $y$-intercept $5$",
       "fb": "The minus sign belongs to the slope.",
       "ok": false,
       "y": "Dropped the sign in front of the $x$ term."
      }
     ],
     "sol": [
      {
       "p": "Match the equation with $y = mx + b$, keeping each number with its sign."
      },
      {
       "f": "[[plot -3 5 -4 8 | grid | line -3,5 | slope 0,5 2,-1 | pt 0,5 ne (0, 5)]]",
       "c": ""
      },
      {
       "w": "$m = -3$, $b = 5$",
       "r": "Compare the equation with the general form.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$-3$ multiplies $x$, and $5$ stands alone"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 1$ the value is $2$, which is $3$ below $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To graph $y = 2x - 4$ from the equation, what should you plot first?",
     "opts": [
      {
       "t": "The point $(0, 2)$",
       "fb": "$2$ is the slope.",
       "ok": false,
       "y": "Plotted the slope as if it were a height."
      },
      {
       "t": "The point $(-4, 0)$",
       "fb": "$-4$ is the $y$-intercept, not the $x$-intercept.",
       "ok": false,
       "y": "Placed the intercept on the wrong axis."
      },
      {
       "t": "The point $(2, 0)$ first, then use slope $-4$",
       "fb": "The slope is $2$, not $-4$.",
       "ok": false,
       "y": "Used the two numbers the wrong way round."
      },
      {
       "t": "The point $(0, -4)$",
       "fb": "The $y$-intercept is the easiest start, then use the slope.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start from the point that can be read straight off the equation."
      },
      {
       "f": "[[plot -3 6 -5 4 | grid | line 2,-4 | pt 0,-4 se (0, −4) | guide 0,-4 1,-4 | guide 1,-4 1,-2 | pt 1,-2 e (1, −2) | tag -1,-4 n b = −4]]",
       "c": "Start at (0, −4). The slope tells you to go 1 right and 2 up."
      },
      {
       "w": "$b = -4$, so plot $(0, -4)$",
       "r": "Let $b$ be the $y$-intercept, and start there.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2$, $b = -4$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "From there, go right $1$ and up $2$",
       "r": "Use the slope $2$."
      },
      {
       "k": "The second point $(1, -2)$ satisfies the equation."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the form",
     "stem": "For $y = 4x - 8$:",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the slope and the $y$-intercept.",
       "sol": [
        {
         "p": "The equation is already in slope-intercept form, so both values can be read off."
        },
        {
         "w": "Slope $4$",
         "r": "Read the number in front of $x$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 4$, $b = -8$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y$-intercept $-8$",
         "r": "Read the constant term with its sign.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ the equation gives $-8$, and at $x = 1$ it gives $-4$."
        }
       ],
       "ans": "slope $4$, $y$-intercept $-8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $x$-intercept.",
       "sol": [
        {
         "p": "The $x$-intercept is where the line has height zero."
        },
        {
         "w": "$0 = 4x - 8$",
         "r": "Set $y = 0$.",
         "m": "M1"
        },
        {
         "w": "$x = 2$",
         "r": "Add $8$ to both sides, then divide by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 5 -10 6 | line 4,-8 | pt 0,-8 se (0, −8) | pt 2,0 se (2, 0)]]",
         "c": ""
        },
        {
         "k": "The graph crosses the axis at $2$, where $4(2)$ cancels the $8$."
        }
       ],
       "ans": "$(2, 0)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Build the line",
     "stem": "A candle is $24$ cm tall. It burns down $3$ cm each hour.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for the height $h$ cm after $t$ hours.",
       "sol": [
        {
         "p": "The candle's starting height and burning rate are the two numbers a line needs."
        },
        {
         "w": "Start height $24$, rate $-3$",
         "r": "The starting value is the $y$-intercept and the rate of change is the slope.",
         "m": "M1"
        },
        {
         "w": "$h = -3t + 24$",
         "r": "Put them into the form of a line.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -3$, $b = 24$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "After $1$ hour the height is $21$ cm, which is $3$ cm shorter."
        }
       ],
       "ans": "$h = -3t + 24$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When is the candle $9$ cm tall?",
       "sol": [
        {
         "p": "The height is known this time and the hours are not. Solve for $t$."
        },
        {
         "w": "$9 = -3t + 24$",
         "r": "Substitute $h = 9$.",
         "m": "M1"
        },
        {
         "w": "$t = 5$ hours",
         "r": "Subtract $24$ from both sides, then divide by $-3$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 28 | fn 24-3*x ; 0 8 | ha 9 | pt 5,9 ne (5, 9) | xl time (hours) | yl height (cm)]]",
         "c": ""
        },
        {
         "k": "In $5$ hours it burns $15$ cm, leaving $9$ cm."
        }
       ],
       "ans": "$5$ hours"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p3-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says the slope of $3y = -2x + 9$ is $-2$. What is wrong?",
     "opts": [
      {
       "t": "The slope is $9$",
       "fb": "$9$ is part of the intercept.",
       "ok": false,
       "y": "Read the constant as the slope."
      },
      {
       "t": "The slope is $\\dfrac32$",
       "fb": "This is the wrong way round.",
       "ok": false,
       "y": "Turned the slope upside down and changed its sign."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$y$ must have coefficient $1$.",
       "ok": false,
       "y": "Read the number beside $x$ before $y$ was alone."
      },
      {
       "t": "Divide by $3$ first: the slope is $-\\dfrac23$",
       "fb": "The form is $y = mx + b$ with $y$ alone.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The slope can only be read once $y$ stands alone."
      },
      {
       "f": "[[plot -3 7 -3 6 | grid | fn -0.666667*x+3 | slope 0,3 3,1 | pt 0,3 ne (0, 3) | pt 3,1 ne (3, 1)]]",
       "c": "The line goes down $2$ for each $3$ across."
      },
      {
       "w": "$y = -\\dfrac23 x + 3$",
       "r": "Divide every term by $3$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $-\\tfrac23$ and intercept $3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 3$ this gives $y = 1$, and $3(1) = -6 + 9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Rearrange and graph",
     "stem": "For $4x - 3y = 12$:",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write it in slope-intercept form.",
       "sol": [
        {
         "p": "Move the $x$ term across, then divide so that $y$ has coefficient $1$."
        },
        {
         "w": "$-3y = -4x + 12$",
         "r": "Subtract $4x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac43 x - 4$",
         "r": "Divide every term by $-3$, which changes each sign.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $\\tfrac43$ and intercept $-4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The point $(3, 0)$ fits both forms."
        }
       ],
       "ans": "$y = \\dfrac43 x - 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the area of the triangle that the line makes with the axes.",
       "sol": [
        {
         "p": "The two axis crossings and the origin are the corners of a right triangle."
        },
        {
         "w": "Intercepts $(3, 0)$ and $(0, -4)$",
         "r": "Set $y = 0$, then $x = 0$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "used for both axes"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "f": "[[plot -3 6 -5 2.5 | grid | tri 0,0 3,0 0,-4 | line 1.3333,-4 | pt 3,0 nw (3, 0) | pt 0,-4 se (0, −4)]]",
         "c": "The line and the axes make a right triangle."
        },
        {
         "w": "$\\dfrac12 \\times 3 \\times 4$",
         "r": "Use lengths, which are positive.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "base $3$ and height $4$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$6$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The triangle is half of a $3$ by $4$ rectangle."
        }
       ],
       "ans": "$6$ square units"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Standard form and intercepts",
   "skills": "Graphing linear equations in standard form",
   "topic": "Graphing lines",
   "uses": [
    3
   ],
   "goal": "Use intercepts to graph lines written as $Ax + By = C$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f2-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the $x$-intercept of $2x + 3y = 12$?",
     "opts": [
      {
       "t": "$(12, 0)$",
       "fb": "Divide by the coefficient of $x$.",
       "ok": false,
       "y": "Kept the constant without dividing by anything."
      },
      {
       "t": "$(4, 0)$",
       "fb": "$12 \\div 2 = 6$, not $4$.",
       "ok": false,
       "y": "Used the coefficient of $y$ to find an $x$ value."
      },
      {
       "t": "$(0, 4)$",
       "fb": "This is the $y$-intercept.",
       "ok": false,
       "y": "Found where the line meets the other axis."
      },
      {
       "t": "$(6, 0)$",
       "fb": "Set $y = 0$: $2x = 12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "On the $x$-axis the value of $y$ is zero."
      },
      {
       "f": "[[plot -2 8 -2 6 | grid | seg -2,5.333 8,-1.333 | pt 6,0 ne (6, 0) | pt 0,4 ne (0, 4)]]",
       "c": "The x-intercept has y = 0. The point (0, 4) is the y-intercept."
      },
      {
       "w": "$2x + 3(0) = 12$",
       "r": "Set $y = 0$."
      },
      {
       "w": "$x = 6$",
       "r": "Divide both sides by $2$."
      },
      {
       "k": "The pair $(6, 0)$ gives $12 + 0 = 12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the $y$-intercept of $5x - 2y = 10$, what should you do?",
     "opts": [
      {
       "t": "Set $x = y$",
       "fb": "That finds where the line meets $y = x$.",
       "ok": false,
       "y": "Chose a condition that has nothing to do with either axis."
      },
      {
       "t": "Set $x = 0$",
       "fb": "The $y$-axis is where $x = 0$.",
       "ok": true
      },
      {
       "t": "Set $y = 0$",
       "fb": "That gives the $x$-intercept.",
       "ok": false,
       "y": "Set up the other intercept instead."
      },
      {
       "t": "Set $5x = 10$",
       "fb": "This gives the $x$-intercept.",
       "ok": false,
       "y": "Solved for the point on the horizontal axis."
      }
     ],
     "sol": [
      {
       "p": "Ask what every point on the $y$-axis has in common."
      },
      {
       "f": "[[plot -4 6 -7 3 | grid | line 2.5,-5 | pt 0,-5 e (0, −5)]]",
       "c": "Every point on the y-axis has x = 0."
      },
      {
       "w": "$-2y = 10$",
       "r": "Set $x = 0$."
      },
      {
       "w": "$y = -5$",
       "r": "Divide both sides by $-2$."
      },
      {
       "k": "The pair $(0, -5)$ gives $0 - 2(-5) = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student rewrites $3x + y = 6$ as $y = 3x + 6$. What is wrong?",
     "opts": [
      {
       "t": "The slope should be $-3$",
       "fb": "Subtracting $3x$ from both sides gives $-3x$.",
       "ok": true
      },
      {
       "t": "The constant should be $-6$",
       "fb": "$6$ keeps its sign.",
       "ok": false,
       "y": "Changed the sign of a term that did not move."
      },
      {
       "t": "The $x$ and $y$ should be swapped",
       "fb": "They stay where they are.",
       "ok": false,
       "y": "Swapped the letters, which changes the line."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Check $x = 1$: $y$ should be $3$, not $9$.",
       "ok": false,
       "y": "Kept the sign of a term that crossed over."
      }
     ],
     "sol": [
      {
       "p": "Solve for $y$ by moving the $x$ term, and watch its sign."
      },
      {
       "w": "$y = -3x + 6$",
       "r": "Subtract $3x$ from both sides."
      },
      {
       "k": "At $x = 1$, the original gives $y = 3$, as does the corrected line."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Intercepts",
     "stem": "For $4x + 2y = 8$:",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find both intercepts.",
       "sol": [
        {
         "p": "Each intercept is found by making the other letter zero."
        },
        {
         "w": "$y = 0$: $4x = 8$, so $x = 2$",
         "r": "Set $y = 0$ to find the $x$-intercept.",
         "m": "A1"
        },
        {
         "w": "$x = 0$: $2y = 8$, so $y = 4$",
         "r": "Set $x = 0$ to find the $y$-intercept.",
         "m": "A1"
        },
        {
         "k": "Both $(2, 0)$ and $(0, 4)$ give a left side of $8$."
        }
       ],
       "ans": "$(2, 0)$ and $(0, 4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation in slope-intercept form.",
       "sol": [
        {
         "p": "Get $y$ alone on one side. The other side then shows slope and intercept."
        },
        {
         "w": "$2y = -4x + 8$",
         "r": "Subtract $4x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = -2x + 4$",
         "r": "Divide every term by $2$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$, $b = 4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot -3 5 -3 6 | grid | line -2,4 | pt 2,0 ne (2, 0) | pt 0,4 ne (0, 4)]]",
         "c": ""
        },
        {
         "k": "The intercept $4$ agrees with part (a)."
        }
       ],
       "ans": "$y = -2x + 4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A budget line",
     "stem": "Pens cost $15$ baht and notebooks cost $45$ baht. Nina spends exactly $180$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation using $p$ pens and $n$ notebooks.",
       "sol": [
        {
         "p": "The money comes from two kinds of item. Add the cost of each to get the total spent."
        },
        {
         "w": "$15p + 45n = 180$",
         "r": "The pen cost plus the notebook cost is the total.",
         "m": "A1"
        },
        {
         "w": "Also $p + 3n = 12$",
         "r": "Divide every term by $15$ to simplify the equation.",
         "m": "A1"
        },
        {
         "k": "For $3$ pens and $3$ notebooks, $45 + 135 = 180$."
        }
       ],
       "ans": "$15p + 45n = 180$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find both intercepts and explain what each means.",
       "sol": [
        {
         "p": "An intercept is a purchase with none of one item."
        },
        {
         "w": "$n = 0$: $p = 12$",
         "r": "Set $n = 0$ in $p + 3n = 12$.",
         "m": "M1"
        },
        {
         "w": "$p = 0$: $n = 4$",
         "r": "Set $p = 0$.",
         "m": "A1"
        },
        {
         "w": "Nina can buy $12$ pens and no notebooks, or $4$ notebooks and no pens",
         "r": "Read each intercept as a purchase.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 14 0 5 | seg 0,4 12,0 | pt 12,0 ne (12, 0) | pt 0,4 ne (0, 4) | dots 3,3 6,2 9,1 | xl pens | yl notebooks]]",
         "c": "Whole numbers of pens and notebooks that cost exactly 180 baht are marked."
        },
        {
         "k": "Twelve pens at $15$ baht and four notebooks at $45$ baht each cost $180$ baht."
        }
       ],
       "ans": "$12$ pens only, or $4$ notebooks only"
      }
     ],
     "marks": 5
    },
    {
     "id": "f2-p4-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the $y$-intercept of $\\dfrac{x}{4} + \\dfrac{y}{6} = 1$?",
     "opts": [
      {
       "t": "$(0, 6)$",
       "fb": "When $x = 0$, $\\tfrac{y}{6} = 1$.",
       "ok": true
      },
      {
       "t": "$(6, 0)$",
       "fb": "This has $y = 0$.",
       "ok": false,
       "y": "Swapped the coordinates, which puts the point on the $x$-axis."
      },
      {
       "t": "$(0, 4)$",
       "fb": "$4$ belongs to the $x$-intercept.",
       "ok": false,
       "y": "Took the number under $x$."
      },
      {
       "t": "$(0, 1)$",
       "fb": "Multiply by $6$.",
       "ok": false,
       "y": "Stopped at $1$ without multiplying by $6$."
      }
     ],
     "sol": [
      {
       "p": "A $y$-intercept has $x = 0$, so the first fraction disappears."
      },
      {
       "f": "[[plot -2 8 -1 7 | grid | line -1.5,6 | pt 0,6 ne (0, 6) | pt 4,0 ne (4, 0)]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{y}{6} = 1$, so $y = 6$",
       "r": "Set $x = 0$.",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "At $(0, 6)$ the left side is $0 + 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Decimals and a parameter",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For $0.5x - 0.2y = 3$, find both intercepts.",
       "sol": [
        {
         "p": "Make one variable zero at a time and solve for the other."
        },
        {
         "w": "$y = 0$: $x = 6$",
         "r": "Divide $3$ by $0.5$.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "first the $x$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 0$: $-0.2y = 3$",
         "r": "Set $x = 0$.",
         "m": "M1"
        },
        {
         "w": "$y = -15$",
         "r": "Divide by $-0.2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 9 -18 3 | line 2.5,-15 | pt 6,0 nw (6, 0) | pt 0,-15 se (0, −15)]]",
         "c": ""
        },
        {
         "k": "Half of $6$ is $3$, and $-0.2$ times $-15$ is also $3$."
        }
       ],
       "ans": "$(6, 0)$ and $(0, -15)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The line $kx + 4y = 20$ has $x$-intercept $(8, 0)$. Find $k$.",
       "sol": [
        {
         "p": "A point on the line makes the equation true, so put it in and solve for $k$."
        },
        {
         "w": "$8k = 20$",
         "r": "Substitute $(8, 0)$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$x = 8$ and $y = 0$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$k = \\dfrac52$",
         "r": "Divide by $8$.",
         "m": "A1"
        },
        {
         "k": "With $k = 2.5$, the term $2.5 \\times 8$ is exactly $20$."
        }
       ],
       "ans": "$k = 2.5$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Writing equations in slope-intercept form",
   "skills": "Writing equations in slope-intercept form; solving real-life problems",
   "topic": "Writing lines",
   "uses": [
    3
   ],
   "goal": "Write equations of lines and use them in real situations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f2-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line has slope $2$ and $y$-intercept $-7$. Which is its equation?",
     "opts": [
      {
       "t": "$y = -7x + 2$",
       "fb": "The slope and intercept are swapped.",
       "ok": false,
       "y": "Exchanged the slope and the intercept."
      },
      {
       "t": "$y = 2x - 7$",
       "fb": "$m = 2$, $b = -7$.",
       "ok": true
      },
      {
       "t": "$y = 2x + 7$",
       "fb": "The intercept is negative.",
       "ok": false,
       "y": "Lost the sign of the intercept."
      },
      {
       "t": "$y = -2x - 7$",
       "fb": "The slope is positive.",
       "ok": false,
       "y": "Gave the slope a sign it does not have."
      }
     ],
     "sol": [
      {
       "p": "Each given number has its own place in $y = mx + b$."
      },
      {
       "f": "[[plot -3 7 -9 5 | grid | fn 2*x-7 | slope 0,-7 2,-3 | pt 0,-7 nw (0, −7) | pt 2,-3 nw (2, −3)]]",
       "c": "Start at $-7$ and go up $2$ for each $1$ across."
      },
      {
       "w": "$y = mx + b$ with $m = 2$, $b = -7$",
       "r": "Substitute the values.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2$, $b = -7$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 0$ this gives $-7$, the required intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write the line through $(0, 3)$ and $(2, 9)$, what should you find first?",
     "opts": [
      {
       "t": "The $x$-intercept",
       "fb": "It is not needed for this form.",
       "ok": false,
       "y": "Looked for a crossing that the form does not use."
      },
      {
       "t": "The distance between the points",
       "fb": "It does not give the slope.",
       "ok": false,
       "y": "Measured a length instead of a steepness."
      },
      {
       "t": "The slope",
       "fb": "Then use $(0, 3)$ for the intercept.",
       "ok": true
      },
      {
       "t": "The midpoint of the points",
       "fb": "It does not give the slope.",
       "ok": false,
       "y": "Found the middle, which says nothing about steepness."
      }
     ],
     "sol": [
      {
       "p": "A line in slope-intercept form needs two numbers. One point already gives one of them."
      },
      {
       "f": "[[plot -2 6 0 12 | line 3,3 | slope 0,3 2,9 | pt 0,3 nw (0, 3) | pt 2,9 nw (2, 9) | tag 1.2,6.6 nw m = 3]]",
       "c": ""
      },
      {
       "w": "$m = \\dfrac{9 - 3}{2 - 0} = 3$",
       "r": "Let $m$ be the slope.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(0, 3)$ and $(2, 9)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 3x + 3$",
       "r": "The point $(0, 3)$ gives the intercept.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 3$, $b = 3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 2$ the line gives $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line has slope $4$ and passes through $(1, 6)$. A student writes $y = 4x + 6$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$x = 1$ would give $y = 10$.",
       "ok": false,
       "y": "Did not test the point in the equation."
      },
      {
       "t": "The slope should be $-4$",
       "fb": "The slope is given as $4$.",
       "ok": false,
       "y": "Changed a slope that was given."
      },
      {
       "t": "The equation should be $y = 6x + 4$",
       "fb": "The slope is $4$.",
       "ok": false,
       "y": "Put the point's height where the slope belongs."
      },
      {
       "t": "$6$ is not the $y$-intercept",
       "fb": "The point $(1, 6)$ is not on the $y$-axis. $b = 2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The number added at the end is the height at $x = 0$. Is the given point there?"
      },
      {
       "f": "[[plot -2 5 -1 11 | line 4,2 | pt 1,6 nw (1, 6) | pt 0,2 se (0, 2)]]",
       "c": "The line passes through (1, 6), but it crosses the y-axis at (0, 2)."
      },
      {
       "w": "$6 = 4(1) + b$, so $b = 2$",
       "r": "Let $b$ be the $y$-intercept, and substitute the point.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 4$, through $(1, 6)$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "With $y = 4x + 2$, $x = 1$ gives $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From slope and intercept",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write the line with slope $-5$ and $y$-intercept $2$.",
       "sol": [
        {
         "p": "Both numbers are given, so place each where it belongs."
        },
        {
         "w": "$y = -5x + 2$",
         "r": "Put the values into $y = mx + b$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -5$, $b = 2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $x = 0$ the value is $2$, and at $x = 1$ it is $-3$."
        }
       ],
       "ans": "$y = -5x + 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the line through $(0, -1)$ and $(3, 8)$.",
       "sol": [
        {
         "p": "One of the points lies on the $y$-axis, so only the slope needs work."
        },
        {
         "f": "[[plot -2 5 -4 10 | line 3,-1 | slope 0,-1 3,8 | pt 0,-1 w (0, −1) | pt 3,8 nw (3, 8)]]",
         "c": ""
        },
        {
         "w": "$m = \\dfrac{8 - (-1)}{3 - 0} = 3$",
         "r": "Let $m$ be the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(0, -1)$ and $(3, 8)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y = 3x - 1$",
         "r": "The point $(0, -1)$ gives $b = -1$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 3$, $b = -1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The second point fits, since $3(3) - 1 = 8$."
        }
       ],
       "ans": "$y = 3x - 1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Neither point on the axis",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the line through $(2, 7)$ and $(5, 16)$ in slope-intercept form.",
       "sol": [
        {
         "p": "Neither point is on the $y$-axis. Find the slope first, then use a point to find the intercept."
        },
        {
         "f": "[[plot 0 8 0 20 | line 3,1 | slope 2,7 5,16 | pt 2,7 nw (2, 7) | pt 5,16 nw (5, 16) | tag 4,13 nw slope m | pt 0,1 e b]]",
         "c": ""
        },
        {
         "w": "$m = \\dfrac{16 - 7}{5 - 2} = 3$",
         "r": "Let $m$ be the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(2, 7)$ and $(5, 16)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$7 = 3(2) + b$, so $b = 1$",
         "r": "Let $b$ be the $y$-intercept, and substitute $(2, 7)$.",
         "m": "M1"
        },
        {
         "w": "$y = 3x + 1$",
         "r": "Write the equation.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 3$, $b = 1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The unused point agrees: $3(5) + 1 = 16$."
        }
       ],
       "ans": "$y = 3x + 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A plant is $11$ cm tall after $2$ weeks and $20$ cm after $5$ weeks. It grows at a constant rate. Write the height $h$ after $w$ weeks.\n\n[[plot 0 8 0 28 | dots 2,11 5,20 | xl weeks | yl height (cm)]]",
       "sol": [
        {
         "p": "Steady growth means a line. The two measurements are two points on it."
        },
        {
         "w": "$m = \\dfrac{20 - 11}{5 - 2} = 3$",
         "r": "Let $m$ be the growth per week.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(2, 11)$ and $(5, 20)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$h = 3w + 5$",
         "r": "Let $b$ be the starting height. Then $11 = 3(2) + b$ gives $b = 5$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 3$, $b = 5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot 0 8 0 28 | line 3,5 | pt 2,11 se (2, 11) | pt 5,20 se (5, 20) | tag 3,14 nw m = 3 | pt 0,5 se b = 5 | xl weeks | yl height (cm)]]",
         "c": "The line starts at 5 cm and rises 3 cm a week."
        },
        {
         "k": "At week $5$ the height is $15 + 5 = 20$ cm."
        }
       ],
       "ans": "$h = 3w + 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f2-p5-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which line passes through $(3, 1)$ and $(-1, 3)$?",
     "opts": [
      {
       "t": "$y = -\\dfrac12 x + \\dfrac52$",
       "fb": "Slope $-\\tfrac12$ and $b = \\tfrac52$.",
       "ok": true
      },
      {
       "t": "$y = -\\dfrac12 x + 1$",
       "fb": "$(3, 1)$ does not fit.",
       "ok": false,
       "y": "Found the slope but never used a point for the intercept."
      },
      {
       "t": "$y = -2x + 7$",
       "fb": "This is the wrong way round for the slope.",
       "ok": false,
       "y": "Divided the change in $x$ by the change in $y$."
      },
      {
       "t": "$y = \\dfrac12 x - \\dfrac12$",
       "fb": "The slope is negative.",
       "ok": false,
       "y": "Lost the negative sign of the slope."
      }
     ],
     "sol": [
      {
       "p": "Find the slope from the two points, then let one point fix the intercept."
      },
      {
       "f": "[[plot -4 7 -2 5 | grid | line -0.5,2.5 | pt 3,1 ne (3, 1) | pt -1,3 sw (−1, 3)]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{3 - 1}{-1 - 3} = -\\dfrac12$, intercept $= \\dfrac52$",
       "r": "Find the slope, then use $(3, 1)$ in $y = mx + b$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$1 = -\\tfrac32$ plus the intercept"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "The other point fits as well: a half plus five halves is $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p5-f3",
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
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Point-slope form",
   "skills": "Writing equations in point-slope form",
   "topic": "Writing lines",
   "uses": [
    5
   ],
   "goal": "Write a line from any point and a slope.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f2-p6-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which is the point-slope form of the line with slope $m$ through $(x_1, y_1)$?",
     "opts": [
      {
       "t": "$y = mx_1 + y_1$",
       "fb": "This gives one number, not a line.",
       "ok": false,
       "y": "Multiplied the slope by a coordinate, which leaves no variable."
      },
      {
       "t": "$x - x_1 = m(y - y_1)$",
       "fb": "$x$ and $y$ are swapped.",
       "ok": false,
       "y": "Put each letter on the wrong side."
      },
      {
       "t": "$y - y_1 = m(x - x_1)$",
       "fb": "This is point-slope form.",
       "ok": true
      },
      {
       "t": "$y + y_1 = m(x + x_1)$",
       "fb": "The signs are reversed.",
       "ok": false,
       "y": "Added the coordinates instead of subtracting them."
      }
     ],
     "sol": [
      {
       "p": "This form says that the slope from the known point to any other point stays the same."
      },
      {
       "w": "$\\dfrac{y - y_1}{x - x_1} = m$",
       "r": "Write the slope from the known point to a general point, then multiply across.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         ""
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "At $(x_1, y_1)$ both sides of the form are zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which line has slope $3$ and passes through $(-2, 5)$?",
     "opts": [
      {
       "t": "$y - 5 = 3(x - 2)$",
       "fb": "The $x$-coordinate is $-2$.",
       "ok": false,
       "y": "Subtracted $2$ although the coordinate is $-2$."
      },
      {
       "t": "$y - 5 = 3(x + 2)$",
       "fb": "$x - (-2) = x + 2$.",
       "ok": true
      },
      {
       "t": "$y - 2 = 3(x + 5)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Placed each coordinate with the wrong letter."
      },
      {
       "t": "$y + 5 = 3(x - 2)$",
       "fb": "Both signs are reversed.",
       "ok": false,
       "y": "Flipped the signs of both coordinates."
      }
     ],
     "sol": [
      {
       "p": "Substitute the point into the form, and be careful with its negative coordinate."
      },
      {
       "f": "[[plot -6 4 -2 12 | line 3,11 | slope -2,5 0,11 | pt -2,5 nw (−2, 5)]]",
       "c": ""
      },
      {
       "w": "$y - 5 = 3(x - (-2))$",
       "r": "Substitute $m = 3$ and $(-2, 5)$.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 3$, $x_1 = -2$, $y_1 = 5$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "Putting $x = -2$ makes the right side zero, so $y = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is one point on the line $y + 4 = -2(x - 1)$?",
     "opts": [
      {
       "t": "$(-4, 1)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Listed $y$ before $x$."
      },
      {
       "t": "$(1, 4)$",
       "fb": "$y + 4 = y - (-4)$.",
       "ok": false,
       "y": "Missed that $y + 4$ means $y - (-4)$."
      },
      {
       "t": "$(1, -4)$",
       "fb": "Read $(x_1, y_1)$ with the signs reversed.",
       "ok": true
      },
      {
       "t": "$(-1, 4)$",
       "fb": "Both signs are reversed wrongly.",
       "ok": false,
       "y": "Reversed both signs incorrectly."
      }
     ],
     "sol": [
      {
       "p": "The form subtracts the coordinates of a known point. Rewrite the plus as a subtraction."
      },
      {
       "f": "[[plot -3 5 -8 4 | grid | line -2,-2 | pt 1,-4 ne (1, −4)]]",
       "c": ""
      },
      {
       "w": "$y - (-4) = -2(x - 1)$",
       "r": "Compare with the general form.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$x_1 = 1$, $y_1 = -4$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "The point $(1, -4)$ makes each side vanish."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the form",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the line with slope $4$ through $(3, -1)$ in point-slope form.",
       "sol": [
        {
         "p": "A slope and a point are exactly what point-slope form asks for."
        },
        {
         "w": "$y - (-1) = 4(x - 3)$",
         "r": "Substitute $m = 4$ and the point.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = 4$, $x_1 = 3$, $y_1 = -1$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y + 1 = 4(x - 3)$",
         "r": "Write $-(-1)$ as $+1$.",
         "m": "A1"
        },
        {
         "k": "The point $(3, -1)$ makes both sides zero."
        }
       ],
       "ans": "$y + 1 = 4(x - 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Rewrite your equation in slope-intercept form.",
       "sol": [
        {
         "p": "Expand the bracket, then leave $y$ on its own."
        },
        {
         "w": "$y + 1 = 4x - 12$",
         "r": "Multiply out the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ multiplies $x$ and $-3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = 4x - 13$",
         "r": "Subtract $1$ from both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -14 6 | line 4,-13 | pt 3,-1 se (3, −1) | pt 0,-13 ne (0, −13)]]",
         "c": ""
        },
        {
         "k": "At $x = 3$ the new form still gives $-1$."
        }
       ],
       "ans": "$y = 4x - 13$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two points",
     "stem": "The line goes through $(-1, 8)$ and $(3, 0)$.\n\n[[plot -4 6 -2 10 | grid | pt -1,8 ne (−1, 8) | pt 3,0 ne (3, 0)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write it in point-slope form.",
       "sol": [
        {
         "p": "Point-slope form needs a slope, and the two points supply it."
        },
        {
         "f": "[[plot -4 6 -2 10 | grid | line -2,6 | slope -1,8 3,0 | pt -1,8 ne (−1, 8) | pt 3,0 ne (3, 0) | tag 1,4 ne slope m]]",
         "c": "The line falls 8 over a run of 4."
        },
        {
         "w": "$m = \\dfrac{0 - 8}{3 - (-1)} = -2$",
         "r": "Let $m$ be the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(-1, 8)$ and $(3, 0)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y - 0 = -2(x - 3)$",
         "r": "Use the point $(3, 0)$.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -2$, $x_1 = 3$, $y_1 = 0$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "n": "Using $(-1, 8)$ gives $y - 8 = -2(x + 1)$, which is the same line."
        },
        {
         "k": "The other point fits: $-2(-1 - 3) = 8$."
        }
       ],
       "ans": "$y = -2(x - 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find where the line crosses the $y$-axis.",
       "sol": [
        {
         "p": "On the $y$-axis the value of $x$ is zero."
        },
        {
         "w": "$y = -2(0 - 3)$",
         "r": "Set $x = 0$.",
         "m": "M1"
        },
        {
         "w": "$y = 6$, so $(0, 6)$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 6 -2 10 | grid | line -2,6 | pt -1,8 ne (−1, 8) | pt 3,0 ne (3, 0) | pt 0,6 ne (0, 6)]]",
         "c": ""
        },
        {
         "k": "From $(3, 0)$, three steps left at slope $-2$ rise $6$."
        }
       ],
       "ans": "$(0, 6)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p6-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is the line with slope $-\\dfrac35$ through $(10, -1)$?",
     "opts": [
      {
       "t": "$y + 1 = -\\dfrac35 (x + 10)$",
       "fb": "$x - 10$ is needed.",
       "ok": false,
       "y": "Changed the sign of the $x$-coordinate."
      },
      {
       "t": "$y - 1 = -\\dfrac35 (x - 10)$",
       "fb": "$y - (-1) = y + 1$.",
       "ok": false,
       "y": "Dropped the sign of the $y$-coordinate."
      },
      {
       "t": "$y - 10 = -\\dfrac35 (x + 1)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Put each coordinate in the place of the other."
      },
      {
       "t": "$y + 1 = -\\dfrac35 (x - 10)$",
       "fb": "Substitute the point with care for signs.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A slope and one point go straight into point-slope form, keeping each sign."
      },
      {
       "f": "[[plot -2 14 -6 6 | grid | line -0.6,5 | pt 10,-1 s (10, −1)]]",
       "c": ""
      },
      {
       "w": "$y - (-1) = -\\dfrac35 (x - 10)$",
       "r": "Use $y - y_1 = m(x - x_1)$.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$x_1 = 10$, $y_1 = -1$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "At $x = 10$ the right side is $0$, so $y = -1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p6-f3",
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
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Parallel and perpendicular lines",
   "skills": "Parallel and perpendicular lines",
   "topic": "Writing lines",
   "uses": [
    2,
    6
   ],
   "goal": "Use slopes to tell whether lines are parallel or perpendicular, and write such lines.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f2-p7-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Two lines are perpendicular when their slopes",
     "opts": [
      {
       "t": "multiply to $-1$",
       "fb": "One slope is the negative reciprocal of the other.",
       "ok": true
      },
      {
       "t": "multiply to $1$",
       "fb": "The product must be negative.",
       "ok": false,
       "y": "Kept the sign positive, which cannot give a quarter turn."
      },
      {
       "t": "add to $0$",
       "fb": "This is a reflection, not a right angle.",
       "ok": false,
       "y": "Opposite slopes mirror each other without making a right angle."
      },
      {
       "t": "are equal",
       "fb": "Equal slopes mean parallel lines.",
       "ok": false,
       "y": "That describes lines that never meet."
      }
     ],
     "sol": [
      {
       "p": "A right angle turns a rise into a run. Think of what that does to the fraction."
      },
      {
       "f": "[[plot -5 5 -4 4 | grid | fn 2*x | fn -0.5*x | tag 1.5,3 e slope 2 | tag -3.4,1.7 n slope −½]]",
       "c": "These lines meet at a right angle. Turning a line by $90^\\circ$ swaps rise and run and changes one sign."
      },
      {
       "w": "$m_1 m_2 = -1$",
       "r": "Let $m_1$ and $m_2$ be the two slopes.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         ""
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "Slopes $2$ and $-\\tfrac12$ multiply to $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which line is parallel to $y = 3x - 4$?",
     "opts": [
      {
       "t": "$y = 3x + 7$",
       "fb": "The slopes are equal.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac13 x - 4$",
       "fb": "This is the reciprocal.",
       "ok": false,
       "y": "Took the reciprocal, which changes the steepness."
      },
      {
       "t": "$y = -3x - 4$",
       "fb": "The slope has the opposite sign.",
       "ok": false,
       "y": "Changed the sign, which tilts the line the other way."
      },
      {
       "t": "$y = -\\dfrac13 x + 1$",
       "fb": "This is perpendicular.",
       "ok": false,
       "y": "That slope gives a right angle, not parallel lines."
      }
     ],
     "sol": [
      {
       "p": "Parallel lines are equally steep. Compare only the numbers in front of $x$."
      },
      {
       "f": "[[plot -6 6 -9 9 | line 3,-4 | dash 3,7 | tag -2.2,2.5 w y = 3x + 7 | tag 2,1 e y = 3x − 4]]",
       "c": "Equal slopes, so the lines never meet."
      },
      {
       "w": "Both slopes are $3$",
       "r": "Compare the slopes.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both are $3$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "The two lines stay $11$ units apart vertically at every $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says the line perpendicular to $y = 2x + 1$ has slope $\\dfrac12$. What is wrong?",
     "opts": [
      {
       "t": "The sign must change too: $-\\dfrac12$",
       "fb": "$2 \\times \\left(-\\tfrac12\\right) = -1$.",
       "ok": true
      },
      {
       "t": "The slope should be $-2$",
       "fb": "Take the reciprocal as well.",
       "ok": false,
       "y": "Changed the sign but forgot to flip the number."
      },
      {
       "t": "The slope stays $2$",
       "fb": "That is parallel.",
       "ok": false,
       "y": "Kept the slope, which gives parallel lines."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$2 \\times \\tfrac12 = 1$, not $-1$.",
       "ok": false,
       "y": "Flipped the fraction and left the sign alone."
      }
     ],
     "sol": [
      {
       "p": "Test the student's slope: what should a pair of perpendicular slopes multiply to?"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | line 2,1 | dash -0.5,1]]",
       "c": "The solid line has slope 2. The perpendicular dashed line falls, so its slope is −½."
      },
      {
       "w": "$2 \\times \\left(-\\dfrac12\\right) = -1$",
       "r": "Check the product with the sign changed.",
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
       "k": "The student's pair multiplies to $+1$, so both lines would rise."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Slopes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A line has slope $4$. Give the slope of a parallel and of a perpendicular line.",
       "sol": [
        {
         "p": "One slope is copied for the parallel line, and flipped and negated for the perpendicular one."
        },
        {
         "w": "Parallel: $4$",
         "r": "Parallel lines have equal slopes.",
         "m": "A1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$m = 4$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "Perpendicular: $-\\dfrac14$",
         "r": "Take the negative reciprocal.",
         "m": "A1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = 4$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "k": "Multiplying, $4 \\times \\left(-\\tfrac14\\right) = -1$."
        }
       ],
       "ans": "$4$ and $-\\dfrac14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Are $y = \\dfrac23 x + 1$ and $y = -\\dfrac32 x + 4$ perpendicular?",
       "sol": [
        {
         "p": "Multiply the two slopes and see whether the product is $-1$."
        },
        {
         "w": "$\\dfrac23 \\times \\left(-\\dfrac32\\right) = -1$",
         "r": "Multiply the slopes.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = 2/3$, $m_2 = -3/2$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "Yes",
         "r": "A product of $-1$ means perpendicular.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -3 6 | grid | line 0.6667,1 | dash -1.5,4]]",
         "c": ""
        },
        {
         "k": "One line rises and the other falls, as two crossing at right angles here must."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 4
    },
    {
     "id": "f2-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write a line",
     "stem": "[[plot -6 10 -5 7 | grid | line -2,8 | pt 2,-3 e (2, −3) | tag 1,6 e 2x + y = 8]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the line through $(2, -3)$ parallel to $2x + y = 8$.",
       "sol": [
        {
         "p": "To write a line you need a slope and a point. The point is given, so find the slope first."
        },
        {
         "w": "$y = -2x + 8$, so $m = -2$",
         "r": "Let $m$ be the slope. Subtract $2x$ from both sides, then read it.",
         "m": "",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$, $b = 8$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$m_2 = -2$",
         "r": "Use the same slope for the new line.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           ""
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$y - (-3) = -2(x - 2)$",
         "r": "Substitute the slope and the point.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -2$, $x_1 = 2$, $y_1 = -3$"
          ]
         ],
         "y": "It is the slope formula $m = \\dfrac{y - y_1}{x - x_1}$ with both sides multiplied by $(x - x_1)$."
        },
        {
         "w": "$y + 3 = -2x + 4$",
         "r": "Multiply out the bracket.",
         "m": "",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = -2x + 1$",
         "r": "Subtract $3$ from both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 10 -5 7 | grid | line -2,8 | dash -2,1 | pt 2,-3 e (2, −3) | tag 4,-5 e new line, m = −2]]",
         "c": ""
        },
        {
         "k": "At $x = 2$, $y = -2(2) + 1 = -3$, so the line passes through $(2, -3)$. Its slope is $-2$, as needed."
        },
        {
         "n": "$y_1$ is negative, so $y - (-3)$ becomes $y + 3$, not $y - 3$."
        }
       ],
       "ans": "$y = -2x + 1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the line through $(2, -3)$ perpendicular to $2x + y = 8$.",
       "sol": [
        {
         "p": "The point is the same as in part (a). Only the slope changes."
        },
        {
         "w": "$-2 \\times m_2 = -1$, so $m_2 = \\dfrac12$",
         "r": "Find the slope that multiplies with $-2$ to give $-1$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = -2$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{-2}{1}$ becomes $\\dfrac{1}{2}$."
        },
        {
         "w": "$y - (-3) = \\dfrac12 (x - 2)$",
         "r": "Substitute the slope and the point.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = 1/2$, $x_1 = 2$, $y_1 = -3$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y + 3 = \\dfrac12 x - 1$",
         "r": "Multiply out the bracket.",
         "m": "",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = \\dfrac12 x - 4$",
         "r": "Subtract $3$ from both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 10 -5 7 | grid | line -2,8 | dash 0.5,-4 | pt 2,-3 s (2, −3)]]",
         "c": ""
        },
        {
         "k": "At $x = 2$, $y = \\tfrac12(2) - 4 = -3$. The slopes multiply to $-2 \\times \\tfrac12 = -1$."
        }
       ],
       "ans": "$y = \\dfrac12 x - 4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "f2-p7-m4",
     "type": "mcq",
     "kind": "Parameter",
     "stem": "The lines $y = \\dfrac{2}{3}x + 1$ and $kx + 2y = 5$ are perpendicular. What is $k$?",
     "opts": [
      {
       "t": "$k = \\dfrac43$",
       "fb": "The product of the slopes must be $-1$.",
       "ok": false,
       "y": "Changed the sign without taking the reciprocal."
      },
      {
       "t": "$k = -\\dfrac43$",
       "fb": "That makes the lines parallel.",
       "ok": false,
       "y": "Matched the slopes, which gives parallel lines."
      },
      {
       "t": "$k = 3$",
       "fb": "The second slope is $-\\tfrac{k}{2} = -\\tfrac32$.",
       "ok": true
      },
      {
       "t": "$k = -3$",
       "fb": "Then the second slope is $\\tfrac32$.",
       "ok": false,
       "y": "Took the reciprocal without changing the sign."
      }
     ],
     "sol": [
      {
       "p": "Perpendicular slopes multiply to $-1$. Find the second slope in terms of $k$."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | line 0.6667,1 | dash -1.5,2.5]]",
       "c": "With k = 3 the dashed line meets y = ⅔x + 1 at a right angle."
      },
      {
       "w": "Slopes $\\dfrac23$ and $-\\dfrac{k}{2}$",
       "r": "Rearrange the second line for $y$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "the second line is $y = -\\tfrac{k}{2}x + \\tfrac52$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$-\\dfrac{k}{2} = -\\dfrac32$, so $k = 3$",
       "r": "Set the slope equal to the negative reciprocal.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac23$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "The product of $\\tfrac23$ and $-\\tfrac32$ is $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f2-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rectangle",
     "stem": "Three corners of a shape are $A(0, 0)$, $B(4, 2)$ and $C(2, 6)$.\n\n[[plot -4 8 -1.5 7.5 | grid | seg 0,0 4,2 | seg 4,2 2,6 | pt 0,0 se A(0, 0) | pt 4,2 e B(4, 2) | pt 2,6 n C(2, 6)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $AB$ and $BC$ are perpendicular.",
       "sol": [
        {
         "p": "Find the two slopes, then test their product."
        },
        {
         "w": "Slope $AB = \\dfrac{2}{4} = \\dfrac12$",
         "r": "Use the change in $y$ over the change in $x$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$A(0, 0)$ to $B(4, 2)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Slope $BC = \\dfrac{6 - 2}{2 - 4} = -2$",
         "r": "Find the second slope.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 \\times (-2) = -1$, so perpendicular",
         "r": "Multiply the slopes and compare with $-1$.",
         "m": "R1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "the slopes are $\\tfrac12$ and $-2$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "k": "Side $AB$ rises gently and side $BC$ falls steeply, meeting square at $B$."
        }
       ],
       "ans": "Shown: the product of the slopes is $-1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the fourth corner $D$ so that $ABCD$ is a rectangle.",
       "sol": [
        {
         "p": "In a rectangle, side $CD$ copies side $BA$: same length, same direction."
        },
        {
         "f": "[[plot -4 8 -1.5 7.5 | grid | poly 0,0 4,2 2,6 -2,4 | pt 0,0 se A | pt 4,2 e B | pt 2,6 n C | pt -2,4 w D]]",
         "c": ""
        },
        {
         "w": "$\\vec{BA}$: from $B$ to $A$ is left $4$, down $2$",
         "r": "Opposite sides match in length and direction.",
         "m": "M1"
        },
        {
         "w": "Move the same way from $C$: $D = (2 - 4, 6 - 2)$",
         "r": "Apply the step to $C$.",
         "m": "M1"
        },
        {
         "w": "$D = (-2, 4)$",
         "r": "Work out the coordinates.",
         "m": "A1"
        },
        {
         "k": "Both diagonals, $AC$ and $BD$, have midpoint $(1, 3)$."
        }
       ],
       "ans": "$(-2, 4)$"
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
   "id": "f2-a-s-m1",
   "type": "mcq",
   "kind": "Point on a line",
   "stem": "Which point is on the line $y = -2x + 5$?",
   "opts": [
    {
     "t": "$(-1, 3)$",
     "fb": "When $x = -1$, $y = 7$.",
     "ok": false,
     "y": "Lost the double negative when substituting."
    },
    {
     "t": "$(5, 0)$",
     "fb": "When $x = 5$, $y = -5$.",
     "ok": false,
     "y": "Read an intercept that belongs to another line."
    },
    {
     "t": "$(4, -3)$",
     "fb": "$-2(4) + 5 = -3$.",
     "ok": true
    },
    {
     "t": "$(3, 1)$",
     "fb": "When $x = 3$, $y = -1$.",
     "ok": false,
     "y": "Found the height at $x = 3$ and did not get $1$."
    }
   ],
   "sol": [
    {
     "p": "Test a point by putting its $x$ value into the equation and comparing the result with its $y$ value."
    },
    {
     "f": "[[plot -3 7 -6 8 | grid | line -2,5 | pt 0,5 ne (0, 5) | pt 4,-3 ne (4, −3)]]",
     "c": "A point is on the line only if its coordinates fit the equation."
    },
    {
     "w": "$-2(4) + 5 = -3$",
     "r": "Substitute $x = 4$."
    },
    {
     "k": "The other three points miss by $2$ or more."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-m2",
   "type": "mcq",
   "kind": "Slope from points",
   "stem": "What is the slope of the line through $(-2, 5)$ and $(4, -7)$?",
   "opts": [
    {
     "t": "$-\\dfrac12$",
     "fb": "The change in $y$ goes on top.",
     "ok": false,
     "y": "Put the change in $x$ on top."
    },
    {
     "t": "$-1$",
     "fb": "$4 - (-2) = 6$, and $-7 - 5 = -12$.",
     "ok": false,
     "y": "Slipped in one of the two subtractions."
    },
    {
     "t": "$-2$",
     "fb": "$\\dfrac{-12}{6} = -2$.",
     "ok": true
    },
    {
     "t": "$2$",
     "fb": "The line goes down, so the slope is negative.",
     "ok": false,
     "y": "Gave a rising slope to a falling line."
    }
   ],
   "sol": [
    {
     "p": "Slope is the change in $y$ over the change in $x$, keeping the same order of points."
    },
    {
     "f": "[[plot -6 9 -9 7 | grid | fn -2*x+1 | slope -2,5 4,-7 | pt -2,5 ne (−2, 5) | pt 4,-7 ne (4, −7)]]",
     "c": "The line goes down $12$ while it goes across $6$."
    },
    {
     "w": "$m = \\dfrac{-7 - 5}{4 - (-2)} = -2$",
     "r": "Let $m$ be the slope, and substitute both points.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "the points $(-2, 5)$ and $(4, -7)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "k": "From $(-2, 5)$, six steps at $-2$ reach $5 - 12 = -7$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-m3",
   "type": "mcq",
   "kind": "Read the equation",
   "stem": "For the line $y = 5 - 3x$, the slope and $y$-intercept are",
   "opts": [
    {
     "t": "slope $5$, $y$-intercept $-3$",
     "fb": "The two are the wrong way round.",
     "ok": false,
     "y": "Read the two numbers the wrong way round."
    },
    {
     "t": "slope $3$, $y$-intercept $5$",
     "fb": "The minus sign belongs to the slope.",
     "ok": false,
     "y": "Dropped the sign of the slope."
    },
    {
     "t": "slope $-3$, $y$-intercept $5$",
     "fb": "The number with $x$ is the slope.",
     "ok": true
    },
    {
     "t": "slope $-3$, $y$-intercept $-5$",
     "fb": "The constant is $+5$.",
     "ok": false,
     "y": "Gave the intercept a sign it does not have."
    }
   ],
   "sol": [
    {
     "p": "The terms are written in the opposite order from usual. Rearrange before reading."
    },
    {
     "f": "[[plot -3 5 -5 7 | grid | fn -3*x+5 | slope 0,5 3,-4 | pt 0,5 ne (0, 5) | pt 3,-4 ne (3, −4)]]",
     "c": "The line starts at $5$. It goes down $9$ over a run of $3$."
    },
    {
     "w": "$y = -3x + 5$",
     "r": "Write the $x$ term first.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = -3$, $b = 5$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "At $x = 0$ the line is at $5$, and at $x = 1$ it is at $2$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-m4",
   "type": "mcq",
   "kind": "Intercept",
   "stem": "What is the $x$-intercept of $4x - 5y = 20$?",
   "opts": [
    {
     "t": "$20$",
     "fb": "Divide by $4$ as well.",
     "ok": false,
     "y": "Divided by nothing and copied the constant."
    },
    {
     "t": "$4$",
     "fb": "Divide $20$ by the number with $x$.",
     "ok": false,
     "y": "Gave the right side without dividing."
    },
    {
     "t": "$5$",
     "fb": "Put $y = 0$, then $4x = 20$.",
     "ok": true
    },
    {
     "t": "$-4$",
     "fb": "That is the $y$-intercept.",
     "ok": false,
     "y": "Used the other axis."
    }
   ],
   "sol": [
    {
     "p": "The $x$-intercept has $y = 0$, which removes the $y$ term."
    },
    {
     "f": "[[plot -2 7 -6 3 | grid | fn 0.8*x-4 | pt 5,0 nw x-intercept | pt 0,-4 e (0, −4)]]",
     "c": "At the $x$-intercept, $y = 0$."
    },
    {
     "w": "$4x - 5(0) = 20$, so $x = 5$",
     "r": "Put $y = 0$ and solve."
    },
    {
     "k": "The point $(5, 0)$ gives $20 - 0 = 20$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-m5",
   "type": "mcq",
   "kind": "From slope and intercept",
   "stem": "Which line has slope $-4$ and passes through $(0, 7)$?",
   "opts": [
    {
     "t": "$y = 7x - 4$",
     "fb": "This has slope $7$.",
     "ok": false,
     "y": "Swapped the slope with the intercept."
    },
    {
     "t": "$y = -4x + 7$",
     "fb": "$m = -4$ and $b = 7$.",
     "ok": true
    },
    {
     "t": "$y = 4x + 7$",
     "fb": "This has slope $+4$.",
     "ok": false,
     "y": "Changed the sign of the slope."
    },
    {
     "t": "$y = -4x - 7$",
     "fb": "This passes through $(0, -7)$.",
     "ok": false,
     "y": "Took the intercept to be negative."
    }
   ],
   "sol": [
    {
     "p": "The point $(0, 7)$ sits on the $y$-axis, so it gives $b$ directly."
    },
    {
     "w": "$y = -4x + 7$",
     "r": "Put the slope and intercept into place.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = -4$, $b = 7$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "At $x = 0$ this gives $7$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-m6",
   "type": "mcq",
   "kind": "Point-slope",
   "stem": "Which is point-slope form for the line through $(-2, 5)$ with slope $3$?",
   "opts": [
    {
     "t": "$y - 5 = 3(x - 2)$",
     "fb": "The point has $x = -2$.",
     "ok": false,
     "y": "Subtracted the $x$ coordinate without its sign."
    },
    {
     "t": "$y - 5 = 3(x + 2)$",
     "fb": "$x - (-2) = x + 2$.",
     "ok": true
    },
    {
     "t": "$y + 5 = 3(x - 2)$",
     "fb": "Both signs are wrong.",
     "ok": false,
     "y": "Changed both signs."
    },
    {
     "t": "$y + 2 = 3(x - 5)$",
     "fb": "The coordinates have been swapped.",
     "ok": false,
     "y": "Put each coordinate with the wrong letter."
    }
   ],
   "sol": [
    {
     "p": "Place each coordinate with its own letter, then watch the negative one."
    },
    {
     "f": "[[plot -6 3 -2 12 | grid | fn 3*x+11 | slope -2,5 -1,8 | pt -2,5 nw (−2, 5) | pt -1,8 nw (−1, 8)]]",
     "c": "Start at the known point and climb with slope $3$."
    },
    {
     "w": "$y - 5 = 3(x - (-2))$",
     "r": "Substitute the point and the slope.",
     "rules": [
      [
       "Point-slope form",
       "$y - y_1 = m(x - x_1)$",
       "$m = 3$, $x_1 = -2$, $y_1 = 5$"
      ]
     ],
     "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
    },
    {
     "k": "At $x = -2$ the right side is $0$, so $y = 5$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-m7",
   "type": "mcq",
   "kind": "Parallel",
   "stem": "Which line is parallel to $y = 4x - 1$?",
   "opts": [
    {
     "t": "$4x + y = 6$",
     "fb": "Its slope is $-4$.",
     "ok": false,
     "y": "Chose a line that falls instead of rising."
    },
    {
     "t": "$4x - y = 6$",
     "fb": "It is $y = 4x - 6$, with slope $4$.",
     "ok": true
    },
    {
     "t": "$x - 4y = 1$",
     "fb": "Its slope is $\\dfrac14$.",
     "ok": false,
     "y": "Took the reciprocal of the slope."
    },
    {
     "t": "$y = -\\dfrac14 x - 1$",
     "fb": "That line is perpendicular.",
     "ok": false,
     "y": "That line meets the given one at a right angle."
    }
   ],
   "sol": [
    {
     "p": "Rearrange each choice into $y = mx + b$ and look for the slope $4$."
    },
    {
     "f": "[[plot -3 5 -9 7 | grid | fn 4*x-1 | fd 4*x-6]]",
     "c": "The dashed line has the same steepness and a different intercept."
    },
    {
     "w": "$4x - y = 6$ gives $y = 4x - 6$",
     "r": "Rearrange and compare the slopes.",
     "rules": [
      [
       "Parallel lines",
       "$m_2 = m_1$",
       "both slopes are $4$"
      ]
     ],
     "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
    },
    {
     "k": "The two lines cross the $y$-axis at $-1$ and $-6$, so they are different lines."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Draw a line",
   "stem": "The equation of a line is $y = 2x - 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Copy and complete the table, then draw the line.\n\n| $x$ ¦ $-1$ ¦ $0$ ¦ $3$ |\n| $y$ ¦ ¦ ¦ |",
     "sol": [
      {
       "p": "Each $x$ in the table gives one point, and the points fix the line."
      },
      {
       "w": "$y = -5, -3, 3$",
       "r": "Substitute $x = -1$, $0$ and $3$.",
       "m": "M1"
      },
      {
       "w": "[[plot -4 6 -7 6 | grid | line 2,-3 | @ -1,-5 0,-3 3,3]]",
       "r": "Plot the three points and join them with a straight line.",
       "m": "A1"
      },
      {
       "k": "From $x = 0$ to $3$ the value climbs $6$, which is $2$ per step."
      }
     ],
     "ans": "$y = -5, -3, 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Does the point $(5, 8)$ lie on the line? Explain.",
     "sol": [
      {
       "p": "Find the height of the line at $x = 5$ and compare it with $8$."
      },
      {
       "w": "$2(5) - 3 = 7$",
       "r": "Substitute $x = 5$.",
       "m": "M1"
      },
      {
       "w": "No",
       "r": "The line has $y = 7$ when $x = 5$, not $8$.",
       "m": "R1"
      },
      {
       "k": "The point lies $1$ unit above the line."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Fraction coordinates",
   "stem": "A line passes through $\\left(-\\dfrac32, 1\\right)$ and $\\left(\\dfrac12, -2\\right)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its slope.",
     "sol": [
      {
       "p": "Slope is the change in $y$ divided by the change in $x$. Watch the two negatives."
      },
      {
       "f": "[[plot -4 4 -4 5 | grid | fn -1.5*x-1.25 | slope -1.5,1 0.5,-2 | pt -1.5,1 sw (−3/2, 1) | pt 0.5,-2 ne (1/2, −2)]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{-2 - 1}{\\dfrac12 - \\left(-\\dfrac32\\right)}$",
       "r": "Substitute both points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "from $(-\\tfrac32, 1)$ to $(\\tfrac12, -2)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope $= -\\dfrac32$",
       "r": "The top is $-3$ and the bottom is $2$.",
       "m": "A1"
      },
      {
       "k": "The line goes down $3$ while going right $2$."
      }
     ],
     "ans": "$-\\dfrac32$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The point $(k, -5)$ is also on the line. Find $k$.",
     "sol": [
      {
       "p": "The new point is on the same line, so it gives the same slope."
      },
      {
       "w": "$\\dfrac{-5 - (-2)}{k - \\dfrac12} = -\\dfrac32$",
       "r": "Use the slope from $\\left(\\dfrac12, -2\\right)$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "from $(\\tfrac12, -2)$ to $(k, -5)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$k = \\dfrac52$",
       "r": "$-3 = -\\dfrac32 \\left(k - \\dfrac12\\right)$ gives $k - \\dfrac12 = 2$.",
       "m": "A1"
      },
      {
       "k": "Another step of $2$ right and $3$ down lands on $(2.5, -5)$."
      }
     ],
     "ans": "$k = \\dfrac52$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Slope and intercepts",
   "stem": "A line has equation $y = -2x + 6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its slope and its $y$-intercept.",
     "sol": [
      {
       "p": "The equation is in slope-intercept form, so both numbers can be read off."
      },
      {
       "w": "Slope $-2$",
       "r": "Read the number with $x$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -2$, $b = 6$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y$-intercept $6$",
       "r": "Read the constant term.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the value is $4$, which is $2$ less than at $x = 0$."
      }
     ],
     "ans": "slope $-2$, $y$-intercept $6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $x$-intercept and sketch the line.",
     "sol": [
      {
       "p": "On the $x$-axis the height is zero. Solve for $x$, then join the two intercepts."
      },
      {
       "w": "$0 = -2x + 6$, so $x = 3$",
       "r": "Put $y = 0$ and solve.",
       "m": "M1"
      },
      {
       "w": "[[plot -2 6 -3 8 | grid | line -2,6 | @ 0,6 3,0]]",
       "r": "Join the two intercepts.",
       "m": "A1"
      },
      {
       "k": "From $(0, 6)$, three steps at $-2$ come down to zero."
      }
     ],
     "ans": "$(3, 0)$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Tickets",
   "stem": "Adult tickets cost $80$ baht and child tickets cost $50$ baht. A group spends exactly $2000$ baht on $a$ adult and $c$ child tickets.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation in standard form.",
     "sol": [
      {
       "p": "Each kind of ticket costs its price times how many are bought. Together they use the whole amount."
      },
      {
       "w": "Adults cost $80a$ and children cost $50c$",
       "r": "Multiply each price by the number of tickets.",
       "m": "M1"
      },
      {
       "w": "$80a + 50c = 2000$",
       "r": "Set the total equal to the money spent.",
       "m": "A1"
      },
      {
       "k": "Ten tickets of each kind would cost $1300$ baht, within the budget."
      }
     ],
     "ans": "$80a + 50c = 2000$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both intercepts and explain what they mean.",
     "sol": [
      {
       "p": "At an intercept none of one kind of ticket is bought."
      },
      {
       "w": "$c = 0$ gives $a = 25$; $a = 0$ gives $c = 40$",
       "r": "Put one letter equal to $0$ each time.",
       "m": "M1"
      },
      {
       "f": "[[plot 0 30 0 48 | fn 40-1.6*x ; 0 25 | pt 0,40 ne (0, 40) | pt 25,0 ne (25, 0) | xl adults | yl children]]",
       "c": "Each intercept is a group with only one kind of ticket."
      },
      {
       "w": "$25$ adults and no children, or $40$ children and no adults",
       "r": "Each intercept uses all the money on one kind of ticket.",
       "m": "A1"
      },
      {
       "k": "Both $25 \\times 80$ and $40 \\times 50$ equal $2000$."
      }
     ],
     "ans": "$(25, 0)$ and $(0, 40)$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f5",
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
    5
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Point-slope form",
   "stem": "A line passes through $(5, -1)$ and has slope $\\dfrac12$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its equation in point-slope form.",
     "sol": [
      {
       "p": "A point and a slope are exactly what point-slope form takes."
      },
      {
       "w": "$y - y_1 = m(x - x_1)$",
       "r": "Start from point-slope form.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 1/2$, $x_1 = 5$, $y_1 = -1$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "f": "[[plot -2 9 -5 3 | grid | fn 0.5*x-3.5 | slope 5,-1 7,0 | pt 5,-1 nw (5, −1) | pt 7,0 nw (7, 0)]]",
       "c": "Start at $(5, -1)$ and use the slope $\\f12$."
      },
      {
       "w": "$y + 1 = \\dfrac12 (x - 5)$",
       "r": "Substitute $m = \\dfrac12$ and the point.",
       "m": "A1"
      },
      {
       "k": "The point $(5, -1)$ makes both sides zero."
      }
     ],
     "ans": "$y + 1 = \\dfrac12 (x - 5)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write it in slope-intercept form.",
     "sol": [
      {
       "p": "Expand the bracket and then get $y$ alone."
      },
      {
       "w": "$y + 1 = \\dfrac12 x - \\dfrac52$",
       "r": "Multiply out the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$1/2$ multiplies $x$ and $-5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = \\dfrac12 x - \\dfrac72$",
       "r": "Subtract $1$ from both sides.",
       "m": "A1"
      },
      {
       "k": "Putting $5$ into the new form returns the height $-1$ of the given point."
      }
     ],
     "ans": "$y = \\dfrac12 x - \\dfrac72$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Perpendicular",
   "stem": "Line $L$ is $3x + 4y = 8$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write the slope of a line perpendicular to $L$.",
     "sol": [
      {
       "p": "Read the slope of $L$, then flip it and change its sign."
      },
      {
       "w": "$L$ is $y = -\\dfrac34 x + 2$, so the slope is $\\dfrac43$",
       "r": "Rearrange, then take the negative reciprocal.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = -\\tfrac34$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "Multiplying $-\\tfrac34$ by $\\tfrac43$ gives $-1$."
      }
     ],
     "ans": "$\\dfrac43$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the equation of the line perpendicular to $L$ through $(6, -1)$.",
     "sol": [
      {
       "p": "A slope from (a) and a point are ready for point-slope form."
      },
      {
       "f": "[[plot -3 10 -7 6 | grid | fn 2-0.75*x | fd 4/3*x-9 | pt 6,-1 se (6, −1) | tag -1,2.8 ne L]]",
       "c": "The dashed line goes through $(6, -1)$ and meets $L$ at a right angle."
      },
      {
       "w": "$y + 1 = \\dfrac43 (x - 6)$",
       "r": "Substitute into point-slope form.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$x_1 = 6$, $y_1 = -1$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y + 1 = \\dfrac43 x - 8$",
       "r": "Multiply out the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\tfrac43$ multiplies $x$ and $-6$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = \\dfrac43 x - 9$",
       "r": "Subtract $1$ from both sides.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ the line is at $8 - 9$, which is $-1$."
      }
     ],
     "ans": "$y = \\dfrac43 x - 9$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A parallel line",
   "stem": "Line $M$ is parallel to $2x - 3y = 9$ and passes through $(-2, 4)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of $M$.",
     "sol": [
      {
       "p": "Parallel lines share a slope, so find the slope of the given line."
      },
      {
       "w": "$2x - 3y = 9$ gives $y = \\dfrac23 x - 3$",
       "r": "Solve for $y$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "the number beside $x$ is the slope"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "slope $\\dfrac23$",
       "r": "Parallel lines have equal slopes.",
       "m": "A1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = \\tfrac23$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "Raising $x$ by $3$ in $2x - 3y = 9$ raises $y$ by $2$."
      }
     ],
     "ans": "$\\dfrac23$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the equation of $M$ in slope-intercept form.",
     "sol": [
      {
       "p": "Use the slope from (a) with the point $M$ passes through."
      },
      {
       "f": "[[plot -10 7 -7 9 | grid | fn 2/3*x-3 | fd 2/3*x+16/3 | pt -2,4 nw (−2, 4)]]",
       "c": "The dashed line $M$ has the same slope and goes through $(-2, 4)$."
      },
      {
       "w": "$y - 4 = \\dfrac23 (x + 2)$",
       "r": "Use point-slope form.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$x_1 = -2$, $y_1 = 4$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = \\dfrac23 x + \\dfrac{16}{3}$",
       "r": "Multiply out and add $4$.",
       "m": "A1"
      },
      {
       "k": "At $x = -2$ this gives $-\\tfrac43 + \\tfrac{16}{3} = 4$."
      }
     ],
     "ans": "$y = \\dfrac23 x + \\dfrac{16}{3}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find where $M$ crosses the axes.",
     "sol": [
      {
       "p": "Set each coordinate to zero in turn, using the equation from (b)."
      },
      {
       "w": "$\\left(0, \\dfrac{16}{3}\\right)$",
       "r": "Put $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "first the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$(-8, 0)$",
       "r": "Put $y = 0$: $0 = \\dfrac23 x + \\dfrac{16}{3}$.",
       "m": "A1"
      },
      {
       "k": "The rise between them is $\\tfrac{16}{3}$ over a run of $8$, a slope of $\\tfrac23$."
      }
     ],
     "ans": "$\\left(0, \\dfrac{16}{3}\\right)$ and $(-8, 0)$"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    5
   ],
   "calc": false
  },
  {
   "id": "f2-a-s-f9",
   "type": "frq",
   "level": "Multistage",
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
   "marks": 6,
   "pages": [
    4,
    7
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "f2-b-s-m1",
   "type": "mcq",
   "kind": "Match the graph",
   "stem": "Which equation has this graph?\n\n[[plot -4 6 -4 6 | grid | line -1,2 | @ 0,2 2,0]]",
   "opts": [
    {
     "t": "$y = -x - 2$",
     "fb": "This line crosses the $y$-axis at $-2$.",
     "ok": false,
     "y": "Took the intercept with the wrong sign."
    },
    {
     "t": "$y = -x + 2$",
     "fb": "The line goes down and crosses the $y$-axis at $2$.",
     "ok": true
    },
    {
     "t": "$y = 2x - 1$",
     "fb": "This line goes up and crosses at $-1$.",
     "ok": false,
     "y": "Matched neither the direction nor the crossing."
    },
    {
     "t": "$y = x + 2$",
     "fb": "This line goes up.",
     "ok": false,
     "y": "Chose a line that rises."
    }
   ],
   "sol": [
    {
     "p": "Read two things from the graph: where it crosses the $y$-axis, and whether it rises or falls."
    },
    {
     "f": "[[plot -4 6 -4 6 | grid | fn -1*x+2 | slope 0,2 4,-2 | pt 0,2 ne (0, 2) | pt 4,-2 ne (4, −2)]]",
     "c": ""
    },
    {
     "w": "slope $\\dfrac{0 - 2}{2 - 0} = -1$, $y$-intercept $2$",
     "r": "Use the two marked points.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "the points $(0, 2)$ and $(2, 0)$"
      ],
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "slope $-1$, intercept $2$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$.\nAt $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "At $x = 2$, $-2 + 2 = 0$, as the graph shows."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-m2",
   "type": "mcq",
   "kind": "Slope of a ramp",
   "stem": "A ramp rises $45$ cm over a horizontal distance of $360$ cm. Its slope is\n\n[[geo auto | poly 0,0 8,0 8,1 | rt 8,0 0,0 8,1 | side 8,0 0,0 360 cm | side 8,1 8,0 45 cm]]",
   "opts": [
    {
     "t": "$8$",
     "fb": "That is run divided by rise.",
     "ok": false,
     "y": "Turned the ratio upside down."
    },
    {
     "t": "$\\dfrac18$",
     "fb": "$\\dfrac{45}{360} = \\dfrac18$.",
     "ok": true
    },
    {
     "t": "$\\dfrac19$",
     "fb": "Divide by the horizontal distance only.",
     "ok": false,
     "y": "Divided by the wrong total."
    },
    {
     "t": "$315$",
     "fb": "Slope is a ratio, not a difference.",
     "ok": false,
     "y": "Took a difference instead of a quotient."
    }
   ],
   "sol": [
    {
     "p": "Both lengths are in centimeters, so divide the height gained by the distance covered."
    },
    {
     "w": "$\\dfrac{45}{360} = \\dfrac18$",
     "r": "Put the rise over the run.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "rise $45$ over run $360$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "k": "One eighth of $360$ cm is $45$ cm."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-m3",
   "type": "mcq",
   "kind": "Match the graph",
   "stem": "Which equation has this graph?\n\n[[plot -3 8 -5 4 | grid | line 0.5,-2 | pt 0,-2 se (0, −2) | pt 4,0 se (4, 0)]]",
   "opts": [
    {
     "t": "$y = \\dfrac12 x - 2$",
     "fb": "It crosses at $-2$ and rises $1$ for every $2$ across.",
     "ok": true
    },
    {
     "t": "$y = -\\dfrac12 x - 2$",
     "fb": "This line goes down.",
     "ok": false,
     "y": "Chose a line that falls."
    },
    {
     "t": "$y = \\dfrac12 x + 4$",
     "fb": "$4$ is the $x$-intercept, not the $y$-intercept.",
     "ok": false,
     "y": "Read where it crosses the other axis as $b$."
    },
    {
     "t": "$y = 2x - 2$",
     "fb": "This rises $2$ for every $1$ across.",
     "ok": false,
     "y": "Chose a line twice as steep in the wrong direction of the ratio."
    }
   ],
   "sol": [
    {
     "p": "Read the intercept first, then find the slope from the two marked points."
    },
    {
     "f": "[[plot -3 8 -5 4 | grid | line 0.5,-2 | slope 0,-2 4,0 | pt 0,-2 se (0, −2) | pt 4,0 se (4, 0) | tag 6,2 nw slope m | tag -1,-2 nw b]]",
     "c": "The line rises 2 over a run of 4."
    },
    {
     "w": "$m = \\dfrac{0 - (-2)}{4 - 0} = \\dfrac12$, $b = -2$",
     "r": "Let $m$ be the slope and $b$ the $y$-intercept.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "the points $(0, -2)$ and $(4, 0)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "k": "The equation gives height $\\tfrac12(4) - 2 = 0$ at the second marked point."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-m4",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "A line has intercepts $(6, 0)$ and $(0, -2)$. Its equation is",
   "opts": [
    {
     "t": "$x - 3y = 6$",
     "fb": "Both points make it true.",
     "ok": true
    },
    {
     "t": "$6x - 2y = 1$",
     "fb": "Neither point makes it true.",
     "ok": false,
     "y": "Did not test either point."
    },
    {
     "t": "$3x - y = 6$",
     "fb": "This has intercepts $(2, 0)$ and $(0, -6)$.",
     "ok": false,
     "y": "That line crosses the axes at other places."
    },
    {
     "t": "$x + 3y = 6$",
     "fb": "This has $y$-intercept $2$.",
     "ok": false,
     "y": "This crosses the $y$-axis above zero."
    }
   ],
   "sol": [
    {
     "p": "The correct equation has to be true at both intercepts."
    },
    {
     "f": "[[plot -3 9 -5 4 | grid | fn x/3-2 | pt 6,0 nw (6, 0) | pt 0,-2 se (0, −2)]]",
     "c": ""
    },
    {
     "w": "$6 - 3(0) = 6$ and $0 - 3(-2) = 6$",
     "r": "Substitute both points."
    },
    {
     "k": "Both substitutions give the right side $6$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-m5",
   "type": "mcq",
   "kind": "From a table",
   "stem": "Which equation matches the table?\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ |\n| $y$ ¦ $3$ ¦ $8$ ¦ $13$ |",
   "opts": [
    {
     "t": "$y = 8x$",
     "fb": "This gives $0$ when $x = 0$.",
     "ok": false,
     "y": "Assumed the line passes through the origin."
    },
    {
     "t": "$y = x + 5$",
     "fb": "This goes up by $1$ each time.",
     "ok": false,
     "y": "Saw the start value but not the rate."
    },
    {
     "t": "$y = 3x + 5$",
     "fb": "This gives $5$ when $x = 0$.",
     "ok": false,
     "y": "Exchanged the rate and the starting value."
    },
    {
     "t": "$y = 5x + 3$",
     "fb": "$y$ goes up by $5$ and starts at $3$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find how much $y$ rises per step, and what it is at $x = 0$."
    },
    {
     "f": "[[plot -2 4 -5 12 | grid | fn 5*x+3 | slope 0,3 1,8 | pt 0,3 nw (0, 3) | pt 1,8 nw (1, 8)]]",
     "c": "The table gives these two points."
    },
    {
     "w": "$m = 8 - 3 = 5$, $b = 3$",
     "r": "Let $m$ be the rise per step and $b$ the value at $x = 0$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = 5$, $b = 3$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "At $x = 2$, $10 + 3 = 13$, the last entry."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-m6",
   "type": "mcq",
   "kind": "Read point-slope",
   "stem": "The line $y + 4 = -2(x - 1)$ has slope $-2$ and passes through",
   "opts": [
    {
     "t": "$(-1, 4)$",
     "fb": "The signs are reversed.",
     "ok": false,
     "y": "Read both coordinates with the wrong signs."
    },
    {
     "t": "$(1, 4)$",
     "fb": "$y + 4 = 0$ needs $y = -4$.",
     "ok": false,
     "y": "Missed that the plus sign hides a negative."
    },
    {
     "t": "$(-4, 1)$",
     "fb": "The coordinates are the wrong way round.",
     "ok": false,
     "y": "Listed the coordinates in the wrong order."
    },
    {
     "t": "$(1, -4)$",
     "fb": "Then both sides are $0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "At the named point, both sides of the equation are zero."
    },
    {
     "f": "[[plot -4 6 -9 5 | grid | line -2,-2 | pt 1,-4 ne (1, −4)]]",
     "c": "This point makes both brackets zero."
    },
    {
     "w": "$x - 1 = 0$ and $y + 4 = 0$",
     "r": "Find the values that make each side zero.",
     "rules": [
      [
       "Point-slope form",
       "$y - y_1 = m(x - x_1)$",
       "$x_1 = 1$, $y_1 = -4$"
      ]
     ],
     "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
    },
    {
     "k": "The pair $(1, -4)$ turns the equation into $0 = -2 \\times 0$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-m7",
   "type": "mcq",
   "kind": "Perpendicular",
   "stem": "Which pair of lines is perpendicular?",
   "opts": [
    {
     "t": "$y = 5x$ and $y = -5x$",
     "fb": "The product of the slopes is $-25$.",
     "ok": false,
     "y": "Changed the sign without flipping."
    },
    {
     "t": "$y = \\dfrac23 x + 1$ and $y = \\dfrac32 x + 4$",
     "fb": "The product of the slopes is $+1$.",
     "ok": false,
     "y": "Flipped the fraction but kept the sign."
    },
    {
     "t": "$y = 2x + 1$ and $y = 2x - 1$",
     "fb": "These are parallel.",
     "ok": false,
     "y": "Confused equal slopes with a right angle."
    },
    {
     "t": "$y = \\dfrac23 x + 1$ and $y = -\\dfrac32 x + 4$",
     "fb": "The slopes multiply to $-1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Multiply each pair of slopes and look for $-1$."
    },
    {
     "f": "[[plot -5 5 -4 4 | grid | fn 2/3*x | fd -1.5*x | tag 3,2 se slope ⅔ | tag -1.6,2.4 w slope −3/2]]",
     "c": "The two lines meet at a right angle."
    },
    {
     "w": "$\\dfrac23 \\times \\left(-\\dfrac32\\right) = -1$",
     "r": "Multiply the slopes.",
     "rules": [
      [
       "Perpendicular lines",
       "$m_1 \\times m_2 = -1$",
       "$m_1 = 2/3$, $m_2 = -3/2$"
      ]
     ],
     "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
    },
    {
     "k": "One line rises and the other falls steeply, as a right angle needs."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Read a line",
   "stem": "The graph shows a straight line.\n\n[[plot -2 10 -3 5 | grid | line -0.5,3 | @ 0,3 6,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $y$ when $x = 4$, and find $x$ when $y = -1$.",
     "sol": [
      {
       "p": "Each reading starts on one axis, goes to the line, then turns to the other axis."
      },
      {
       "f": "[[plot -2 10 -3 5 | grid | line -0.5,3 | guide 4,0 4,1 | guide 0,1 4,1 | pt 4,1 ne | guide 0,-1 8,-1 | guide 8,0 8,-1 | pt 8,-1 s]]",
       "c": "Go to the line first, then to the other axis."
      },
      {
       "w": "From $x = 4$ go up to the line: $y = 1$",
       "r": "Read the graph from the $x$-axis.",
       "m": "A1"
      },
      {
       "w": "From $y = -1$ go across to the line: $x = 8$",
       "r": "Read the graph from the $y$-axis.",
       "m": "A1"
      },
      {
       "k": "The line drops $2$ for the $4$ steps from $x = 4$ to $8$, matching its gentle slope."
      }
     ],
     "ans": "$y = 1$; $x = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The equation is $y = -\\dfrac12 x + 3$. Use it to find $y$ when $x = -10$.",
     "sol": [
      {
       "p": "The value $x = -10$ is off the graph, so the equation has to do the work."
      },
      {
       "w": "$y = -\\dfrac12 (-10) + 3$",
       "r": "Substitute $x = -10$.",
       "m": "M1"
      },
      {
       "w": "$y = 8$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The line rises to the left, so a height above $3$ is expected."
      }
     ],
     "ans": "$y = 8$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A table with a letter",
   "stem": "The points in this table all lie on a line with slope $-\\dfrac23$.\n\n| $x$ ¦ $2$ ¦ $8$ |\n| $y$ ¦ $k$ ¦ $4$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "The slope is given, so the two columns of the table make one equation in $k$."
      },
      {
       "f": "[[plot -1 11 -1 11 | grid | fn -0.666667*x+9.33333 | slope 2,8 8,4 | pt 2,8 ne (2, k) | pt 8,4 ne (8, 4)]]",
       "c": "The line falls from $(2, k)$ to $(8, 4)$."
      },
      {
       "w": "$\\dfrac{4 - k}{8 - 2} = -\\dfrac23$",
       "r": "Set the slope between the two points equal to $-\\dfrac23$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the columns $(2, k)$ and $(8, 4)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$k = 8$",
       "r": "Multiply by $6$ to get $4 - k = -4$.",
       "m": "A1"
      },
      {
       "k": "From $8$ down to $4$ over a run of $6$ gives $-\\tfrac46$."
      }
     ],
     "ans": "$k = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value of $y$ when $x = 14$.",
     "sol": [
      {
       "p": "Move along the line from the known point at $x = 8$."
      },
      {
       "f": "[[plot -1 17 -2 11 | grid | fn -0.666667*x+9.33333 | slope 8,4 14,0 | pt 8,4 ne (8, 4) | pt 14,0 ne (14, ?)]]",
       "c": ""
      },
      {
       "w": "From $x = 8$ to $14$ is $6$ units, so $y$ changes by $-\\dfrac23 \\times 6 = -4$",
       "r": "Multiply the slope by the change in $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "used to find a change in $y$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 0$",
       "r": "Take $4$ away from $4$.",
       "m": "A1"
      },
      {
       "k": "Starting from $(2, 8)$, a run of $12$ drops $8$, also reaching $0$."
      }
     ],
     "ans": "$y = 0$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A burning candle",
   "stem": "The height $h$ cm of a candle after $t$ hours is $h = 24 - 1.5t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What do the numbers $24$ and $-1.5$ tell you?",
     "sol": [
      {
       "p": "Match the equation to start value plus rate times time."
      },
      {
       "w": "The candle is $24$ cm tall at the start",
       "r": "$24$ is the value of $h$ when $t = 0$.",
       "m": "A1"
      },
      {
       "w": "It gets $1.5$ cm shorter each hour",
       "r": "$-1.5$ is the slope, the change in $h$ for each hour.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$h = -1.5t + 24$, so $m = -1.5$ and $b = 24$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "After $2$ hours the height is $21$ cm, which is $3$ cm less."
      }
     ],
     "ans": "Start height $24$ cm; loses $1.5$ cm per hour"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When has the candle burned away completely?",
     "sol": [
      {
       "p": "A candle that has burned away has height zero."
      },
      {
       "f": "[[plot 0 18 0 28 | fn 24-1.5*x ; 0 16 | pt 0,24 ne (0, 24) | pt 16,0 ne (?, 0) | xl time (hours) | yl height (cm)]]",
       "c": "The candle is gone when the height is $0$."
      },
      {
       "w": "$0 = 24 - 1.5t$",
       "r": "Set the height equal to $0$.",
       "m": "M1"
      },
      {
       "w": "$t = 16$ hours",
       "r": "Divide $24$ by $1.5$.",
       "m": "A1"
      },
      {
       "k": "Sixteen hours at $1.5$ cm an hour use up all $24$ cm."
      }
     ],
     "ans": "$16$ hours"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "From a graph to standard form",
   "stem": "The line below shows the choices of $x$ pens and $y$ notebooks that use all of a budget.\n\n[[plot 0 14 0 10 | seg 0,8 12,0 cc | pt 0,8 ne (0, 8) | pt 12,0 ne (12, 0) | xl pens x | yl notebooks y]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its equation in standard form, $Ax + By = C$, with whole numbers.",
     "sol": [
      {
       "p": "Read the two intercepts, form the line, then clear the fraction."
      },
      {
       "f": "[[plot 0 14 0 10 | fn -0.666667*x+8 | slope 0,8 12,0 | pt 0,8 ne (0, 8) | pt 12,0 ne (12, 0) | xl pens x | yl notebooks y]]",
       "c": "The line goes down $8$ over a run of $12$."
      },
      {
       "w": "$y = -\\dfrac23 x + 8$",
       "r": "Find the slope $\\dfrac{-8}{12}$ and use the intercept $8$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(0, 8)$ and $(12, 0)$"
        ],
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -2/3$, $b = 8$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$.\nAt $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$2x + 3y = 24$",
       "r": "Multiply by $3$ and collect the letters on one side.",
       "m": "A1"
      },
      {
       "k": "Substituting either intercept into $2x + 3y$ returns the total $24$."
      }
     ],
     "ans": "$2x + 3y = 24$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "If $3$ pens are bought, how many notebooks can be bought?",
     "sol": [
      {
       "p": "The number of pens is $x$, so put it into the equation and solve for $y$."
      },
      {
       "f": "[[plot 0 14 0 10 | fn 8-2/3*x ; 0 12 | guide 3,0 3,6 | guide 0,6 3,6 | pt 3,6 ne (3, ?) | xl pens x | yl notebooks y]]",
       "c": ""
      },
      {
       "w": "$2(3) + 3y = 24$",
       "r": "Substitute $x = 3$.",
       "m": "M1"
      },
      {
       "w": "$y = 6$",
       "r": "Solve for $y$.",
       "m": "A1"
      },
      {
       "k": "On the graph the point $(3, 6)$ lies on the segment."
      }
     ],
     "ans": "$6$ notebooks"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A draining tank",
   "stem": "A tank contains $55$ liters of water after $4$ minutes and $40$ liters after $10$ minutes. The water drains at a constant rate.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write an equation for the volume $y$ liters after $x$ minutes.",
     "sol": [
      {
       "p": "A constant rate means a straight line, so find its slope and then its starting value."
      },
      {
       "f": "[[plot 0 13 0 75 | step 2 20 | fn -2.5*x+65 | slope 4,55 10,40 | pt 4,55 ne (4, 55) | pt 10,40 ne (10, 40) | pt 0,65 ne (0, b) | xl time (min) | yl volume (L)]]",
       "c": "Let $b$ be the volume at the start."
      },
      {
       "w": "Slope $= \\dfrac{40 - 55}{10 - 4} = -\\dfrac52$",
       "r": "Find the change in volume each minute.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(4, 55)$ and $(10, 40)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$55 = -\\dfrac52 (4) + b$",
       "r": "Substitute one point into $y = mx + b$, where $b$ is the starting volume.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$x = 4$ and $y = 55$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = -\\dfrac52 x + 65$",
       "r": "Solve for $b = 65$.",
       "m": "A1"
      },
      {
       "k": "After $10$ minutes the tank has lost $25$ of its $65$ liters."
      }
     ],
     "ans": "$y = -\\dfrac52 x + 65$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "When is the tank empty?",
     "sol": [
      {
       "p": "Empty means the volume is zero."
      },
      {
       "f": "[[plot 0 30 0 75 | step 5 20 | fn 65-2.5*x ; 0 26 | pt 26,0 ne (?, 0) | xl time (min) | yl volume (L)]]",
       "c": ""
      },
      {
       "w": "$x = 26$ minutes",
       "r": "Solve $0 = -\\dfrac52 x + 65$.",
       "m": "A1"
      },
      {
       "k": "Losing $2.5$ liters for $26$ minutes is $65$ liters."
      }
     ],
     "ans": "$26$ minutes"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Taxi fares",
   "stem": "A taxi ride of $8$ km costs $101$ baht. After that, each extra kilometer costs $7$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation in point-slope form for the cost $y$ of a ride of $x$ km.",
     "sol": [
      {
       "p": "The extra cost per kilometer is the slope, and the known ride is a point."
      },
      {
       "w": "The slope is $7$ and $(8, 101)$ is on the line",
       "r": "The cost rises by $7$ for each kilometer.",
       "m": "M1"
      },
      {
       "w": "$y - 101 = 7(x - 8)$",
       "r": "Substitute into point-slope form.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 7$, $x_1 = 8$, $y_1 = 101$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "At $x = 9$ the cost is $108$ baht, one kilometer more."
      }
     ],
     "ans": "$y - 101 = 7(x - 8)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the cost of a ride of $15$ km.",
     "sol": [
      {
       "p": "Put the new distance into the equation from (a)."
      },
      {
       "f": "[[plot 0 18 0 190 | step 2 50 | fn 45+7*x ; 8 18 | slope 8,101 15,150 | pt 8,101 nw (8, 101) | pt 15,150 nw (15, ?) | xl distance (km) | yl cost (baht)]]",
       "c": "From $8$ km to $15$ km is $7$ more kilometers."
      },
      {
       "w": "$y - 101 = 7(15 - 8)$",
       "r": "Substitute $x = 15$.",
       "m": "M1"
      },
      {
       "w": "$y = 150$ baht",
       "r": "Add $101$ to $49$.",
       "m": "A1"
      },
      {
       "k": "Seven extra kilometers add $49$ baht to $101$ baht."
      }
     ],
     "ans": "$150$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f7",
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
    7
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Height and temperature",
   "stem": "Water boils at $99^\\circ$C at a height of $300$ m and at $95^\\circ$C at $1500$ m. The boiling temperature $T$ falls at a constant rate as the height $h$ increases.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $T$ in terms of $h$.",
     "sol": [
      {
       "p": "The two readings are points $(h, T)$. Find the slope, then the value at height zero."
      },
      {
       "f": "[[plot 0 2000 93 101 | step 500 1 | fn -0.00333333*x+100 | slope 300,99 1500,95 | pt 300,99 ne (300, 99) | pt 1500,95 ne (1500, 95) | xl height (m) | yl temperature (°C)]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{95 - 99}{1500 - 300} = -\\dfrac{1}{300}$",
       "r": "Find the change in temperature per meter.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(300, 99)$ and $(1500, 95)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$T = -\\dfrac{h}{300} + 100$",
       "r": "Substitute $(300, 99)$ to find the value $100$ at height $0$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$T$ in place of $y$, and $h$ in place of $x$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $1500$ m this gives $100 - 5 = 95$."
      }
     ],
     "ans": "$T = 100 - \\dfrac{h}{300}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the boiling temperature at $2400$ m.",
     "sol": [
      {
       "p": "Put the height into the equation from (a)."
      },
      {
       "w": "$T = 100 - \\dfrac{2400}{300}$",
       "r": "Substitute $h = 2400$.",
       "m": "M1"
      },
      {
       "w": "$T = 92^\\circ$C",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Another $900$ m above $1500$ m lowers the boiling point by $3$ degrees."
      }
     ],
     "ans": "$92^\\circ$C"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "At what height does water boil at $90^\\circ$C?",
     "sol": [
      {
       "p": "Now the temperature is known and the height is not."
      },
      {
       "w": "$90 = 100 - \\dfrac{h}{300}$",
       "r": "Set $T = 90$.",
       "m": "M1"
      },
      {
       "w": "$h = 3000$ m",
       "r": "Multiply $10$ by $300$.",
       "m": "A1"
      },
      {
       "k": "A drop of $10$ degrees needs ten lots of $300$ m."
      }
     ],
     "ans": "$3000$ m"
    }
   ],
   "marks": 6,
   "pages": [
    6,
    5
   ],
   "calc": false
  },
  {
   "id": "f2-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Three points",
   "stem": "The points $(1, 2)$, $(4, 8)$ and $(7, k)$ lie on one line.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of the line.",
     "sol": [
      {
       "p": "Any two points on a line give its slope."
      },
      {
       "w": "Slope $= \\dfrac{8 - 2}{4 - 1}$",
       "r": "Use the first two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(1, 2)$ and $(4, 8)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope $= 2$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "A run of $3$ gives a rise of $6$, twice as much."
      }
     ],
     "ans": "$2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "The third point must continue with the same slope."
      },
      {
       "f": "[[plot -1 9 -1 16 | grid | fn 2*x+0 | slope 4,8 7,14 | pt 4,8 nw (4, 8) | pt 7,14 nw (7, k)]]",
       "c": ""
      },
      {
       "w": "From $x = 4$ to $7$ is $3$ units, so $y$ rises by $6$",
       "r": "Multiply the slope by the change in $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "equal to $2$ all along the line"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$k = 14$",
       "r": "Add $6$ to $8$.",
       "m": "A1"
      },
      {
       "k": "From $(1, 2)$ to $(7, 14)$ the rise is $12$ over $6$."
      }
     ],
     "ans": "$k = 14$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is $(-2, -4)$ also on this line? Explain.",
     "sol": [
      {
       "p": "Find the equation of the line, then test the point in it."
      },
      {
       "w": "$y = 2x$, and $2(-2) = -4$",
       "r": "Use the line through $(1, 2)$ with slope $2$, which passes through the origin.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = -2$ and $y = -4$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "Yes",
       "r": "The point makes the equation true.",
       "m": "R1"
      },
      {
       "k": "From $(-2, -4)$ to $(1, 2)$ the slope is again $6$ over $3$."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": false
  }
 ]
};
