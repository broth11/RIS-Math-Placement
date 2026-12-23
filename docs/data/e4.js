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
       "ok": false
      },
      {
       "t": "$(-1, -1)$",
       "fb": "$x = -1$ gives $y = -5$.",
       "ok": false
      },
      {
       "t": "$(4, 5)$",
       "fb": "$2(4) - 3 = 5$.",
       "ok": true
      },
      {
       "t": "$(5, 4)$",
       "fb": "The coordinates are reversed. $x = 5$ gives $y = 7$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 7 -5 8 | grid | line 2,-3 | pt 4,5 w (4, 5)]]",
       "c": ""
      },
      {
       "w": "$x = 4$: $y = 2(4) - 3 = 5$",
       "r": "Substitute the $x$-value and compare with the $y$-value."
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
       "ok": false
      },
      {
       "t": "A horizontal line through $(0, -2)$",
       "fb": "That is $y = -2$.",
       "ok": false
      },
      {
       "t": "A vertical line through $(-2, 0)$",
       "fb": "Every point on it has $x = -2$.",
       "ok": true
      },
      {
       "t": "A line through the origin with slope $-2$",
       "fb": "That is $y = -2x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | vl -2 | pt -2,0 nw (−2, 0)]]",
       "c": "Every point with x = −2 is on this vertical line."
      },
      {
       "w": "$x$ is always $-2$, $y$ can be any number",
       "r": "Read what the equation fixes."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-1 + 4$ is not $5$.",
       "ok": false
      },
      {
       "t": "At $x = 1$, $y$ should be $3$",
       "fb": "$-1 + 4 = 3$.",
       "ok": true
      },
      {
       "t": "$(0, 4)$ should be $(0, -4)$",
       "fb": "$-0 + 4 = 4$.",
       "ok": false
      }
     ],
     "sol": [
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
         "w": "$y = 2(-1) + 1 = -1$ and $y = 2(0) + 1 = 1$",
         "r": "Substitute each value of $x$.",
         "m": "M1"
        },
        {
         "w": "$y = 2(2) + 1 = 5$",
         "r": "Do the same for $x = 2$.",
         "m": "A1"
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
         "w": "$2(3) + 1 = 7 \\ne 6$, so no",
         "r": "Substitute $x = 3$ and compare with $6$.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 6 -3 9 | grid | line 2,1 | dots -1,-1 0,1 2,5 | pt 3,6 se (3, 6)]]",
         "c": "(3, 6) is just below the line. The line passes through (3, 7)."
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
         "w": "Points $(0, -2)$ and $(3, 4)$",
         "r": "Read two points from the graph.",
         "m": "M1"
        },
        {
         "w": "$y = 2x - 2$, because $2(3) - 2 = 4$ and $2(0) - 2 = -2$",
         "r": "Check both points in the equation.",
         "m": "A1"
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
         "w": "$0 = 2x - 2$",
         "r": "On the $x$-axis, $y = 0$.",
         "m": "M1"
        },
        {
         "w": "$x = 1$",
         "r": "Add $2$ to both sides, then divide by $2$.",
         "m": "A1"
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
         "w": "$-4(-2) + 3 = 11$",
         "r": "Substitute $x = -2$.",
         "m": "M1"
        },
        {
         "w": "Yes, because the result equals $11$",
         "r": "Compare with the $y$-coordinate.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "the change in $x$ divided by the change in $y$",
       "fb": "This is run over rise.",
       "ok": false
      },
      {
       "t": "the change in $y$ plus the change in $x$",
       "fb": "Slope is a ratio, not a sum.",
       "ok": false
      },
      {
       "t": "the change in $y$ divided by the change in $x$",
       "fb": "Rise over run.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -1 6 | grid | line 0.6,1 | slope 0,1 5,4]]",
       "c": "Here the slope is 3 ÷ 5."
      },
      {
       "w": "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "r": "Recall the slope formula."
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
       "ok": false
      },
      {
       "t": "The points must be swapped",
       "fb": "Either order works if it is used for both top and bottom.",
       "ok": false
      },
      {
       "t": "Slope uses a sum, not a difference",
       "fb": "It uses differences.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 8 0 13 | line 2,-1 | slope 2,3 6,11 | pt 2,3 nw (2, 3) | pt 6,11 nw (6, 11)]]",
       "c": "The rise is 8 and the run is 4, so the slope is 2."
      },
      {
       "w": "$m = \\dfrac{11 - 3}{6 - 2} = 2$",
       "r": "Put the change in $y$ on top."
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
       "ok": false
      },
      {
       "t": "$y = 4$",
       "fb": "It is horizontal, so $y$ never changes.",
       "ok": true
      },
      {
       "t": "$y = x$",
       "fb": "Its slope is $1$.",
       "ok": false
      },
      {
       "t": "$y = 4x$",
       "fb": "Its slope is $4$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -2 7 | grid | line 0,4 | tag 3,4 n y = 4]]",
       "c": "A horizontal line does not rise, so its slope is 0."
      },
      {
       "w": "$y = 4$ has the same $y$ everywhere",
       "r": "The change in $y$ is $0$, so the slope is $0$."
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
         "w": "$m = \\dfrac{14 - 2}{5 - 1}$",
         "r": "Use the change in $y$ over the change in $x$.",
         "m": "M1"
        },
        {
         "w": "$m = 3$",
         "r": "Divide $12$ by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 7 0 16 | line 3,-1 | slope 1,2 5,14 | pt 1,2 w (1, 2) | pt 5,14 w (5, 14)]]",
         "c": ""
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
         "w": "$m = \\dfrac{-3 - 5}{1 - (-3)}$",
         "r": "Subtract in the same order on top and bottom.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{-8}{4} = -2$",
         "r": "Carry out the division.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 3 -5 7 | grid | line -2,-1 | slope -3,5 1,-3 | pt -3,5 e (−3, 5) | pt 1,-3 e (1, −3)]]",
         "c": "The line falls 8 units over a run of 4."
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
         "w": "Points $(0, 2)$ and $(4, 4)$",
         "r": "Read two points on grid corners.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{4 - 2}{4 - 0} = \\dfrac12$",
         "r": "Divide the rise by the run.",
         "m": "A1"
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
         "w": "$\\dfrac{2}{10} = 0.2$ and $\\dfrac{1.5}{6} = 0.25$",
         "r": "Find each slope as rise over run.",
         "m": "M1"
        },
        {
         "w": "The second ramp is steeper, because $0.25 > 0.2$",
         "r": "Compare the two slopes.",
         "m": "R1"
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
         "w": "$\\dfrac{k - 4}{5 - 1} = 2$",
         "r": "Write the slope formula with the unknown $k$.",
         "m": "M1"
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
         "f": "[[plot 0 10 0 22 | line 2,2 | slope 1,4 5,12 | pt 1,4 nw (1, 4) | pt 5,12 nw (5, k)]]",
         "c": ""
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
         "w": "From $(5, 12)$, run $4$ gives rise $8$, so $(9, 20)$",
         "r": "Use the slope $2$ to move from a known point.",
         "m": "M1"
        },
        {
         "w": "Yes",
         "r": "The point matches.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y = 4x$",
       "fb": "It has the form $y = kx$.",
       "ok": true
      },
      {
       "t": "$y = x^2$",
       "fb": "This is not a line.",
       "ok": false
      },
      {
       "t": "$y = 4x + 1$",
       "fb": "The line does not pass through the origin.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 4 -2 12 | line 4,0 | pt 0,0 se (0, 0) | pt 2,8 nw (2, 8)]]",
       "c": "y = 4x is a line through the origin."
      },
      {
       "w": "$y = kx$ with $k = 4$",
       "r": "Compare with the form $y = kx$."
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
       "ok": false
      },
      {
       "t": "is a horizontal line",
       "fb": "Then $y$ would not change with $x$.",
       "ok": false
      },
      {
       "t": "crosses the $y$-axis at $1$",
       "fb": "It crosses at $0$.",
       "ok": false
      },
      {
       "t": "is a line through the origin",
       "fb": "When $x = 0$, $y = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 4 -2 12 | line 3,0 | dash 3,3 | pt 0,0 se (0, 0)]]",
       "c": "The solid line passes through the origin, so it is proportional. The dashed line is not."
      },
      {
       "w": "$y = k(0) = 0$",
       "r": "Substitute $x = 0$."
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
       "ok": false
      },
      {
       "t": "The ratio $\\dfrac{y}{x}$ is constant, so $y = 4.5x$",
       "fb": "Check: $4.5(4) = 18$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$4 + 7 = 11$, not $18$.",
       "ok": false
      },
      {
       "t": "The rule should be $y = 9x$",
       "fb": "$9(2) = 18$, not $9$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 8 0 30 | line 4.5,0 | dots 2,9 4,18 6,27]]",
       "c": "The points are on a line through the origin."
      },
      {
       "w": "$\\dfrac{9}{2} = \\dfrac{18}{4} = \\dfrac{27}{6} = 4.5$",
       "r": "Divide each $y$ by its $x$."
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
         "w": "$k = \\dfrac{18}{6} = 3$",
         "r": "Divide $y$ by $x$ to find the constant.",
         "m": "M1"
        },
        {
         "w": "$y = 3x$",
         "r": "Write $y = kx$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 36 | line 3,0 | pt 6,18 nw (6, 18)]]",
         "c": ""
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
         "w": "$y = 3(11) = 33$",
         "r": "Substitute $x = 11$.",
         "m": "A1"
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
         "w": "$\\dfrac{90}{6}$",
         "r": "Divide pages by minutes.",
         "m": "M1"
        },
        {
         "w": "$15$ pages per minute",
         "r": "Work out the division.",
         "m": "A1"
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
         "w": "B prints $18$ pages per minute, which is faster",
         "r": "Read the slope of $y = 18x$.",
         "m": "A1"
        },
        {
         "w": "$10(18 - 15) = 30$ pages",
         "r": "Multiply the difference in rates by $10$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 200 | line 15,0 | dash 18,0 | pt 10,150 se A: 150 | pt 10,180 nw B: 180 | xl minutes | yl pages]]",
         "c": ""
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
         "w": "$\\dfrac{70}{2}$",
         "r": "Divide the cost at a marked point by the mass.",
         "m": "M1"
        },
        {
         "w": "$35$ baht per kg",
         "r": "Work out the division.",
         "m": "A1"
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
         "w": "Graph price: $5 \\times 35 = 175$ baht",
         "r": "Use $y = 35x$ with $x = 5$.",
         "m": "M1"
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
       "ok": false
      },
      {
       "t": "The change in $y$",
       "fb": "The change in $y$ per step is $m$.",
       "ok": false
      },
      {
       "t": "The $y$-intercept",
       "fb": "The value of $y$ when $x = 0$.",
       "ok": true
      },
      {
       "t": "The slope",
       "fb": "The slope is $m$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = 0$ gives $y = m(0) + b = b$",
       "r": "Substitute $x = 0$."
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
       "ok": false
      },
      {
       "t": "Slope $-3$, $y$-intercept $5$",
       "fb": "Read $m$ and $b$ from $y = mx + b$.",
       "ok": true
      },
      {
       "t": "Slope $3$, $y$-intercept $5$",
       "fb": "The minus sign belongs to the slope.",
       "ok": false
      },
      {
       "t": "Slope $-3$, $y$-intercept $-5$",
       "fb": "The sign of $5$ is positive.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 5 -4 8 | grid | line -3,5 | slope 0,5 2,-1 | pt 0,5 ne (0, 5)]]",
       "c": ""
      },
      {
       "w": "$m = -3$, $b = 5$",
       "r": "Compare with $y = mx + b$."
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
       "ok": false
      },
      {
       "t": "The point $(0, 2)$",
       "fb": "$2$ is the slope.",
       "ok": false
      },
      {
       "t": "The point $(0, -4)$",
       "fb": "The $y$-intercept is the easiest start, then use the slope.",
       "ok": true
      },
      {
       "t": "The point $(2, 0)$ first, then use slope $-4$",
       "fb": "The slope is $2$, not $-4$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 6 -5 4 | grid | line 2,-4 | pt 0,-4 se (0, −4) | guide 0,-4 1,-4 | guide 1,-4 1,-2 | pt 1,-2 e (1, −2)]]",
       "c": "Start at (0, −4). The slope tells you to go 1 right and 2 up."
      },
      {
       "w": "$b = -4$, so plot $(0, -4)$",
       "r": "Start at the $y$-intercept."
      },
      {
       "w": "From there, go right $1$ and up $2$",
       "r": "Use the slope $2$."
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
         "w": "Slope $4$",
         "r": "Read the number in front of $x$.",
         "m": "A1"
        },
        {
         "w": "$y$-intercept $-8$",
         "r": "Read the constant term with its sign.",
         "m": "A1"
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
         "w": "Start height $24$, rate $-3$",
         "r": "The starting value is the $y$-intercept and the rate of change is the slope.",
         "m": "M1"
        },
        {
         "w": "$h = -3t + 24$",
         "r": "Put them in slope-intercept form.",
         "m": "A1"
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
         "w": "$V_A = 4t + 50$",
         "r": "Use the start value and the rate for Tank A.",
         "m": "A1"
        },
        {
         "w": "$V_B = -2t + 110$",
         "r": "A draining rate is negative.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$(4, 0)$",
       "fb": "$12 \\div 2 = 6$, not $4$.",
       "ok": false
      },
      {
       "t": "$(0, 4)$",
       "fb": "This is the $y$-intercept.",
       "ok": false
      },
      {
       "t": "$(6, 0)$",
       "fb": "Set $y = 0$: $2x = 12$.",
       "ok": true
      }
     ],
     "sol": [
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
       "ok": false
      },
      {
       "t": "Set $x = 0$",
       "fb": "The $y$-axis is where $x = 0$.",
       "ok": true
      },
      {
       "t": "Set $y = 0$",
       "fb": "That gives the $x$-intercept.",
       "ok": false
      },
      {
       "t": "Set $x = y$",
       "fb": "That finds where the line meets $y = x$.",
       "ok": false
      }
     ],
     "sol": [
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
       "ok": false
      },
      {
       "t": "The constant should be $-6$",
       "fb": "$6$ keeps its sign.",
       "ok": false
      },
      {
       "t": "The $x$ and $y$ should be swapped",
       "fb": "They stay where they are.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = -3x + 6$",
       "r": "Subtract $3x$ from both sides."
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
         "w": "$y = 0$: $4x = 8$, so $x = 2$",
         "r": "Set $y = 0$ to find the $x$-intercept.",
         "m": "A1"
        },
        {
         "w": "$x = 0$: $2y = 8$, so $y = 4$",
         "r": "Set $x = 0$ to find the $y$-intercept.",
         "m": "A1"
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
         "w": "$2y = -4x + 8$",
         "r": "Subtract $4x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = -2x + 4$",
         "r": "Divide every term by $2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 5 -3 6 | grid | line -2,4 | pt 2,0 ne (2, 0) | pt 0,4 ne (0, 4)]]",
         "c": ""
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
         "w": "$15p + 45n = 180$",
         "r": "The pen cost plus the notebook cost is the total.",
         "m": "A1"
        },
        {
         "w": "Also $p + 3n = 12$",
         "r": "Divide every term by $15$ to simplify the equation.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the intercepts.",
       "sol": [
        {
         "w": "$y = 0$: $x = 8$",
         "r": "Set $y = 0$.",
         "m": "A1"
        },
        {
         "w": "$x = 0$: $y = 6$",
         "r": "Set $x = 0$.",
         "m": "A1"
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
         "f": "[[plot -2 10 -1 8 | grid | tri 0,0 8,0 0,6 | line -0.75,6 | pt 8,0 ne (8, 0) | pt 0,6 ne (0, 6)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac12 \\times 8 \\times 6$",
         "r": "Use the intercepts as the base and the height.",
         "m": "M1"
        },
        {
         "w": "$24$ square units",
         "r": "Multiply.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y = 2x - 7$",
       "fb": "$m = 2$, $b = -7$.",
       "ok": true
      },
      {
       "t": "$y = -2x - 7$",
       "fb": "The slope is positive.",
       "ok": false
      },
      {
       "t": "$y = 2x + 7$",
       "fb": "The intercept is negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = mx + b$ with $m = 2$, $b = -7$",
       "r": "Substitute the values."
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
       "ok": false
      },
      {
       "t": "The distance between the points",
       "fb": "It does not give the slope.",
       "ok": false
      },
      {
       "t": "The midpoint of the points",
       "fb": "It does not give the slope.",
       "ok": false
      },
      {
       "t": "The slope",
       "fb": "Then use $(0, 3)$ for the intercept.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 6 0 12 | line 3,3 | slope 0,3 2,9 | pt 0,3 nw (0, 3) | pt 2,9 nw (2, 9)]]",
       "c": ""
      },
      {
       "w": "$m = \\dfrac{9 - 3}{2 - 0} = 3$",
       "r": "Find the slope."
      },
      {
       "w": "$y = 3x + 3$",
       "r": "The point $(0, 3)$ gives the intercept."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$x = 1$ would give $y = 10$.",
       "ok": false
      },
      {
       "t": "The slope should be $-4$",
       "fb": "The slope is given as $4$.",
       "ok": false
      },
      {
       "t": "$6$ is not the $y$-intercept",
       "fb": "The point $(1, 6)$ is not on the $y$-axis. $b = 2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 5 -1 11 | line 4,2 | pt 1,6 nw (1, 6) | pt 0,2 se (0, 2)]]",
       "c": "The line passes through (1, 6), but it crosses the y-axis at (0, 2)."
      },
      {
       "w": "$6 = 4(1) + b$, so $b = 2$",
       "r": "Substitute the point to find $b$."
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
         "w": "$y = -5x + 2$",
         "r": "Put the values into $y = mx + b$.",
         "m": "A1"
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
         "w": "$m = \\dfrac{8 - (-1)}{3 - 0} = 3$",
         "r": "Find the slope.",
         "m": "M1"
        },
        {
         "w": "$y = 3x - 1$",
         "r": "The point $(0, -1)$ gives $b = -1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 5 -4 10 | line 3,-1 | slope 0,-1 3,8 | pt 0,-1 w (0, −1) | pt 3,8 nw (3, 8)]]",
         "c": ""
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
         "w": "$m = \\dfrac{16 - 7}{5 - 2} = 3$",
         "r": "Find the slope.",
         "m": "M1"
        },
        {
         "w": "$7 = 3(2) + b$, so $b = 1$",
         "r": "Substitute $(2, 7)$ to find the intercept.",
         "m": "M1"
        },
        {
         "w": "$y = 3x + 1$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 8 0 20 | line 3,1 | slope 2,7 5,16 | pt 2,7 nw (2, 7) | pt 5,16 nw (5, 16)]]",
         "c": ""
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
         "w": "$m = \\dfrac{20 - 11}{5 - 2} = 3$",
         "r": "Find the growth per week.",
         "m": "M1"
        },
        {
         "w": "$h = 3w + 5$",
         "r": "Use $(2, 11)$: $11 = 3(2) + b$, so $b = 5$.",
         "m": "A1"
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
         "w": "$m = \\dfrac{9 - 1}{6 - 2} = 2$",
         "r": "Find the slope from the two points.",
         "m": "M1"
        },
        {
         "w": "$y = 2x - 3$",
         "r": "Use $(2, 1)$: $1 = 2(2) + b$, so $b = -3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -4 12 | line 2,-3 | slope 2,1 6,9 | pt 2,1 nw (2, 1) | pt 6,9 nw (6, 9)]]",
         "c": ""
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
         "w": "$17 = 2x - 3$",
         "r": "Substitute $y = 17$.",
         "m": "M1"
        },
        {
         "w": "$x = 10$",
         "r": "Add $3$, then divide by $2$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y - y_1 = m(x - x_1)$",
       "fb": "This is point-slope form.",
       "ok": true
      },
      {
       "t": "$y + y_1 = m(x + x_1)$",
       "fb": "The signs are reversed.",
       "ok": false
      },
      {
       "t": "$y = mx_1 + y_1$",
       "fb": "This gives one number, not a line.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{y - y_1}{x - x_1} = m$",
       "r": "The slope between a general point and the known point is $m$."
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
       "ok": false
      },
      {
       "t": "$y - 5 = 3(x + 2)$",
       "fb": "$x - (-2) = x + 2$.",
       "ok": true
      },
      {
       "t": "$y + 5 = 3(x - 2)$",
       "fb": "Both signs are reversed.",
       "ok": false
      },
      {
       "t": "$y - 2 = 3(x + 5)$",
       "fb": "The coordinates are swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 4 -2 12 | line 3,11 | slope -2,5 0,11 | pt -2,5 nw (−2, 5)]]",
       "c": ""
      },
      {
       "w": "$y - 5 = 3(x - (-2))$",
       "r": "Substitute $m = 3$ and $(-2, 5)$."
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
       "ok": false
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The coordinates are swapped.",
       "ok": false
      },
      {
       "t": "$(1, -4)$",
       "fb": "Read $(x_1, y_1)$ with the signs reversed.",
       "ok": true
      },
      {
       "t": "$(-1, 4)$",
       "fb": "Both signs are reversed wrongly.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 5 -8 4 | grid | line -2,-2 | pt 1,-4 ne (1, −4)]]",
       "c": ""
      },
      {
       "w": "$y - (-4) = -2(x - 1)$",
       "r": "Compare with $y - y_1 = m(x - x_1)$."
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
         "w": "$y - (-1) = 4(x - 3)$",
         "r": "Substitute $m = 4$ and the point.",
         "m": "M1"
        },
        {
         "w": "$y + 1 = 4(x - 3)$",
         "r": "Write $-(-1)$ as $+1$.",
         "m": "A1"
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
         "w": "$y + 1 = 4x - 12$",
         "r": "Multiply out the bracket.",
         "m": "M1"
        },
        {
         "w": "$y = 4x - 13$",
         "r": "Subtract $1$ from both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -14 6 | line 4,-13 | pt 3,-1 se (3, −1) | pt 0,-13 ne (0, −13)]]",
         "c": ""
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
         "w": "$m = \\dfrac{0 - 8}{3 - (-1)} = -2$",
         "r": "Find the slope.",
         "m": "M1"
        },
        {
         "w": "$y - 0 = -2(x - 3)$",
         "r": "Use the point $(3, 0)$.",
         "m": "A1"
        },
        {
         "n": "Using $(-1, 8)$ gives $y - 8 = -2(x + 1)$, which is the same line."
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
         "w": "Slope $3$",
         "r": "Parallel lines have equal slopes.",
         "m": "A1"
        },
        {
         "w": "$y + 2 = 3(x - 4)$",
         "r": "Substitute the point.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -8 8 | grid | line 3,-14 | dash 3,1 | pt 4,-2 e (4, −2)]]",
         "c": "The two lines have the same slope, 3."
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
         "w": "$y + 2 = 3(0 - 4)$",
         "r": "Set $x = 0$.",
         "m": "M1"
        },
        {
         "w": "$y = -14$",
         "r": "Subtract $2$ from $-12$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "multiply to $-1$",
       "fb": "One slope is the negative reciprocal of the other.",
       "ok": true
      },
      {
       "t": "are equal",
       "fb": "Equal slopes mean parallel lines.",
       "ok": false
      },
      {
       "t": "multiply to $1$",
       "fb": "The product must be negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$m_1 m_2 = -1$",
       "r": "Recall the perpendicular slope rule."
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
       "ok": false
      },
      {
       "t": "$y = -3x - 4$",
       "fb": "The slope has the opposite sign.",
       "ok": false
      },
      {
       "t": "$y = -\\dfrac13 x + 1$",
       "fb": "This is perpendicular.",
       "ok": false
      },
      {
       "t": "$y = 3x + 7$",
       "fb": "The slopes are equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -9 9 | line 3,-4 | dash 3,7 | tag -2.2,2.5 w y = 3x + 7 | tag 2,1 e y = 3x − 4]]",
       "c": "Equal slopes, so the lines never meet."
      },
      {
       "w": "Both slopes are $3$",
       "r": "Compare the slopes."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$2 \\times \\tfrac12 = 1$, not $-1$.",
       "ok": false
      },
      {
       "t": "The sign must change too: $-\\dfrac12$",
       "fb": "$2 \\times \\left(-\\tfrac12\\right) = -1$.",
       "ok": true
      },
      {
       "t": "The slope should be $-2$",
       "fb": "Take the reciprocal as well.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | line 2,1 | dash -0.5,1]]",
       "c": "The solid line has slope 2. The perpendicular dashed line falls, so its slope is −½."
      },
      {
       "w": "$2 \\times \\left(-\\dfrac12\\right) = -1$",
       "r": "Check the product."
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
         "w": "Parallel: $4$",
         "r": "Parallel lines have equal slopes.",
         "m": "A1"
        },
        {
         "w": "Perpendicular: $-\\dfrac14$",
         "r": "Take the negative reciprocal.",
         "m": "A1"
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
         "w": "$\\dfrac23 \\times \\left(-\\dfrac32\\right) = -1$",
         "r": "Multiply the slopes.",
         "m": "M1"
        },
        {
         "w": "Yes",
         "r": "A product of $-1$ means perpendicular.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -3 6 | grid | line 0.6667,1 | dash -1.5,4]]",
         "c": ""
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
         "w": "$y = -2x + 8$, so slope $-2$",
         "r": "Rearrange to find the slope.",
         "m": "M1"
        },
        {
         "w": "$y + 3 = -2(x - 2)$",
         "r": "Use the point.",
         "m": "M1"
        },
        {
         "w": "$y = -2x + 1$",
         "r": "Multiply out the bracket, then subtract $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 10 -5 7 | grid | line -2,8 | dash -2,1 | pt 2,-3 e (2, −3)]]",
         "c": ""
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
         "w": "Slope $\\dfrac12$",
         "r": "Take the negative reciprocal of $-2$.",
         "m": "M1"
        },
        {
         "w": "$y + 3 = \\dfrac12 (x - 2)$",
         "r": "Use the point.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac12 x - 4$",
         "r": "Multiply out the bracket, then subtract $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 10 -5 7 | grid | line -2,8 | dash 0.5,-4 | pt 2,-3 s (2, −3)]]",
         "c": ""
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
         "w": "Slope $2$",
         "r": "A parallel line has the same slope.",
         "m": "M1"
        },
        {
         "w": "$y = 2x - 4$",
         "r": "Use the $y$-intercept $-4$.",
         "m": "A1"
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
         "w": "Slope $-\\dfrac12$",
         "r": "Take the negative reciprocal of $2$.",
         "m": "M1"
        },
        {
         "w": "$9 = -\\dfrac12 (4) + b$, so $b = 11$",
         "r": "Substitute the point.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac12 x + 11$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 12 -5 10 | grid | line 2,1 | line 2,-4 | dash -0.5,11 | tag 1,3 w L | tag 6.6,9 e M | tag 10,5.8 n N | pt 0,-4 e (0, −4) | pt 4,9 w (4, 9)]]",
         "c": ""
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
   "id": "e4-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line is steepest?",
   "opts": [
    {
     "t": "$y = 3x + 8$",
     "fb": "A slope of $3$ is smaller in size than $4$.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{5}{2}x$",
     "fb": "$2.5$ is smaller than $4$.",
     "ok": false
    },
    {
     "t": "$y = -4x + 1$",
     "fb": "$|-4|$ is the largest slope size.",
     "ok": true
    },
    {
     "t": "$y = x + 10$",
     "fb": "The $10$ is the intercept, not the slope.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -3 3 -6 12 | line -4,1 | dash 3,8 | dash 2.5,0 | dash 1,10]]",
     "c": "The solid line, y = −4x + 1, is the steepest: size 4, going down."
    },
    {
     "w": "Compare $4$, $3$, $1$ and $2.5$",
     "r": "Look at the size of each slope."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2,
    4
   ],
   "calc": true
  },
  {
   "id": "e4-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Line through two points",
   "stem": "A line passes through $(-2, 7)$ and $(4, -5)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its slope.",
     "sol": [
      {
       "w": "$m = \\dfrac{-5 - 7}{4 - (-2)}$",
       "r": "Divide the change in $y$ by the change in $x$.",
       "m": "M1"
      },
      {
       "w": "$m = -2$",
       "r": "Work out the quotient.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 6 -6 9 | grid | line -2,3 | slope -2,7 4,-5 | pt -2,7 ne (−2, 7) | pt 4,-5 ne (4, −5)]]",
       "c": ""
      }
     ],
     "ans": "$-2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write its equation in slope-intercept form.",
     "sol": [
      {
       "w": "$7 = -2(-2) + b$",
       "r": "Substitute one point to find $b$.",
       "m": "M1"
      },
      {
       "w": "$y = -2x + 3$",
       "r": "Since $b = 3$.",
       "m": "A1"
      }
     ],
     "ans": "$y = -2x + 3$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Where does it cross the $x$-axis?",
     "sol": [
      {
       "w": "$\\left(\\dfrac32, 0\\right)$",
       "r": "Set $y = 0$ and solve.",
       "m": "A1"
      }
     ],
     "ans": "$\\left(\\dfrac32, 0\\right)$"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    6,
    7
   ],
   "calc": true
  },
  {
   "id": "e4-s-f2",
   "type": "frq",
   "level": "Advanced",
   "title": "Parallel and perpendicular",
   "stem": "The line $L$ has equation $3x + 2y = 10$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of $L$.",
     "sol": [
      {
       "w": "$y = -\\dfrac32 x + 5$",
       "r": "Solve the equation for $y$.",
       "m": "M1"
      },
      {
       "w": "$m = -\\dfrac32$",
       "r": "Read the coefficient of $x$.",
       "m": "A1"
      }
     ],
     "ans": "$-\\dfrac32$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write the line through $(6, 1)$ that is perpendicular to $L$.",
     "sol": [
      {
       "w": "$m = \\dfrac23$",
       "r": "Take the negative reciprocal of the slope.",
       "m": "M1"
      },
      {
       "w": "$1 = \\dfrac23 (6) + b$, so $b = -3$",
       "r": "Substitute the point.",
       "m": "M1"
      },
      {
       "w": "$y = \\dfrac23 x - 3$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 12 -5 7 | grid | line -1.5,5 | dash 0.6667,-3 | pt 6,1 se (6, 1)]]",
       "c": "L is the solid line."
      }
     ],
     "ans": "$y = \\dfrac23 x - 3$"
    }
   ],
   "marks": 5,
   "pages": [
    5,
    8
   ],
   "calc": true
  },
  {
   "id": "e4-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$y$ is proportional to $x$, and $y = 28$ when $x = 8$. The constant of proportionality is",
   "opts": [
    {
     "t": "$20$",
     "fb": "Proportional means divide, not subtract.",
     "ok": false
    },
    {
     "t": "$224$",
     "fb": "That is the product.",
     "ok": false
    },
    {
     "t": "$\\dfrac{2}{7}$",
     "fb": "That is $\\dfrac{x}{y}$.",
     "ok": false
    },
    {
     "t": "$3.5$",
     "fb": "$k = \\dfrac{28}{8}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$k = \\dfrac{y}{x} = \\dfrac{28}{8}$",
     "r": "Divide $y$ by $x$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e4-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Water tank",
   "stem": "A pump fills a tank. After $4$ minutes it holds $90$ liters, and after $10$ minutes it holds $225$ liters.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is the volume proportional to the time? Explain.",
     "sol": [
      {
       "w": "$\\dfrac{90}{4} = 22.5$ and $\\dfrac{225}{10} = 22.5$",
       "r": "Compare the two ratios.",
       "m": "M1"
      },
      {
       "w": "Yes, the ratio is constant",
       "r": "State the conclusion.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 16 0 360 | line 22.5,0 | dots 4,90 10,225 | xl minutes | yl liters]]",
       "c": "Both points are on a line through the origin."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much is in the tank after $14$ minutes?",
     "sol": [
      {
       "w": "$V = 22.5t$",
       "r": "Use the constant ratio.",
       "m": "M1"
      },
      {
       "w": "$315$ liters",
       "r": "Put $t = 14$ into the rule.",
       "m": "A1"
      }
     ],
     "ans": "$315$ liters"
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
