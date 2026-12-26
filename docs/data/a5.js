window.UNITS=window.UNITS||{};
window.UNITS.a5={
 "id": "a5",
 "no": 5,
 "title": "Rational Functions",
 "pages": [
  {
   "n": 1,
   "title": "Graphs of rational functions",
   "skills": "5.01",
   "topic": "Rational functions",
   "uses": [],
   "goal": "Find the asymptotes, holes and intercepts of a rational function and sketch its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a5-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the vertical asymptote of $f(x) = \\dfrac{x + 5}{x - 4}$?",
     "opts": [
      {
       "t": "$x = -5$",
       "fb": "That is where the numerator is $0$.",
       "ok": false,
       "y": "Took the zero of the function for the asymptote."
      },
      {
       "t": "$x = -4$",
       "fb": "Solve $x - 4 = 0$ with care.",
       "ok": false,
       "y": "Copied the sign from the denominator."
      },
      {
       "t": "$x = 4$",
       "fb": "The denominator is $0$ there and the numerator is not.",
       "ok": true
      },
      {
       "t": "$y = 1$",
       "fb": "This is the horizontal asymptote.",
       "ok": false,
       "y": "Gave the other asymptote."
      }
     ],
     "sol": [
      {
       "p": "A vertical asymptote comes from a denominator that is zero and does not cancel."
      },
      {
       "w": "$x - 4 = 0$, so $x = 4$",
       "r": "Find where the bottom vanishes.",
       "rules": [
        [
         "Vertical asymptote",
         "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
         "the factor $x - 4$"
        ]
       ],
       "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
      },
      {
       "f": "[[plot -4 12 -8 10 | fn (x+5)/(x-4) | va 4 | ha 1]]",
       "c": "The curve runs up and down beside the dashed line."
      },
      {
       "k": "Just to the right of $4$ the value is near $9000$, so the graph shoots up."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p1-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the horizontal asymptote of $y = \\dfrac{6x - 1}{2x + 5}$?",
     "opts": [
      {
       "t": "$y = 3$",
       "fb": "The degrees are equal, so divide the leading coefficients.",
       "ok": true
      },
      {
       "t": "$y = 6$",
       "fb": "Divide by the coefficient below as well.",
       "ok": false,
       "y": "Used the top coefficient only."
      },
      {
       "t": "$x = -\\dfrac52$",
       "fb": "A horizontal asymptote is a value of $y$.",
       "ok": false,
       "y": "Gave the vertical asymptote."
      },
      {
       "t": "$y = -\\dfrac15$",
       "fb": "That is the value at $x = 0$.",
       "ok": false,
       "y": "Gave the $y$-intercept."
      }
     ],
     "sol": [
      {
       "p": "Compare the degrees of the top and bottom."
      },
      {
       "w": "$y = \\dfrac{6}{2} = 3$",
       "r": "Both have degree $1$, so use the leading coefficients.",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "equal degrees"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "f": "[[plot -14 12 -10 16 | fn (6*x-1)/(2*x+5) ; -14 -3.1 | fn (6*x-1)/(2*x+5) ; -1.9 12 | vd -2.5 | ha 3 | step 2 2]]",
       "c": "Far to the left and right the curve gets close to $y = 3$."
      },
      {
       "k": "At $x = 1000$ the fraction is $5999 \\div 2005$, close to $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What does the graph of $y = \\dfrac{x^2 - 9}{x - 3}$ have at $x = 3$?",
     "opts": [
      {
       "t": "A vertical asymptote",
       "fb": "The factor cancels, so the values do not grow large.",
       "ok": false,
       "y": "Assumed any zero of the bottom gives an asymptote."
      },
      {
       "t": "A hole at $(3, 6)$",
       "fb": "The factor $x - 3$ cancels, leaving $x + 3$.",
       "ok": true
      },
      {
       "t": "A hole at $(3, 0)$",
       "fb": "Use the simplified form to find the height.",
       "ok": false,
       "y": "Took the height from the numerator."
      },
      {
       "t": "An $x$-intercept",
       "fb": "The function has no value there.",
       "ok": false,
       "y": "Set the top to zero without checking the bottom."
      }
     ],
     "sol": [
      {
       "p": "Factor the top before deciding what happens at the zero of the bottom."
      },
      {
       "w": "$\\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$ for $x \\neq 3$",
       "r": "Factor and cancel.",
       "rules": [
        [
         "Hole in a graph",
         "a factor that cancels leaves a hole where that factor is $0$",
         "the factor $x - 3$"
        ]
       ],
       "y": "The original has no value there, but the simplified form agrees with it everywhere else."
      },
      {
       "w": "$3 + 3 = 6$",
       "r": "The height of the hole.",
       "rules": [
        [
         "Height of a hole",
         "the $y$-coordinate of a hole is the value of the simplified function there",
         "use $x + 3$"
        ]
       ],
       "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
      },
      {
       "f": "[[plot -2 7 -1 11 | fn x+3 | open 3,6]]",
       "c": ""
      },
      {
       "k": "At $x = 3.01$ the original value is $6.01$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which function has an oblique asymptote?",
     "opts": [
      {
       "t": "$y = \\dfrac{x^2 + 1}{x - 2}$",
       "fb": "The top has degree one more than the bottom.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{x}{x^2 + 1}$",
       "fb": "A bigger bottom gives the asymptote $y = 0$.",
       "ok": false,
       "y": "Chose a bottom-heavy fraction."
      },
      {
       "t": "$y = \\dfrac{x^3}{x - 1}$",
       "fb": "A difference of two degrees gives a curve, not a line.",
       "ok": false,
       "y": "Accepted any larger top degree."
      },
      {
       "t": "$y = \\dfrac{x + 1}{x - 2}$",
       "fb": "Equal degrees give a horizontal asymptote.",
       "ok": false,
       "y": "Chose equal degrees."
      }
     ],
     "sol": [
      {
       "p": "An oblique asymptote is a slanted line, so look at the difference in degrees."
      },
      {
       "w": "Degrees $2$ and $1$ in the first option",
       "r": "Count the highest powers.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         "the difference in degrees is $1$"
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "f": "[[plot -6 10 -15 20 | fn (x^2+1)/(x-2) | fd x+2 | va 2]]",
       "c": ""
      },
      {
       "k": "Far away the curve nearly follows the dashed line $y = x + 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Asymptotes and intercepts",
     "stem": "Let $f(x) = \\dfrac{2x - 8}{x + 3}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the equations of the two asymptotes.",
       "sol": [
        {
         "p": "One comes from the bottom and one from the leading terms."
        },
        {
         "w": "$x = -3$",
         "r": "The denominator is zero there.",
         "m": "A1",
         "rules": [
          [
           "Vertical asymptote",
           "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
           "the factor $x + 3$"
          ]
         ],
         "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
        },
        {
         "w": "$y = 2$",
         "r": "Divide the leading coefficients.",
         "m": "A1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "equal degrees"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "k": "At $x = 997$ the value is $1.986$, already near the level line."
        }
       ],
       "ans": "$x = -3$ and $y = 2$"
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
         "w": "$2x - 8 = 0$, so $(4, 0)$",
         "r": "Find where the numerator vanishes.",
         "m": "A1",
         "rules": [
          [
           "Zero of a fraction",
           "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
           "the bottom is $7$, not zero"
          ]
         ],
         "y": "A fraction is $0$ only when there is nothing on top to share out."
        },
        {
         "w": "$f(0) = -\\dfrac83$, so $\\left(0, -\\dfrac83\\right)$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        },
        {
         "k": "$f(4) = 0$ since the top is $8 - 8$."
        }
       ],
       "ans": "$(4, 0)$ and $\\left(0, -\\dfrac83\\right)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch the graph.",
       "sol": [
        {
         "p": "Draw the asymptotes first, then the two branches through the intercepts."
        },
        {
         "w": "Dashed lines $x = -3$ and $y = 2$",
         "r": "Draw the asymptotes first.",
         "m": "A1"
        },
        {
         "w": "[[plot -14 10 -10 14 | fn (2x-8)/(x+3) | va -3 | ha 2 | pt 4,0 se (4, 0)]]",
         "r": "Draw both branches approaching the dashed lines.",
         "m": "A1"
        },
        {
         "k": "A point on the left branch, $x = -5$, has height $9$, above the level line."
        }
       ],
       "ans": "Two branches, asymptotes $x = -3$ and $y = 2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A hole and an asymptote",
     "stem": "Let $g(x) = \\dfrac{x^2 - x - 6}{x^2 - 4}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor the top and bottom, and find the coordinates of the hole.",
       "sol": [
        {
         "p": "Factor both, then see what cancels."
        },
        {
         "w": "$g(x) = \\dfrac{(x - 3)(x + 2)}{(x - 2)(x + 2)}$",
         "r": "Factor the trinomial and the difference of squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 4$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$g(x) = \\dfrac{x - 3}{x - 2}$ for $x \\neq -2$",
         "r": "Cancel the common factor.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor $x + 2$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "Hole at $\\left(-2, \\dfrac54\\right)$",
         "r": "Put $x = -2$ into the simplified form.",
         "m": "A1",
         "rules": [
          [
           "Height of a hole",
           "the $y$-coordinate of a hole is the value of the simplified function there",
           "$x = -2$"
          ]
         ],
         "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
        },
        {
         "k": "Just to the right of $-2$, at $-1.99$, the value is close to $1.25$."
        }
       ],
       "ans": "$\\left(-2, \\dfrac54\\right)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down the equations of the asymptotes.",
       "sol": [
        {
         "p": "Use the simplified form."
        },
        {
         "w": "Vertical: $x = 2$",
         "r": "The remaining bottom is zero here.",
         "m": "A1",
         "rules": [
          [
           "Vertical asymptote",
           "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
           "$x - 2$ does not cancel"
          ]
         ],
         "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
        },
        {
         "w": "Horizontal: $y = 1$",
         "r": "Compare leading terms.",
         "m": "A1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "both degree $1$"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "k": "A large input such as $x = 100$ gives $97 \\div 98$, near one."
        }
       ],
       "ans": "$x = 2$, $y = 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find both intercepts.",
       "sol": [
        {
         "p": "The simplified form also gives the intercepts."
        },
        {
         "w": "$x - 3 = 0$, so $(3, 0)$",
         "r": "Set the top to zero.",
         "m": "A1"
        },
        {
         "w": "$g(0) = \\dfrac32$, so $\\left(0, \\dfrac32\\right)$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -5 7 | fn (x-3)/(x-2) | va 2 | ha 1 | open -2,1.25]]",
         "c": ""
        },
        {
         "k": "The original fraction at zero is $-6 \\div -4$, the same value."
        }
       ],
       "ans": "$(3, 0)$ and $\\left(0, \\dfrac32\\right)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the constants",
     "stem": "The graph of $f(x) = \\dfrac{ax + b}{x - c}$ has asymptotes $x = 2$ and $y = -3$, and passes through $(3, 1)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $c$ and $a$.",
       "sol": [
        {
         "p": "Each asymptote gives one constant."
        },
        {
         "w": "$c = 2$",
         "r": "The bottom vanishes at the vertical asymptote.",
         "m": "A1",
         "rules": [
          [
           "Vertical asymptote",
           "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
           "$x = c$"
          ]
         ],
         "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
        },
        {
         "w": "$a = -3$",
         "r": "The leading coefficients give the horizontal asymptote.",
         "m": "A1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "$\\dfrac{a}{1} = -3$"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "k": "With these values the bottom is $x - 2$ and the leading ratio is $-3$."
        }
       ],
       "ans": "$a = -3$, $c = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $b$.",
       "sol": [
        {
         "p": "Use the point that the graph passes through."
        },
        {
         "w": "$1 = \\dfrac{-3(3) + b}{3 - 2}$",
         "r": "Substitute $(3, 1)$.",
         "m": "M1"
        },
        {
         "w": "$b = 10$",
         "r": "Add $9$ to both sides.",
         "m": "A1"
        },
        {
         "k": "$f(3) = \\dfrac{1}{1}$, as the point requires."
        }
       ],
       "ans": "$b = 10$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the $x$-intercept and sketch the graph.",
       "sol": [
        {
         "p": "A fraction is zero when its top is zero."
        },
        {
         "w": "$-3x + 10 = 0$, so $x = \\dfrac{10}{3}$",
         "r": "Solve for the top.",
         "m": "A1",
         "rules": [
          [
           "Zero of a fraction",
           "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
           "the bottom is not zero there"
          ]
         ],
         "y": "A fraction is $0$ only when there is nothing on top to share out."
        },
        {
         "w": "[[plot -5 10 -14 8 | fn (-3x+10)/(x-2) | va 2 | ha -3 | pt 3,1 ne (3, 1)]]",
         "r": "Two branches around the dashed lines.",
         "m": "A1"
        },
        {
         "k": "The crossing lies a little right of the given point, where the curve is falling."
        }
       ],
       "ans": "$x = \\dfrac{10}{3}$"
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
   "title": "Long division for oblique asymptotes",
   "skills": "5.02",
   "topic": "Rational functions",
   "uses": [
    1
   ],
   "goal": "Divide the numerator by the denominator to write a rational function and read its oblique asymptote.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a5-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the oblique asymptote of $y = \\dfrac{x^2 + 3x + 5}{x + 1}$?",
     "opts": [
      {
       "t": "$y = x + 5$",
       "fb": "The constant in the top is not the constant in the quotient.",
       "ok": false,
       "y": "Read the constant from the top."
      },
      {
       "t": "$y = x$",
       "fb": "The quotient has a constant as well.",
       "ok": false,
       "y": "Stopped after the first step of the division."
      },
      {
       "t": "$y = x + 2$",
       "fb": "The quotient is $x + 2$ and the remainder is $3$.",
       "ok": true
      },
      {
       "t": "$y = x + 3$",
       "fb": "Divide all of the top, not only the first two terms.",
       "ok": false,
       "y": "Kept the coefficient of $x$."
      }
     ],
     "sol": [
      {
       "p": "Divide, then drop the remainder part."
      },
      {
       "w": "$x^2 + 3x + 5 = (x + 1)(x + 2) + 3$",
       "r": "Divide the top by the bottom.",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "divisor $x + 1$"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "w": "$y = x + 2 + \\dfrac{3}{x + 1}$",
       "r": "The fraction dies away for large $x$.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         "quotient $x + 2$"
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "f": "[[plot -8 7 -10 12 | fn (x^2+3*x+5)/(x+1) ; -8 -1.25 | fn (x^2+3*x+5)/(x+1) ; -0.75 7 | vd -1 | dash 1,2 | step 1 2]]",
       "c": "The curve gets close to the slanted dashed line $y = x + 2$."
      },
      {
       "k": "Expanding $(x + 1)(x + 2)$ and adding $3$ rebuilds the top."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p2-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which function has **no** oblique asymptote?",
     "opts": [
      {
       "t": "$y = \\dfrac{x^2}{x + 1}$",
       "fb": "The degrees differ by one.",
       "ok": false,
       "y": "Missed the line $y = x - 1$."
      },
      {
       "t": "$y = \\dfrac{x^3}{x + 1}$",
       "fb": "The degrees differ by two, so the end behaves like a parabola.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{x^2 + 4}{2x}$",
       "fb": "This is $\\dfrac x2 + \\dfrac 2x$.",
       "ok": false,
       "y": "Thought a coefficient below removes the slant."
      },
      {
       "t": "$y = \\dfrac{3x^2 - 1}{x}$",
       "fb": "This is $3x - \\dfrac1x$.",
       "ok": false,
       "y": "Did not split the fraction."
      }
     ],
     "sol": [
      {
       "p": "Compare the degree of the top with that of the bottom."
      },
      {
       "w": "Degrees $3$ and $1$",
       "r": "The difference is $2$.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         "only a difference of $1$"
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "Long division of $x^3$ by $x + 1$ starts with $x^2$, a curved term."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to find the oblique asymptote of $y = \\dfrac{2x^2 - x + 4}{x - 3}$?",
     "opts": [
      {
       "t": "Put $x = 0$",
       "fb": "That gives the $y$-intercept.",
       "ok": false,
       "y": "Found an intercept."
      },
      {
       "t": "Divide the leading coefficients",
       "fb": "That works for equal degrees only.",
       "ok": false,
       "y": "Used the horizontal asymptote method."
      },
      {
       "t": "Divide the top by $x - 3$",
       "fb": "The quotient is the asymptote.",
       "ok": true
      },
      {
       "t": "Set $x - 3 = 0$",
       "fb": "That gives the vertical asymptote.",
       "ok": false,
       "y": "Found the other asymptote."
      }
     ],
     "sol": [
      {
       "p": "The slanted line is what remains after the division."
      },
      {
       "w": "$\\dfrac{2x^2 - x + 4}{x - 3} = 2x + 5 + \\dfrac{19}{x - 3}$",
       "r": "Dividing gives the line and a remainder.",
       "rules": [
        [
         "Polynomial long division",
         "divide the leading terms, multiply back, subtract, and repeat",
         "divide by $x - 3$"
        ]
       ],
       "y": "Each round removes the highest power that is left, until what remains is too small to divide."
      },
      {
       "f": "[[plot -8 14 -30 60 | fn (2*x^2-x+4)/(x-3) ; -8 2.6 | fn (2*x^2-x+4)/(x-3) ; 3.4 14 | vd 3 | dash 2,5 | step 2 10]]",
       "c": "The slanted dashed line is $y = 2x + 5$."
      },
      {
       "k": "Both forms agree at $x = 4$, each giving $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For $f(x) = 2x - 1 + \\dfrac{5}{x + 4}$, what happens to the graph as $x \\to \\infty$?",
     "opts": [
      {
       "t": "It approaches $y = 2x - 1$ from above",
       "fb": "The extra term is positive and small.",
       "ok": true
      },
      {
       "t": "It approaches $y = 2x$",
       "fb": "The constant $-1$ stays.",
       "ok": false,
       "y": "Dropped the constant."
      },
      {
       "t": "It approaches $y = 2x - 1$ from below",
       "fb": "For large $x$ the fraction is positive.",
       "ok": false,
       "y": "Took the sign of the fraction as negative."
      },
      {
       "t": "It approaches $y = 0$",
       "fb": "The line part keeps growing.",
       "ok": false,
       "y": "Used the fraction only."
      }
     ],
     "sol": [
      {
       "p": "Look at the sign and size of the fraction for large inputs."
      },
      {
       "w": "$\\dfrac{5}{x + 4} > 0$ and tends to $0$",
       "r": "Study the extra term.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         "line $y = 2x - 1$"
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "f": "[[plot -2 12 -4 24 | fn 2x-1+5/(x+4) | fd 2x-1]]",
       "c": ""
      },
      {
       "k": "At $x = 96$ the curve is $0.05$ above the line."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Divide and read",
     "stem": "Let $f(x) = \\dfrac{x^2 + 5x + 2}{x + 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use long division to write $f(x)$ as $x + p + \\dfrac{q}{x + 2}$.",
       "sol": [
        {
         "p": "Divide the leading terms first, then repeat on what is left."
        },
        {
         "w": "$x^2 + 5x + 2 = x(x + 2) + 3x + 2$",
         "r": "Take out $x$ times the divisor.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           "first term $x$"
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$3x + 2 = 3(x + 2) - 4$",
         "r": "Divide again by the same bracket.",
         "m": "M1"
        },
        {
         "w": "$f(x) = x + 3 - \\dfrac{4}{x + 2}$",
         "r": "Put the parts over the divisor.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "remainder $-4$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "k": "Multiplying back, $(x + 3)(x + 2) - 4$ expands to the top."
        }
       ],
       "ans": "$x + 3 - \\dfrac{4}{x + 2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down the equations of both asymptotes.",
       "sol": [
        {
         "p": "Read them from the divided form."
        },
        {
         "w": "$x = -2$",
         "r": "The bottom is zero there.",
         "m": "A1",
         "rules": [
          [
           "Vertical asymptote",
           "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
           "$x + 2$"
          ]
         ],
         "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
        },
        {
         "w": "$y = x + 3$",
         "r": "The quotient is the slanted line.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           "quotient $x + 3$"
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "f": "[[plot -10 6 -10 12 | fn x+3-4/(x+2) | fd x+3 | va -2]]",
         "c": ""
        },
        {
         "k": "At $x = 98$ the fraction is only $0.04$."
        }
       ],
       "ans": "$x = -2$, $y = x + 3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Does it cross?",
     "stem": "Let $h(x) = \\dfrac{2x^2 + 3x - 7}{x - 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $h(x)$ in the form $mx + n + \\dfrac{r}{x - 2}$.",
       "sol": [
        {
         "p": "Long division by $x - 2$."
        },
        {
         "w": "$2x^2 + 3x - 7 = 2x(x - 2) + 7x - 7$",
         "r": "Take out the first term.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           "first term $2x$"
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$7x - 7 = 7(x - 2) + 7$",
         "r": "Take out the second term.",
         "m": "M1"
        },
        {
         "w": "$h(x) = 2x + 7 + \\dfrac{7}{x - 2}$",
         "r": "Collect quotient and remainder.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "remainder $7$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "k": "Testing $x = 3$ in the fraction and the divided form gives $20$."
        }
       ],
       "ans": "$2x + 7 + \\dfrac{7}{x - 2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the oblique asymptote and the vertical asymptote.",
       "sol": [
        {
         "p": "Use the line part and the bottom."
        },
        {
         "w": "$y = 2x + 7$",
         "r": "The fraction tends to zero.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           "quotient $2x + 7$"
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "w": "$x = 2$",
         "r": "The bottom is zero.",
         "m": "A1",
         "rules": [
          [
           "Vertical asymptote",
           "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
           "$x - 2$"
          ]
         ],
         "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
        },
        {
         "k": "Near $x = 2$ the remainder part becomes very large."
        }
       ],
       "ans": "$y = 2x + 7$, $x = 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Show that the graph never crosses its oblique asymptote.",
       "sol": [
        {
         "p": "A crossing needs the two heights to be equal."
        },
        {
         "w": "$h(x) - (2x + 7) = \\dfrac{7}{x - 2}$",
         "r": "Subtract the line from the function.",
         "m": "M1"
        },
        {
         "w": "This is never $0$, since the top is $7$",
         "r": "So no point is on both.",
         "m": "R1",
         "rules": [
          [
           "Zero of a fraction",
           "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
           "the top is a nonzero constant"
          ]
         ],
         "y": "A fraction is $0$ only when there is nothing on top to share out."
        },
        {
         "f": "[[plot -8 12 -20 40 | fn (2*x^2+3*x-7)/(x-2) ; -8 1.75 | fn (2*x^2+3*x-7)/(x-2) ; 2.25 12 | vd 2 | dash 2,7 | step 2 5]]",
         "c": "The curve stays above the dashed line on the right and below it on the left."
        },
        {
         "k": "For $x > 2$ the difference is positive and for $x < 2$ negative, but never zero."
        }
       ],
       "ans": "The difference $\\dfrac{7}{x - 2}$ is never zero"
      }
     ],
     "marks": 7
    },
    {
     "id": "a5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the constant",
     "stem": "The graph of $f(x) = \\dfrac{x^2 + kx + 1}{x - 1}$ has the oblique asymptote $y = x + 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "Divide with $k$ left unknown, then match the line."
        },
        {
         "w": "$x^2 + kx + 1 = x(x - 1) + (k + 1)x + 1$",
         "r": "Take out the first term.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           "first term $x$"
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$= (x - 1)(x + k + 1) + k + 2$",
         "r": "Take out the next term.",
         "m": "M1"
        },
        {
         "w": "$k + 1 = 4$, so $k = 3$",
         "r": "Match the quotient with the asymptote.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           "quotient $x + k + 1$"
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "k": "Expanding $(x - 1)(x + 4) + 5$ gives $x^2 + 3x + 1$."
        }
       ],
       "ans": "$k = 3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $f(x)$ as a line plus a fraction.",
       "sol": [
        {
         "p": "The remainder depends on $k$."
        },
        {
         "w": "$f(x) = x + 4 + \\dfrac{5}{x - 1}$",
         "r": "Put $k = 3$ into the remainder.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "remainder $k + 2$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "k": "At $x = 2$ both sides are $11$."
        }
       ],
       "ans": "$x + 4 + \\dfrac{5}{x - 1}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "For $x > 1$, find the values of $x$ for which the graph is less than $0.1$ above its asymptote.",
       "sol": [
        {
         "p": "The gap between curve and line is the fraction part."
        },
        {
         "w": "$\\dfrac{5}{x - 1} < 0.1$",
         "r": "Set up the gap inequality.",
         "m": "M1"
        },
        {
         "w": "$5 < 0.1(x - 1)$",
         "r": "The bottom is positive, so the direction stays.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$x - 1 > 0$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$x > 51$",
         "r": "Multiply out and add $1$.",
         "m": "A1"
        },
        {
         "f": "[[plot 1 80 0 90 | fn x+4+5/(x-1) | fd x+4 | xl x | yl y | step 10 20]]",
         "c": ""
        },
        {
         "k": "At $x = 51$ the gap is exactly $5 \\div 50$."
        }
       ],
       "ans": "$x > 51$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Operations on rational expressions",
   "skills": "5.03",
   "topic": "Rational expressions",
   "uses": [],
   "goal": "Simplify, multiply, divide, add and subtract rational expressions, and state the values that are not allowed.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a5-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\dfrac{x^2 - 4}{x^2 + 4x + 4}$ for $x \\neq -2$?",
     "opts": [
      {
       "t": "$\\dfrac{x - 2}{x + 2}$",
       "fb": "Factor, then cancel one $x + 2$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x - 2}{x + 4}$",
       "fb": "The bottom is a perfect square.",
       "ok": false,
       "y": "Factored the bottom wrongly."
      },
      {
       "t": "$\\dfrac{x + 2}{x - 2}$",
       "fb": "The factor that cancels is on the top once.",
       "ok": false,
       "y": "Turned the result upside down."
      },
      {
       "t": "$-1$",
       "fb": "Terms cannot be crossed out.",
       "ok": false,
       "y": "Cancelled $x^2$ and $4$ as if they were factors."
      }
     ],
     "sol": [
      {
       "p": "Only factors can cancel, so factor first."
      },
      {
       "w": "$\\dfrac{(x - 2)(x + 2)}{(x + 2)^2}$",
       "r": "Factor both.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 4$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$\\dfrac{x - 2}{x + 2}$",
       "r": "Cancel one factor.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$x + 2$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "At $x = 1$ both forms equal $-\\tfrac13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p3-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the least common denominator of $\\dfrac{1}{x^2 - 9}$ and $\\dfrac{1}{x + 3}$?",
     "opts": [
      {
       "t": "$(x - 3)(x + 3)$",
       "fb": "The first bottom already contains $x + 3$.",
       "ok": true
      },
      {
       "t": "$(x^2 - 9)(x + 3)$",
       "fb": "A shared factor is needed only once.",
       "ok": false,
       "y": "Multiplied the two bottoms."
      },
      {
       "t": "$x + 3$",
       "fb": "It must be divisible by both bottoms.",
       "ok": false,
       "y": "Took the common factor only."
      },
      {
       "t": "$x^2 + x - 6$",
       "fb": "Denominators are not added.",
       "ok": false,
       "y": "Added the bottoms."
      }
     ],
     "sol": [
      {
       "p": "Factor each bottom and use every factor the fewest times needed."
      },
      {
       "w": "$x^2 - 9 = (x - 3)(x + 3)$",
       "r": "Factor the first bottom.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 9$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$(x - 3)(x + 3)$ covers both",
       "r": "The second bottom is one of these factors."
      },
      {
       "k": "Dividing it by $x + 3$ leaves a whole expression, $x - 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $\\dfrac{x + 6}{x}$ for $x \\neq 0$?",
     "opts": [
      {
       "t": "$7$",
       "fb": "The $x$ is not a common factor.",
       "ok": false,
       "y": "Cancelled and added what was left."
      },
      {
       "t": "$6$",
       "fb": "The $x$ in a sum cannot cancel.",
       "ok": false,
       "y": "Cancelled $x$ from one term only."
      },
      {
       "t": "$1 + \\dfrac6x$",
       "fb": "Divide each term of the top by $x$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{7x}{x}$",
       "fb": "$x + 6$ is not $7x$.",
       "ok": false,
       "y": "Added unlike terms."
      }
     ],
     "sol": [
      {
       "p": "The top is a sum, so split the fraction."
      },
      {
       "w": "$\\dfrac{x}{x} + \\dfrac6x = 1 + \\dfrac6x$",
       "r": "Divide each term.",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "numerator $x + 6$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "k": "At $x = 2$ both give $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p3-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is $\\dfrac{x}{x + 1} \\div \\dfrac{x^2}{x^2 - 1}$ in simplest form?",
     "opts": [
      {
       "t": "$\\dfrac{x^3}{(x + 1)(x^2 - 1)}$",
       "fb": "That multiplies without flipping.",
       "ok": false,
       "y": "Multiplied straight across."
      },
      {
       "t": "$\\dfrac{x - 1}{x}$",
       "fb": "Flip the second fraction, then cancel.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{x}$",
       "fb": "The factor $x - 1$ does not cancel.",
       "ok": false,
       "y": "Cancelled a factor that is not common."
      },
      {
       "t": "$\\dfrac{x}{x - 1}$",
       "fb": "Check which fraction was turned over.",
       "ok": false,
       "y": "Flipped the first fraction."
      }
     ],
     "sol": [
      {
       "p": "Turn division into multiplication, then factor and cancel."
      },
      {
       "w": "$\\dfrac{x}{x + 1} \\cdot \\dfrac{(x - 1)(x + 1)}{x^2}$",
       "r": "Flip and factor.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "second fraction inverted"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$\\dfrac{x - 1}{x}$",
       "r": "Cancel $x$ and $x + 1$.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$x(x + 1)$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "Trying $2$ in the original division, the quotient of the two fractions is one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Simplify",
     "stem": "Let $E = \\dfrac{3x^2 - 12}{x^2 + x - 6}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $E$.",
       "sol": [
        {
         "p": "Take out common factors, then factor what remains."
        },
        {
         "w": "$E = \\dfrac{3(x - 2)(x + 2)}{(x + 3)(x - 2)}$",
         "r": "Factor the top and bottom.",
         "m": "M1A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 4$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$E = \\dfrac{3(x + 2)}{x + 3}$",
         "r": "Cancel the shared bracket.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$x - 2$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "At $x = 1$ the start gives $-9 \\div -4$ and so does the answer."
        }
       ],
       "ans": "$\\dfrac{3(x + 2)}{x + 3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the values of $x$ for which $E$ is not defined.",
       "sol": [
        {
         "p": "Use the bottom before anything is cancelled."
        },
        {
         "w": "$(x + 3)(x - 2) = 0$",
         "r": "Set the original denominator to zero.",
         "m": "M1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "the original denominator"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "w": "$x = -3$ and $x = 2$",
         "r": "Both are excluded.",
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
         "k": "At each of these the starting fraction has a zero below."
        }
       ],
       "ans": "$x \\neq -3, 2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Multiply and add",
     "stem": "Simplify fully.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\dfrac{x^2 - 1}{x^2 + 5x + 6} \\cdot \\dfrac{x + 3}{x - 1}$",
       "sol": [
        {
         "p": "Factor before multiplying so that cancelling is easy."
        },
        {
         "w": "$\\dfrac{(x - 1)(x + 1)}{(x + 2)(x + 3)} \\cdot \\dfrac{x + 3}{x - 1}$",
         "r": "Factor each polynomial.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$x^2 + 5x + 6$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$\\dfrac{x + 1}{x + 2}$",
         "r": "Cancel two brackets.",
         "m": "M1A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "numerators together, denominators together"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "Before simplifying, an input of $2$ gives three quarters, the same as after."
        }
       ],
       "ans": "$\\dfrac{x + 1}{x + 2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\dfrac{2}{x - 1} + \\dfrac{3}{x + 4}$",
       "sol": [
        {
         "p": "The bottoms share nothing, so use their product."
        },
        {
         "w": "$\\dfrac{2(x + 4) + 3(x - 1)}{(x - 1)(x + 4)}$",
         "r": "Rewrite over the common denominator.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "factors $x + 4$ and $x - 1$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$= \\dfrac{2x + 8 + 3x - 3}{(x - 1)(x + 4)}$",
         "r": "Expand the top.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "same denominator"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$= \\dfrac{5x + 5}{(x - 1)(x + 4)}$",
         "r": "Collect like terms.",
         "m": "A1"
        },
        {
         "k": "At $x = 2$: $2 + \\tfrac12$ matches $15 \\div 6$."
        }
       ],
       "ans": "$\\dfrac{5x + 5}{(x - 1)(x + 4)}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Layers",
     "stem": "Simplify fully.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\dfrac{x}{x^2 - 4} - \\dfrac{1}{x + 2}$",
       "sol": [
        {
         "p": "Factor the first bottom to find the common denominator."
        },
        {
         "w": "$\\dfrac{x}{(x - 2)(x + 2)} - \\dfrac{x - 2}{(x - 2)(x + 2)}$",
         "r": "Give the second fraction the same bottom.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "factor $x - 2$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$= \\dfrac{x - (x - 2)}{(x - 2)(x + 2)}$",
         "r": "Subtract the whole second top.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "subtraction with a bracket"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$= \\dfrac{2}{x^2 - 4}$",
         "r": "Simplify the top.",
         "m": "A1"
        },
        {
         "k": "With $3$ substituted, the two terms differ by two fifths."
        }
       ],
       "ans": "$\\dfrac{2}{x^2 - 4}$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$\\dfrac{\\dfrac1x - \\dfrac13}{x - 3}$",
       "sol": [
        {
         "p": "Simplify the top to one fraction, then divide."
        },
        {
         "w": "$\\dfrac1x - \\dfrac13 = \\dfrac{3 - x}{3x}$",
         "r": "Combine the two small fractions.",
         "m": "M1A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "common denominator $3x$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{3 - x}{3x} \\cdot \\dfrac{1}{x - 3}$",
         "r": "Turn the division into multiplication.",
         "m": "M1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "by $x - 3$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "w": "$= -\\dfrac{1}{3x}$",
         "r": "Note that $3 - x = -(x - 3)$.",
         "m": "A1"
        },
        {
         "k": "An input of $6$ gives minus one eighteenth from either form."
        }
       ],
       "ans": "$-\\dfrac{1}{3x}$"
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
   "title": "Rational equations and inequalities",
   "skills": "5.04",
   "topic": "Rational equations",
   "uses": [
    3
   ],
   "goal": "Solve equations and inequalities with fractions, and reject answers that make a denominator zero.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a5-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Solve $\\dfrac{5}{x - 2} = 1$.",
     "opts": [
      {
       "t": "$x = -3$",
       "fb": "Move the $2$ with the right sign.",
       "ok": false,
       "y": "Added with the wrong sign."
      },
      {
       "t": "$x = 7$",
       "fb": "Multiply both sides by $x - 2$.",
       "ok": true
      },
      {
       "t": "$x = 2$",
       "fb": "That makes the bottom zero.",
       "ok": false,
       "y": "Used the excluded value."
      },
      {
       "t": "$x = 3$",
       "fb": "$5 = x - 2$ gives $x = 7$.",
       "ok": false,
       "y": "Subtracted instead of added."
      }
     ],
     "sol": [
      {
       "p": "Clear the fraction, keeping in mind that the bottom cannot be zero."
      },
      {
       "w": "$5 = x - 2$, so $x = 7$",
       "r": "Multiply by $x - 2$.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "times $x - 2$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "f": "[[plot -5 11 -6 8 | fn 5/(x-2) ; -5 1.4 | fn 5/(x-2) ; 2.6 11 | vd 2 | ha 1 | pt 7,1 ne (7, 1) | step 1 2]]",
       "c": "The curve reaches the height $1$ once."
      },
      {
       "k": "Putting $7$ back gives five over five."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What are the solutions of $\\dfrac{x}{x - 3} = \\dfrac{3}{x - 3}$?",
     "opts": [
      {
       "t": "$x = 0$",
       "fb": "Substituting gives different sides.",
       "ok": false,
       "y": "Set the top to zero."
      },
      {
       "t": "$x = 3$",
       "fb": "Check the bottom at this value.",
       "ok": false,
       "y": "Kept an answer that divides by zero."
      },
      {
       "t": "All $x \\neq 3$",
       "fb": "The two tops are equal only at one value.",
       "ok": false,
       "y": "Cancelled the bottoms and then the tops."
      },
      {
       "t": "No solution",
       "fb": "The only candidate makes the bottom zero.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Solve, then test the value in the original equation."
      },
      {
       "w": "$x = 3$ from equal tops",
       "r": "Multiply both sides by $x - 3$.",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "substitute $x = 3$"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "w": "No solution",
       "r": "The bottom is $0$ at $x = 3$.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x - 3 = 0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = 4$ the two sides are $4$ and $3$, never equal."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to solve $\\dfrac{x + 1}{x - 2} > 0$?",
     "opts": [
      {
       "t": "Set $x = 0$",
       "fb": "One value does not give the whole solution.",
       "ok": false,
       "y": "Tested a single point."
      },
      {
       "t": "Find where the top or bottom is zero",
       "fb": "The sign can change only there.",
       "ok": true
      },
      {
       "t": "Multiply both sides by $x - 2$",
       "fb": "The sign of $x - 2$ is not known.",
       "ok": false,
       "y": "Multiplied by an expression that may be negative."
      },
      {
       "t": "Cancel the $x$ terms",
       "fb": "A sum cannot be cancelled.",
       "ok": false,
       "y": "Cancelled terms."
      }
     ],
     "sol": [
      {
       "p": "An inequality with a variable bottom needs a sign study."
      },
      {
       "w": "Critical values $-1$ and $2$",
       "r": "Where the top or bottom vanishes.",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         "zeros $-1$, $2$"
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "f": "[[plot -6 8 -6 8 | fn (x+1)/(x-2) | va 2 | pt -1,0 nw -1]]",
       "c": ""
      },
      {
       "k": "At $x = 0$ the fraction is negative, so the interval between them is not included."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is the solution of $\\dfrac{x - 5}{x + 1} \\leq 0$?",
     "opts": [
      {
       "t": "$x < -1$ or $x \\geq 5$",
       "fb": "That is where the fraction is positive or zero.",
       "ok": false,
       "y": "Reversed the sign."
      },
      {
       "t": "$x \\leq 5$",
       "fb": "Values below $-1$ make it positive.",
       "ok": false,
       "y": "Looked at the top only."
      },
      {
       "t": "$-1 < x \\leq 5$",
       "fb": "The fraction is negative between the critical values, and zero at $5$.",
       "ok": true
      },
      {
       "t": "$-1 \\leq x \\leq 5$",
       "fb": "At $x = -1$ there is no value.",
       "ok": false,
       "y": "Included the zero of the bottom."
      }
     ],
     "sol": [
      {
       "p": "Find the critical values and test a point between them."
      },
      {
       "f": "[[plot -8 10 -8 10 | fn (x-5)/(x+1) ; -8 -1.5 | fn (x-5)/(x+1) ; -0.5 10 | vd -1 | pt 5,0 nw (5, 0) | step 1 2]]",
       "c": "Look for the part of the graph on or below the $x$-axis."
      },
      {
       "w": "Critical values $-1$ and $5$",
       "r": "From the bottom and top.",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         "test $x = 0$"
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "At $x = 0$ the value is $-5$, so $-1 < x \\leq 5$",
       "r": "Include $5$, exclude $-1$.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x = -1$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = 6$ the value is positive, so it is outside."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two equations",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\dfrac3x + \\dfrac12 = 2$",
       "sol": [
        {
         "p": "Isolate the fraction before clearing it."
        },
        {
         "w": "$\\dfrac3x = \\dfrac32$",
         "r": "Subtract $\\tfrac12$ from each side.",
         "m": "M1"
        },
        {
         "w": "$3 \\cdot 2 = 3x$",
         "r": "Cross multiply.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$\\dfrac3x = \\dfrac32$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x = 2$",
         "r": "Divide by $3$.",
         "m": "A1"
        },
        {
         "k": "The two left-hand terms now total exactly $2$."
        }
       ],
       "ans": "$x = 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\dfrac{4}{x + 1} = x - 2$",
       "sol": [
        {
         "p": "Multiply by the bottom to get a quadratic."
        },
        {
         "w": "$4 = (x - 2)(x + 1)$",
         "r": "Clear the fraction.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "times $x + 1$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$x^2 - x - 6 = 0$, so $(x - 3)(x + 2) = 0$",
         "r": "Expand and factor.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$-3$ and $2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 3$ or $x = -2$",
         "r": "Neither makes the bottom zero.",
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
         "f": "[[plot -7 7 -8 8 | fn 4/(x+1) ; -7 -1.45 | fn 4/(x+1) ; -0.55 7 | vd -1 | fd x-2 | pt 3,1 se (3, 1) | pt -2,-4 nw (−2, −4) | step 1 2]]",
         "c": "The graphs of the two sides meet twice."
        },
        {
         "k": "At $x = -2$ the left side is $-4$ and so is the right."
        }
       ],
       "ans": "$x = 3$ or $x = -2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Watch the bottom",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{2}{x - 1} + \\dfrac{1}{x + 1} = \\dfrac{4}{x^2 - 1}$.",
       "sol": [
        {
         "p": "Multiply every term by the common denominator, then test the answer."
        },
        {
         "w": "$2(x + 1) + (x - 1) = 4$",
         "r": "Multiply by $(x - 1)(x + 1)$.",
         "m": "M1A1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$x^2 - 1$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$3x + 1 = 4$, so $x = 1$",
         "r": "Solve the line.",
         "m": "A1"
        },
        {
         "w": "No solution",
         "r": "$x = 1$ makes a denominator zero.",
         "m": "R1",
         "rules": [
          [
           "Extraneous solution",
           "test each answer in the equation as first written, and reject any that fails",
           "test $x = 1$"
          ]
         ],
         "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
        },
        {
         "k": "At $x = 1$ the term $\\tfrac{2}{x - 1}$ has no value."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $\\dfrac{2x - 1}{x + 3} \\geq 1$.",
       "sol": [
        {
         "p": "Bring everything to one side, then study the sign."
        },
        {
         "w": "$\\dfrac{2x - 1 - (x + 3)}{x + 3} \\geq 0$",
         "r": "Subtract $1$ with a common bottom.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$1 = \\tfrac{x + 3}{x + 3}$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$\\dfrac{x - 4}{x + 3} \\geq 0$",
         "r": "Simplify the top.",
         "m": "A1"
        },
        {
         "w": "Critical values $-3$ and $4$",
         "r": "Where the sign can change.",
         "m": "M1",
         "rules": [
          [
           "Sign of a rational function",
           "a rational function can change sign only at a zero or where it is undefined",
           "$-3$ excluded"
          ]
         ],
         "y": "Between those inputs no factor on the top or the bottom changes sign."
        },
        {
         "w": "$x < -3$ or $x \\geq 4$",
         "r": "Choose the intervals where it is not negative.",
         "m": "A1"
        },
        {
         "f": "[[plot -12 12 -6 10 | fn (2x-1)/(x+3) | ha 1 | va -3]]",
         "c": "The curve is on or above the line y = 1 outside the two critical values."
        },
        {
         "k": "At $x = 0$ the value is $-\\tfrac13$, which is below $1$."
        }
       ],
       "ans": "$x < -3$ or $x \\geq 4$"
      }
     ],
     "marks": 8
    },
    {
     "id": "a5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Inequality and parameter",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $\\dfrac{3}{x - 2} < x$.",
       "sol": [
        {
         "p": "Move all terms to one side and combine into one fraction."
        },
        {
         "w": "$\\dfrac{3 - x(x - 2)}{x - 2} < 0$",
         "r": "Subtract $x$ and use one denominator.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "factor $x - 2$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{-(x - 3)(x + 1)}{x - 2} < 0$",
         "r": "Factor the top.",
         "m": "M1A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$-3$ and $1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$\\dfrac{(x - 3)(x + 1)}{x - 2} > 0$",
         "r": "Multiply by $-1$ and reverse the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "times $-1$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$-1 < x < 2$ or $x > 3$",
         "r": "Use the three critical values.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -8 10 | fn 3/(x-2) | fn x | va 2 | pt -1,-1 nw (−1, −1) | pt 3,3 se (3, 3)]]",
         "c": ""
        },
        {
         "k": "At $x = 0$ the left side is $-1.5$, smaller than $0$."
        }
       ],
       "ans": "$-1 < x < 2$ or $x > 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the values of $k$ for which $x + \\dfrac4x = k$ has exactly one solution.",
       "sol": [
        {
         "p": "Turn it into a quadratic and use how many roots it has."
        },
        {
         "w": "$x^2 - kx + 4 = 0$",
         "r": "Multiply by $x$, which is not zero.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "times $x$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$k^2 - 16 = 0$",
         "r": "Exactly one root needs a zero discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = -k$, $c = 4$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$k = 4$ or $k = -4$",
         "r": "Solve for $k$.",
         "m": "A1"
        },
        {
         "k": "With $k = 4$ the equation is $(x - 2)^2 = 0$."
        }
       ],
       "ans": "$k = 4$ or $k = -4$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Real-life problems with rational functions",
   "skills": "5.05",
   "topic": "Rational functions",
   "uses": [
    4
   ],
   "goal": "Model costs, speeds, work and mixtures with rational functions, and read what the values mean.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a5-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The average cost per item is $C(n) = \\dfrac{1200 + 8n}{n}$ dollars. What does $C(n)$ approach as $n$ grows?",
     "opts": [
      {
       "t": "$8$",
       "fb": "The fixed cost is shared among more items.",
       "ok": true
      },
      {
       "t": "$1208$",
       "fb": "That is $C(1)$.",
       "ok": false,
       "y": "Used one item."
      },
      {
       "t": "$1200$",
       "fb": "That is the fixed cost.",
       "ok": false,
       "y": "Read the fixed cost as the limit."
      },
      {
       "t": "$0$",
       "fb": "Each item still costs $8$.",
       "ok": false,
       "y": "Thought the whole cost is shared."
      }
     ],
     "sol": [
      {
       "p": "Compare the leading terms of the top and bottom."
      },
      {
       "w": "$C(n) = \\dfrac{1200}{n} + 8 \\to 8$",
       "r": "Split the fraction.",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "numerator $1200 + 8n$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "f": "[[plot -20 420 -4 44 | fn (1200+8*x)/x ; 33 420 | ha 8 | step 100 10 | xl items n | yl cost (dollars)]]",
       "c": "The curve levels off at $8$ dollars."
      },
      {
       "k": "For $10\\,000$ items the average is $8.12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p5-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A car travels $240$ km at $v$ km/h. Which expression gives the time in hours?",
     "opts": [
      {
       "t": "$\\dfrac{v}{240}$",
       "fb": "A faster car takes less time.",
       "ok": false,
       "y": "Turned the fraction upside down."
      },
      {
       "t": "$\\dfrac{240}{v}$",
       "fb": "Time is distance divided by speed.",
       "ok": true
      },
      {
       "t": "$240 - v$",
       "fb": "Speed and distance are not subtracted.",
       "ok": false,
       "y": "Subtracted unlike quantities."
      },
      {
       "t": "$240v$",
       "fb": "That would grow as the car goes faster.",
       "ok": false,
       "y": "Multiplied distance by speed."
      }
     ],
     "sol": [
      {
       "p": "Use the link between distance, speed and time."
      },
      {
       "w": "Let $t$ be the time in hours, so $t = \\dfrac{240}{v}$",
       "r": "Divide the distance by the speed.",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "$k = 240$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "At $60$ km/h the trip takes $4$ hours."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "One pipe fills a tank in $4$ hours and another in $6$ hours. How long do they take together?",
     "hint": "unknown",
     "opts": [
      {
       "t": "$2$ hours",
       "fb": "The slower pipe does less than half.",
       "ok": false,
       "y": "Took half of the faster time."
      },
      {
       "t": "$2.4$ hours",
       "fb": "Add the parts of the tank filled in one hour.",
       "ok": true
      },
      {
       "t": "$10$ hours",
       "fb": "Adding times makes the job slower.",
       "ok": false,
       "y": "Added the times."
      },
      {
       "t": "$5$ hours",
       "fb": "Together they are faster than either.",
       "ok": false,
       "y": "Averaged the times."
      }
     ],
     "sol": [
      {
       "p": "Add the rates, not the times."
      },
      {
       "f": "[[geo auto 320 90 | part 0,0 3,0 3,1.2 0,1.2 | name 1.5,0.6 1/4 | part 3,0 5,0 5,1.2 3,1.2 | name 4,0.6 1/6 | poly 5,0 12,0 12,1.2 5,1.2 | dim 0,1.6 12,1.6 full after t hours | seg 6,2.96 6,2.96]]",
       "c": "The tank after one hour with both pipes."
      },
      {
       "w": "$\\dfrac14 + \\dfrac16 = \\dfrac{5}{12}$",
       "r": "Parts filled in one hour.",
       "rules": [
        [
         "Rate of work",
         "part of the job done $=$ rate $\\times$ time, and the whole job is $1$",
         "each pipe's share of one hour"
        ]
       ],
       "y": "A worker who needs $6$ hours does $\\dfrac16$ of the job in each hour."
      },
      {
       "w": "Let $t$ be the time together: $t = \\dfrac{12}{5} = 2.4$",
       "r": "The time is the reciprocal."
      },
      {
       "k": "In $2.4$ hours the pipes fill $0.6$ and $0.4$ of the tank."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A solution has $5$ g of salt in $50$ g. What does $\\dfrac{5 + x}{50 + x}$ give?",
     "opts": [
      {
       "t": "The fraction of salt after adding $x$ g of water",
       "fb": "Water does not add to the top.",
       "ok": false,
       "y": "Thought water adds salt."
      },
      {
       "t": "The mass of salt after adding $x$ g of salt",
       "fb": "The mass of salt is $5 + x$.",
       "ok": false,
       "y": "Read a ratio as a mass."
      },
      {
       "t": "The fraction of salt after removing $x$ g of salt",
       "fb": "Removing would subtract.",
       "ok": false,
       "y": "Missed the signs."
      },
      {
       "t": "The fraction of salt after adding $x$ g of salt",
       "fb": "Salt and total both rise by $x$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at what changes in the top and in the bottom."
      },
      {
       "w": "Salt $5 + x$, total $50 + x$",
       "r": "Both increase by the same amount.",
       "rules": [
        [
         "Concentration",
         "the fraction of salt $= \\dfrac{\\text{mass of salt}}{\\text{total mass}}$",
         "salt $5 + x$ in $50 + x$ g"
        ]
       ],
       "y": "A fraction of a mixture compares one part with everything in it."
      },
      {
       "k": "With $x = 0$ it is the starting fraction, $0.1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Printing costs",
     "stem": "A printer charges $450$ dollars to set up and $0.60$ dollars for each copy.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write the average cost per copy, $C(n)$, for $n$ copies.",
       "sol": [
        {
         "p": "Total cost divided by the number of copies."
        },
        {
         "w": "$C(n) = \\dfrac{450 + 0.6n}{n}$",
         "r": "Fixed cost plus running cost, shared.",
         "m": "A1"
        },
        {
         "k": "For one copy this gives $450.60$."
        }
       ],
       "ans": "$C(n) = \\dfrac{450 + 0.6n}{n}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the average cost per copy for $300$ copies.",
       "sol": [
        {
         "p": "Substitute the number of copies."
        },
        {
         "w": "$C(300) = \\dfrac{630}{300} = 2.10$ dollars",
         "r": "Evaluate the expression.",
         "m": "A1"
        },
        {
         "k": "Multiplying $2.10$ by $300$ returns the total of $630$."
        }
       ],
       "ans": "$2.10$ dollars"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the least number of copies for which the average cost is below $1$ dollar.",
       "sol": [
        {
         "p": "Set the average below the target and solve."
        },
        {
         "w": "$\\dfrac{450 + 0.6n}{n} < 1$, so $450 + 0.6n < n$",
         "r": "Multiply by the positive $n$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$n > 0$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$n > 1125$",
         "r": "Solve the line.",
         "m": "A1"
        },
        {
         "w": "$1126$ copies",
         "r": "The number must be a whole number above $1125$.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "$n > 1125$"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "f": "[[plot 0 2000 0 5 | fn 450/x+0.6 | ha 1 | xl n | yl C | step 500 1]]",
         "c": ""
        },
        {
         "k": "At $1125$ copies the average is exactly one dollar."
        }
       ],
       "ans": "$1126$ copies"
      }
     ],
     "marks": 5
    },
    {
     "id": "a5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A faster drive",
     "stem": "A trip is $360$ km long. At $30$ km/h faster, the trip takes $1$ hour less. Let $v$ be the original speed in km/h.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for $v$.",
       "sol": [
        {
         "p": "Compare the two travel times."
        },
        {
         "w": "$\\dfrac{360}{v}$ and $\\dfrac{360}{v + 30}$ hours",
         "r": "Write the slower and the faster time.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{360}{v} - \\dfrac{360}{v + 30} = 1$",
         "r": "Their difference is one hour.",
         "m": "A1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "time $= 360 \\div$ speed"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "k": "Both fractions are times in hours, so their difference is one hour."
        }
       ],
       "ans": "$\\dfrac{360}{v} - \\dfrac{360}{v + 30} = 1$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find $v$.",
       "sol": [
        {
         "p": "Clear the denominators to get a quadratic."
        },
        {
         "w": "$360(v + 30) - 360v = v(v + 30)$",
         "r": "Multiply by $v(v + 30)$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$v(v + 30)$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$v^2 + 30v - 10\\,800 = 0$",
         "r": "Gather every term on one side.",
         "m": "A1"
        },
        {
         "w": "$(v - 90)(v + 120) = 0$",
         "r": "Look for two numbers with product $-10\\,800$ and sum $30$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$-90$ and $120$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$v = 90$",
         "r": "A speed is positive, so reject $-120$.",
         "m": "A1"
        },
        {
         "k": "At $90$ km/h the trip takes $4$ hours, and at $120$ km/h it takes $3$."
        }
       ],
       "ans": "$90$ km/h"
      }
     ],
     "marks": 6
    },
    {
     "id": "a5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Filling with brine",
     "stem": "A tank holds $100$ L of pure water. Salt water with $30$ g of salt per litre flows in at $5$ L per minute.\n\n[[plot 0 120 0 35 | fn 150x/(100+5x) | ha 30 | xl t | yl c | step 20 5]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the concentration $c(t)$ in grams per litre after $t$ minutes, and find $c(10)$.",
       "sol": [
        {
         "p": "Divide the mass of salt by the volume."
        },
        {
         "w": "Salt $150t$ g in $100 + 5t$ L",
         "r": "Each minute adds $150$ g of salt and $5$ L.",
         "m": "M1"
        },
        {
         "w": "$c(t) = \\dfrac{150t}{100 + 5t}$",
         "r": "Divide the salt by the volume.",
         "m": "A1"
        },
        {
         "w": "$c(10) = \\dfrac{1500}{150} = 10$",
         "r": "Put $t = 10$ into the fraction.",
         "m": "A1"
        },
        {
         "k": "After ten minutes there are $1500$ g in $150$ L."
        }
       ],
       "ans": "$c(t) = \\dfrac{150t}{100 + 5t}$, $c(10) = 10$ g per litre"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find when the concentration reaches $20$ g per litre.",
       "sol": [
        {
         "p": "Set the function equal to the target and clear the fraction."
        },
        {
         "f": "[[plot 0 120 0 35 | fn 150x/(100+5x) | ha 30 | guide 0,20 40,20 | guide 40,0 40,20 | pt 40,20 se (?, 20) | xl t | yl c | step 20 5]]",
         "c": "Go across from $20$ to the curve, then down."
        },
        {
         "w": "$150t = 20(100 + 5t)$",
         "r": "Multiply by the denominator.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$\\dfrac{150t}{100 + 5t} = 20$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$50t = 2000$",
         "r": "Collect the $t$ terms.",
         "m": "M1"
        },
        {
         "w": "$t = 40$ minutes",
         "r": "Divide both sides by $50$.",
         "m": "A1"
        },
        {
         "k": "At $40$ minutes the tank has $6000$ g in $300$ L."
        }
       ],
       "ans": "$40$ minutes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why the concentration never reaches $30$ g per litre.",
       "sol": [
        {
         "p": "Look at the gap between the value and $30$."
        },
        {
         "w": "$30 - c(t) = \\dfrac{3000}{100 + 5t} > 0$",
         "r": "Subtract from $30$.",
         "m": "M1"
        },
        {
         "w": "The gap is always positive, so $c$ stays below $30$",
         "r": "As $t$ grows it shrinks towards zero.",
         "m": "R1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "$c \\to 30$"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "k": "At $1000$ minutes the value is about $29.4$."
        }
       ],
       "ans": "$c(t) < 30$ for every $t$"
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
   "title": "Other quotient functions on the calculator",
   "skills": "5.06",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Graph quotients with exponential, logarithmic and root parts on the calculator and find their key features.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a5-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Where does $y = \\dfrac{x^2 - 4}{e^x}$ cross the $x$-axis?",
     "opts": [
      {
       "t": "$x = 0$",
       "fb": "Zero is not a root of the top.",
       "ok": false,
       "y": "Used the intercept of the parent function."
      },
      {
       "t": "$x = -2$ and $x = 2$",
       "fb": "A fraction is zero when its top is zero.",
       "ok": true
      },
      {
       "t": "$x = 2$ only",
       "fb": "A square has two roots.",
       "ok": false,
       "y": "Lost the negative root."
      },
      {
       "t": "Nowhere",
       "fb": "The bottom is never zero, but the top can be.",
       "ok": false,
       "y": "Looked at the bottom only."
      }
     ],
     "sol": [
      {
       "p": "A quotient is zero where the top is zero and the bottom is not."
      },
      {
       "w": "$x^2 - 4 = 0$, so $x = \\pm 2$",
       "r": "Solve the top.",
       "rules": [
        [
         "Zero of a fraction",
         "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
         "$e^x$ is never zero"
        ]
       ],
       "y": "A fraction is $0$ only when there is nothing on top to share out."
      },
      {
       "f": "[[plot -3 5 -6 6 | fn (x^2-4)/e^x | pt -2,0 nw -2 | pt 2,0 ne 2]]",
       "c": ""
      },
      {
       "k": "At $x = 2$ and $x = -2$ the top vanishes."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p6-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What are the vertical asymptotes of $y = \\dfrac{\\ln x}{x - 2}$?",
     "opts": [
      {
       "t": "$x = 0$ only",
       "fb": "The bottom is zero at $2$.",
       "ok": false,
       "y": "Ignored the denominator."
      },
      {
       "t": "$x = 0$ and $x = 2$",
       "fb": "The logarithm blows up at $0$, and the bottom vanishes at $2$.",
       "ok": true
      },
      {
       "t": "$x = 1$",
       "fb": "There $\\ln x = 0$.",
       "ok": false,
       "y": "Used the zero of the top."
      },
      {
       "t": "$x = 2$ only",
       "fb": "The logarithm also becomes unbounded.",
       "ok": false,
       "y": "Forgot the logarithm."
      }
     ],
     "sol": [
      {
       "p": "Check each place where the graph can become unbounded."
      },
      {
       "w": "As $x \\to 0^+$, $\\ln x \\to -\\infty$, and at $x = 2$ the bottom is $0$",
       "r": "Study both places.",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         "asymptote at $x = 0$"
        ],
        [
         "Vertical asymptote",
         "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
         "$x - 2$"
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$.\nNear that input the bottom is tiny and the top is not, so the quotient is huge."
      },
      {
       "f": "[[plot -0.5 6 -6 6 | fn ln(x)/(x-2) | va 0 | va 2]]",
       "c": ""
      },
      {
       "k": "Both dashed lines show the graph running off to infinity."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the domain of $y = \\dfrac{\\sqrt x}{x - 4}$?",
     "opts": [
      {
       "t": "$x > 4$",
       "fb": "Values between $0$ and $4$ are allowed.",
       "ok": false,
       "y": "Required a positive bottom."
      },
      {
       "t": "$x \\geq 0$, $x \\neq 4$",
       "fb": "The root needs $x \\geq 0$ and the bottom cannot be zero.",
       "ok": true
      },
      {
       "t": "$x \\neq 4$",
       "fb": "A square root also needs a non-negative input.",
       "ok": false,
       "y": "Looked at the bottom only."
      },
      {
       "t": "$x \\geq 0$",
       "fb": "At $4$ the bottom is zero.",
       "ok": false,
       "y": "Looked at the root only."
      }
     ],
     "sol": [
      {
       "p": "Apply the condition from each part of the quotient."
      },
      {
       "w": "$x \\geq 0$ and $x - 4 \\neq 0$",
       "r": "Combine the two conditions.",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "under the root: $x$"
        ],
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x = 4$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number.\nDivision by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "f": "[[nl -2 9 1 | [0,4) U (4,oo)]]",
       "c": "Start at $0$ and leave out $4$."
      },
      {
       "k": "$x = 1$ works, $x = -1$ and $x = 4$ do not."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p6-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "How should you find the highest point of $y = \\dfrac{x}{e^x}$ on a calculator?",
     "opts": [
      {
       "t": "Use the value as $x$ grows large",
       "fb": "That gives the end behavior, not a peak.",
       "ok": false,
       "y": "Used a limit."
      },
      {
       "t": "Put $x = 0$",
       "fb": "That gives the intercept.",
       "ok": false,
       "y": "Confused an intercept with a maximum."
      },
      {
       "t": "Set the bottom to zero",
       "fb": "$e^x$ is never zero.",
       "ok": false,
       "y": "Looked for an asymptote."
      },
      {
       "t": "Graph it and use the maximum tool",
       "fb": "The calculator locates the turning point.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A turning point needs the calculator's graph tools."
      },
      {
       "w": "Graph, then use G-Solv, MAX",
       "r": "Read the coordinates.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "$-1 \\leq x \\leq 6$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "f": "[[plot -1 6 -1 0.6 | fn x/e^x | pt 1,0.3679 n (1, 0.368) | step 1 0.2]]",
       "c": ""
      },
      {
       "k": "Values either side of $1$ are lower."
      }
     ],
     "marks": 1
    },
    {
     "id": "a5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A decaying quotient",
     "stem": "Let $f(x) = \\dfrac{x}{e^x}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of the maximum point.",
       "sol": [
        {
         "p": "Use the graph and the calculator's maximum tool."
        },
        {
         "w": "Graph $y = x e^{-x}$ and use G-Solv, MAX",
         "r": "Let the calculator find the peak.",
         "m": "M1"
        },
        {
         "w": "$(1, 0.368)$",
         "r": "Read the two coordinates shown.",
         "m": "A1"
        },
        {
         "k": "$f(1)$ is $e^{-1}$, a little over one third."
        }
       ],
       "ans": "$(1, 0.368)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down the horizontal asymptote and the intercept.",
       "sol": [
        {
         "p": "Look at large inputs and at zero."
        },
        {
         "w": "$y = 0$",
         "r": "The exponential grows much faster than $x$.",
         "m": "A1",
         "rules": [
          [
           "Exponential limits",
           "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
           "$e^x$ on the bottom"
          ]
         ],
         "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
        },
        {
         "w": "$(0, 0)$",
         "r": "The top is zero at $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero of a fraction",
           "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
           "numerator $x$"
          ]
         ],
         "y": "A fraction is $0$ only when there is nothing on top to share out."
        },
        {
         "f": "[[plot -1 8 -1.5 0.8 | fn x/e^x | ha 0 | pt 1,0.368 n (1, 0.368) | step 1 0.5]]",
         "c": ""
        },
        {
         "k": "At $x = 20$ the value is almost zero."
        }
       ],
       "ans": "$y = 0$, $(0, 0)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A logarithm on top",
     "stem": "Let $g(x) = \\dfrac{\\ln x}{x}$ for $x > 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-intercept and the maximum point.",
       "sol": [
        {
         "p": "Set the top to zero, and use the graph for the peak."
        },
        {
         "w": "$(1, 0)$",
         "r": "The logarithm is zero at $1$.",
         "m": "A1",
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
         "w": "$(2.72, 0.368)$",
         "r": "G-Solv, MAX.",
         "m": "A1"
        },
        {
         "k": "The peak is at $x = e$, with height $1 \\div e$."
        }
       ],
       "ans": "$(1, 0)$ and $(2.72, 0.368)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down the equations of both asymptotes.",
       "sol": [
        {
         "p": "Look near zero and far to the right."
        },
        {
         "w": "$x = 0$",
         "r": "The values fall without bound as $x$ nears $0$.",
         "m": "A1",
         "rules": [
          [
           "Logarithm graph",
           "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
           "unbounded near $0$"
          ]
         ],
         "y": "It is the reflection of an exponential graph in the line $y = x$."
        },
        {
         "w": "$y = 0$",
         "r": "The bottom grows faster than the logarithm.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 14 -2 0.8 | fn ln(x)/x | va 0 | ha 0 | step 2 0.5]]",
         "c": ""
        },
        {
         "k": "Far out, at $x = 1000$, the curve is within $0.007$ of the axis."
        }
       ],
       "ans": "$x = 0$ and $y = 0$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $g(x) = 0.2$.",
       "sol": [
        {
         "p": "Read the two crossing points of the graph with the line."
        },
        {
         "w": "Graph $y = g(x)$ and $y = 0.2$",
         "r": "Use G-Solv, ISCT.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$g(x) = 0.2$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = 1.30$ or $x = 12.7$",
         "r": "Both crossings.",
         "m": "A1"
        },
        {
         "k": "Each value of $x$ returns about $0.200$ when put into $g$."
        }
       ],
       "ans": "$x = 1.30$ or $x = 12.7$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An exponential quotient",
     "stem": "Let $h(x) = \\dfrac{e^x}{x - 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write down the vertical asymptote, and find the coordinates of the local minimum.",
       "sol": [
        {
         "p": "Use the bottom for the asymptote and the graph for the turning point."
        },
        {
         "w": "$x = 2$",
         "r": "The bottom is zero there.",
         "m": "A1",
         "rules": [
          [
           "Vertical asymptote",
           "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
           "$x - 2$"
          ]
         ],
         "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
        },
        {
         "w": "$(3, 20.1)$",
         "r": "G-Solv, MIN, to the right of $2$.",
         "m": "M1A1"
        },
        {
         "k": "The minimum value is $e^3$, about $20.09$."
        }
       ],
       "ans": "$x = 2$, $(3, 20.1)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $h(x) = -1$.",
       "sol": [
        {
         "p": "The calculator finds where the graph meets the level line."
        },
        {
         "w": "Graph $y = -1$ and find the intersection",
         "r": "Use G-Solv, ISCT.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$h(x) = -1$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = 0.443$",
         "r": "The crossing left of $2$.",
         "m": "A1"
        },
        {
         "k": "At $0.443$ the top is $1.557$ and the bottom is $-1.557$."
        }
       ],
       "ans": "$x = 0.443$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the values of $k$ for which $h(x) = k$ has no solution.",
       "sol": [
        {
         "p": "Find the outputs that the graph never takes."
        },
        {
         "w": "Left branch gives $y < 0$, right branch gives $y \\geq e^3$",
         "r": "Read the range from the graph.",
         "m": "M1"
        },
        {
         "f": "[[plot -4 6 -15 40 | fn e^x/(x-2) | va 2 | pt 3,20.09 se (3, 20.1) | step 1 10]]",
         "c": ""
        },
        {
         "w": "$0 \\leq k < e^3$",
         "r": "These heights are never reached.",
         "m": "A1"
        },
        {
         "k": "The line $y = 0$ is never met, since $e^x$ is positive."
        }
       ],
       "ans": "$0 \\leq k < e^3$"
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
   "id": "a5-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the horizontal asymptote of $y = \\dfrac{3 - 4x}{x + 2}$?",
   "opts": [
    {
     "t": "$x = -2$",
     "fb": "That line is vertical.",
     "ok": false,
     "y": "Gave the other asymptote."
    },
    {
     "t": "$y = \\dfrac32$",
     "fb": "That is the value at $x = 0$.",
     "ok": false,
     "y": "Gave the $y$-intercept."
    },
    {
     "t": "$y = 3$",
     "fb": "The constants do not decide the end behavior.",
     "ok": false,
     "y": "Used the constant of the top."
    },
    {
     "t": "$y = -4$",
     "fb": "Compare the coefficients of $x$ on the top and bottom.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "For large inputs only the leading terms matter."
    },
    {
     "w": "$y = \\dfrac{-4}{1} = -4$",
     "r": "Take the coefficients of $x$.",
     "rules": [
      [
       "End behavior of a rational function",
       "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
       "degrees are equal"
      ]
     ],
     "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
    },
    {
     "f": "[[plot -14 12 -20 14 | fn (3-4*x)/(x+2) ; -14 -2.6 | fn (3-4*x)/(x+2) ; -1.4 12 | vd -2 | ha -4 | step 2 4]]",
     "c": ""
    },
    {
     "k": "At $x = 998$ the value is $-3989 \\div 1000$, near $-4$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a5-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The graph of $y = \\dfrac{3x^2 - 2x + 1}{x}$ has which oblique asymptote?",
   "opts": [
    {
     "t": "$y = x - 2$",
     "fb": "The leading coefficient is $3$.",
     "ok": false,
     "y": "Lost the coefficient."
    },
    {
     "t": "$y = 3x - 2$",
     "fb": "Divide each term of the top by $x$.",
     "ok": true
    },
    {
     "t": "$y = 3x$",
     "fb": "The middle term also survives.",
     "ok": false,
     "y": "Kept only the leading term."
    },
    {
     "t": "$y = 3x + 1$",
     "fb": "The constant $1$ becomes $\\tfrac1x$.",
     "ok": false,
     "y": "Carried the last term into the line."
    }
   ],
   "sol": [
    {
     "p": "With a single term below, split the fraction."
    },
    {
     "w": "$y = 3x - 2 + \\dfrac1x$",
     "r": "Divide every term by $x$.",
     "rules": [
      [
       "Splitting a fraction",
       "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
       "bottom $x$"
      ]
     ],
     "y": "Dividing a sum by a number divides each part of the sum by it."
    },
    {
     "f": "[[plot -5 6 -18 18 | fn (3*x^2-2*x+1)/x ; -5 -0.06 | fn (3*x^2-2*x+1)/x ; 0.06 6 | vd 0 | dash 3,-2 | step 1 3]]",
     "c": "The slanted dashed line is $y = 3x - 2$."
    },
    {
     "k": "The leftover $\\tfrac1x$ goes to zero for large $x$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a5-a-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Simplify $\\dfrac{x^2 - 25}{x^2 - 5x}$ for $x \\neq 0, 5$.",
   "opts": [
    {
     "t": "$\\dfrac{x + 5}{x}$",
     "fb": "Factor, then cancel $x - 5$.",
     "ok": true
    },
    {
     "t": "$1 + 5x$",
     "fb": "The $x$ belongs on the bottom.",
     "ok": false,
     "y": "Turned the fraction upside down."
    },
    {
     "t": "$\\dfrac{5}{x}$",
     "fb": "Terms cannot be cancelled one by one.",
     "ok": false,
     "y": "Cancelled $x^2$ and divided $25$ by $5x$."
    },
    {
     "t": "$\\dfrac{x - 5}{x}$",
     "fb": "The difference of squares has both signs.",
     "ok": false,
     "y": "Cancelled the wrong bracket."
    }
   ],
   "sol": [
    {
     "p": "Factor both and then look for a common bracket."
    },
    {
     "w": "$\\dfrac{(x - 5)(x + 5)}{x(x - 5)} = \\dfrac{x + 5}{x}$",
     "r": "Factor and cancel.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$x^2 - 25$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "k": "At $x = 1$ both give $6$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a5-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is the solution of $\\dfrac{x - 2}{x + 3} < 0$?",
   "opts": [
    {
     "t": "$x < -3$ or $x > 2$",
     "fb": "There the fraction is positive.",
     "ok": false,
     "y": "Reversed the sign."
    },
    {
     "t": "$x < 2$",
     "fb": "Below $-3$ both parts are negative.",
     "ok": false,
     "y": "Looked at the top only."
    },
    {
     "t": "$-3 \\leq x \\leq 2$",
     "fb": "Neither end is a solution.",
     "ok": false,
     "y": "Included the end points."
    },
    {
     "t": "$-3 < x < 2$",
     "fb": "The fraction is negative between the two critical values.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find where the sign can change and test one value."
    },
    {
     "f": "[[plot -10 8 -8 10 | fn (x-2)/(x+3) ; -10 -3.5 | fn (x-2)/(x+3) ; -2.5 8 | vd -3 | open 2,0 | step 1 2]]",
     "c": "Look for the part of the graph below the $x$-axis."
    },
    {
     "w": "Critical values $-3$ and $2$",
     "r": "From the bottom and the top.",
     "rules": [
      [
       "Sign of a rational function",
       "a rational function can change sign only at a zero or where it is undefined",
       "test $x = 0$"
      ]
     ],
     "y": "Between those inputs no factor on the top or the bottom changes sign."
    },
    {
     "w": "$-\\dfrac23 < 0$ at $x = 0$",
     "r": "So the middle interval works."
    },
    {
     "k": "A value such as $x = 5$ gives a positive fraction."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a5-a-s-m5",
   "type": "mcq",
   "kind": "Definition",
   "stem": "A machine takes $6$ hours to finish a job. What part of the job does it do in $2$ hours?",
   "opts": [
    {
     "t": "$12$",
     "fb": "Hours do not multiply into a part of a job.",
     "ok": false,
     "y": "Multiplied the numbers."
    },
    {
     "t": "$\\dfrac13$",
     "fb": "It does $\\tfrac16$ each hour.",
     "ok": true
    },
    {
     "t": "$\\dfrac16$",
     "fb": "That is the part for one hour.",
     "ok": false,
     "y": "Used only one hour."
    },
    {
     "t": "$3$",
     "fb": "A part of one job is less than $1$.",
     "ok": false,
     "y": "Divided the hours the wrong way."
    }
   ],
   "sol": [
    {
     "p": "Find the rate for one hour, then multiply by the time."
    },
    {
     "f": "[[geo auto 320 60 | part 0,0 2,0 2,1.2 0,1.2 | name 1,0.6 1 h | part 2,0 4,0 4,1.2 2,1.2 | name 3,0.6 1 h | poly 4,0 6,0 6,1.2 4,1.2 | poly 6,0 8,0 8,1.2 6,1.2 | poly 8,0 10,0 10,1.2 8,1.2 | poly 10,0 12,0 12,1.2 10,1.2]]",
     "c": "Each hour does one of six equal parts."
    },
    {
     "w": "$\\dfrac16 \\times 2 = \\dfrac13$",
     "r": "Rate times time.",
     "rules": [
      [
       "Rate of work",
       "part of the job done $=$ rate $\\times$ time, and the whole job is $1$",
       "rate $\\tfrac16$ per hour"
      ]
     ],
     "y": "A worker who needs $6$ hours does $\\dfrac16$ of the job in each hour."
    },
    {
     "k": "Three such periods of two hours finish exactly one job."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a5-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "For $y = \\dfrac{e^x - 1}{x}$, what happens at $x = 0$?",
   "opts": [
    {
     "t": "The function has no value, but the graph approaches $1$",
     "fb": "The bottom is zero, and nearby values are close to $1$.",
     "ok": true
    },
    {
     "t": "The graph has $y = 0$",
     "fb": "The nearby values are near $1$.",
     "ok": false,
     "y": "Used the top alone."
    },
    {
     "t": "The graph passes through $(0, 0)$",
     "fb": "The function is not defined at $0$.",
     "ok": false,
     "y": "Set the top to zero only."
    },
    {
     "t": "The graph has a vertical asymptote",
     "fb": "The values do not grow large.",
     "ok": false,
     "y": "Assumed every zero of the bottom is an asymptote."
    }
   ],
   "sol": [
    {
     "p": "Both top and bottom are zero there, so test nearby values on the calculator."
    },
    {
     "w": "$x = 0.001$ gives $1.0005$",
     "r": "Values on each side."
    },
    {
     "w": "$x = -0.001$ gives $0.9995$",
     "r": "So the graph heads towards $1$.",
     "rules": [
      [
       "Hole in a graph",
       "a factor that cancels leaves a hole where that factor is $0$",
       "the point $(0, 1)$ is missing"
      ]
     ],
     "y": "The original has no value there, but the simplified form agrees with it everywhere else."
    },
    {
     "f": "[[plot -3 3 -1 6 | fn (e^x-1)/x | open 0,1]]",
     "c": ""
    },
    {
     "k": "Both sides settle on the same height."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Sketch with asymptotes",
   "stem": "Let $f(x) = \\dfrac{3x + 6}{x - 5}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equations of the asymptotes.",
     "sol": [
      {
       "p": "Use the bottom for one and the leading terms for the other."
      },
      {
       "w": "$x = 5$",
       "r": "The bottom is zero.",
       "m": "A1",
       "rules": [
        [
         "Vertical asymptote",
         "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
         "$x - 5$"
        ]
       ],
       "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
      },
      {
       "w": "$y = 3$",
       "r": "Divide the leading coefficients.",
       "m": "A1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "degree $1$ over degree $1$"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "k": "At $x = 505$ the value is $3.04$."
      }
     ],
     "ans": "$x = 5$, $y = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the coordinates of the intercepts.",
     "sol": [
      {
       "p": "Put each variable equal to zero."
      },
      {
       "w": "$(-2, 0)$",
       "r": "The top is zero when $x = -2$.",
       "m": "A1",
       "rules": [
        [
         "Zero of a fraction",
         "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
         "$3x + 6 = 0$"
        ]
       ],
       "y": "A fraction is $0$ only when there is nothing on top to share out."
      },
      {
       "w": "$\\left(0, -\\dfrac65\\right)$",
       "r": "Substitute $x = 0$.",
       "m": "A1"
      },
      {
       "k": "The top at $-2$ is $-6 + 6$, so the value is zero."
      }
     ],
     "ans": "$(-2, 0)$, $\\left(0, -\\dfrac65\\right)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Sketch the graph.",
     "sol": [
      {
       "p": "Dashed asymptotes first, then the two branches."
      },
      {
       "w": "Dashed lines $x = 5$ and $y = 3$",
       "r": "Mark the asymptotes first.",
       "m": "A1"
      },
      {
       "w": "[[plot -10 18 -14 20 | fn (3x+6)/(x-5) | va 5 | ha 3 | pt -2,0 nw (−2, 0)]]",
       "r": "Each branch bends toward both dashed lines.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ the value is $24$, high on the right branch."
      }
     ],
     "ans": "Two branches, asymptotes $x = 5$, $y = 3$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Divide then solve",
   "stem": "Let $f(x) = \\dfrac{x^2 - 4x + 7}{x - 1}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ in the form $x + p + \\dfrac{q}{x - 1}$.",
     "sol": [
      {
       "p": "Long division by the linear bottom."
      },
      {
       "w": "$x^2 - 4x + 7 = x(x - 1) - 3x + 7$",
       "r": "First step of the division.",
       "m": "M1",
       "rules": [
        [
         "Polynomial long division",
         "divide the leading terms, multiply back, subtract, and repeat",
         "first term $x$"
        ]
       ],
       "y": "Each round removes the highest power that is left, until what remains is too small to divide."
      },
      {
       "w": "$-3x + 7 = -3(x - 1) + 4$",
       "r": "Second step.",
       "m": "M1"
      },
      {
       "w": "$f(x) = x - 3 + \\dfrac{4}{x - 1}$",
       "r": "Divide through by $x - 1$.",
       "m": "A1",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "remainder $4$"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "k": "The input $2$ returns $3$ whichever version is used."
      }
     ],
     "ans": "$x - 3 + \\dfrac{4}{x - 1}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write down the asymptotes.",
     "sol": [
      {
       "p": "Read them from part (a)."
      },
      {
       "w": "$x = 1$",
       "r": "The bottom is zero there.",
       "m": "A1"
      },
      {
       "w": "$y = x - 3$",
       "r": "The quotient part is the slanted line.",
       "m": "A1",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         "quotient $x - 3$"
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "Far out the fraction is very small, so the graph hugs the line."
      }
     ],
     "ans": "$x = 1$, $y = x - 3$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find where the graph is exactly $2$ units above the oblique asymptote.",
     "sol": [
      {
       "p": "The gap is the fraction part."
      },
      {
       "w": "$\\dfrac{4}{x - 1} = 2$",
       "r": "Set the gap to $2$.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Divide $4$ by $2$, then add $1$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 9 -10 12 | fn (x^2-4x+7)/(x-1) | fd x-3 | va 1 | pt 3,2 n (3, 2)]]",
       "c": ""
      },
      {
       "k": "The line at $3$ is at height $0$ and the curve at $2$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 7,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Multiply and subtract",
   "stem": "Simplify fully.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$\\dfrac{x^2 - 9}{2x + 8} \\cdot \\dfrac{x + 4}{x - 3}$",
     "sol": [
      {
       "p": "Factor first, then cancel."
      },
      {
       "w": "$\\dfrac{(x - 3)(x + 3)}{2(x + 4)} \\cdot \\dfrac{x + 4}{x - 3}$",
       "r": "Factor the squares and the common $2$.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 9$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$\\dfrac{x + 3}{2}$",
       "r": "Cancel both brackets.",
       "m": "M1A1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "numerators and denominators"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Both the starting product and the short form equal $2$ when $x = 1$."
      }
     ],
     "ans": "$\\dfrac{x + 3}{2}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$\\dfrac{4}{x - 3} - \\dfrac{2}{x + 1}$",
     "sol": [
      {
       "p": "Use the product of the two bottoms."
      },
      {
       "w": "$\\dfrac{4(x + 1) - 2(x - 3)}{(x - 3)(x + 1)}$",
       "r": "Common denominator.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "factors $x + 1$ and $x - 3$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$= \\dfrac{4x + 4 - 2x + 6}{(x - 3)(x + 1)}$",
       "r": "Watch the sign on the second bracket.",
       "m": "M1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "subtract the tops"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$= \\dfrac{2x + 10}{(x - 3)(x + 1)}$",
       "r": "Collect.",
       "m": "A1"
      },
      {
       "k": "At $x = 5$: $2 - \\tfrac13$ is $20 \\div 12$."
      }
     ],
     "ans": "$\\dfrac{2x + 10}{(x - 3)(x + 1)}$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A false root",
   "stem": "Solve $\\dfrac{x}{x - 2} + \\dfrac{2}{x + 1} = \\dfrac{6}{(x - 2)(x + 1)}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the values of $x$ that are not allowed.",
     "sol": [
      {
       "p": "Look at every bottom in the equation."
      },
      {
       "w": "$x = 2$",
       "r": "The first bottom is zero.",
       "m": "A1"
      },
      {
       "w": "$x = -1$",
       "r": "The second bottom is zero.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$(x - 2)(x + 1) = 0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "The right side has no value at these two inputs."
      }
     ],
     "ans": "$x \\neq 2, -1$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve the equation.",
     "sol": [
      {
       "p": "Multiply by the common bottom, solve, then test each root."
      },
      {
       "w": "$x(x + 1) + 2(x - 2) = 6$",
       "r": "Multiply each term.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$(x - 2)(x + 1)$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$x^2 + 3x - 10 = 0$, so $(x + 5)(x - 2) = 0$",
       "r": "Simplify and factor.",
       "m": "M1A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$5$ and $-2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = -5$ only",
       "r": "Reject $2$, which is not allowed.",
       "m": "R1",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "$x = 2$"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "k": "At $x = -5$ both sides equal $\\tfrac{3}{14}$."
      }
     ],
     "ans": "$x = -5$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a5-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two painters",
   "stem": "Painter A takes $3$ hours longer than painter B to paint a room. Together they take $2$ hours. Let $x$ be the time in hours that B takes alone.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $x$.",
     "sol": [
      {
       "p": "Add the fractions of the room done in one hour."
      },
      {
       "w": "$\\dfrac1x$ and $\\dfrac{1}{x + 3}$ are the parts done by B and A in an hour",
       "r": "Each rate is one over the time.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 320 80 | part 0,0 4,0 4,1.2 0,1.2 | name 2,0.6 1/x | part 4,0 6,0 6,1.2 4,1.2 | poly 6,0 12,0 12,1.2 6,1.2 | tag 5,1.2 n 1/(x + 3)]]",
       "c": "One hour of work together paints half the room, because the whole room takes $2$ hours."
      },
      {
       "w": "$\\dfrac1x + \\dfrac{1}{x + 3} = \\dfrac12$",
       "r": "Together the rate is one half of a room an hour.",
       "m": "A1",
       "rules": [
        [
         "Rate of work",
         "part of the job done $=$ rate $\\times$ time, and the whole job is $1$",
         "combined rate $\\tfrac12$"
        ]
       ],
       "y": "A worker who needs $6$ hours does $\\dfrac16$ of the job in each hour."
      },
      {
       "k": "Both sides are parts of the room painted in one hour."
      }
     ],
     "ans": "$\\dfrac1x + \\dfrac{1}{x + 3} = \\dfrac12$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find the time each painter takes alone.",
     "sol": [
      {
       "p": "Clear the fractions and solve the quadratic."
      },
      {
       "w": "$2(x + 3) + 2x = x(x + 3)$",
       "r": "Multiply by $2x(x + 3)$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$2x(x + 3)$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$x^2 - x - 6 = 0$, so $(x - 3)(x + 2) = 0$",
       "r": "Collect terms and factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$-3$ and $2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 3$",
       "r": "A time is positive.",
       "m": "A1"
      },
      {
       "w": "A takes $6$ hours",
       "r": "Add $3$.",
       "m": "A1"
      },
      {
       "k": "In two hours B paints $\\tfrac23$ and A paints $\\tfrac13$."
      }
     ],
     "ans": "B: $3$ hours, A: $6$ hours"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a5-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A drug in the blood",
   "stem": "The concentration of a drug $t$ hours after it is taken is $C(t) = \\dfrac{8t}{e^{0.5t}}$ mg per litre.\n\n[[plot 0 12 0 7 | fn 8x/e^(0.5x) | xl t | yl C | step 2 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Use your calculator to find the highest concentration and when it occurs.",
     "sol": [
      {
       "p": "The graph's maximum tool gives both values."
      },
      {
       "w": "Graph $y = 8x e^{-0.5x}$",
       "r": "Choose a window with $0 \\leq x \\leq 12$.",
       "m": "M1",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "$0 \\leq x \\leq 12$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "f": "[[plot 0 12 0 7 | fn 8x/e^(0.5x) | xl t | yl C | step 2 1 | guide 2,0 2,5.886 | pt 2,5.886 ne maximum]]",
       "c": "Use the maximum command on the calculator."
      },
      {
       "w": "$(2, 5.89)$",
       "r": "G-Solv, MAX.",
       "m": "A1"
      },
      {
       "w": "Highest $5.89$ mg per litre after $2$ hours",
       "r": "State both values.",
       "m": "A1"
      },
      {
       "k": "The formula at $t = 2$ is $16 \\div e$, about $5.886$."
      }
     ],
     "ans": "$5.89$ mg per litre at $t = 2$ hours"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The drug works when the concentration is at least $3$ mg per litre. For how long is this?",
     "sol": [
      {
       "p": "Find the two times when the curve meets the level $3$."
      },
      {
       "f": "[[plot 0 12 0 7 | fn 8x/e^(0.5x) | xl t | yl C | step 2 1 | ha 3 | dots 0.476,3 5.3,3]]",
       "c": "The drug works while the curve is above the dashed line."
      },
      {
       "w": "Intersect with $y = 3$: $t = 0.476$ and $t = 5.30$",
       "r": "Use G-Solv, ISCT twice.",
       "m": "M1A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$C(t) = 3$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$5.30 - 0.476 = 4.82$ hours",
       "r": "Subtract the times.",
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
       "k": "The gap between the two crossings is a little under five hours."
      }
     ],
     "ans": "$4.82$ hours"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a5-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "One function, four ways",
   "stem": "Let $f(x) = \\dfrac{x^2 + x - 6}{x + 2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ as $x + p + \\dfrac{q}{x + 2}$, and write down the asymptotes.",
     "sol": [
      {
       "p": "Divide by $x + 2$."
      },
      {
       "w": "$x^2 + x - 6 = (x + 2)(x - 1) - 4$",
       "r": "Divide the top.",
       "m": "M1",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "divisor $x + 2$"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "w": "$f(x) = x - 1 - \\dfrac{4}{x + 2}$",
       "r": "Divide through.",
       "m": "A1"
      },
      {
       "w": "$x = -2$, $y = x - 1$",
       "r": "Zero bottom and quotient.",
       "m": "A1",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         "quotient $x - 1$"
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "At $x = 0$ the two forms both give $-3$."
      }
     ],
     "ans": "$x - 1 - \\dfrac{4}{x + 2}$; $x = -2$, $y = x - 1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find all the intercepts.",
     "sol": [
      {
       "p": "Factor the top."
      },
      {
       "w": "$(x + 3)(x - 2) = 0$, so $(-3, 0)$ and $(2, 0)$",
       "r": "The top vanishes.",
       "m": "M1A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$3$ and $-2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(0, -3)$",
       "r": "Substitute zero.",
       "m": "A1"
      },
      {
       "k": "Neither intercept input makes the bottom zero."
      }
     ],
     "ans": "$(-3, 0)$, $(2, 0)$, $(0, -3)$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $f(x) \\geq 0$.",
     "sol": [
      {
       "p": "Use the zeros and the asymptote as critical values."
      },
      {
       "w": "Critical values $-3$, $-2$, $2$",
       "r": "Zeros and excluded value.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         "test each interval"
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "$f(-4) < 0$, $f(-2.5) > 0$, $f(0) < 0$, $f(3) > 0$",
       "r": "Test one point in each interval.",
       "m": "M1"
      },
      {
       "w": "$-3 \\leq x < -2$ or $x \\geq 2$",
       "r": "Keep the zeros, drop $-2$.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the value is $-\\tfrac43$, correctly left out."
      }
     ],
     "ans": "$-3 \\leq x < -2$ or $x \\geq 2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Sketch the graph, showing your answers above.",
     "sol": [
      {
       "p": "Draw the slanted and vertical dashed lines first."
      },
      {
       "w": "Dashed lines $x = -2$ and $y = x - 1$",
       "r": "Draw the asymptotes first.",
       "m": "A1"
      },
      {
       "w": "[[plot -10 8 -14 8 | fn (x^2+x-6)/(x+2) | fd x-1 | va -2 | pt -3,0 nw (−3, 0) | pt 2,0 se (2, 0)]]",
       "r": "Two branches, one on each side of x = −2.",
       "m": "A1"
      },
      {
       "k": "Above the axis the graph lies over exactly the intervals from part (c)."
      }
     ],
     "ans": "Sketch with $x = -2$ and $y = x - 1$"
    }
   ],
   "marks": 11,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "a5-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A boat on a river",
   "stem": "A boat goes $36$ km downstream and then $36$ km back. The current flows at $3$ km/h and the boat's speed in still water is $v$ km/h, with $v > 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the total time $T(v)$ in hours.",
     "sol": [
      {
       "p": "The current adds to the speed one way and takes away the other way."
      },
      {
       "w": "$\\dfrac{36}{v + 3}$ hours downstream",
       "r": "The current adds to the speed.",
       "m": "A1"
      },
      {
       "w": "$T(v) = \\dfrac{36}{v + 3} + \\dfrac{36}{v - 3}$",
       "r": "Add the time back against the current.",
       "m": "A1",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "time $= 36 \\div$ speed"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "At $v = 9$ the two legs take $3$ and $6$ hours."
      }
     ],
     "ans": "$T(v) = \\dfrac{36}{v + 3} + \\dfrac{36}{v - 3}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $T(v)$ as a single fraction.",
     "sol": [
      {
       "p": "Use the common denominator."
      },
      {
       "w": "$\\dfrac{36(v - 3) + 36(v + 3)}{(v + 3)(v - 3)}$",
       "r": "Combine the fractions.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "factors $v - 3$, $v + 3$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$= \\dfrac{72v}{v^2 - 9}$",
       "r": "Simplify the top.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$(v + 3)(v - 3)$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "With $v = 9$ this is $648 \\div 72$."
      }
     ],
     "ans": "$\\dfrac{72v}{v^2 - 9}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The total time is $5$ hours. Find $v$.",
     "sol": [
      {
       "p": "Cross multiply and solve the quadratic."
      },
      {
       "w": "$72v = 5(v^2 - 9)$",
       "r": "Set $T = 5$.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$\\dfrac{72v}{v^2 - 9} = 5$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$5v^2 - 72v - 45 = 0$, so $v = 15$ or $v = -0.6$",
       "r": "Use the quadratic formula.",
       "m": "M1A1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 5$, $b = -72$, $c = -45$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "At $15$ km/h the legs take $2$ and $3$ hours."
      }
     ],
     "ans": "$15$ km/h"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "For which speeds is the total time less than $8$ hours?",
     "sol": [
      {
       "p": "Solve the inequality with $v > 3$, so the bottom is positive."
      },
      {
       "w": "$72v < 8(v^2 - 9)$, so $v^2 - 9v - 9 > 0$",
       "r": "Multiply by the positive bottom.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$v^2 - 9 > 0$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$v = \\dfrac{9 \\pm \\sqrt{117}}{2}$ at the zeros",
       "r": "Find where the quadratic is zero.",
       "m": "A1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -9$, $c = -9$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$v > 9.91$",
       "r": "The speed must exceed the positive zero.",
       "m": "A1"
      },
      {
       "f": "[[plot 4 20 0 20 | fn 72x/(x^2-9) | ha 8 | xl v | yl T | step 2 4]]",
       "c": ""
      },
      {
       "k": "At $v = 10$ the time is $720 \\div 91$, under eight hours."
      }
     ],
     "ans": "$v > 9.91$ km/h"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "a5-b-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What does the graph of $y = \\dfrac{x^2 - x}{x}$ have at $x = 0$?",
   "opts": [
    {
     "t": "An $x$-intercept",
     "fb": "The function has no value at $0$.",
     "ok": false,
     "y": "Set the top to zero."
    },
    {
     "t": "A vertical asymptote",
     "fb": "The factor cancels.",
     "ok": false,
     "y": "Assumed any zero of the bottom makes an asymptote."
    },
    {
     "t": "A point at $(0, -1)$",
     "fb": "The value is not defined there.",
     "ok": false,
     "y": "Forgot the excluded value."
    },
    {
     "t": "A hole at $(0, -1)$",
     "fb": "The factor $x$ cancels, leaving $x - 1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Cancel the common factor before judging the point."
    },
    {
     "w": "$\\dfrac{x(x - 1)}{x} = x - 1$, $x \\neq 0$",
     "r": "Factor out $x$.",
     "rules": [
      [
       "Hole in a graph",
       "a factor that cancels leaves a hole where that factor is $0$",
       "the factor $x$"
      ]
     ],
     "y": "The original has no value there, but the simplified form agrees with it everywhere else."
    },
    {
     "w": "Height $0 - 1 = -1$",
     "r": "Use the simplified form.",
     "rules": [
      [
       "Height of a hole",
       "the $y$-coordinate of a hole is the value of the simplified function there",
       "$x = 0$"
      ]
     ],
     "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
    },
    {
     "f": "[[plot -4 5 -5 5 | grid | fn x-1 | open 0,-1]]",
     "c": "The graph is a line with one point missing."
    },
    {
     "k": "Near zero the values are close to $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a5-b-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the oblique asymptote of $y = \\dfrac{x^2 - 7}{x + 3}$?",
   "opts": [
    {
     "t": "$y = x - 3$",
     "fb": "The division gives $x - 3$ with remainder $2$.",
     "ok": true
    },
    {
     "t": "$y = x + 3$",
     "fb": "Watch the sign of the second term.",
     "ok": false,
     "y": "Copied the sign from the divisor."
    },
    {
     "t": "$y = x - 7$",
     "fb": "Do not take the constant from the top.",
     "ok": false,
     "y": "Read the constant from the numerator."
    },
    {
     "t": "$y = x$",
     "fb": "The quotient has a constant term.",
     "ok": false,
     "y": "Stopped after the first step."
    }
   ],
   "sol": [
    {
     "p": "Divide the top by the bottom."
    },
    {
     "w": "$x^2 - 7 = (x + 3)(x - 3) + 2$",
     "r": "Use the difference of squares.",
     "rules": [
      [
       "Division statement",
       "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
       "divisor $x + 3$"
      ]
     ],
     "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
    },
    {
     "f": "[[plot -11 9 -18 12 | fn (x^2-7)/(x+3) ; -11 -3.15 | fn (x^2-7)/(x+3) ; -2.85 9 | vd -3 | dash 1,-3 | step 1 3]]",
     "c": "The slanted dashed line is $y = x - 3$."
    },
    {
     "k": "Putting zero into each side, both give $-7$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a5-b-s-m3",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the least common denominator of $\\dfrac{1}{2x}$ and $\\dfrac{1}{x^2}$?",
   "opts": [
    {
     "t": "$2x^2$",
     "fb": "It contains $2$ and $x$ twice.",
     "ok": true
    },
    {
     "t": "$2x^3$",
     "fb": "A shared $x$ is counted only once per highest power.",
     "ok": false,
     "y": "Multiplied the two bottoms."
    },
    {
     "t": "$2x$",
     "fb": "It is not divisible by $x^2$.",
     "ok": false,
     "y": "Took the smaller power."
    },
    {
     "t": "$x^2$",
     "fb": "It must also be divisible by $2$.",
     "ok": false,
     "y": "Forgot the number."
    }
   ],
   "sol": [
    {
     "p": "Take the highest power of each factor."
    },
    {
     "w": "$2$ and $x^2$",
     "r": "Factor each bottom.",
     "rules": [
      [
       "Least common denominator",
       "multiply every term by the smallest number that all the denominators divide into",
       "product $2x^2$"
      ]
     ],
     "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
    },
    {
     "k": "Both $2x$ and $x^2$ divide $2x^2$ exactly."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a5-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "What are the solutions of $\\dfrac{8}{x} = \\dfrac{x}{2}$?",
   "opts": [
    {
     "t": "$x = 4$ or $x = -4$",
     "fb": "Cross multiply to $x^2 = 16$.",
     "ok": true
    },
    {
     "t": "$x = 4$ only",
     "fb": "A square has two roots.",
     "ok": false,
     "y": "Lost the negative root."
    },
    {
     "t": "$x = 16$",
     "fb": "The equation is $x^2 = 16$.",
     "ok": false,
     "y": "Stopped before taking roots."
    },
    {
     "t": "$x = 8$",
     "fb": "Cross multiply first.",
     "ok": false,
     "y": "Matched the tops."
    }
   ],
   "sol": [
    {
     "p": "Cross multiply, then solve."
    },
    {
     "w": "$16 = x^2$",
     "r": "Cross multiply.",
     "rules": [
      [
       "Cross multiplication",
       "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
       "$8 \\cdot 2 = x \\cdot x$"
      ]
     ],
     "y": "Multiply both sides by $bd$ and each denominator cancels."
    },
    {
     "w": "$x = \\pm 4$",
     "r": "Both square roots.",
     "rules": [
      [
       "Square roots of a number",
       "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
       "$x^2 = 16$"
      ]
     ],
     "y": "A negative number squared is positive, so both signs give back $a$."
    },
    {
     "f": "[[plot -8 8 -7 7 | grid | fn 8/x ; -8 -1.1 | fn 8/x ; 1.1 8 | fd x/2 | pt 4,2 n (4, 2) | pt -4,-2 s (−4, −2) | step 2 1]]",
     "c": "The graphs of the two sides meet twice."
    },
    {
     "k": "Putting in $-4$ gives $-2$ on each side."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a5-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The average cost of $n$ items is $C(n) = \\dfrac{600 + 5n}{n}$ dollars. For which $n$ is the average cost $8$ dollars?",
   "opts": [
    {
     "t": "$120$",
     "fb": "The $5n$ must be included.",
     "ok": false,
     "y": "Divided the fixed cost by $5$."
    },
    {
     "t": "$200$",
     "fb": "Solve $600 + 5n = 8n$.",
     "ok": true
    },
    {
     "t": "$75$",
     "fb": "Subtract $5n$ from $8n$.",
     "ok": false,
     "y": "Divided $600$ by $8$."
    },
    {
     "t": "$46$",
     "fb": "Clear the fraction first.",
     "ok": false,
     "y": "Guessed from the numbers."
    }
   ],
   "sol": [
    {
     "p": "Set the average equal to the target and clear the fraction."
    },
    {
     "f": "[[plot -20 420 -2 22 | fn (600+5*x)/x ; 35 420 | guide 200,0 200,8 | guide 0,8 200,8 | pt 200,8 ne (?, 8) | step 100 5 | xl items n | yl cost (dollars)]]",
     "c": ""
    },
    {
     "w": "$600 + 5n = 8n$, so $n = 200$",
     "r": "Multiply by $n$, then solve.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "times $n$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "k": "Two hundred items cost $1600$ in all, which is $8$ each."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a5-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which line is a vertical asymptote of $y = \\dfrac{x}{\\ln x}$?",
   "opts": [
    {
     "t": "$x = e$",
     "fb": "There $\\ln x = 1$, which is not zero.",
     "ok": false,
     "y": "Used the zero of $\\ln x - 1$."
    },
    {
     "t": "$x = 1$",
     "fb": "$\\ln 1 = 0$ and the top is $1$ there.",
     "ok": true
    },
    {
     "t": "$x = 0$",
     "fb": "The values head to $0$ there.",
     "ok": false,
     "y": "Used the edge of the domain."
    },
    {
     "t": "$y = 1$",
     "fb": "The graph has no level asymptote at $1$.",
     "ok": false,
     "y": "Wrote a horizontal line."
    }
   ],
   "sol": [
    {
     "p": "Find where the bottom is zero but the top is not."
    },
    {
     "w": "$\\ln x = 0$ at $x = 1$",
     "r": "Solve the bottom.",
     "rules": [
      [
       "Vertical asymptote",
       "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
       "$\\ln x = 0$"
      ]
     ],
     "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
    },
    {
     "f": "[[plot 0 6 -8 10 | fn x/ln(x) | va 1]]",
     "c": ""
    },
    {
     "k": "Just right of $1$ the values are huge."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A hidden hole",
   "stem": "Let $f(x) = \\dfrac{2x^2 - 8}{x^2 - x - 6}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $f(x)$ and find the coordinates of the hole.",
     "sol": [
      {
       "p": "Factor top and bottom."
      },
      {
       "w": "$f(x) = \\dfrac{2(x - 2)(x + 2)}{(x - 3)(x + 2)}$",
       "r": "Factor each.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 4$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$= \\dfrac{2(x - 2)}{x - 3}$ for $x \\neq -2$",
       "r": "Cancel $x + 2$.",
       "m": "A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$x + 2$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "Hole at $\\left(-2, \\dfrac85\\right)$",
       "r": "Substitute $x = -2$.",
       "m": "A1",
       "rules": [
        [
         "Height of a hole",
         "the $y$-coordinate of a hole is the value of the simplified function there",
         "use the short form"
        ]
       ],
       "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
      },
      {
       "k": "The value at $-2.01$ is close to $1.6$."
      }
     ],
     "ans": "$\\left(-2, \\dfrac85\\right)$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find the asymptotes and intercepts.",
     "sol": [
      {
       "p": "Work from the simplified function."
      },
      {
       "w": "$x = 3$",
       "r": "The bottom is zero.",
       "m": "A1",
       "rules": [
        [
         "Vertical asymptote",
         "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
         "$x - 3$"
        ]
       ],
       "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
      },
      {
       "w": "$y = 2$",
       "r": "Leading coefficients.",
       "m": "A1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "ratio $2$ to $1$"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "w": "$(2, 0)$",
       "r": "The top is zero.",
       "m": "A1"
      },
      {
       "w": "$\\left(0, \\dfrac43\\right)$",
       "r": "Put $x = 0$.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 12 -8 12 | fn 2(x-2)/(x-3) | va 3 | ha 2 | open -2,1.6]]",
       "c": ""
      },
      {
       "k": "The original at zero is $-8 \\div -6$, matching."
      }
     ],
     "ans": "$x = 3$, $y = 2$, $(2, 0)$, $\\left(0, \\dfrac43\\right)$"
    }
   ],
   "marks": 7,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Build the function",
   "stem": "The graph of $g$ has the vertical asymptote $x = 3$ and the oblique asymptote $y = 2x + 1$. Also $g(4) = 13$, and $g(x) = 2x + 1 + \\dfrac{r}{x - 3}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $r$.",
     "sol": [
      {
       "p": "Use the point to find the missing number."
      },
      {
       "w": "$13 = 9 + \\dfrac{r}{4 - 3}$",
       "r": "Substitute $x = 4$.",
       "m": "M1"
      },
      {
       "w": "$r = 4$",
       "r": "Take $9$ from both sides.",
       "m": "A1"
      },
      {
       "k": "The line has height $9$ at $4$, and $4$ more gives $13$."
      }
     ],
     "ans": "$r = 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $g(x)$ as a single fraction.",
     "sol": [
      {
       "p": "Use $x - 3$ as the common bottom."
      },
      {
       "w": "$g(x) = \\dfrac{(2x + 1)(x - 3) + 4}{x - 3}$",
       "r": "Combine the parts.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "factor $x - 3$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$g(x) = \\dfrac{2x^2 - 5x + 1}{x - 3}$",
       "r": "Expand and collect.",
       "m": "A1"
      },
      {
       "k": "At $x = 4$ the top is $13$ and the bottom is $1$."
      }
     ],
     "ans": "$\\dfrac{2x^2 - 5x + 1}{x - 3}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the $y$-intercept and solve $g(x) = 0$.",
     "sol": [
      {
       "p": "Substitute zero, then solve the top."
      },
      {
       "w": "$g(0) = -\\dfrac13$",
       "r": "Put $x = 0$.",
       "m": "A1"
      },
      {
       "w": "$2x^2 - 5x + 1 = 0$",
       "r": "Set the top to zero.",
       "m": "M1",
       "rules": [
        [
         "Zero of a fraction",
         "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
         "numerator only"
        ]
       ],
       "y": "A fraction is $0$ only when there is nothing on top to share out."
      },
      {
       "w": "$x = \\dfrac{5 \\pm \\sqrt{17}}{4}$",
       "r": "Use the quadratic formula.",
       "m": "A1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 2$, $b = -5$, $c = 1$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "f": "[[plot -4 8 -8 24 | fn (2x^2-5x+1)/(x-3) | fd 2x+1 | va 3]]",
       "c": ""
      },
      {
       "k": "The two zeros are about $0.22$ and $2.28$, both below $3$."
      }
     ],
     "ans": "$-\\dfrac13$; $x = \\dfrac{5 \\pm \\sqrt{17}}{4}$"
    }
   ],
   "marks": 7,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Sum and quotient",
   "stem": "Simplify fully.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$\\dfrac{x}{x + 2} + \\dfrac{2}{x - 2}$",
     "sol": [
      {
       "p": "The bottoms have no common factor."
      },
      {
       "w": "$\\dfrac{x(x - 2) + 2(x + 2)}{(x + 2)(x - 2)}$",
       "r": "Common denominator.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "factors $x - 2$ and $x + 2$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$= \\dfrac{x^2 - 2x + 2x + 4}{x^2 - 4}$",
       "r": "Multiply out both brackets.",
       "m": "M1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "same bottom"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$= \\dfrac{x^2 + 4}{x^2 - 4}$",
       "r": "Collect the terms.",
       "m": "A1"
      },
      {
       "k": "Adding the starting fractions at $3$ gives thirteen fifths."
      }
     ],
     "ans": "$\\dfrac{x^2 + 4}{x^2 - 4}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$\\dfrac{x^2 - 16}{x + 5} \\div \\dfrac{x - 4}{x^2 + 5x}$",
     "sol": [
      {
       "p": "Flip the divisor and factor."
      },
      {
       "w": "$\\dfrac{(x - 4)(x + 4)}{x + 5} \\cdot \\dfrac{x(x + 5)}{x - 4}$",
       "r": "Invert and factor.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "multiply by the reciprocal"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$= x(x + 4)$",
       "r": "Cancel $x - 4$ and $x + 5$.",
       "m": "M1A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "two brackets"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "At $x = 5$ the division gives $0.9 \\div 0.02 = 45$."
      }
     ],
     "ans": "$x(x + 4)$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "An inequality",
   "stem": "Solve $\\dfrac{x + 2}{x - 4} \\leq 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that the inequality can be written as $\\dfrac{14 - 2x}{x - 4} \\leq 0$.",
     "sol": [
      {
       "p": "Move the $3$ across and combine."
      },
      {
       "w": "$\\dfrac{x + 2 - 3(x - 4)}{x - 4} \\leq 0$",
       "r": "Subtract $3$.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$3 = \\tfrac{3(x - 4)}{x - 4}$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$\\dfrac{x + 2 - 3x + 12}{x - 4} \\leq 0$",
       "r": "Expand the bracket.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{14 - 2x}{x - 4} \\leq 0$",
       "r": "Collect the terms.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ both forms give a value of $1$."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve the inequality.",
     "sol": [
      {
       "p": "Use the critical values $4$ and $7$."
      },
      {
       "w": "Critical values $4$ and $7$",
       "r": "Zeros of bottom and top.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         "signs change at $4$, $7$"
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "$x < 4$ or $x \\geq 7$",
       "r": "Negative outside, zero at $7$.",
       "m": "A1A1"
      },
      {
       "f": "[[plot -4 14 -8 12 | fn (x+2)/(x-4) | ha 3 | va 4 | pt 7,3 n (7, 3)]]",
       "c": ""
      },
      {
       "k": "At $x = 5$ the original fraction is $7$, which is not at most $3$."
      }
     ],
     "ans": "$x < 4$ or $x \\geq 7$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a5-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Mixing acid",
   "stem": "A $40$ L solution is $10\\%$ acid. Then $x$ L of pure acid is added.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write the fraction of acid, $c(x)$, after adding.",
     "sol": [
      {
       "p": "The starting acid is $10$ percent of the volume."
      },
      {
       "w": "$c(x) = \\dfrac{4 + x}{40 + x}$",
       "r": "Acid over total.",
       "m": "A1"
      },
      {
       "k": "With no acid added the fraction is $4 \\div 40$."
      }
     ],
     "ans": "$c(x) = \\dfrac{4 + x}{40 + x}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the volume of acid needed to make the solution $25\\%$ acid.",
     "sol": [
      {
       "p": "Set the fraction equal to a quarter and solve."
      },
      {
       "w": "$4 + x = \\dfrac14(40 + x)$",
       "r": "Multiply by the bottom.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$\\dfrac{4 + x}{40 + x} = \\dfrac14$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$16 + 4x = 40 + x$",
       "r": "Clear the quarter.",
       "m": "M1"
      },
      {
       "w": "$x = 8$ L",
       "r": "Gather the $x$ terms and divide by $3$.",
       "m": "A1"
      },
      {
       "k": "Twelve litres of acid in $48$ litres is a quarter."
      }
     ],
     "ans": "$8$ L"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Explain what happens to $c(x)$ as $x$ becomes very large.",
     "sol": [
      {
       "p": "Compare the leading terms."
      },
      {
       "w": "$c(x) = \\dfrac{4 + x}{40 + x}$ has equal degrees",
       "r": "Compare the leading terms.",
       "m": "M1"
      },
      {
       "w": "$c(x) \\to 1$",
       "r": "The added acid dominates.",
       "m": "A1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "degrees equal, ratio $1$"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "f": "[[plot 0 200 0 1.2 | fn (4+x)/(40+x) | ha 1 | xl x | yl c | step 40 0.2]]",
       "c": ""
      },
      {
       "k": "At $x = 960$ the fraction is $0.964$."
      }
     ],
     "ans": "It approaches $1$, that is, pure acid"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a5-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A root on top",
   "stem": "Let $g(x) = \\dfrac{\\sqrt x}{x + 1}$ for $x \\geq 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Use your calculator to find the maximum point, and the horizontal asymptote.",
     "sol": [
      {
       "p": "Graph it, then use the maximum tool and look far to the right."
      },
      {
       "w": "$(1, 0.5)$",
       "r": "G-Solv, MAX.",
       "m": "M1A1"
      },
      {
       "w": "$y = 0$",
       "r": "The values die away.",
       "m": "A1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "$\\sqrt x$ grows slower than $x$"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "k": "A large input, $100$, already gives a value under $0.1$."
      }
     ],
     "ans": "$(1, 0.5)$; $y = 0$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve $g(x) = 0.4$ algebraically.",
     "sol": [
      {
       "p": "Write $x$ as the square of its root, which gives a quadratic in $\\sqrt x$."
      },
      {
       "w": "$\\sqrt x = 0.4(x + 1)$",
       "r": "Multiply both sides by $x + 1$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "times $x + 1$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$2(\\sqrt x)^2 - 5\\sqrt x + 2 = 0$",
       "r": "Multiply by $5$ and put all terms on one side.",
       "m": "M1"
      },
      {
       "w": "$\\sqrt x = 2$ or $\\sqrt x = \\dfrac12$",
       "r": "Solve the quadratic in the root.",
       "m": "A1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 2$, $b = -5$, $c = 2$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 4$ or $x = \\dfrac14$",
       "r": "Square each root.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 8 0 0.7 | fn sqrt(x)/(x+1) | ha 0.4 | pt 0.25,0.4 nw 0.25 | pt 4,0.4 ne 4 | step 1 0.1]]",
       "c": ""
      },
      {
       "k": "Both inputs give $0.4$ when put into the function."
      }
     ],
     "ans": "$x = 4$ or $x = \\dfrac14$"
    }
   ],
   "marks": 7,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a5-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A sum with a fraction",
   "stem": "Let $h(x) = x + \\dfrac{4}{x - 1}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $h(x)$ as a single fraction, and write down both asymptotes.",
     "sol": [
      {
       "p": "Give $x$ the same bottom."
      },
      {
       "w": "$h(x) = \\dfrac{x^2 - x + 4}{x - 1}$",
       "r": "Combine with $x(x - 1)$.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "factor $x - 1$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$x = 1$ and $y = x$",
       "r": "Zero bottom and the line part.",
       "m": "A1A1",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         "line $y = x$"
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "A trial value of $2$ produces $6$ before and after combining."
      }
     ],
     "ans": "$\\dfrac{x^2 - x + 4}{x - 1}$; $x = 1$, $y = x$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $h(x) = 5$.",
     "sol": [
      {
       "p": "Multiply by the bottom to get a quadratic."
      },
      {
       "w": "$x^2 - x + 4 = 5x - 5$",
       "r": "Clear the fraction.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "times $x - 1$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$x^2 - 6x + 9 = 0$, so $(x - 3)^2 = 0$",
       "r": "Collect and factor.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$(x - 3)^2$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x = 3$",
       "r": "A repeated root.",
       "m": "A1"
      },
      {
       "k": "Back in the sum, the root gives $3$ plus $2$."
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "label": "c",
     "marks": 4,
     "text": "Find the values of $k$ for which $h(x) = k$ has a solution.",
     "sol": [
      {
       "p": "Turn the equation into a quadratic in $x$ and ask when it has real roots."
      },
      {
       "w": "$x^2 - (1 + k)x + k + 4 = 0$",
       "r": "Clear the fraction and collect.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "times $x - 1$ again"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$(1 + k)^2 - 4(k + 4) \\geq 0$",
       "r": "Real roots need this.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$(k - 5)(k + 3) \\geq 0$",
       "r": "Expand and factor the left side.",
       "m": "A1"
      },
      {
       "w": "$k \\leq -3$ or $k \\geq 5$",
       "r": "The product is not negative outside the roots.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 10 -14 18 | fn x+4/(x-1) | fd x | va 1 | ha 5 | ha -3]]",
       "c": ""
      },
      {
       "k": "The line $y = 5$ touches the right branch at $x = 3$."
      }
     ],
     "ans": "$k \\leq -3$ or $k \\geq 5$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "a5-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Sharing a bus",
   "stem": "A bus costs $600$ dollars, shared equally by $n$ students. With $5$ more students each share would be $4$ dollars less.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $n$.",
     "sol": [
      {
       "p": "Compare the two shares."
      },
      {
       "w": "$\\dfrac{600}{n}$ now and $\\dfrac{600}{n + 5}$ with five more",
       "r": "Write both shares.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{600}{n} - \\dfrac{600}{n + 5} = 4$",
       "r": "The old share is $4$ dollars bigger.",
       "m": "A1",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "share $= 600 \\div$ students"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "At $n = 25$ the shares are $24$ and $20$."
      }
     ],
     "ans": "$\\dfrac{600}{n} - \\dfrac{600}{n + 5} = 4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $n$.",
     "sol": [
      {
       "p": "Clear the fractions."
      },
      {
       "w": "$600(n + 5) - 600n = 4n(n + 5)$",
       "r": "Multiply by $n(n + 5)$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$n(n + 5)$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$n^2 + 5n - 750 = 0$, so $(n - 25)(n + 30) = 0$",
       "r": "Simplify and factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$30$ and $-25$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$n = 25$",
       "r": "The number of students is positive.",
       "m": "A1"
      },
      {
       "k": "The share falls from $24$ to $20$ when five join."
      }
     ],
     "ans": "$25$ students"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Each student also pays a $12$ dollar ticket. Find the least number of students for which the total per student is less than $30$ dollars.",
     "sol": [
      {
       "p": "Add the ticket to the share and solve an inequality."
      },
      {
       "w": "$\\dfrac{600}{n} + 12 < 30$, so $\\dfrac{600}{n} < 18$",
       "r": "Set up and subtract $12$.",
       "m": "M1"
      },
      {
       "w": "$n > 33.3\\ldots$",
       "r": "Multiply by $n > 0$ and divide.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$n > 0$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$34$ students",
       "r": "Round up to a whole number.",
       "m": "A1",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "$n > 33.3$"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "With $33$ students the total is just above $30$."
      }
     ],
     "ans": "$34$ students"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "What happens to the total cost per student as $n$ grows? Explain.",
     "sol": [
      {
       "p": "Look at which part dies away."
      },
      {
       "w": "The share $\\dfrac{600}{n} \\to 0$",
       "r": "The bus cost is spread ever thinner.",
       "m": "M1"
      },
      {
       "w": "The total tends to $12$ dollars",
       "r": "Only the ticket remains.",
       "m": "A1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "horizontal asymptote $y = 12$"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "f": "[[plot 0 100 0 60 | fn 600/x+12 | ha 12 | xl n | yl cost | step 20 10]]",
       "c": ""
      },
      {
       "k": "At $n = 600$ each pays $13$ dollars."
      }
     ],
     "ans": "It approaches $12$ dollars"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  }
 ]
};
