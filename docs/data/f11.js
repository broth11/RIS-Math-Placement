window.UNITS=window.UNITS||{};
window.UNITS.f11={
 "id": "f11",
 "no": 11,
 "title": "Rational Equations and Functions",
 "pages": [
  {
   "n": 1,
   "title": "Direct and inverse variation",
   "skills": "Direct and inverse variation",
   "topic": "Variation",
   "uses": [
    "f2.3"
   ],
   "goal": "Recognize $y = kx$ and $y = \\dfrac{k}{x}$ and use them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$y$ varies inversely with $x$ when",
     "opts": [
      {
       "t": "$y = kx$",
       "fb": "That is direct variation.",
       "ok": false
      },
      {
       "t": "$y = kx^2$",
       "fb": "That varies with the square.",
       "ok": false
      },
      {
       "t": "$y = x + k$",
       "fb": "That is a shift.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac{k}{x}$",
       "fb": "The product $xy$ stays constant.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 10 0 10 | rat 8,0,0 | fd x]]",
       "c": "The solid curve shows inverse variation. The dashed line shows direct variation."
      },
      {
       "w": "$xy = k$",
       "r": "Recall the inverse form."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $y$ varies directly with $x$ and $y = -28$ when $x = 4$, then",
     "opts": [
      {
       "t": "$y = x - 32$",
       "fb": "Direct variation multiplies.",
       "ok": false
      },
      {
       "t": "$y = -7x$",
       "fb": "$k = \\tfrac{-28}{4} = -7$.",
       "ok": true
      },
      {
       "t": "$y = 7x$",
       "fb": "The sign of $k$ is negative.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac{-112}{x}$",
       "fb": "That is inverse variation.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$k = \\dfrac{y}{x} = -7$",
       "r": "Divide to find $k$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = 2x + 3$ is direct variation. What is wrong?",
     "opts": [
      {
       "t": "The slope should be $1$",
       "fb": "Any $k$ is allowed.",
       "ok": false
      },
      {
       "t": "Direct variation must pass through $(0, 0)$",
       "fb": "The $+3$ stops it.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The ratio $\\tfrac{y}{x}$ is not constant.",
       "ok": false
      },
      {
       "t": "It is inverse variation",
       "fb": "$x$ is not in the denominator.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 5 -4 9 | grid | line 2,3 | pt 0,3 se (0, 3)]]",
       "c": "The line crosses the y-axis at 3, not at the origin."
      },
      {
       "w": "$y(1)/1 = 5$ but $y(3)/3 = 3$",
       "r": "Check the ratio."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find k",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$y$ varies directly with $x$, and $y = 12$ when $x = 4$. Write the equation.",
       "sol": [
        {
         "w": "$k = 3$",
         "r": "Divide $12$ by $4$.",
         "m": "M1"
        },
        {
         "w": "$y = 3x$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 6 -2 16 | line 3,0 | pt 4,12 nw (4, 12)]]",
         "c": ""
        }
       ],
       "ans": "$y = 3x$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Inverse",
     "stem": "$y$ varies inversely with $x$, and $y = \\dfrac32$ when $x = 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation.",
       "sol": [
        {
         "w": "$k = 6 \\times \\dfrac32 = 9$",
         "r": "Multiply $x$ by $y$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{9}{x}$",
         "r": "Write the equation.",
         "m": "A1"
        }
       ],
       "ans": "$y = \\dfrac9x$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $y$ when $x = 12$.",
       "sol": [
        {
         "w": "$y = \\dfrac34$",
         "r": "Divide $9$ by $12$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 14 0 5 | fn 9/x ; 1.5 14 | pt 6,1.5 ne (6, 1½) | pt 12,0.75 n (12, ¾)]]",
         "c": ""
        }
       ],
       "ans": "$\\tfrac34$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Which variation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Five notebooks cost $90$ baht and eight cost $144$ baht. Is this direct or inverse variation? Justify and write the equation.",
       "sol": [
        {
         "w": "$\\dfrac{90}{5} = 18$ and $\\dfrac{144}{8} = 18$",
         "r": "Check the ratio $\\tfrac{y}{x}$.",
         "m": "M1"
        },
        {
         "w": "Direct",
         "r": "The ratio is constant.",
         "m": "R1"
        },
        {
         "w": "$y = 18x$",
         "r": "Write with the constant $18$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 180 | line 18,0 | pt 5,90 nw (5, 90) | pt 8,144 nw (8, 144) | xl notebooks | yl cost (baht)]]",
         "c": ""
        }
       ],
       "ans": "Direct, $y = 18x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A job takes $6$ workers $8$ days. How long would $4$ workers take at the same rate?",
       "sol": [
        {
         "w": "Workers times days is constant: $48$",
         "r": "Inverse variation.",
         "m": "M1"
        },
        {
         "w": "$12$ days",
         "r": "Divide $48$ by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 30 | fn 48/x ; 1.6 12 | pt 6,8 ne (6, 8) | pt 4,12 ne (4, 12) | xl workers | yl days]]",
         "c": ""
        }
       ],
       "ans": "$12$ days"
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
   "title": "Graphing rational functions",
   "skills": "Graphing rational functions",
   "topic": "Rational functions",
   "uses": [
    1,
    "f8.4"
   ],
   "goal": "Find the asymptotes and describe how the graph of $y = \\dfrac1x$ moves.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The vertical asymptote of $y = \\dfrac{1}{x}$ is",
     "opts": [
      {
       "t": "there is none",
       "fb": "The graph approaches the $y$-axis.",
       "ok": false
      },
      {
       "t": "$x = 0$",
       "fb": "Division by zero is undefined.",
       "ok": true
      },
      {
       "t": "$y = 0$",
       "fb": "That is the horizontal asymptote.",
       "ok": false
      },
      {
       "t": "$x = 1$",
       "fb": "$y = 1$ there.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | rat 1,0,0]]",
       "c": "The curve gets closer and closer to the y-axis, x = 0."
      },
      {
       "w": "The denominator is $0$ at $x = 0$",
       "r": "Find where the function is undefined."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How does $y = \\dfrac{1}{x + 6}$ compare with $y = \\dfrac1x$?",
     "opts": [
      {
       "t": "It moves $6$ units left",
       "fb": "The asymptote is $x = -6$.",
       "ok": true
      },
      {
       "t": "It is steeper",
       "fb": "The shape is unchanged.",
       "ok": false
      },
      {
       "t": "It moves $6$ units up",
       "fb": "Then the form is $\\tfrac1x + 6$.",
       "ok": false
      },
      {
       "t": "It moves $6$ units right",
       "fb": "The inside adds, which moves left.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -10 4 -4.5 4.5 | grid | rat 1,-6,0]]",
       "c": "The vertical asymptote has moved to x = −6."
      },
      {
       "w": "$x + 6 = 0$ at $x = -6$",
       "r": "Find the new asymptote."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = -\\dfrac1x + 6$ has horizontal asymptote $y = 0$. What is true?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "As $x$ grows, $y$ approaches $6$.",
       "ok": false
      },
      {
       "t": "It is $y = -6$",
       "fb": "The shift is up.",
       "ok": false
      },
      {
       "t": "The asymptote is $y = 6$",
       "fb": "The graph is shifted up by $6$.",
       "ok": true
      },
      {
       "t": "There is no asymptote",
       "fb": "The graph levels off.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -7 7 -2 13 | rat -1,0,6 | tag 5,6 s y = 6]]",
       "c": ""
      },
      {
       "w": "$-\\dfrac1x \\to 0$, so $y \\to 6$",
       "r": "Think about large $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Values",
     "stem": "Let $y = \\dfrac{1}{x}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $y$ at $x = 2$ and $x = -4$.",
       "sol": [
        {
         "w": "$\\dfrac12$",
         "r": "Take the reciprocal.",
         "m": "A1"
        },
        {
         "w": "$-\\dfrac14$",
         "r": "Take the reciprocal and keep the sign.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -3 3 | grid | rat 1,0,0 | pt 2,0.5 ne (2, ½) | pt -4,-0.25 s (−4, −¼)]]",
         "c": ""
        }
       ],
       "ans": "$\\tfrac12$, $-\\tfrac14$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "For which $x$ is there no value?",
       "sol": [
        {
         "w": "$x = 0$",
         "r": "The denominator cannot be $0$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 0$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Asymptotes",
     "stem": "Let $y = \\dfrac{1}{x - 3} + 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Give the asymptotes and the domain.",
       "sol": [
        {
         "w": "Vertical $x = 3$",
         "r": "The denominator is zero there.",
         "m": "A1"
        },
        {
         "w": "Horizontal $y = 2$",
         "r": "The fraction tends to $0$.",
         "m": "A1"
        },
        {
         "w": "Domain: all $x \\ne 3$",
         "r": "Leave out the bad value.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 9 -3 7 | grid | rat 1,3,2 | tag 3,-2 e x = 3 | tag 7.5,2 s y = 2]]",
         "c": ""
        }
       ],
       "ans": "$x = 3$, $y = 2$, $x \\ne 3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Intercepts",
     "stem": "Let $y = -\\dfrac{3}{x} + 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the $x$-intercept and describe the change from $y = \\dfrac1x$.",
       "sol": [
        {
         "w": "$-\\dfrac3x + 6 = 0$, so $x = \\dfrac12$",
         "r": "Set $y = 0$.",
         "m": "M1"
        },
        {
         "w": "Stretched by $3$ and reflected",
         "r": "Read the factor $-3$.",
         "m": "A1"
        },
        {
         "w": "Shifted up $6$",
         "r": "Read the $+6$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4 14 | rat -3,0,6 | pt 0.5,0 ne (½, 0)]]",
         "c": ""
        }
       ],
       "ans": "$x = \\tfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Why is there no $y$-intercept?",
       "sol": [
        {
         "w": "$x = 0$ makes the denominator zero",
         "r": "Try to evaluate at $0$.",
         "m": "M1"
        },
        {
         "w": "The function is undefined there",
         "r": "Conclude from the domain.",
         "m": "R1"
        }
       ],
       "ans": "Undefined at $x = 0$"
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
   "title": "Inverse functions",
   "skills": "Inverse functions",
   "topic": "Functions",
   "uses": [
    2,
    "f5.3"
   ],
   "goal": "Swap inputs and outputs to undo a function.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The inverse of $f$ is the function that",
     "opts": [
      {
       "t": "has the same graph as $f$",
       "fb": "The graphs are reflections in $y = x$.",
       "ok": false
      },
      {
       "t": "equals $\\dfrac{1}{f(x)}$",
       "fb": "That is the reciprocal.",
       "ok": false
      },
      {
       "t": "undoes $f$: if $f(a) = b$ then $f^{-1}(b) = a$",
       "fb": "Input and output swap.",
       "ok": true
      },
      {
       "t": "equals $-f(x)$",
       "fb": "That is a reflection in the $x$-axis.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(a, b) \\to (b, a)$",
       "r": "Swap the coordinates."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $f(x) = x + 5$, then $f^{-1}(x)$ is",
     "opts": [
      {
       "t": "$x + 5$",
       "fb": "That does the same thing again.",
       "ok": false
      },
      {
       "t": "$5x$",
       "fb": "The inverse of adding is subtracting.",
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{x + 5}$",
       "fb": "That is the reciprocal.",
       "ok": false
      },
      {
       "t": "$x - 5$",
       "fb": "Subtracting undoes adding.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$y = x + 5 \\Rightarrow x = y - 5$",
       "r": "Solve for $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $f(x) = x^2$ has inverse $\\sqrt{x}$ for all real $x$. What is wrong?",
     "opts": [
      {
       "t": "The inverse is $-\\sqrt{x}$",
       "fb": "That fails for positive inputs.",
       "ok": false
      },
      {
       "t": "Restrict to $x \\ge 0$ first",
       "fb": "$f(-2) = f(2)$, so it cannot be undone for all $x$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Both $2$ and $-2$ give $4$.",
       "ok": false
      },
      {
       "t": "There is never an inverse",
       "fb": "A restriction gives one.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 6 -1 9 | fn x^2 ; 0 6 | fd x^2 ; -4 0 | root 1,0,0]]",
       "c": "Only the right half of the parabola (solid) is undone by √x. The dashed half would give two inputs for one output."
      },
      {
       "w": "$f(-2) = 4 = f(2)$",
       "r": "Look for two inputs with one output."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Undo",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For $f(x) = 3x$, write $f^{-1}(x)$.",
       "sol": [
        {
         "w": "$y = 3x$, so $x = \\dfrac{y}{3}$",
         "r": "Solve for $x$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{x}{3}$",
         "r": "Swap the names.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac x3$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Linear inverse",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the inverse of $f(x) = -3x + 12$.",
       "sol": [
        {
         "w": "$x = -3y + 12$",
         "r": "Swap $x$ and $y$.",
         "m": "M1"
        },
        {
         "w": "$-3y = x - 12$",
         "r": "Subtract $12$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = -\\dfrac13 x + 4$",
         "r": "Divide by $-3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 14 -3 13 | grid | line -3,12 | dash -0.3333,4 | fd x | pt 3,3 n (3, 3)]]",
         "c": "The inverse is the reflection of f in the line y = x."
        }
       ],
       "ans": "$-\\tfrac13 x + 4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $f^{-1}(0)$.",
       "sol": [
        {
         "w": "$4$",
         "r": "Substitute into the inverse.",
         "m": "A1"
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f11-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Restricted quadratic",
     "stem": "Let $f(x) = x^2 - 9$ with $x \\ge 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f^{-1}(x)$ and its domain.",
       "sol": [
        {
         "w": "$x = y^2 - 9$ with $y \\ge 0$",
         "r": "Swap $x$ and $y$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\sqrt{x + 9}$",
         "r": "Take the positive root.",
         "m": "A1"
        },
        {
         "w": "Domain $x \\ge -9$",
         "r": "The root needs $x + 9 \\ge 0$.",
         "m": "R1"
        },
        {
         "f": "[[plot -12 12 -10 8 | grid | fn x^2-9 ; 0 6 | root 1,-9,0 | fd x]]",
         "c": "f with x ≥ 0 and its inverse are reflections in the dashed line y = x."
        }
       ],
       "ans": "$\\sqrt{x+9}$, $x \\ge -9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show $f(f^{-1}(x)) = x$.",
       "sol": [
        {
         "w": "$(\\sqrt{x + 9})^2 - 9$",
         "r": "Put the inverse into $f$.",
         "m": "M1"
        },
        {
         "w": "$= x$",
         "r": "Simplify the square of the root.",
         "m": "A1"
        }
       ],
       "ans": "Shown"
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
   "title": "Simplifying rational expressions",
   "skills": "Simplifying rational expressions",
   "topic": "Rational expressions",
   "uses": [
    "f7.8"
   ],
   "goal": "Factor the top and the bottom, then cancel common factors.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To simplify $\\dfrac{6a^2 + 18a + 12}{3a^2 - 12}$, first",
     "opts": [
      {
       "t": "factor the numerator and the denominator",
       "fb": "Only factors can cancel.",
       "ok": true
      },
      {
       "t": "multiply out more",
       "fb": "Factoring helps.",
       "ok": false
      },
      {
       "t": "cancel the $a^2$ terms",
       "fb": "Terms in a sum do not cancel.",
       "ok": false
      },
      {
       "t": "cancel the $12$ with the $-12$",
       "fb": "They are terms, not factors.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{6(a+1)(a+2)}{3(a-2)(a+2)}$",
       "r": "Factor first."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\dfrac{x^2 - 9}{x - 3}$ simplifies to",
     "opts": [
      {
       "t": "$x + 3$ for $x \\ne 3$",
       "fb": "$x^2 - 9 = (x-3)(x+3)$.",
       "ok": true
      },
      {
       "t": "$x^2 - 3$",
       "fb": "Factors cancel, not terms.",
       "ok": false
      },
      {
       "t": "$x - 3$",
       "fb": "The other factor remains.",
       "ok": false
      },
      {
       "t": "$x + 3$ for all $x$",
       "fb": "$x = 3$ is not allowed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$",
       "r": "Cancel the common factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student cancels $\\dfrac{x + 6}{x + 2}$ to $\\dfrac{6}{2} = 3$. What is wrong?",
     "opts": [
      {
       "t": "$x$ is a term, not a factor",
       "fb": "Only common factors cancel.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 2$ the value is $2$.",
       "ok": false
      },
      {
       "t": "It should be $\\dfrac{x}{x}$",
       "fb": "That is also cancelling terms.",
       "ok": false
      },
      {
       "t": "The answer should be $\\dfrac62$ for all $x$",
       "fb": "At $x = 0$ it is $3$ but not for $x = 2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = 2$: $\\dfrac{8}{4} = 2 \\ne 3$",
       "r": "Test a value."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Cancel a factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{36 k^7}{9 k^8}$ with a positive exponent.",
       "sol": [
        {
         "w": "$\\dfrac{4}{k}$",
         "r": "Divide numbers and subtract exponents.",
         "m": "A1"
        },
        {
         "w": "$k \\ne 0$",
         "r": "The denominator cannot be zero.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac4k$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor and cancel",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{x^2 + 5x + 6}{x^2 - 4}$.",
       "sol": [
        {
         "w": "$\\dfrac{(x + 2)(x + 3)}{(x - 2)(x + 2)}$",
         "r": "Factor top and bottom.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x + 3}{x - 2}$",
         "r": "Cancel $x + 2$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne \\pm 2$",
         "r": "The original denominator cannot be zero.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{x+3}{x-2}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Harder factoring",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{2x^2 - 8x}{x^2 - 16}$ and state the excluded values.",
       "sol": [
        {
         "w": "$2x(x - 4)$ over $(x - 4)(x + 4)$",
         "r": "Factor both.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2x}{x + 4}$",
         "r": "Cancel $x - 4$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 4$",
         "r": "From the factor cancelled.",
         "m": "A1"
        },
        {
         "w": "$x \\ne -4$",
         "r": "From the factor left.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{2x}{x+4}$"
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
   "title": "Multiplying and dividing rational expressions",
   "skills": "Multiplying and dividing rational expressions",
   "topic": "Rational expressions",
   "uses": [
    4
   ],
   "goal": "Factor first, cancel across, and flip the divisor.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To divide $\\dfrac{a}{b} \\div \\dfrac{c}{d}$,",
     "opts": [
      {
       "t": "multiply $\\dfrac{b}{a}$ by $\\dfrac{c}{d}$",
       "fb": "The first fraction stays as it is.",
       "ok": false
      },
      {
       "t": "add the fractions",
       "fb": "This is a division.",
       "ok": false
      },
      {
       "t": "divide the tops and divide the bottoms only when equal",
       "fb": "Use the reciprocal.",
       "ok": false
      },
      {
       "t": "multiply $\\dfrac{a}{b}$ by $\\dfrac{d}{c}$",
       "fb": "Multiply by the reciprocal of the divisor.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{a}{b} \\cdot \\dfrac{d}{c}$",
       "r": "Flip the second fraction."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\dfrac{w + 5}{9w^3} \\cdot \\dfrac{3w^3}{w + 5}$ equals",
     "opts": [
      {
       "t": "$\\dfrac{w}{3}$",
       "fb": "The $w^3$ terms cancel completely.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "$\\tfrac39 = \\tfrac13$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{(w+5)^2}{27w^6}$",
       "fb": "Cancel before multiplying.",
       "ok": false
      },
      {
       "t": "$\\dfrac13$",
       "fb": "Cancel $w + 5$ and $3w^3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{3w^3}{9w^3} = \\dfrac13$",
       "r": "Cancel common factors."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "When dividing $\\dfrac{h - 4}{7h^3} \\div \\dfrac{3h - 12}{14h^2}$, a student flips the first fraction. What is wrong?",
     "opts": [
      {
       "t": "Only the second fraction (the divisor) is flipped",
       "fb": "Division means multiply by its reciprocal.",
       "ok": true
      },
      {
       "t": "The fractions cannot be divided",
       "fb": "They can.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The result would be the reciprocal.",
       "ok": false
      },
      {
       "t": "Both must be flipped",
       "fb": "Flip only the divisor.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{h-4}{7h^3} \\cdot \\dfrac{14h^2}{3h-12}$",
       "r": "Flip the divisor only."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Multiply",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{3x}{4} \\cdot \\dfrac{8}{x^2}$.",
       "sol": [
        {
         "w": "$\\dfrac{24x}{4x^2}$",
         "r": "Multiply tops and bottoms.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{6}{x}$",
         "r": "Cancel.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac6x$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Divide",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{h - 4}{7h^3} \\div \\dfrac{3h - 12}{14h^2}$.",
       "sol": [
        {
         "w": "$\\dfrac{h - 4}{7h^3} \\cdot \\dfrac{14h^2}{3(h - 4)}$",
         "r": "Flip the divisor and factor.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{14h^2}{21h^3}$",
         "r": "Cancel $h - 4$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2}{3h}$",
         "r": "Cancel $7h^2$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{2}{3h}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "With trinomials",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{x^2 - 1}{x^2 + 3x} \\cdot \\dfrac{x}{x - 1}$.",
       "sol": [
        {
         "w": "$x^2 - 1 = (x - 1)(x + 1)$",
         "r": "Factor the first numerator.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 3x = x(x + 3)$",
         "r": "Factor the first denominator.",
         "m": "M1"
        },
        {
         "w": "Cancel $x$ and $x - 1$",
         "r": "Common factors cancel.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{x + 1}{x + 3}$",
         "r": "Write what remains.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{x+1}{x+3}$"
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
   "title": "Dividing polynomials",
   "skills": "Dividing polynomials",
   "topic": "Rational expressions",
   "uses": [
    4
   ],
   "goal": "Divide by factoring or by long division, and write any remainder over the divisor.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To divide $q^2 + 2q - 35$ by $q - 5$, one method is to",
     "opts": [
      {
       "t": "square the divisor",
       "fb": "That is not division.",
       "ok": false
      },
      {
       "t": "factor the dividend as $(q - 5)(q + 7)$",
       "fb": "Then cancel $q - 5$.",
       "ok": true
      },
      {
       "t": "subtract $q - 5$ from the dividend",
       "fb": "Division is not a single subtraction.",
       "ok": false
      },
      {
       "t": "divide $q^2$ by $-5$",
       "fb": "Start with the leading terms.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(q - 5)(q + 7) = q^2 + 2q - 35$",
       "r": "Check by expanding."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The remainder when $e^2 - 6e + 13$ is divided by $e - 4$ is",
     "opts": [
      {
       "t": "$53$",
       "fb": "Substitute $e = 4$, not $-4$.",
       "ok": false
      },
      {
       "t": "$13$",
       "fb": "That is the constant term.",
       "ok": false
      },
      {
       "t": "$5$",
       "fb": "Put $e = 4$: $16 - 24 + 13 = 5$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "$e - 4$ is not a factor.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$16 - 24 + 13 = 5$",
       "r": "Substitute the zero of the divisor."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{x^2 + 5}{x} = x + 5$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 1$: $6 \\ne 6$ only by chance.",
       "ok": false
      },
      {
       "t": "The answer is $x^2 + 5$",
       "fb": "Dividing changes it.",
       "ok": false
      },
      {
       "t": "Every term is divided: $x + \\dfrac5x$",
       "fb": "The $5$ must be divided by $x$ too.",
       "ok": true
      },
      {
       "t": "It is $2x + 5$",
       "fb": "That is not division.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{x^2}{x} + \\dfrac5x$",
       "r": "Split the numerator."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "By factoring",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Divide $x^2 + 7x + 12$ by $x + 3$.",
       "sol": [
        {
         "w": "$(x + 3)(x + 4)$",
         "r": "Factor the dividend.",
         "m": "M1"
        },
        {
         "w": "$x + 4$",
         "r": "Cancel the divisor.",
         "m": "A1"
        }
       ],
       "ans": "$x + 4$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Long division",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Divide $e^2 - 6e + 13$ by $e - 4$.",
       "sol": [
        {
         "w": "$e(e - 4) = e^2 - 4e$",
         "r": "First term of the quotient is $e$.",
         "m": "M1"
        },
        {
         "w": "Subtract: $-2e + 13$",
         "r": "Take away and bring down.",
         "m": "M1"
        },
        {
         "w": "$-2(e - 4) = -2e + 8$, remainder $5$",
         "r": "Next term is $-2$.",
         "m": "A1"
        },
        {
         "w": "$e - 2 + \\dfrac{5}{e - 4}$",
         "r": "Put the remainder over the divisor.",
         "m": "A1"
        }
       ],
       "ans": "$e - 2 + \\dfrac{5}{e-4}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f11-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Higher degree",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Divide $2x^3 + 3x^2 - 5x + 1$ by $x + 2$.",
       "sol": [
        {
         "w": "$2x^2(x + 2) = 2x^3 + 4x^2$, leaving $-x^2 - 5x$",
         "r": "First step of long division.",
         "m": "M1"
        },
        {
         "w": "$-x(x + 2) = -x^2 - 2x$, leaving $-3x + 1$",
         "r": "Second step.",
         "m": "M1"
        },
        {
         "w": "$-3(x + 2) = -3x - 6$, remainder $7$",
         "r": "Third step.",
         "m": "A1"
        },
        {
         "w": "$2x^2 - x - 3 + \\dfrac{7}{x + 2}$",
         "r": "Write the answer.",
         "m": "A1"
        }
       ],
       "ans": "$2x^2 - x - 3 + \\dfrac{7}{x+2}$"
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
   "title": "Adding and subtracting rational expressions",
   "skills": "Adding and subtracting rational expressions",
   "topic": "Rational expressions",
   "uses": [
    4
   ],
   "goal": "Find a common denominator, then add the numerators.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To add $\\dfrac{c + 5}{c^2 - 4} + \\dfrac{3c}{c - 2}$,",
     "opts": [
      {
       "t": "multiply the numerators",
       "fb": "This is an addition.",
       "ok": false
      },
      {
       "t": "use the denominator $(c - 2)(c + 2)$",
       "fb": "It is a multiple of both.",
       "ok": true
      },
      {
       "t": "cancel the $c$ terms first",
       "fb": "They are terms.",
       "ok": false
      },
      {
       "t": "add the denominators",
       "fb": "Denominators are not added.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$c^2 - 4 = (c - 2)(c + 2)$",
       "r": "Factor to find the common denominator."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\dfrac{5x^2}{x + 3} - \\dfrac{x - 7}{x + 3}$ equals",
     "opts": [
      {
       "t": "$\\dfrac{5x^2 - x + 7}{x + 3}$",
       "fb": "Subtract the whole numerator.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5x^2 - x - 7}{x + 3}$",
       "fb": "The minus applies to $-7$ too.",
       "ok": false
      },
      {
       "t": "$\\dfrac{5x^2 - x + 7}{2x + 6}$",
       "fb": "The denominator stays.",
       "ok": false
      },
      {
       "t": "$\\dfrac{5x^2 + x - 7}{x + 3}$",
       "fb": "The signs flip.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5x^2 - (x - 7)$",
       "r": "Distribute the minus sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{1}{x} + \\dfrac{1}{3} = \\dfrac{2}{x + 3}$. What is wrong?",
     "opts": [
      {
       "t": "It should be $\\dfrac{1}{3x}$",
       "fb": "That is the product.",
       "ok": false
      },
      {
       "t": "Use a common denominator: $\\dfrac{3 + x}{3x}$",
       "fb": "Denominators are not added.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 1$: $\\tfrac43 \\ne \\tfrac12$.",
       "ok": false
      },
      {
       "t": "The numerators should be multiplied",
       "fb": "They are added after converting.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{3}{3x} + \\dfrac{x}{3x}$",
       "r": "Write over $3x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Same denominator",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{5x}{x + 1} + \\dfrac{5}{x + 1}$.",
       "sol": [
        {
         "w": "$\\dfrac{5x + 5}{x + 1}$",
         "r": "Add the numerators.",
         "m": "M1"
        },
        {
         "w": "$5$ for $x \\ne -1$",
         "r": "Factor and cancel.",
         "m": "A1"
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unlike denominators",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{2}{x} + \\dfrac{3}{x + 4}$.",
       "sol": [
        {
         "w": "$\\dfrac{2(x + 4)}{x(x + 4)} + \\dfrac{3x}{x(x + 4)}$",
         "r": "Write over $x(x + 4)$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2x + 8 + 3x}{x(x + 4)}$",
         "r": "Add the numerators.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5x + 8}{x(x + 4)}$",
         "r": "Collect like terms.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{5x+8}{x(x+4)}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Factor first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{c + 5}{c^2 - 4} + \\dfrac{3c}{c - 2}$.",
       "sol": [
        {
         "w": "$\\dfrac{c + 5}{(c - 2)(c + 2)} + \\dfrac{3c(c + 2)}{(c - 2)(c + 2)}$",
         "r": "Use the common denominator.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{c + 5 + 3c^2 + 6c}{(c - 2)(c + 2)}$",
         "r": "Add the numerators.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3c^2 + 7c + 5}{(c - 2)(c + 2)}$",
         "r": "Collect like terms.",
         "m": "A1"
        },
        {
         "w": "$c \\ne \\pm2$",
         "r": "Excluded values.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{3c^2+7c+5}{c^2-4}$"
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
   "title": "Solving rational equations",
   "skills": "Solving rational equations",
   "topic": "Rational equations",
   "uses": [
    5,
    7
   ],
   "goal": "Multiply by the common denominator, solve, and reject values that make a denominator zero.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $\\dfrac{5}{x + 4} = \\dfrac{3}{x + 10}$,",
     "opts": [
      {
       "t": "add the denominators",
       "fb": "That is not allowed.",
       "ok": false
      },
      {
       "t": "set the numerators equal",
       "fb": "The denominators differ.",
       "ok": false
      },
      {
       "t": "cross multiply to get $5(x + 10) = 3(x + 4)$",
       "fb": "This clears both denominators.",
       "ok": true
      },
      {
       "t": "subtract $4$ from each denominator",
       "fb": "That changes the fractions.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5x + 50 = 3x + 12$",
       "r": "Cross multiply."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A value that makes a denominator zero is",
     "opts": [
      {
       "t": "always the solution",
       "fb": "It cannot be used.",
       "ok": false
      },
      {
       "t": "allowed if it is positive",
       "fb": "Sign does not matter.",
       "ok": false
      },
      {
       "t": "not a solution, even if algebra produces it",
       "fb": "The equation is undefined there.",
       "ok": true
      },
      {
       "t": "a solution for one side",
       "fb": "Both sides must be defined.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Check each denominator",
       "r": "Exclude values that give zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $\\dfrac{x}{x - 1} = \\dfrac{1}{x - 1}$ and writes $x = 1$. What is wrong?",
     "opts": [
      {
       "t": "Every $x$ works",
       "fb": "Only the excluded value satisfies the numerators.",
       "ok": false
      },
      {
       "t": "$x = 1$ makes the denominators zero, so there is no solution",
       "fb": "Always check.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The equation is undefined there.",
       "ok": false
      },
      {
       "t": "$x = -1$ is the solution",
       "fb": "$\\tfrac{-1}{-2} \\ne \\tfrac{1}{-2}$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 6 -5 5 | grid | rat 1,1,0]]",
       "c": "The graph of y = 1/(x − 1) has no point at x = 1."
      },
      {
       "w": "$x - 1 = 0$ at $x = 1$",
       "r": "Test the denominator."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Cross multiply",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\dfrac{x}{x - 1} = \\dfrac{12}{x + 5}$.",
       "sol": [
        {
         "w": "$x(x + 5) = 12(x - 1)$",
         "r": "Cross multiply.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 7x + 12 = 0$",
         "r": "Collect on one side.",
         "m": "M1"
        },
        {
         "w": "$x = 3$ or $x = 4$",
         "r": "Factor; neither makes a denominator $0$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 3, 4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Clear denominators",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\dfrac{3}{m} + \\dfrac{1}{4} = \\dfrac{m - 6}{m}$.",
       "sol": [
        {
         "w": "$12 + m = 4(m - 6)$",
         "r": "Multiply every term by $4m$.",
         "m": "M1"
        },
        {
         "w": "$12 + m = 4m - 24$",
         "r": "Multiply out.",
         "m": "M1"
        },
        {
         "w": "$m = 12$",
         "r": "Solve; $m \\ne 0$.",
         "m": "A1"
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Working together",
     "stem": "One pipe fills a tank in $9$ hours and a second pipe fills it in $18$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How long does it take with both pipes open?",
       "sol": [
        {
         "w": "$\\dfrac19 + \\dfrac{1}{18} = \\dfrac1t$",
         "r": "Add the rates.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{6} = \\dfrac{1}{t}$",
         "r": "Add the fractions.",
         "m": "M1"
        },
        {
         "w": "$t = 6$ h",
         "r": "Take the reciprocal.",
         "m": "A1"
        }
       ],
       "ans": "$6$ hours"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\tfrac{5}{y - 3} - \\tfrac{2}{y + 4} = \\tfrac{7y + 2}{y^2 + y - 12}$.",
       "sol": [
        {
         "w": "$5(y + 4) - 2(y - 3) = 7y + 2$",
         "r": "Multiply by $(y - 3)(y + 4)$.",
         "m": "M1"
        },
        {
         "w": "$3y + 26 = 7y + 2$",
         "r": "Expand and collect.",
         "m": "M1"
        },
        {
         "w": "$y = 6$",
         "r": "Solve; it is allowed.",
         "m": "A1"
        }
       ],
       "ans": "$6$"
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
   "id": "f11-a-s-m1",
   "type": "mcq",
   "kind": "Direct variation",
   "stem": "$y$ varies directly with $x$, and $y = 18$ when $x = 6$. The equation is",
   "opts": [
    {
     "t": "$y = \\dfrac{108}{x}$",
     "fb": "That is inverse variation.",
     "ok": false
    },
    {
     "t": "$y = 3x$",
     "fb": "$k = \\dfrac{18}{6} = 3$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac13 x$",
     "fb": "$k$ is $y$ divided by $x$.",
     "ok": false
    },
    {
     "t": "$y = x + 12$",
     "fb": "Direct variation has the form $y = kx$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$k = \\dfrac{y}{x} = \\dfrac{18}{6} = 3$",
     "r": "Divide $y$ by $x$ to find the constant."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m2",
   "type": "mcq",
   "kind": "Asymptotes",
   "stem": "The asymptotes of $y = \\dfrac{1}{x - 3} + 2$ are",
   "opts": [
    {
     "t": "$x = 3$ and $y = 2$",
     "fb": "The denominator is zero at $x = 3$ and the graph levels off at $2$.",
     "ok": true
    },
    {
     "t": "$x = 3$ and $y = 0$",
     "fb": "The $+2$ moves the graph up.",
     "ok": false
    },
    {
     "t": "$x = -3$ and $y = 2$",
     "fb": "Solve $x - 3 = 0$.",
     "ok": false
    },
    {
     "t": "$x = 2$ and $y = 3$",
     "fb": "The two numbers are swapped.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -3 9 -4 8 | grid | rat 1,3,2]]",
     "c": "The dashed lines are the asymptotes."
    },
    {
     "w": "$x - 3 = 0$ gives $x = 3$, and $y = 2$",
     "r": "Read the shifts from the equation."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m3",
   "type": "mcq",
   "kind": "Find the inverse",
   "stem": "The inverse of $y = 3x + 6$ is",
   "opts": [
    {
     "t": "$y = -3x - 6$",
     "fb": "That changes the signs, not the inverse.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{x}{3} - 6$",
     "fb": "Divide the $6$ by $3$ too.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{x}{3} - 2$",
     "fb": "Swap $x$ and $y$, then solve for $y$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{1}{3x + 6}$",
     "fb": "That is the reciprocal.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x = 3y + 6$",
     "r": "Swap $x$ and $y$."
    },
    {
     "w": "$y = \\dfrac{x - 6}{3} = \\dfrac{x}{3} - 2$",
     "r": "Subtract $6$, then divide by $3$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m4",
   "type": "mcq",
   "kind": "Simplify",
   "stem": "$\\dfrac{6x^4}{15x}$ simplifies to",
   "opts": [
    {
     "t": "$\\dfrac{x^3}{9}$",
     "fb": "Divide $6$ and $15$ by $3$. Do not subtract.",
     "ok": false
    },
    {
     "t": "$\\dfrac{2x^3}{5}$",
     "fb": "Divide the numbers by $3$ and subtract the exponents.",
     "ok": true
    },
    {
     "t": "$\\dfrac{2x^5}{5}$",
     "fb": "Subtract the exponents. Do not add them.",
     "ok": false
    },
    {
     "t": "$\\dfrac{2x^4}{5}$",
     "fb": "One factor of $x$ cancels too.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{6}{15} = \\dfrac25$ and $\\dfrac{x^4}{x} = x^3$",
     "r": "Simplify the numbers and the powers separately."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m5",
   "type": "mcq",
   "kind": "Multiply",
   "stem": "$\\dfrac{x}{4} \\cdot \\dfrac{8}{x^3}$ equals",
   "opts": [
    {
     "t": "$\\dfrac{8 + x}{4 + x^3}$",
     "fb": "Multiply fractions. Do not add.",
     "ok": false
    },
    {
     "t": "$2x^2$",
     "fb": "There are more factors of $x$ on the bottom.",
     "ok": false
    },
    {
     "t": "$\\dfrac{x^4}{32}$",
     "fb": "That multiplies by the reciprocal.",
     "ok": false
    },
    {
     "t": "$\\dfrac{2}{x^2}$",
     "fb": "$\\dfrac{8x}{4x^3} = \\dfrac{2}{x^2}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{8x}{4x^3} = \\dfrac{2}{x^2}$",
     "r": "Multiply, then cancel common factors."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m6",
   "type": "mcq",
   "kind": "Divide",
   "stem": "$(x^2 + 7x + 12) \\div (x + 3)$ equals",
   "opts": [
    {
     "t": "$x^2 + 6x + 9$",
     "fb": "Divide, do not subtract.",
     "ok": false
    },
    {
     "t": "$x + 9$",
     "fb": "Factor the top first.",
     "ok": false
    },
    {
     "t": "$x - 4$",
     "fb": "The signs of the factors are positive.",
     "ok": false
    },
    {
     "t": "$x + 4$",
     "fb": "$(x + 3)(x + 4) = x^2 + 7x + 12$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{(x + 3)(x + 4)}{x + 3} = x + 4$",
     "r": "Factor and cancel."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m7",
   "type": "mcq",
   "kind": "Same denominator",
   "stem": "$\\dfrac{5}{x} + \\dfrac{2}{x}$ equals",
   "opts": [
    {
     "t": "$\\dfrac{7}{x}$",
     "fb": "Add the numerators and keep the denominator.",
     "ok": true
    },
    {
     "t": "$\\dfrac{7}{x^2}$",
     "fb": "The denominator stays $x$.",
     "ok": false
    },
    {
     "t": "$\\dfrac{7}{2x}$",
     "fb": "The denominator does not double.",
     "ok": false
    },
    {
     "t": "$\\dfrac{10}{x}$",
     "fb": "Add the numerators. Do not multiply.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{5 + 2}{x}$",
     "r": "The denominators are already the same."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m8",
   "type": "mcq",
   "kind": "Solve a proportion",
   "stem": "The solution of $\\dfrac{4}{x} = \\dfrac25$ is",
   "opts": [
    {
     "t": "$x = 7$",
     "fb": "Use multiplication, not addition.",
     "ok": false
    },
    {
     "t": "$x = 10$",
     "fb": "$2x = 20$.",
     "ok": true
    },
    {
     "t": "$x = 2.5$",
     "fb": "That is $\\frac{5}{2}$. Multiply by $4$.",
     "ok": false
    },
    {
     "t": "$x = \\dfrac85$",
     "fb": "Cross multiply: $2x = 4 \\cdot 5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$4 \\cdot 5 = 2x$",
     "r": "Cross multiply."
    },
    {
     "w": "$x = 10$",
     "r": "Divide by $2$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Inverse variation",
   "stem": "$y$ varies inversely with $x$, and $y = 8$ when $x = 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation.",
     "sol": [
      {
       "w": "$k = xy = 3 \\cdot 8 = 24$",
       "r": "Multiply the given values.",
       "m": "M1"
      },
      {
       "w": "$y = \\dfrac{24}{x}$",
       "r": "Put $k$ into $y = \\dfrac{k}{x}$.",
       "m": "A1"
      }
     ],
     "ans": "$y = \\dfrac{24}{x}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $y$ when $x = 12$.",
     "sol": [
      {
       "w": "$y = \\dfrac{24}{12} = 2$",
       "r": "Substitute $x = 12$.",
       "m": "A1"
      }
     ],
     "ans": "$2$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Graph it",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Graph $y = \\dfrac{2}{x} - 1$. State the asymptotes.",
     "sol": [
      {
       "w": "Asymptotes $x = 0$ and $y = -1$",
       "r": "Read them from the form $y = \\dfrac{a}{x - h} + k$.",
       "m": "A1"
      },
      {
       "w": "Points $(1, 1)$, $(2, 0)$, $(-1, -3)$, $(-2, -2)$",
       "r": "Make a table on both sides of $x = 0$.",
       "m": "M1"
      },
      {
       "w": "[[plot -6 6 -6 5 | grid | rat 2,0,-1 | pt 1,1 e (1, 1) | pt -2,-2 w (−2, −2)]]",
       "r": "Draw both branches.",
       "m": "A1"
      }
     ],
     "ans": "$x = 0$ and $y = -1$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Undo the function",
   "stem": "Let $f(x) = 5x - 10$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "w": "$x = 5y - 10$",
       "r": "Swap $x$ and $y$.",
       "m": "M1"
      },
      {
       "w": "$f^{-1}(x) = \\dfrac{x}{5} + 2$",
       "r": "Add $10$, then divide by $5$.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{x}{5} + 2$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Check that $f(f^{-1}(x)) = x$.",
     "sol": [
      {
       "w": "$5\\left(\\dfrac{x}{5} + 2\\right) - 10 = x$",
       "r": "Put $f^{-1}(x)$ into $f$ and expand.",
       "m": "A1"
      }
     ],
     "ans": "AG"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Cancel factors",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{x^2 - 9}{x^2 + 5x + 6}$ and state the excluded values.",
     "sol": [
      {
       "w": "$\\dfrac{(x - 3)(x + 3)}{(x + 2)(x + 3)}$",
       "r": "Factor the top and the bottom.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{x - 3}{x + 2}$",
       "r": "Cancel the common factor.",
       "m": "A1"
      },
      {
       "w": "$x \\ne -2$ and $x \\ne -3$",
       "r": "Use the zeros of the original denominator.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{x - 3}{x + 2}$, $x \\ne -2, -3$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Divide fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{x + 5}{3x} \\div \\dfrac{x^2 - 25}{6x^2}$.",
     "sol": [
      {
       "w": "$\\dfrac{x + 5}{3x} \\cdot \\dfrac{6x^2}{x^2 - 25}$",
       "r": "Multiply by the reciprocal.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{x + 5}{3x} \\cdot \\dfrac{6x^2}{(x - 5)(x + 5)}$",
       "r": "Factor the difference of squares.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{2x}{x - 5}$",
       "r": "Cancel the common factors.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{2x}{x - 5}$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "With a remainder",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Divide $x^2 - 5x + 11$ by $x - 2$.",
     "sol": [
      {
       "w": "$x^2 - 5x + 11 = x(x - 2) - 3x + 11$",
       "r": "Divide the first term by $x$ and subtract.",
       "m": "M1"
      },
      {
       "w": "$-3x + 11 = -3(x - 2) + 5$",
       "r": "Repeat with the new first term.",
       "m": "M1"
      },
      {
       "w": "$x - 3 + \\dfrac{5}{x - 2}$",
       "r": "Write quotient plus remainder over divisor.",
       "m": "A1"
      }
     ],
     "ans": "$x - 3 + \\dfrac{5}{x - 2}$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Unlike denominators",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Add $\\dfrac{3}{x - 1} + \\dfrac{2}{x + 1}$.",
     "sol": [
      {
       "w": "$\\dfrac{3(x + 1)}{(x - 1)(x + 1)} + \\dfrac{2(x - 1)}{(x - 1)(x + 1)}$",
       "r": "Write both over the common denominator.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{3x + 3 + 2x - 2}{(x - 1)(x + 1)}$",
       "r": "Add the numerators.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{5x + 1}{x^2 - 1}$",
       "r": "Combine the like terms.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{5x + 1}{x^2 - 1}$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A rational equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\dfrac{x}{x + 6} = \\dfrac{2}{x + 1}$.",
     "sol": [
      {
       "w": "$x(x + 1) = 2(x + 6)$",
       "r": "Cross multiply.",
       "m": "M1"
      },
      {
       "w": "$x^2 - x - 12 = 0$, so $(x - 4)(x + 3) = 0$",
       "r": "Expand, collect and factor.",
       "m": "M1"
      },
      {
       "w": "$x = 4$ or $x = -3$, and neither is excluded",
       "r": "Check that no denominator is zero.",
       "m": "A1"
      }
     ],
     "ans": "$x = 4$ or $x = -3$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Sharing a bus",
   "stem": "A bus costs $6000$ baht. The cost is shared equally by $n$ students.\n\n[[plot 0 110 0 320 | fn 6000/x ; 20 105 | xl students n | yl cost each (baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the cost $c$ for each student and find it when $n = 40$.",
     "sol": [
      {
       "w": "$c = \\dfrac{6000}{n}$",
       "r": "The product $cn$ is always $6000$.",
       "m": "M1"
      },
      {
       "w": "$150$ baht",
       "r": "Put $n = 40$ into the equation.",
       "m": "A1"
      }
     ],
     "ans": "$c = \\dfrac{6000}{n}$, $150$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each student can pay at most $120$ baht. What is the fewest number of students?",
     "sol": [
      {
       "w": "$\\dfrac{6000}{n} \\le 120$, so $n \\ge 50$",
       "r": "Multiply by $n$ and divide by $120$.",
       "m": "M1"
      },
      {
       "w": "$50$ students",
       "r": "Give the smallest whole number.",
       "m": "A1"
      }
     ],
     "ans": "$50$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Can the cost for each student ever be $0$ baht? Explain.",
     "sol": [
      {
       "w": "$\\dfrac{6000}{n}$ is never zero, because the top is not zero",
       "r": "Look at the fraction.",
       "m": "M1"
      },
      {
       "w": "No, $c = 0$ is an asymptote",
       "r": "The cost gets close to $0$ but never reaches it.",
       "m": "R1"
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Filling a tank",
   "stem": "Pipe A fills a tank in $4$ hours. Pipe B fills it in $12$ hours.\n\n[[geo auto 260 190 | poly 0,0 8,0 8,5 0,5 | name 4,2.5 tank | arr -2,6 1,4.6 | arr 10,6 7,4.6 | name -2.4,6.4 A | name 10.4,6.4 B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What fraction of the tank do both pipes fill in one hour?",
     "sol": [
      {
       "w": "$\\dfrac14 + \\dfrac1{12}$",
       "r": "Add the two rates.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac13$ of the tank",
       "r": "Write over $12$ and simplify.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac13$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How long do both pipes take to fill the tank?",
     "sol": [
      {
       "w": "$\\dfrac13 t = 1$",
       "r": "The fraction filled must be the whole tank.",
       "m": "M1"
      },
      {
       "w": "$t = 3$ hours",
       "r": "Multiply by $3$.",
       "m": "A1"
      }
     ],
     "ans": "$3$ hours"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Pipe A and another pipe C together take $2.4$ hours. How long does pipe C take alone?",
     "sol": [
      {
       "w": "$\\dfrac14 + \\dfrac1c = \\dfrac{5}{12}$",
       "r": "The joint rate is $1 \\div 2.4 = \\dfrac{5}{12}$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac1c = \\dfrac16$, so $c = 6$ hours",
       "r": "Subtract $\\dfrac14$ and take the reciprocal.",
       "m": "A1"
      }
     ],
     "ans": "$6$ hours"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f11-b-s-m1",
   "type": "mcq",
   "kind": "Which table",
   "stem": "Which table shows $y$ varying inversely with $x$?",
   "opts": [
    {
     "t": "$x$: $2, 3, 6$ and $y$: $4, 9, 36$",
     "fb": "Here $y = x^2$.",
     "ok": false
    },
    {
     "t": "$x$: $2, 3, 6$ and $y$: $12, 11, 8$",
     "fb": "The products are $24$, $33$ and $48$.",
     "ok": false
    },
    {
     "t": "$x$: $2, 3, 6$ and $y$: $6, 9, 18$",
     "fb": "Here $y = 3x$, which is direct variation.",
     "ok": false
    },
    {
     "t": "$x$: $2, 3, 6$ and $y$: $12, 8, 4$",
     "fb": "Each product $xy$ is $24$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$2 \\cdot 12 = 3 \\cdot 8 = 6 \\cdot 4 = 24$",
     "r": "Inverse variation has a constant product."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m2",
   "type": "mcq",
   "kind": "Match the asymptotes",
   "stem": "Which function has asymptotes $x = -2$ and $y = 1$?",
   "opts": [
    {
     "t": "$y = \\dfrac{1}{x + 2} + 1$",
     "fb": "The denominator is zero at $x = -2$ and the graph is raised by $1$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{1}{x - 2} + 1$",
     "fb": "Its vertical asymptote is $x = 2$.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{1}{x + 1} - 2$",
     "fb": "The two numbers are swapped.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{1}{x + 2} - 1$",
     "fb": "Its horizontal asymptote is $y = -1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -8 4 -5 7 | grid | rat 1,-2,1]]",
     "c": "The dashed lines are the asymptotes."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m3",
   "type": "mcq",
   "kind": "A point on the inverse",
   "stem": "The point $(2, 7)$ is on the graph of $f$. Which point is on the graph of $f^{-1}$?",
   "opts": [
    {
     "t": "$(-7, 2)$",
     "fb": "Only the order swaps.",
     "ok": false
    },
    {
     "t": "$(-2, -7)$",
     "fb": "That changes both signs.",
     "ok": false
    },
    {
     "t": "$(7, 2)$",
     "fb": "An inverse swaps the inputs and outputs.",
     "ok": true
    },
    {
     "t": "$(2, \\frac17)$",
     "fb": "That takes a reciprocal.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -1 9 -1 9 | grid | dash 1,0 | pt 2,7 w (2, 7) | pt 7,2 s (7, 2)]]",
     "c": "The two points mirror each other in y = x."
    },
    {
     "w": "$f(2) = 7$ means $f^{-1}(7) = 2$",
     "r": "Swap the coordinates."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m4",
   "type": "mcq",
   "kind": "Undefined values",
   "stem": "Which values of $x$ make $\\dfrac{x + 1}{x^2 - 4x}$ undefined?",
   "opts": [
    {
     "t": "$4$ only",
     "fb": "The factor $x$ also gives zero.",
     "ok": false
    },
    {
     "t": "$0$ and $4$",
     "fb": "$x^2 - 4x = x(x - 4)$.",
     "ok": true
    },
    {
     "t": "$2$ and $-2$",
     "fb": "That is for $x^2 - 4$.",
     "ok": false
    },
    {
     "t": "$-1$",
     "fb": "That makes the numerator zero, which is allowed.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x(x - 4) = 0$",
     "r": "Set the denominator equal to zero."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m5",
   "type": "mcq",
   "kind": "Divide",
   "stem": "$\\dfrac{x^2}{x + 2} \\div \\dfrac{x}{x + 2}$ equals",
   "opts": [
    {
     "t": "$x^2$",
     "fb": "One factor of $x$ cancels.",
     "ok": false
    },
    {
     "t": "$x$",
     "fb": "The factors $x + 2$ cancel and one $x$ cancels.",
     "ok": true
    },
    {
     "t": "$\\dfrac{x^3}{(x + 2)^2}$",
     "fb": "That multiplies without taking the reciprocal.",
     "ok": false
    },
    {
     "t": "$\\dfrac1x$",
     "fb": "The reciprocal is used the wrong way round.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{x^2}{x + 2} \\cdot \\dfrac{x + 2}{x} = x$",
     "r": "Multiply by the reciprocal and cancel."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m6",
   "type": "mcq",
   "kind": "The remainder",
   "stem": "The remainder when $x^2 + 3x + 5$ is divided by $x + 1$ is",
   "opts": [
    {
     "t": "$9$",
     "fb": "Put $x = -1$, not $x = 1$.",
     "ok": false
    },
    {
     "t": "$3$",
     "fb": "$(x + 1)(x + 2) = x^2 + 3x + 2$, and $5 - 2 = 3$.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "The constant in the product must be taken off.",
     "ok": false
    },
    {
     "t": "$2$",
     "fb": "That is the constant in $(x + 1)(x + 2)$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 + 3x + 5 = (x + 1)(x + 2) + 3$",
     "r": "Divide and collect what is left over."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m7",
   "type": "mcq",
   "kind": "Common denominator",
   "stem": "The least common denominator of $\\dfrac{1}{6x}$ and $\\dfrac{1}{4x^2}$ is",
   "opts": [
    {
     "t": "$2x$",
     "fb": "That is the greatest common factor.",
     "ok": false
    },
    {
     "t": "$24x^3$",
     "fb": "It works but is not the least.",
     "ok": false
    },
    {
     "t": "$10x^3$",
     "fb": "Do not add the numbers.",
     "ok": false
    },
    {
     "t": "$12x^2$",
     "fb": "It is the smallest multiple of both $6x$ and $4x^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "LCM of $6$ and $4$ is $12$, and the highest power is $x^2$",
     "r": "Treat numbers and powers separately."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m8",
   "type": "mcq",
   "kind": "Check the answer",
   "stem": "How many solutions does $\\dfrac{x}{x - 3} = \\dfrac{3}{x - 3}$ have?",
   "opts": [
    {
     "t": "every number",
     "fb": "Test $x = 4$: $4 \\ne 3$.",
     "ok": false
    },
    {
     "t": "one, $x = 0$",
     "fb": "The left side is $0$ and the right side is $-1$.",
     "ok": false
    },
    {
     "t": "none",
     "fb": "The only candidate, $x = 3$, makes the denominators zero.",
     "ok": true
    },
    {
     "t": "one, $x = 3$",
     "fb": "$x = 3$ is not allowed.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x = 3$ after multiplying by $x - 3$",
     "r": "Solve, then check the denominators."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Buying rice",
   "stem": "The cost $y$ baht of rice varies directly with the mass $x$ kg. $5$ kg costs $175$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation.",
     "sol": [
      {
       "w": "$k = \\dfrac{175}{5} = 35$",
       "r": "Divide the cost by the mass.",
       "m": "M1"
      },
      {
       "w": "$y = 35x$",
       "r": "Put $k$ into $y = kx$.",
       "m": "A1"
      }
     ],
     "ans": "$y = 35x$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the cost of $12$ kg.",
     "sol": [
      {
       "w": "$y = 35 \\cdot 12 = 420$ baht",
       "r": "Substitute $x = 12$.",
       "m": "A1"
      }
     ],
     "ans": "$420$ baht"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Read the graph",
   "stem": "The graph has the form $y = \\dfrac{1}{x - h} + k$.\n\n[[plot -4 8 -5 7 | grid | rat 1,2,1 | pt 3,2 ne (3, 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Give the two asymptotes.",
     "sol": [
      {
       "w": "$x = 2$",
       "r": "The graph never crosses this vertical line.",
       "m": "A1"
      },
      {
       "w": "$y = 1$",
       "r": "The graph levels off toward this height.",
       "m": "A1"
      }
     ],
     "ans": "$x = 2$ and $y = 1$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write the equation.",
     "sol": [
      {
       "w": "$y = \\dfrac{1}{x - 2} + 1$",
       "r": "Put $h = 2$ and $k = 1$. Check with $(3, 2)$.",
       "m": "A1"
      }
     ],
     "ans": "$y = \\dfrac{1}{x - 2} + 1$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Undo a square",
   "stem": "Let $f(x) = x^2 + 3$ for $x \\ge 0$.\n\n[[plot 0 8 0 10 | fn x^2+3 ; 0 2.65 | pt 0,3 e (0, 3)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and state its domain.",
     "sol": [
      {
       "w": "$x = y^2 + 3$",
       "r": "Swap $x$ and $y$.",
       "m": "M1"
      },
      {
       "w": "$f^{-1}(x) = \\sqrt{x - 3}$",
       "r": "Subtract $3$ and take the positive square root, since $y \\ge 0$.",
       "m": "A1"
      },
      {
       "w": "Domain $x \\ge 3$",
       "r": "The domain of the inverse is the range of $f$.",
       "m": "A1"
      }
     ],
     "ans": "$\\sqrt{x - 3}$, $x \\ge 3$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Factor both",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{2x^2 - 8x}{x^2 - 16}$ and state the excluded values.",
     "sol": [
      {
       "w": "$\\dfrac{2x(x - 4)}{(x - 4)(x + 4)}$",
       "r": "Factor the top and the bottom.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{2x}{x + 4}$",
       "r": "Cancel the common factor.",
       "m": "A1"
      },
      {
       "w": "$x \\ne 4$ and $x \\ne -4$",
       "r": "Use the zeros of the original denominator.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{2x}{x + 4}$, $x \\ne \\pm 4$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Multiply fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{x^2 - 4}{x} \\cdot \\dfrac{3x^2}{x + 2}$.",
     "sol": [
      {
       "w": "$\\dfrac{(x - 2)(x + 2)}{x} \\cdot \\dfrac{3x^2}{x + 2}$",
       "r": "Factor the difference of squares.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{3x^2 (x - 2)(x + 2)}{x(x + 2)}$",
       "r": "Multiply the tops and the bottoms.",
       "m": "M1"
      },
      {
       "w": "$3x(x - 2)$",
       "r": "Cancel the common factors.",
       "m": "A1"
      }
     ],
     "ans": "$3x(x - 2)$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "No remainder",
   "stem": "$x^2 + 4x + k$ is divided by $x + 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the value of $k$ that leaves no remainder.",
     "sol": [
      {
       "w": "$x^2 + 4x + k = x(x + 1) + 3x + k$",
       "r": "Divide the first term by $x$ and subtract.",
       "m": "M1"
      },
      {
       "w": "$3x + k = 3(x + 1) + (k - 3)$",
       "r": "Repeat with the new first term.",
       "m": "M1"
      },
      {
       "w": "$k = 3$",
       "r": "Set the remainder $k - 3$ equal to zero.",
       "m": "A1"
      }
     ],
     "ans": "$k = 3$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Perimeter",
   "stem": "A rectangle has sides $\\dfrac{4}{x}$ m and $\\dfrac{3}{x + 2}$ m.\n\n[[geo auto 300 160 | poly 0,0 9,0 9,4 0,4 | side 9,0 0,0 4 ÷ x | side 9,4 9,0 3 ÷ (x + 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write its perimeter as a single fraction.",
     "sol": [
      {
       "w": "$2\\left(\\dfrac{4}{x} + \\dfrac{3}{x + 2}\\right)$",
       "r": "Double the sum of the two sides.",
       "m": "M1"
      },
      {
       "w": "$2 \\cdot \\dfrac{4(x + 2) + 3x}{x(x + 2)}$",
       "r": "Write both over the common denominator.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{14x + 16}{x(x + 2)}$",
       "r": "Collect like terms and multiply by $2$.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{14x + 16}{x(x + 2)}$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\dfrac1x + \\dfrac14 = \\dfrac{5}{2x}$.",
     "sol": [
      {
       "w": "Multiply every term by $4x$",
       "r": "Use the least common denominator.",
       "m": "M1"
      },
      {
       "w": "$4 + x = 10$",
       "r": "Simplify each term.",
       "m": "M1"
      },
      {
       "w": "$x = 6$, which is not excluded",
       "r": "Subtract $4$ and check.",
       "m": "A1"
      }
     ],
     "ans": "$x = 6$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A road trip",
   "stem": "A town is $240$ km away. The travel time is $t$ hours at a speed of $s$ km/h.\n\n[[plot 0 130 0 12 | fn 240/x ; 22 125 | xl speed s (km/h) | yl time t (h)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $t$ in terms of $s$ and find the time at $60$ km/h.",
     "sol": [
      {
       "w": "$t = \\dfrac{240}{s}$",
       "r": "Time is distance divided by speed.",
       "m": "M1"
      },
      {
       "w": "$4$ hours",
       "r": "Put $s = 60$ into the equation.",
       "m": "A1"
      }
     ],
     "ans": "$t = \\dfrac{240}{s}$, $4$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What speed gets there in $3$ hours?",
     "sol": [
      {
       "w": "$3 = \\dfrac{240}{s}$",
       "r": "Put $t = 3$ into the equation.",
       "m": "M1"
      },
      {
       "w": "$80$ km/h",
       "r": "Multiply by $s$ and divide by $3$.",
       "m": "A1"
      }
     ],
     "ans": "$80$ km/h"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Can the travel time ever be $0$ hours? Explain.",
     "sol": [
      {
       "w": "$\\dfrac{240}{s}$ is never zero, because the top is not zero",
       "r": "Look at the fraction.",
       "m": "M1"
      },
      {
       "w": "No, the graph only gets close to $t = 0$",
       "r": "State the conclusion.",
       "m": "R1"
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Two printers",
   "stem": "Printer A prints a report in $10$ minutes. With printer B as well, it takes $6$ minutes.\n\n[[geo auto 300 150 | poly 0,0 4,0 4,3 0,3 | name 2,1.5 A | poly 7,0 11,0 11,3 7,3 | name 9,1.5 B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for the time $b$ that printer B takes alone.",
     "sol": [
      {
       "w": "$\\dfrac{1}{10} + \\dfrac1b$",
       "r": "Add the parts of the report done each minute.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{1}{10} + \\dfrac1b = \\dfrac16$",
       "r": "Set it equal to the joint rate.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{1}{10} + \\dfrac1b = \\dfrac16$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $b$.",
     "sol": [
      {
       "w": "$\\dfrac1b = \\dfrac16 - \\dfrac{1}{10} = \\dfrac{1}{15}$",
       "r": "Subtract over the denominator $30$.",
       "m": "M1"
      },
      {
       "w": "$b = 15$ minutes",
       "r": "Take the reciprocal.",
       "m": "A1"
      }
     ],
     "ans": "$15$ minutes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "When they work together, what fraction of the report does printer A print?",
     "sol": [
      {
       "w": "$\\dfrac{1}{10} \\cdot 6$",
       "r": "Multiply its rate by the time worked.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac35$",
       "r": "Simplify the fraction.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac35$"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    8
   ],
   "calc": true
  }
 ]
};
