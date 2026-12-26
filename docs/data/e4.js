window.UNITS=window.UNITS||{};
window.UNITS.e4={
 "id": "e4",
 "no": 4,
 "title": "Graphing and Writing Linear Equations",
 "pages": [
  {
   "n": 1,
   "title": "Graphing linear equations",
   "skills": "Graphing linear equations",
   "topic": "Graphing lines",
   "uses": [],
   "goal": "Draw and read the graph of a linear equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e4-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point is on the graph of $y = 2x - 3$?",
     "opts": [
      {
       "t": "$(0, 3)$",
       "fb": "$x = 0$ gives $y = -3$.",
       "ok": false,
       "y": "Took the constant as positive."
      },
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
     "id": "e4-p1-m2",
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
       "t": "A horizontal line through $(0, -2)$",
       "fb": "That is $y = -2$.",
       "ok": false,
       "y": "Swapped the roles of $x$ and $y$."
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
     "id": "e4-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To graph $y = -x + 4$, a student plots $(0, 4)$ and $(1, 5)$. What is wrong?",
     "opts": [
      {
       "t": "Two points are not enough to draw a line",
       "fb": "Two correct points are enough.",
       "ok": false,
       "y": "Thought a straight line needs a third point to exist."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-1 + 4$ is not $5$.",
       "ok": false,
       "y": "Did not test the second point."
      },
      {
       "t": "At $x = 1$, $y$ should be $3$",
       "fb": "$-1 + 4 = 3$.",
       "ok": true
      },
      {
       "t": "$(0, 4)$ should be $(0, -4)$",
       "fb": "$-0 + 4 = 4$.",
       "ok": false,
       "y": "Changed the sign of a point that was already right."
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
     "id": "e4-p1-f1",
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
     "id": "e4-p1-f2",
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
     "id": "e4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two lines",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The lines $y = 3$ and $x = 5$ and the two axes make a rectangle. Sketch it and find its area.",
       "sol": [
        {
         "p": "An equation with only one letter is a line parallel to an axis. Two of them close a box with the axes."
        },
        {
         "f": "[[plot -2 8 -1 6.5 | grid | poly 0,0 5,0 5,3 0,3 | line 0,3 | vl 5 | tag 1.5,3 n y = 3 | tag 5,5 e x = 5]]",
         "c": ""
        },
        {
         "w": "$y = 3$ is horizontal and $x = 5$ is vertical",
         "r": "Identify each line.",
         "m": "M1"
        },
        {
         "w": "Sides $5$ and $3$",
         "r": "Read the lengths from the origin.",
         "m": "A1"
        },
        {
         "w": "Area $= 5 \\times 3 = 15$",
         "r": "Multiply the sides.",
         "m": "A1"
        },
        {
         "k": "Counting squares in the picture gives $3$ rows of $5$."
        }
       ],
       "ans": "$15$ square units"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $(-2, 11)$ on the line $y = -4x + 3$?",
       "sol": [
        {
         "p": "A point is on a line when its coordinates make the equation true."
        },
        {
         "w": "$-4(-2) + 3 = 11$",
         "r": "Substitute $x = -2$.",
         "m": "M1"
        },
        {
         "w": "Yes, because the result equals $11$",
         "r": "Compare with the $y$-coordinate.",
         "m": "A1"
        },
        {
         "k": "From $(0, 3)$, two steps left raise the line by $8$, to $11$."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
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
   "goal": "Measure how steep a line is from two points or from a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e4-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The slope of a line is",
     "opts": [
      {
       "t": "the point where the line crosses the $y$-axis",
       "fb": "That is the $y$-intercept.",
       "ok": false,
       "y": "Described one point, not how steep the line is."
      },
      {
       "t": "the change in $x$ divided by the change in $y$",
       "fb": "This is run over rise.",
       "ok": false,
       "y": "Turned the ratio upside down."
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
     "id": "e4-p2-m2",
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
       "t": "The points must be swapped",
       "fb": "Either order works if it is used for both top and bottom.",
       "ok": false,
       "y": "Thought the order of the points decides the answer."
      },
      {
       "t": "Slope uses a sum, not a difference",
       "fb": "It uses differences.",
       "ok": false,
       "y": "Added coordinates, which is not how change is measured."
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
     "id": "e4-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which line has slope $0$?",
     "opts": [
      {
       "t": "$x = 4$",
       "fb": "A vertical line has no slope (undefined).",
       "ok": false,
       "y": "Confused a vertical line with a horizontal one."
      },
      {
       "t": "$y = 4$",
       "fb": "It is horizontal, so $y$ never changes.",
       "ok": true
      },
      {
       "t": "$y = x$",
       "fb": "Its slope is $1$.",
       "ok": false,
       "y": "Chose the line through the origin that rises one for one."
      },
      {
       "t": "$y = 4x$",
       "fb": "Its slope is $4$.",
       "ok": false,
       "y": "Took the $4$ as making the line flat."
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
     "id": "e4-p2-f1",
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
     "id": "e4-p2-f2",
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
     "id": "e4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing coordinate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The line through $(1, 4)$ and $(5, k)$ has slope $2$. Find $k$.",
       "sol": [
        {
         "p": "The slope between any two points of the line is the same. Write it with these two."
        },
        {
         "f": "[[plot 0 10 0 22 | line 2,2 | slope 1,4 5,12 | pt 1,4 nw (1, 4) | pt 5,12 nw (5, k)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{k - 4}{5 - 1} = 2$",
         "r": "Put the unknown $k$ in as a coordinate.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(1, 4)$ and $(5, k)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$k - 4 = 8$",
         "r": "Multiply both sides by $4$.",
         "m": "M1"
        },
        {
         "w": "$k = 12$",
         "r": "Add $4$.",
         "m": "A1"
        },
        {
         "k": "From $(1, 4)$, going $4$ right at slope $2$ climbs $8$, to $12$."
        }
       ],
       "ans": "$k = 12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is the point $(9, 20)$ on the same line?",
       "sol": [
        {
         "p": "Move on from a known point by the slope, and see whether you land on $(9, 20)$."
        },
        {
         "w": "From $(5, 12)$, run $4$ gives rise $8$, so $(9, 20)$",
         "r": "Use the slope $2$ to move from a known point.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "rise $=$ slope $\\times$ run"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Yes",
         "r": "The point matches.",
         "m": "A1"
        },
        {
         "k": "Back from $(9, 20)$ to $(1, 4)$, the rise is $16$ over a run of $8$."
        }
       ],
       "ans": "Yes"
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
   "title": "Proportional relationships",
   "skills": "Graphing proportional relationships",
   "topic": "Graphing lines",
   "uses": [
    2
   ],
   "goal": "Recognize a relationship $y = kx$ and compare unit rates.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e4-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which equation shows $y$ proportional to $x$?",
     "opts": [
      {
       "t": "$y = \\dfrac{4}{x}$",
       "fb": "This is inverse, not proportional.",
       "ok": false,
       "y": "Chose a rule where one value shrinks as the other grows."
      },
      {
       "t": "$y = 4x$",
       "fb": "It has the form $y = kx$.",
       "ok": true
      },
      {
       "t": "$y = x^2$",
       "fb": "This is not a line.",
       "ok": false,
       "y": "Chose a rule that multiplies $x$ by itself."
      },
      {
       "t": "$y = 4x + 1$",
       "fb": "The line does not pass through the origin.",
       "ok": false,
       "y": "Chose a straight line that misses the origin."
      }
     ],
     "sol": [
      {
       "p": "Proportional means $y$ is always the same multiple of $x$, with nothing added."
      },
      {
       "f": "[[plot -1 4 -2 12 | line 4,0 | pt 0,0 se (0, 0) | pt 2,8 nw (2, 8)]]",
       "c": "y = 4x is a line through the origin."
      },
      {
       "w": "$y = 4x$ is $4$ times $x$, with nothing added",
       "r": "Compare with the form of a proportional relationship.",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "the constant is $4$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "Doubling $x$ doubles $4x$, but it does not double $4x + 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e4-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of a proportional relationship always",
     "opts": [
      {
       "t": "curves upward",
       "fb": "It is a straight line.",
       "ok": false,
       "y": "Expected the rate itself to keep changing."
      },
      {
       "t": "is a horizontal line",
       "fb": "Then $y$ would not change with $x$.",
       "ok": false,
       "y": "Pictured a value that never changes."
      },
      {
       "t": "crosses the $y$-axis at $1$",
       "fb": "It crosses at $0$.",
       "ok": false,
       "y": "Allowed a fixed amount to be added."
      },
      {
       "t": "is a line through the origin",
       "fb": "When $x = 0$, $y = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Put $x = 0$ into a proportional relationship and see where the graph must start."
      },
      {
       "f": "[[plot -1 4 -2 12 | line 3,0 | dash 3,3 | pt 0,0 se (0, 0)]]",
       "c": "The solid line passes through the origin, so it is proportional. The dashed line is not."
      },
      {
       "w": "At $x = 0$, $y$ is a number times $0$, so $y = 0$",
       "r": "Substitute $x = 0$.",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "no constant is added"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "Buying $0$ kg of fruit costs $0$ baht, so a cost graph starts in the corner."
      }
     ],
     "marks": 1
    },
    {
     "id": "e4-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A table shows $x = 2, 4, 6$ and $y = 9, 18, 27$. A student says $y = x + 7$. What is wrong?",
     "opts": [
      {
       "t": "The data are not proportional",
       "fb": "$\\dfrac92 = \\dfrac{18}{4} = \\dfrac{27}{6}$.",
       "ok": false,
       "y": "Judged by the differences instead of the ratios."
      },
      {
       "t": "The ratio $\\dfrac{y}{x}$ is constant, so $y = 4.5x$",
       "fb": "Check: $4.5(4) = 18$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$4 + 7 = 11$, not $18$.",
       "ok": false,
       "y": "Tested the rule on the first pair only."
      },
      {
       "t": "The rule should be $y = 9x$",
       "fb": "$9(2) = 18$, not $9$.",
       "ok": false,
       "y": "Took the first $y$ value for the rate."
      }
     ],
     "sol": [
      {
       "p": "A rule must work for every pair. Look at $y \\div x$ as well as at the student's idea."
      },
      {
       "f": "[[plot 0 8 0 30 | line 4.5,0 | dots 2,9 4,18 6,27]]",
       "c": "The points are on a line through the origin."
      },
      {
       "w": "$\\dfrac{9}{2} = \\dfrac{18}{4} = \\dfrac{27}{6} = 4.5$",
       "r": "Divide each $y$ by its $x$.",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$y = 4.5x$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "At $x = 6$, $4.5 \\times 6 = 27$, as in the table."
      }
     ],
     "marks": 1
    },
    {
     "id": "e4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the constant",
     "stem": "$y$ is proportional to $x$, and $y = 18$ when $x = 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation.",
       "sol": [
        {
         "p": "Proportional means $y = kx$, so one known pair fixes the constant $k$."
        },
        {
         "w": "$k = \\dfrac{18}{6} = 3$",
         "r": "Let $k$ be the constant rate, and divide $y$ by $x$.",
         "m": "M1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "$18 = k \\times 6$"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "w": "$y = 3x$",
         "r": "Write $y = kx$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 36 | line 3,0 | pt 6,18 nw (6, 18) | name 9,12 k = 3]]",
         "c": ""
        },
        {
         "k": "Putting $x = 6$ into $3x$ gives the known $18$."
        }
       ],
       "ans": "$y = 3x$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $y$ when $x = 11$.",
       "sol": [
        {
         "p": "The equation from (a) works for any value of $x$."
        },
        {
         "w": "$y = 3(11) = 33$",
         "r": "Substitute $x = 11$.",
         "m": "A1"
        },
        {
         "k": "$11$ is $5$ more than $6$, so $y$ is $15$ more than $18$."
        }
       ],
       "ans": "$33$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unit rates",
     "stem": "Printer A prints $90$ pages in $6$ minutes. Printer B is described by $y = 18x$, with $y$ pages in $x$ minutes.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the unit rate of Printer A.",
       "sol": [
        {
         "p": "A unit rate is the amount for one minute."
        },
        {
         "w": "$\\dfrac{90}{6}$",
         "r": "Divide pages by minutes.",
         "m": "M1"
        },
        {
         "w": "$15$ pages per minute",
         "r": "Work out the division.",
         "m": "A1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "pages $=$ rate $\\times$ minutes"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "k": "At $15$ pages each minute, $6$ minutes give $90$ pages."
        }
       ],
       "ans": "$15$ pages per minute"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which printer is faster, and by how many pages in $10$ minutes?",
       "sol": [
        {
         "p": "Read Printer B's rate from its equation, then compare the two over $10$ minutes."
        },
        {
         "w": "B prints $18$ pages per minute, which is faster",
         "r": "Read the slope of $y = 18x$.",
         "m": "A1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "the number in front of $x$ is the rate"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "w": "$10(18 - 15) = 30$ pages",
         "r": "Multiply the difference in rates by $10$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 200 | line 15,0 | dash 18,0 | pt 10,150 se A: 150 | pt 10,180 nw B: 180 | xl minutes | yl pages]]",
         "c": ""
        },
        {
         "k": "Separately, the printers manage $180$ and $150$ pages in $10$ minutes."
        }
       ],
       "ans": "Printer B, by $30$ pages"
      }
     ],
     "marks": 4
    },
    {
     "id": "e4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From a graph",
     "stem": "The graph shows the cost $y$ baht of $x$ kilograms of rice.\n\n[[plot 0 6 0 200 | xl rice x (kg) | yl cost y (baht) | 35,0 | @ 2,70 4,140]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the price of one kilogram.",
       "sol": [
        {
         "p": "Pick a marked point, so that both coordinates can be read exactly."
        },
        {
         "w": "$\\dfrac{70}{2}$",
         "r": "Divide the cost at a marked point by the mass.",
         "m": "M1"
        },
        {
         "w": "$35$ baht per kg",
         "r": "Work out the division.",
         "m": "A1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "cost $=$ price $\\times$ mass"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "k": "The other marked point agrees: $140 \\div 4 = 35$."
        }
       ],
       "ans": "$35$ baht"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A shop sells $5$ kg for $160$ baht. Is it cheaper than the graph shows? How much is saved?",
       "sol": [
        {
         "p": "Find what the graph's price would charge for $5$ kg, then compare."
        },
        {
         "w": "Graph price: $5 \\times 35 = 175$ baht",
         "r": "Use $y = 35x$ with $x = 5$.",
         "m": "M1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "$y = 35x$"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "w": "$175 - 160 = 15$",
         "r": "Subtract the shop price.",
         "m": "A1"
        },
        {
         "w": "Yes, it saves $15$ baht",
         "r": "State the conclusion.",
         "m": "R1"
        },
        {
         "k": "The shop charges $32$ baht a kilogram, which is below $35$."
        }
       ],
       "ans": "Yes, $15$ baht"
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
   "title": "Slope-intercept form",
   "skills": "Graphing linear equations in slope-intercept form",
   "topic": "Graphing lines",
   "uses": [
    2
   ],
   "goal": "Read the slope and $y$-intercept from $y = mx + b$ and use them to graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e4-p4-m1",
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
     "id": "e4-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the slope and $y$-intercept of $y = -3x + 5$?",
     "opts": [
      {
       "t": "Slope $5$, $y$-intercept $-3$",
       "fb": "The two numbers are swapped.",
       "ok": false,
       "y": "Swapped the slope with the intercept."
      },
      {
       "t": "Slope $-3$, $y$-intercept $5$",
       "fb": "Read $m$ and $b$ from $y = mx + b$.",
       "ok": true
      },
      {
       "t": "Slope $3$, $y$-intercept $5$",
       "fb": "The minus sign belongs to the slope.",
       "ok": false,
       "y": "Dropped the sign in front of the $x$ term."
      },
      {
       "t": "Slope $-3$, $y$-intercept $-5$",
       "fb": "The sign of $5$ is positive.",
       "ok": false,
       "y": "Attached the minus sign to both numbers."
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
     "id": "e4-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To graph $y = 2x - 4$ from the equation, what should you plot first?",
     "opts": [
      {
       "t": "The point $(-4, 0)$",
       "fb": "$-4$ is the $y$-intercept, not the $x$-intercept.",
       "ok": false,
       "y": "Placed the intercept on the wrong axis."
      },
      {
       "t": "The point $(0, 2)$",
       "fb": "$2$ is the slope.",
       "ok": false,
       "y": "Plotted the slope as if it were a height."
      },
      {
       "t": "The point $(0, -4)$",
       "fb": "The $y$-intercept is the easiest start, then use the slope.",
       "ok": true
      },
      {
       "t": "The point $(2, 0)$ first, then use slope $-4$",
       "fb": "The slope is $2$, not $-4$.",
       "ok": false,
       "y": "Used the two numbers the wrong way round."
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
     "id": "e4-p4-f1",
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
     "id": "e4-p4-f2",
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
     "id": "e4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Meet in the middle",
     "stem": "Tank A holds $50$ L and fills at $4$ L per minute. Tank B holds $110$ L and drains at $2$ L per minute.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for each volume $V$ after $t$ minutes.",
       "sol": [
        {
         "p": "Each volume is the starting amount plus the rate times the minutes."
        },
        {
         "w": "$V_A = 4t + 50$",
         "r": "Let $V_A$ be the volume in Tank $A$, and use its start value and rate.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "the rate is the slope and the start is the intercept"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$V_B = -2t + 110$",
         "r": "Let $V_B$ be the volume in Tank $B$. A draining rate is negative.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "Tank B loses $2$ L each minute"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $t = 0$ these give the starting volumes, $50$ L and $110$ L."
        }
       ],
       "ans": "$V_A = 4t + 50$, $V_B = 110 - 2t$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "When do the tanks hold the same amount, and how much?",
       "sol": [
        {
         "p": "The same amount means the two expressions for the volume are equal."
        },
        {
         "w": "$4t + 50 = 110 - 2t$",
         "r": "Set the two volumes equal.",
         "m": "M1"
        },
        {
         "w": "$t = 10$",
         "r": "Add $2t$, subtract $50$, then divide by $6$.",
         "m": "A1"
        },
        {
         "w": "$V = 4(10) + 50 = 90$ L",
         "r": "Substitute $t = 10$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 20 0 140 | line 4,50 | dash -2,110 | pt 10,90 n (10, 90) | xl minutes | yl volume (L)]]",
         "c": "Tank A is the solid line and Tank B is the dashed line."
        },
        {
         "k": "Tank B at $t = 10$ holds $110 - 20 = 90$ L as well."
        }
       ],
       "ans": "After $10$ minutes, $90$ L"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Standard form and intercepts",
   "skills": "Graphing linear equations in standard form",
   "topic": "Graphing lines",
   "uses": [
    4
   ],
   "goal": "Find intercepts and graph a line written as $Ax + By = C$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e4-p5-m1",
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
     "id": "e4-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the $y$-intercept of $5x - 2y = 10$, what should you do?",
     "opts": [
      {
       "t": "Set $5x = 10$",
       "fb": "This gives the $x$-intercept.",
       "ok": false,
       "y": "Solved for the point on the horizontal axis."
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
       "t": "Set $x = y$",
       "fb": "That finds where the line meets $y = x$.",
       "ok": false,
       "y": "Chose a condition that has nothing to do with either axis."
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
     "id": "e4-p5-m3",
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
       "t": "Nothing is wrong",
       "fb": "Check $x = 1$: $y$ should be $3$, not $9$.",
       "ok": false,
       "y": "Kept the sign of a term that crossed over."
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
     "id": "e4-p5-f1",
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
     "id": "e4-p5-f2",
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
     "id": "e4-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Triangle under a line",
     "stem": "The line $3x + 4y = 24$ and the two axes make a triangle.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the intercepts.",
       "sol": [
        {
         "p": "An intercept is where the line meets an axis, so the other coordinate is $0$."
        },
        {
         "f": "[[plot -2 10 -2 8 | grid | tri 0,0 8,0 0,6 | line -0.75,6 | dots 8,0 0,6]]",
         "c": "A sketch shows what to find: the points where the line meets the two axes."
        },
        {
         "w": "$y = 0$: $x = 8$",
         "r": "Set $y = 0$.",
         "m": "A1"
        },
        {
         "w": "$x = 0$: $y = 6$",
         "r": "Set $x = 0$.",
         "m": "A1"
        },
        {
         "k": "Both points satisfy the equation, since $3 \\times 8$ and $4 \\times 6$ are each $24$."
        }
       ],
       "ans": "$(8, 0)$ and $(0, 6)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the triangle.",
       "sol": [
        {
         "p": "The axes meet at a right angle, so the intercepts are a base and a height."
        },
        {
         "f": "[[plot -2 10 -1 8 | grid | tri 0,0 8,0 0,6 | line -0.75,6 | pt 8,0 ne (8, 0) | pt 0,6 ne (0, 6)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac12 \\times 8 \\times 6$",
         "r": "Use the intercepts as the base and the height.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "base $8$ and height $6$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$24$ square units",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "It is half of the $8$ by $6$ rectangle."
        }
       ],
       "ans": "$24$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Writing equations in slope-intercept form",
   "skills": "Writing equations in slope-intercept form",
   "topic": "Writing lines",
   "uses": [
    4
   ],
   "goal": "Write the equation of a line from its slope, a point or two points.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e4-p6-m1",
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
       "t": "$y = -2x - 7$",
       "fb": "The slope is positive.",
       "ok": false,
       "y": "Gave the slope a sign it does not have."
      },
      {
       "t": "$y = 2x + 7$",
       "fb": "The intercept is negative.",
       "ok": false,
       "y": "Lost the sign of the intercept."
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
     "id": "e4-p6-m2",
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
       "t": "The midpoint of the points",
       "fb": "It does not give the slope.",
       "ok": false,
       "y": "Found the middle, which says nothing about steepness."
      },
      {
       "t": "The slope",
       "fb": "Then use $(0, 3)$ for the intercept.",
       "ok": true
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
     "id": "e4-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line has slope $4$ and passes through $(1, 6)$. A student writes $y = 4x + 6$. What is wrong?",
     "opts": [
      {
       "t": "The equation should be $y = 6x + 4$",
       "fb": "The slope is $4$.",
       "ok": false,
       "y": "Put the point's height where the slope belongs."
      },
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
     "id": "e4-p6-f1",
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
     "id": "e4-p6-f2",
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
     "id": "e4-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A table with a gap",
     "stem": "A line passes through $(2, 1)$ and $(6, 9)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write its equation.",
       "sol": [
        {
         "p": "Two points give the slope. One of them then shows where the line crosses the $y$-axis."
        },
        {
         "f": "[[plot -2 10 -4 12 | line 2,-3 | slope 2,1 6,9 | pt 2,1 nw (2, 1) | pt 6,9 nw (6, 9) | pt 0,-3 e b | name 8,5 slope m]]",
         "c": ""
        },
        {
         "w": "$m = \\dfrac{9 - 1}{6 - 2} = 2$",
         "r": "Let $m$ be the slope, found from the two points.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(2, 1)$ and $(6, 9)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y = 2x - 3$",
         "r": "Let $b$ be the $y$-intercept: $1 = 2(2) + b$ gives $b = -3$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 2$ and $b = -3$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The other point fits too: $2(6) - 3 = 9$."
        }
       ],
       "ans": "$y = 2x - 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $x$ when $y = 17$.",
       "sol": [
        {
         "p": "Now $y$ is known, so solve the equation from (a) for $x$."
        },
        {
         "w": "$17 = 2x - 3$",
         "r": "Substitute $y = 17$.",
         "m": "M1"
        },
        {
         "w": "$x = 10$",
         "r": "Add $3$, then divide by $2$.",
         "m": "A1"
        },
        {
         "k": "Putting $10$ back gives $20 - 3$, which is $17$."
        }
       ],
       "ans": "$x = 10$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Point-slope form",
   "skills": "Writing equations in point-slope form",
   "topic": "Writing lines",
   "uses": [
    6
   ],
   "goal": "Write a line from any point on it and its slope.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e4-p7-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which is the point-slope form of the line with slope $m$ through $(x_1, y_1)$?",
     "opts": [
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
      },
      {
       "t": "$y = mx_1 + y_1$",
       "fb": "This gives one number, not a line.",
       "ok": false,
       "y": "Multiplied the slope by a coordinate, which leaves no variable."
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
     "id": "e4-p7-m2",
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
       "t": "$y + 5 = 3(x - 2)$",
       "fb": "Both signs are reversed.",
       "ok": false,
       "y": "Flipped the signs of both coordinates."
      },
      {
       "t": "$y - 2 = 3(x + 5)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Placed each coordinate with the wrong letter."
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
     "id": "e4-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is one point on the line $y + 4 = -2(x - 1)$?",
     "opts": [
      {
       "t": "$(1, 4)$",
       "fb": "$y + 4 = y - (-4)$.",
       "ok": false,
       "y": "Missed that $y + 4$ means $y - (-4)$."
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Listed $y$ before $x$."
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
     "id": "e4-p7-f1",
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
     "id": "e4-p7-f2",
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
     "id": "e4-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Parallel to a given line",
     "stem": "A line passes through $(4, -2)$ and is parallel to $y = 3x + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write it in point-slope form.",
       "sol": [
        {
         "p": "Parallel lines share a slope, so you already know it. Add the given point."
        },
        {
         "w": "Slope $3$",
         "r": "Parallel lines have equal slopes.",
         "m": "A1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "the slope of $y = 3x + 1$ is $3$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$y + 2 = 3(x - 4)$",
         "r": "Substitute the point.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "the point is $(4, -2)$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "f": "[[plot -4 8 -8 8 | grid | line 3,-14 | dash 3,1 | pt 4,-2 e (4, −2)]]",
         "c": "The two lines have the same slope, 3."
        },
        {
         "k": "At $x = 4$ the right side is $0$, which leaves $y = -2$."
        }
       ],
       "ans": "$y + 2 = 3(x - 4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find its $y$-intercept.",
       "sol": [
        {
         "p": "The $y$-intercept is the value of $y$ when $x$ is $0$."
        },
        {
         "w": "$y + 2 = 3(0 - 4)$",
         "r": "Set $x = 0$.",
         "m": "M1"
        },
        {
         "w": "$y = -14$",
         "r": "Subtract $2$ from $-12$.",
         "m": "A1"
        },
        {
         "k": "From $(4, -2)$, going $4$ left at slope $3$ drops $12$, to $-14$."
        }
       ],
       "ans": "$(0, -14)$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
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
     "id": "e4-p8-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Two lines are perpendicular when their slopes",
     "opts": [
      {
       "t": "add to $0$",
       "fb": "This is a reflection, not a right angle.",
       "ok": false,
       "y": "Opposite slopes mirror each other without making a right angle."
      },
      {
       "t": "multiply to $-1$",
       "fb": "One slope is the negative reciprocal of the other.",
       "ok": true
      },
      {
       "t": "are equal",
       "fb": "Equal slopes mean parallel lines.",
       "ok": false,
       "y": "That describes lines that never meet."
      },
      {
       "t": "multiply to $1$",
       "fb": "The product must be negative.",
       "ok": false,
       "y": "Kept the sign positive, which cannot give a quarter turn."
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
     "id": "e4-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which line is parallel to $y = 3x - 4$?",
     "opts": [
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
      },
      {
       "t": "$y = 3x + 7$",
       "fb": "The slopes are equal.",
       "ok": true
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
     "id": "e4-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says the line perpendicular to $y = 2x + 1$ has slope $\\dfrac12$. What is wrong?",
     "opts": [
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
      },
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
     "id": "e4-p8-f1",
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
     "id": "e4-p8-f2",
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
     "id": "e4-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Four lines, one rectangle",
     "stem": "Line $L$ is $y = 2x + 1$. Line $M$ is parallel to $L$ and passes through $(0, -4)$.\n\n[[plot -8 12 -5 10 | grid | line 2,1 | tag 3,7.5 e L | pt 0,-4 e (0, −4) | pt 4,9 e (4, 9)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation of $M$.",
       "sol": [
        {
         "p": "Parallel lines are equally steep. Only the place where they cross the axis differs."
        },
        {
         "w": "Slope $2$",
         "r": "A parallel line has the same slope.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$L$ has slope $2$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$y = 2x - 4$",
         "r": "Use the $y$-intercept $-4$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "the intercept is $-4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "In the picture $M$ stays $5$ units below $L$ all the way along."
        }
       ],
       "ans": "$y = 2x - 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Line $N$ is perpendicular to $L$ and passes through $(4, 9)$. Find its equation.",
       "sol": [
        {
         "p": "A perpendicular line turns the slope upside down and changes its sign. Then use the point."
        },
        {
         "w": "Slope $-\\dfrac12$",
         "r": "Take the negative reciprocal of $2$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$2 \\times \\left(-\\dfrac12\\right) = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$9 = -\\dfrac12 (4) + b$, so $b = 11$",
         "r": "Let $b$ be the $y$-intercept of $N$, and substitute the point.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $-\\dfrac12$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y = -\\dfrac12 x + 11$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 12 -5 13 | grid | line 2,1 | line 2,-4 | dash -0.5,11 | tag 2.5,6 w L | tag 6.6,9 e M | tag 10,6 n N | pt 0,-4 e (0, −4) | pt 4,9 w (4, 9) | pt 0,11 ne b = 11]]",
         "c": ""
        },
        {
         "k": "At $x = 4$ the new line gives $-2 + 11 = 9$."
        }
       ],
       "ans": "$y = -\\dfrac12 x + 11$"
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
   "id": "e4-a-s-m1",
   "type": "mcq",
   "kind": "Point on a line",
   "stem": "Which point is on the line $y = -2x + 5$?",
   "opts": [
    {
     "t": "$(4, -3)$",
     "fb": "$-2(4) + 5 = -3$.",
     "ok": true
    },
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
   "calc": true
  },
  {
   "id": "e4-a-s-m2",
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
     "t": "$2$",
     "fb": "The line goes down, so the slope is negative.",
     "ok": false,
     "y": "Gave a rising slope to a falling line."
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
   "calc": true
  },
  {
   "id": "e4-a-s-m3",
   "type": "mcq",
   "kind": "Spot proportion",
   "stem": "Which table shows $y$ proportional to $x$?",
   "opts": [
    {
     "t": "$x = 1, 3, 4$ and $y = 1, 9, 16$",
     "fb": "This is $y = x^2$.",
     "ok": false,
     "y": "Overlooked that the ratios keep growing."
    },
    {
     "t": "$x = 2, 4, 6$ and $y = 12, 10, 8$",
     "fb": "$y$ goes down, but the ratios change.",
     "ok": false,
     "y": "Thought that any steady pattern counts."
    },
    {
     "t": "$x = 2, 4, 5$ and $y = 7, 14, 17.5$",
     "fb": "Every $\\dfrac{y}{x}$ equals $3.5$.",
     "ok": true
    },
    {
     "t": "$x = 1, 2, 3$ and $y = 5, 7, 9$",
     "fb": "The ratios $\\dfrac{y}{x}$ are not equal.",
     "ok": false,
     "y": "Saw a steady rise and stopped there."
    }
   ],
   "sol": [
    {
     "p": "In a proportional table, $y \\div x$ gives the same number in every column."
    },
    {
     "w": "$\\dfrac72 = \\dfrac{14}{4} = \\dfrac{17.5}{5} = 3.5$",
     "r": "A proportional relationship has the same ratio in every column.",
     "rules": [
      [
       "Proportional relationship",
       "$y = kx$, where $k$ is the constant rate",
       "$y = 3.5x$"
      ]
     ],
     "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
    },
    {
     "k": "Multiplying each $x$ by $3.5$ rebuilds the row $7, 14, 17.5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-m4",
   "type": "mcq",
   "kind": "Read the equation",
   "stem": "For the line $y = 5 - 3x$, the slope and $y$-intercept are",
   "opts": [
    {
     "t": "slope $3$, $y$-intercept $5$",
     "fb": "The minus sign belongs to the slope.",
     "ok": false,
     "y": "Dropped the sign of the slope."
    },
    {
     "t": "slope $5$, $y$-intercept $-3$",
     "fb": "The two are the wrong way round.",
     "ok": false,
     "y": "Read the two numbers the wrong way round."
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
    4
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-m5",
   "type": "mcq",
   "kind": "Intercept",
   "stem": "What is the $x$-intercept of $4x - 5y = 20$?",
   "opts": [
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
    },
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
    5
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-m6",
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
     "t": "$y = -4x - 7$",
     "fb": "This passes through $(0, -7)$.",
     "ok": false,
     "y": "Took the intercept to be negative."
    },
    {
     "t": "$y = 4x + 7$",
     "fb": "This has slope $+4$.",
     "ok": false,
     "y": "Changed the sign of the slope."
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
    6
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-m7",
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
    7
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-m8",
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
     "t": "$y = -\\dfrac14 x - 1$",
     "fb": "That line is perpendicular.",
     "ok": false,
     "y": "That line meets the given one at a right angle."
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
    8
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f1",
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
   "calc": true
  },
  {
   "id": "e4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Same slope",
   "stem": "The line below passes through two marked points.\n\n[[plot -1 7 -1 9 | grid | line 2,-1 | @ 1,1 4,7]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its slope.",
     "sol": [
      {
       "p": "Read the two marked points from the graph, then divide the rise by the run."
      },
      {
       "f": "[[plot -1 7 -1 9 | grid | fn 2*x-1 | slope 1,1 4,7 | pt 1,1 nw (1, 1) | pt 4,7 nw (4, 7)]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{7 - 1}{4 - 1}$",
       "r": "Divide the change in $y$ by the change in $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(1, 1)$ and $(4, 7)$"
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
       "k": "On the graph, each step right goes two steps up."
      }
     ],
     "ans": "$2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A line through $(2, 3)$ and $(6, k)$ has the same slope. Find $k$.",
     "sol": [
      {
       "p": "The words \"same slope\" turn into an equation for $k$."
      },
      {
       "f": "[[plot -1 9 -2 14 | grid | fn 2*x-1 | slope 2,3 6,11 | pt 2,3 nw (2, 3) | pt 6,11 nw (6, k)]]",
       "c": "The run is $4$. The rise is $k - 3$."
      },
      {
       "w": "$\\dfrac{k - 3}{6 - 2} = 2$",
       "r": "Set the slope between the points equal to $2$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(2, 3)$ and $(6, k)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$k = 11$",
       "r": "Multiply by $4$ and add $3$.",
       "m": "A1"
      },
      {
       "k": "From $(2, 3)$, four across at slope $2$ means eight up, to $11$."
      }
     ],
     "ans": "$k = 11$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Paint",
   "stem": "The area $y$ m² that paint covers is proportional to the volume $x$ liters. $12$ liters cover $96$ m².",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $y$.",
     "sol": [
      {
       "p": "The area is proportional to the volume, so one pair of values gives the constant."
      },
      {
       "w": "$k = \\dfrac{96}{12} = 8$",
       "r": "Let $k$ be the area in m² that one liter covers.",
       "m": "M1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$96 = k \\times 12$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "w": "$y = 8x$",
       "r": "Write $y = kx$.",
       "m": "A1"
      },
      {
       "k": "Twelve liters at $8$ m² each cover $96$ m²."
      }
     ],
     "ans": "$y = 8x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much paint covers $200$ m²?",
     "sol": [
      {
       "p": "This time the area is known and the volume is wanted."
      },
      {
       "f": "[[plot 0 32 0 240 | fn 8*x | guide 25,0 25,200 | guide 0,200 25,200 | pt 25,200 nw (?, 200) | xl paint (L) | yl area (m²)]]",
       "c": "Go across from $200$ to the line, then down."
      },
      {
       "w": "$200 = 8x$",
       "r": "Substitute $y = 200$.",
       "m": "M1"
      },
      {
       "w": "$x = 25$ liters",
       "r": "Divide both sides by $8$.",
       "m": "A1"
      },
      {
       "k": "At $8$ m² a liter, $25$ liters cover exactly $200$ m²."
      }
     ],
     "ans": "$25$ liters"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two points",
   "stem": "A line passes through $(3, 1)$ and $(7, 9)$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write its equation in slope-intercept form.",
     "sol": [
      {
       "p": "Get the slope from the two points first, then use one point to find the intercept."
      },
      {
       "f": "[[plot -1 9 -6 11 | grid | fn 2*x-5 | slope 3,1 7,9 | pt 3,1 nw (3, 1) | pt 7,9 nw (7, 9) | tag 5,5.5 nw slope m | pt 0,-5 e (0, b)]]",
       "c": "Let $m$ be the slope and $b$ the $y$-intercept."
      },
      {
       "w": "$m = \\dfrac{9 - 1}{7 - 3} = 2$",
       "r": "Let $m$ be the slope.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(3, 1)$ and $(7, 9)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$1 = 2(3) + b$",
       "r": "Let $b$ be the $y$-intercept, and put in the point $(3, 1)$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = 2x - 5$",
       "r": "Solve for $b = -5$.",
       "m": "A1"
      },
      {
       "k": "Testing the other point: $2(7) - 5 = 9$."
      }
     ],
     "ans": "$y = 2x - 5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $y$ when $x = 10$.",
     "sol": [
      {
       "p": "The equation from (a) gives $y$ for any $x$."
      },
      {
       "w": "$y = 2(10) - 5 = 15$",
       "r": "Substitute $x = 10$.",
       "m": "A1"
      },
      {
       "k": "$10$ is $3$ past $7$, so $y$ is $6$ more than $9$."
      }
     ],
     "ans": "$15$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f7",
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
    7
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Perpendicular",
   "stem": "Line $L$ is $y = 3x - 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write the slope of a line perpendicular to $L$.",
     "sol": [
      {
       "p": "Perpendicular slopes multiply to $-1$."
      },
      {
       "w": "$-\\dfrac13$",
       "r": "Take the negative reciprocal of $3$.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$3 \\times \\left(-\\dfrac13\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "One line rises steeply and the other falls gently, as a right angle needs."
      }
     ],
     "ans": "$-\\dfrac13$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the equation of the line perpendicular to $L$ through $(6, 2)$.",
     "sol": [
      {
       "p": "A point and a slope are exactly what the point-slope form takes."
      },
      {
       "f": "[[plot -3 9 -5 7 | grid | fn 3*x-4 | fd 4-x/3 | pt 6,2 ne (6, 2) | tag 3,5 e L]]",
       "c": "The dashed line goes through $(6, 2)$ and meets $L$ at a right angle."
      },
      {
       "w": "$y - 2 = -\\dfrac13 (x - 6)$",
       "r": "Substitute the slope and the point.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "the point is $(6, 2)$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y - 2 = -\\dfrac13 x + 2$",
       "r": "Multiply out the bracket.",
       "m": "M1"
      },
      {
       "w": "$y = -\\dfrac13 x + 4$",
       "r": "Add $2$ to both sides.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ this gives $-2 + 4 = 2$, the given point."
      }
     ],
     "ans": "$y = -\\dfrac13 x + 4$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A delivery company",
   "stem": "The cost $y$ baht of a delivery of $x$ km is a straight line through $(2, 70)$ and $(6, 150)$.\n\n[[plot 0 8 0 180 | seg 0,30 7.5,180 | pt 2,70 nw (2, 70) | pt 6,150 nw (6, 150) | xl distance x (km) | yl cost y (baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write an equation for $y$.",
     "sol": [
      {
       "p": "The graph is a straight line with two marked points, which is enough for its equation."
      },
      {
       "f": "[[plot 0 8 0 180 | seg 0,30 7.5,180 | slope 2,70 6,150 | pt 0,30 se b | pt 2,70 nw (2, 70) | pt 6,150 nw (6, 150) | name 6,60 slope m | xl distance x (km) | yl cost y (baht)]]",
       "c": ""
      },
      {
       "w": "$m = \\dfrac{150 - 70}{6 - 2} = 20$",
       "r": "Let $m$ be the slope.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(2, 70)$ and $(6, 150)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$70 = 20(2) + b$",
       "r": "Let $b$ be the cost at $0$ km, and put in a point.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 20$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = 20x + 30$",
       "r": "Solve for $b = 30$.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ the equation gives $150$, the second point."
      }
     ],
     "ans": "$y = 20x + 30$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What do the slope and $y$-intercept mean?",
     "sol": [
      {
       "p": "Match each number in $y = 20x + 30$ to something that happens in the story."
      },
      {
       "w": "Each kilometer adds $20$ baht",
       "r": "The slope is the change in cost per kilometer.",
       "m": "A1"
      },
      {
       "w": "There is a fixed fee of $30$ baht",
       "r": "The intercept is the cost at $0$ km.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $20$ and intercept $30$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "A delivery of $1$ km costs $50$ baht: the fee and one kilometer."
      }
     ],
     "ans": "$20$ baht per km, fixed fee $30$ baht"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Is the cost proportional to the distance? Explain.",
     "sol": [
      {
       "p": "A proportional graph is a straight line through the origin. Test that."
      },
      {
       "w": "No, because the line does not pass through $(0, 0)$",
       "r": "A proportional graph starts at the origin.",
       "m": "R1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$x = 0$ would have to give $y = 0$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "Three times the distance, from $2$ to $6$ km, does not triple the cost."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    6,
    3
   ],
   "calc": true
  },
  {
   "id": "e4-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle with the axes",
   "stem": "Line $L$ has equation $2x + y = 10$.\n\n[[plot -2 8 -2 12 | grid | line -2,10 | @ 0,10 5,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the two intercepts of $L$.",
     "sol": [
      {
       "p": "Make one coordinate $0$ to land on an axis."
      },
      {
       "w": "$y = 0$ gives $x = 5$; $x = 0$ gives $y = 10$",
       "r": "Put one letter equal to $0$ each time.",
       "m": "M1"
      },
      {
       "w": "$(5, 0)$ and $(0, 10)$",
       "r": "Write them as points.",
       "m": "A1"
      },
      {
       "k": "The drawn line meets the axes at exactly these two marks."
      }
     ],
     "ans": "$(5, 0)$ and $(0, 10)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the triangle that $L$ makes with the axes.",
     "sol": [
      {
       "p": "The two intercepts are the base and the height of a right triangle."
      },
      {
       "f": "[[plot -2 8 -2 12 | grid | line -2,10 | poly 0,0 5,0 0,10 | tag 2.5,0 s 5 | tag 0,5 w 10]]",
       "c": "The axes give a right angle, so the intercepts are the base and the height."
      },
      {
       "w": "$\\dfrac12 \\times 5 \\times 10$",
       "r": "Use half of base times height.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $5$ and height $10$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$25$ square units",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "A $5$ by $10$ rectangle holds two such triangles."
      }
     ],
     "ans": "$25$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write the equation of the line through $(0, 0)$ perpendicular to $L$.",
     "sol": [
      {
       "p": "First find the slope of $L$ by writing it with $y$ on its own."
      },
      {
       "w": "$L$ is $y = -2x + 10$, so the new slope is $\\dfrac12$",
       "r": "Rearrange $L$ and take the negative reciprocal.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$-2 \\times \\dfrac12 = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "f": "[[plot -4 9 -3 12 | grid | line -2,10 | fd x/2 | pt 0,0 nw | tag 1,8 e L]]",
       "c": "The dashed line goes through $(0, 0)$."
      },
      {
       "w": "$y = \\dfrac12 x$",
       "r": "The line passes through the origin, so nothing is added.",
       "m": "A1"
      },
      {
       "k": "The point $(4, 2)$ lies on the new line and on $L$ as well."
      }
     ],
     "ans": "$y = \\dfrac12 x$"
    }
   ],
   "marks": 6,
   "pages": [
    5,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "e4-b-s-m1",
   "type": "mcq",
   "kind": "Match the graph",
   "stem": "Which equation has this graph?\n\n[[plot -4 6 -4 6 | grid | line -1,2 | @ 0,2 2,0]]",
   "opts": [
    {
     "t": "$y = -x + 2$",
     "fb": "The line goes down and crosses the $y$-axis at $2$.",
     "ok": true
    },
    {
     "t": "$y = x + 2$",
     "fb": "This line goes up.",
     "ok": false,
     "y": "Chose a line that rises."
    },
    {
     "t": "$y = 2x - 1$",
     "fb": "This line goes up and crosses at $-1$.",
     "ok": false,
     "y": "Matched neither the direction nor the crossing."
    },
    {
     "t": "$y = -x - 2$",
     "fb": "This line crosses the $y$-axis at $-2$.",
     "ok": false,
     "y": "Took the intercept with the wrong sign."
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
   "calc": true
  },
  {
   "id": "e4-b-s-m2",
   "type": "mcq",
   "kind": "Slope of a ramp",
   "stem": "A ramp rises $45$ cm over a horizontal distance of $360$ cm. Its slope is\n\n[[geo auto | poly 0,0 8,0 8,1 | rt 8,0 0,0 8,1 | side 8,0 0,0 360 cm | side 8,1 8,0 45 cm]]",
   "opts": [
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
    },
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
   "calc": true
  },
  {
   "id": "e4-b-s-m3",
   "type": "mcq",
   "kind": "Unit rate",
   "stem": "The graph shows the cost of apples. What is the price of one kilogram?\n\n[[plot 0 6 0 300 | seg 0,0 6,270 cc | pt 2,90 nw (2, 90) | pt 4,180 nw (4, 180) | xl apples (kg) | yl cost (baht)]]",
   "opts": [
    {
     "t": "$180$ baht",
     "fb": "That is the price of $4$ kg.",
     "ok": false,
     "y": "Read the higher point without dividing."
    },
    {
     "t": "$45$ baht",
     "fb": "$\\dfrac{90}{2} = 45$.",
     "ok": true
    },
    {
     "t": "$90$ baht",
     "fb": "That is the price of $2$ kg.",
     "ok": false,
     "y": "Read a cost without dividing by the mass."
    },
    {
     "t": "$2$ baht",
     "fb": "That is the number of kilograms.",
     "ok": false,
     "y": "Gave a mass where a price was asked."
    }
   ],
   "sol": [
    {
     "p": "On a graph through the origin, any marked point gives the price of one kilogram."
    },
    {
     "w": "$\\dfrac{90}{2} = \\dfrac{180}{4} = 45$ baht per kg",
     "r": "Divide the cost by the mass at either point.",
     "rules": [
      [
       "Proportional relationship",
       "$y = kx$, where $k$ is the constant rate",
       "cost $=$ price $\\times$ mass"
      ]
     ],
     "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
    },
    {
     "k": "Four kilograms at $45$ baht each come to $180$ baht."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-m4",
   "type": "mcq",
   "kind": "Match the graph",
   "stem": "Which equation has this graph?\n\n[[plot -3 8 -5 4 | grid | line 0.5,-2 | pt 0,-2 se (0, −2) | pt 4,0 se (4, 0)]]",
   "opts": [
    {
     "t": "$y = \\dfrac12 x + 4$",
     "fb": "$4$ is the $x$-intercept, not the $y$-intercept.",
     "ok": false,
     "y": "Read where it crosses the other axis as $b$."
    },
    {
     "t": "$y = -\\dfrac12 x - 2$",
     "fb": "This line goes down.",
     "ok": false,
     "y": "Chose a line that falls."
    },
    {
     "t": "$y = \\dfrac12 x - 2$",
     "fb": "It crosses at $-2$ and rises $1$ for every $2$ across.",
     "ok": true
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
    4
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-m5",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "A line has intercepts $(6, 0)$ and $(0, -2)$. Its equation is",
   "opts": [
    {
     "t": "$3x - y = 6$",
     "fb": "This has intercepts $(2, 0)$ and $(0, -6)$.",
     "ok": false,
     "y": "That line crosses the axes at other places."
    },
    {
     "t": "$x - 3y = 6$",
     "fb": "Both points make it true.",
     "ok": true
    },
    {
     "t": "$x + 3y = 6$",
     "fb": "This has $y$-intercept $2$.",
     "ok": false,
     "y": "This crosses the $y$-axis above zero."
    },
    {
     "t": "$6x - 2y = 1$",
     "fb": "Neither point makes it true.",
     "ok": false,
     "y": "Did not test either point."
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
    5
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-m6",
   "type": "mcq",
   "kind": "From a table",
   "stem": "Which equation matches the table?\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ |\n| $y$ ¦ $3$ ¦ $8$ ¦ $13$ |",
   "opts": [
    {
     "t": "$y = 5x + 3$",
     "fb": "$y$ goes up by $5$ and starts at $3$.",
     "ok": true
    },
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
    6
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-m7",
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
     "t": "$(1, -4)$",
     "fb": "Then both sides are $0$.",
     "ok": true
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
    7
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-m8",
   "type": "mcq",
   "kind": "Perpendicular",
   "stem": "Which pair of lines is perpendicular?",
   "opts": [
    {
     "t": "$y = \\dfrac23 x + 1$ and $y = -\\dfrac32 x + 4$",
     "fb": "The slopes multiply to $-1$.",
     "ok": true
    },
    {
     "t": "$y = 2x + 1$ and $y = 2x - 1$",
     "fb": "These are parallel.",
     "ok": false,
     "y": "Confused equal slopes with a right angle."
    },
    {
     "t": "$y = \\dfrac23 x + 1$ and $y = \\dfrac32 x + 4$",
     "fb": "The product of the slopes is $+1$.",
     "ok": false,
     "y": "Flipped the fraction but kept the sign."
    },
    {
     "t": "$y = 5x$ and $y = -5x$",
     "fb": "The product of the slopes is $-25$.",
     "ok": false,
     "y": "Changed the sign without flipping."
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
    8
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f1",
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
   "calc": true
  },
  {
   "id": "e4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Which road is steeper",
   "stem": "Road A rises $12$ m for every $150$ m of horizontal distance. Road B has these measurements.\n\n| Horizontal (m) ¦ $0$ ¦ $50$ ¦ $100$ |\n| Height (m) ¦ $0$ ¦ $4.5$ ¦ $9$ |",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Which road is steeper? Show how you know.",
     "sol": [
      {
       "p": "Steepness is rise divided by run. Find that number for each road."
      },
      {
       "w": "Road A: $\\dfrac{12}{150} = 0.08$",
       "r": "Divide the rise by the run.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise over run for Road A"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Road B: $\\dfrac{4.5}{50} = 0.09$",
       "r": "Use two columns of the table.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "between the first two columns"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Road B",
       "r": "It has the larger slope.",
       "m": "R1"
      },
      {
       "k": "Over $300$ m across, A climbs $24$ m and B climbs $27$ m."
      }
     ],
     "ans": "Road B"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How high is Road B after $400$ m of horizontal distance?",
     "sol": [
      {
       "p": "Road B gains $0.09$ m in height for each meter across."
      },
      {
       "w": "$0.09 \\times 400 = 36$ m",
       "r": "Multiply the slope by the distance.",
       "m": "A1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "height $=$ slope $\\times$ distance"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "The distance is $4$ lots of $100$ m, and each lot rises $9$ m."
      }
     ],
     "ans": "$36$ m"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two shops",
   "stem": "Shop P sells apples as shown in the table. Shop Q's prices are $y = 42x$, with $y$ baht for $x$ kg.\n\n| Mass (kg) ¦ $2$ ¦ $5$ |\n| Cost (baht) ¦ $90$ ¦ $225$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which shop is cheaper for each kilogram?",
     "sol": [
      {
       "p": "Compare the price of one kilogram at each shop."
      },
      {
       "w": "Shop P: $\\dfrac{90}{2} = 45$ baht per kg",
       "r": "Divide cost by mass. Shop Q charges $42$ per kg.",
       "m": "M1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "Shop P is $y = 45x$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "w": "Shop Q",
       "r": "$42$ is less than $45$.",
       "m": "R1"
      },
      {
       "k": "Five kilograms cost $225$ baht at P but only $210$ baht at Q."
      }
     ],
     "ans": "Shop Q"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much is saved by buying $6$ kg at the cheaper shop?",
     "sol": [
      {
       "p": "Work out both bills for $6$ kg."
      },
      {
       "w": "$6 \\times 45 - 6 \\times 42$",
       "r": "Find both costs and subtract.",
       "m": "M1"
      },
      {
       "w": "$18$ baht",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "k": "Each kilogram saves $3$ baht, and there are $6$ of them."
      }
     ],
     "ans": "$18$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Gym fees",
   "stem": "A gym member has paid $2100$ baht in total after $3$ months and $4600$ baht after $8$ months. The cost grows by the same amount each month.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write an equation for the total cost $y$ after $x$ months.",
     "sol": [
      {
       "p": "The cost grows by the same amount each month, so the graph is a straight line through two points."
      },
      {
       "f": "[[plot 0 10 0 6000 | step 2 1000 | fn 500*x+600 | slope 3,2100 8,4600 | pt 3,2100 nw (3, 2100) | pt 8,4600 nw (8, 4600) | pt 0,600 se (0, b) | tag 5.5,3700 nw slope m | xl months | yl total cost (baht)]]",
       "c": "Let $m$ be the slope and $b$ the starting cost. The cost rises $2500$ baht in $5$ months, so $m$ is that rise over the run."
      },
      {
       "w": "$m = \\dfrac{4600 - 2100}{8 - 3} = 500$",
       "r": "Let $m$ be the cost for each month.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "months across and baht up"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$2100 = 500(3) + b$",
       "r": "Let $b$ be the cost at $0$ months, and put in one point.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 500$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = 500x + 600$",
       "r": "Solve for $b = 600$.",
       "m": "A1"
      },
      {
       "k": "After $8$ months the equation gives $4000 + 600$ baht."
      }
     ],
     "ans": "$y = 500x + 600$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What does the $y$-intercept mean?",
     "sol": [
      {
       "p": "The $y$-intercept is what has been paid before any month passes."
      },
      {
       "w": "A joining fee of $600$ baht",
       "r": "It is the cost at $0$ months.",
       "m": "R1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$b = 600$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "Three months add $1500$ baht to the fee, giving $2100$."
      }
     ],
     "ans": "A $600$ baht joining fee"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f7",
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
    7
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A right angle",
   "stem": "A triangle has corners $A(0, 0)$, $B(6, 2)$ and $C(5, 5)$.\n\n[[plot -1 8 -1 7 | grid | seg 0,0 6,2 cc | seg 6,2 5,5 cc | seg 0,0 5,5 cc | pt 0,0 sw A | pt 6,2 e B | pt 5,5 n C]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slopes of $AB$ and $BC$.",
     "sol": [
      {
       "p": "Find the slope of each side from its end points."
      },
      {
       "w": "Slope of $AB$: $\\dfrac{2}{6} = \\dfrac13$",
       "r": "Go from $A$ to $B$.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $A$ and $B$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope of $BC$: $\\dfrac{5 - 2}{5 - 6} = -3$",
       "r": "Go from $B$ to $C$.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $B$ and $C$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "$AB$ rises gently and $BC$ falls steeply, just as drawn."
      }
     ],
     "ans": "$\\dfrac13$ and $-3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that the triangle has a right angle at $B$.",
     "sol": [
      {
       "p": "Two sides meet at a right angle if their slopes multiply to $-1$."
      },
      {
       "w": "$\\dfrac13 \\times (-3) = -1$",
       "r": "Multiply the two slopes.",
       "m": "M1"
      },
      {
       "w": "So $AB$ and $BC$ are perpendicular, giving a right angle at $B$",
       "r": "A product of $-1$ means the lines are perpendicular.",
       "m": "R1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$\\dfrac13$ and $-3$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "One slope is the other turned upside down with its sign changed."
      }
     ],
     "ans": "AG"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Two seedlings",
   "stem": "Seedling A is $6$ cm tall and grows $1.5$ cm each week. Seedling B's height is in the table.\n\n| Week ¦ $0$ ¦ $2$ ¦ $4$ |\n| Height (cm) ¦ $2$ ¦ $7$ ¦ $12$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which seedling grows faster?",
     "sol": [
      {
       "p": "Find how many centimeters each seedling grows in one week."
      },
      {
       "w": "B grows $\\dfrac{7 - 2}{2} = 2.5$ cm each week",
       "r": "Find the slope from the table.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "weeks across and height up"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Seedling B",
       "r": "$2.5$ is more than $1.5$.",
       "m": "A1"
      },
      {
       "k": "In $4$ weeks B gains $10$ cm while A gains only $6$ cm."
      }
     ],
     "ans": "B"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write an equation for each height $h$ after $t$ weeks.",
     "sol": [
      {
       "p": "Each height is the starting height plus the weekly growth times the number of weeks."
      },
      {
       "w": "$h_A = 1.5t + 6$",
       "r": "Let $h_A$ be the height of seedling $A$ after $t$ weeks.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "A starts at $6$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$h_B = 2.5t + 2$",
       "r": "Let $h_B$ be the height of seedling $B$ after $t$ weeks.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "B starts at $2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "Setting $t = 0$ gives back the starting heights, $6$ cm and $2$ cm."
      }
     ],
     "ans": "$h_A = 1.5t + 6$, $h_B = 2.5t + 2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "After how many weeks are they the same height?",
     "sol": [
      {
       "p": "Equal heights means equal expressions."
      },
      {
       "f": "[[plot 0 7 0 18 | fn 1.5*x+6 | fd 2.5*x+2 | pt 4,12 se (?, 12) | tag 1,7.5 nw A | tag 1,4.5 se B | xl weeks | yl height (cm)]]",
       "c": "Seedling B starts shorter and catches up."
      },
      {
       "w": "$1.5t + 6 = 2.5t + 2$",
       "r": "Set the two heights equal.",
       "m": "M1"
      },
      {
       "w": "$t = 4$ weeks",
       "r": "Solve the equation.",
       "m": "A1"
      },
      {
       "k": "Each seedling is then $12$ cm tall."
      }
     ],
     "ans": "$4$ weeks"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    4
   ],
   "calc": true
  },
  {
   "id": "e4-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A parallel line",
   "stem": "A line passes through $(4, 5)$ and is parallel to $y = -\\dfrac12 x + 3$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its equation in slope-intercept form.",
     "sol": [
      {
       "p": "A parallel line keeps the slope $-\\dfrac12$, so only the point is new."
      },
      {
       "f": "[[plot -2 15 -1 9 | grid | line -0.5,7 | dash -0.5,3 | pt 4,5 ne (4, 5)]]",
       "c": "The new line has the same slope as the dashed line, but goes through $(4, 5)$."
      },
      {
       "w": "$y - 5 = -\\dfrac12 (x - 4)$",
       "r": "Use the same slope with the given point.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "the point is $(4, 5)$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = -\\dfrac12 x + 7$",
       "r": "Multiply out and add $5$.",
       "m": "A1"
      },
      {
       "k": "Putting in $x = 4$ gives $-2 + 7 = 5$."
      }
     ],
     "ans": "$y = -\\dfrac12 x + 7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find where it crosses each axis.",
     "sol": [
      {
       "p": "On each axis one of the coordinates is zero."
      },
      {
       "w": "$y = 0$ gives $x = 14$",
       "r": "Solve $0 = -\\dfrac12 x + 7$.",
       "m": "A1"
      },
      {
       "w": "$x = 0$ gives $y = 7$",
       "r": "Read the constant term.",
       "m": "A1"
      },
      {
       "k": "From $(0, 7)$, a slope of $-\\dfrac12$ takes $14$ steps to fall to $0$."
      }
     ],
     "ans": "$(14, 0)$ and $(0, 7)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the area of the triangle this line makes with the axes.",
     "sol": [
      {
       "p": "The intercepts give the two sides that meet at the origin."
      },
      {
       "f": "[[plot -2 16 -2 9 | grid | tri 0,0 14,0 0,7 | line -0.5,7 | pt 14,0 ne (14, 0) | pt 0,7 ne (0, 7)]]",
       "c": "The axes meet at a right angle, so the intercepts give the base and the height."
      },
      {
       "w": "$\\dfrac12 \\times 14 \\times 7$",
       "r": "Use half of base times height.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $14$ and height $7$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$49$ square units",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "It is half of $98$, the area of the surrounding rectangle."
      }
     ],
     "ans": "$49$"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    5
   ],
   "calc": true
  }
 ]
};
