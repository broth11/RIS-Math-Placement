window.UNITS=window.UNITS||{};
window.UNITS.z0={
 "id": "z0",
 "no": 0,
 "title": "Accuracy, Calculator Use and Notation",
 "pages": [
  {
   "n": 1,
   "title": "Decimal places",
   "skills": "1",
   "topic": "Rounding and accuracy",
   "uses": [],
   "goal": "Round a number to a given number of decimal places.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Round $7.0496$ to $2$ decimal places.",
     "opts": [
      {
       "t": "$7.0$",
       "fb": "That has only one decimal place.",
       "ok": false,
       "y": "Rounded to $1$ decimal place."
      },
      {
       "t": "$7.04$",
       "fb": "Look at the third decimal.",
       "ok": false,
       "y": "Cut the number off without looking at the next digit."
      },
      {
       "t": "$7.1$",
       "fb": "Only look at the digit after the second decimal.",
       "ok": false,
       "y": "Rounded step by step from the right."
      },
      {
       "t": "$7.05$",
       "fb": "The third decimal is $9$, so round up.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two decimal places are wanted, so the third decimal decides whether the second one goes up."
      },
      {
       "w": "$7.04|96$",
       "r": "Mark the cut after the second decimal and read the next digit, $9$."
      },
      {
       "w": "$7.05$",
       "r": "Round the second decimal up.",
       "rules": [
        [
         "Decimal places",
         "keep that many digits after the point, and round up when the next digit is $5$ or more",
         "two places, next digit $9$"
        ]
       ],
       "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
      },
      {
       "k": "$7.0496$ is closer to $7.05$ than to $7.04$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which number does **not** round to $3.27$ to $2$ decimal places?",
     "opts": [
      {
       "t": "$3.265$",
       "fb": "Its third decimal is $5$, so it rounds up to $3.27$.",
       "ok": false,
       "y": "Thought a $5$ rounds down."
      },
      {
       "t": "$3.2751$",
       "fb": "Its third decimal is $5$, so it rounds to $3.28$.",
       "ok": true
      },
      {
       "t": "$3.2699$",
       "fb": "The $9$ rounds $3.26$ up to $3.27$.",
       "ok": false,
       "y": "Looked only at the first two decimals."
      },
      {
       "t": "$3.2749$",
       "fb": "The third decimal is $4$, so it stays $3.27$.",
       "ok": false,
       "y": "Rounded the $9$ first, then the $4$."
      }
     ],
     "sol": [
      {
       "p": "Round each option once, using only its third decimal."
      },
      {
       "w": "$3.265 \\to 3.27$ and $3.2699 \\to 3.27$",
       "r": "Round the first two options. Their third decimals are $5$ and $9$."
      },
      {
       "f": "[[nl 3.26 3.28 0.005 | [3.265,3.275)]]",
       "c": "Every number in this interval rounds to $3.27$."
      },
      {
       "w": "$3.2749 \\to 3.27$ and $3.2751 \\to 3.28$",
       "r": "Round the other two. Their third decimals are $4$ and $5$.",
       "rules": [
        [
         "Decimal places",
         "keep that many digits after the point, and round up when the next digit is $5$ or more",
         "two places"
        ]
       ],
       "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
      },
      {
       "k": "The numbers that round to $3.27$ run from $3.265$ up to, but not including, $3.275$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p1-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Keep the zeros",
     "stem": "A calculator shows $0.06997$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the number correct to $2$ and to $3$ decimal places.",
       "sol": [
        {
         "p": "Each accuracy is a separate rounding of the original number."
        },
        {
         "w": "$0.06|997 \\approx 0.07$",
         "r": "Cut after the second decimal. The next digit is $9$.",
         "m": "A1"
        },
        {
         "w": "$0.069|97 \\approx 0.070$",
         "r": "Cut after the third decimal and round up.",
         "m": "A1",
         "rules": [
          [
           "Decimal places",
           "keep that many digits after the point, and round up when the next digit is $5$ or more",
           "two places, then three"
          ]
         ],
         "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
        },
        {
         "k": "Both results are within $0.0001$ of $0.07$."
        }
       ],
       "ans": "$0.07$ and $0.070$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the number correct to $4$ decimal places.",
       "sol": [
        {
         "p": "Count four digits after the point and look at the fifth."
        },
        {
         "w": "$0.0699|7 \\approx 0.0700$",
         "r": "Round the fourth decimal up, which carries into the third.",
         "m": "A1",
         "rules": [
          [
           "Decimal places",
           "keep that many digits after the point, and round up when the next digit is $5$ or more",
           "four places, next digit $7$"
          ]
         ],
         "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
        },
        {
         "k": "The answer has exactly four digits after the point."
        }
       ],
       "ans": "$0.0700$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p1-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "What the zeros say",
     "stem": "A length is $2.400$ m, correct to $3$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Explain why writing $2.4$ m does not show the same accuracy.",
       "sol": [
        {
         "p": "The number of digits after the point tells the reader how finely the length was rounded."
        },
        {
         "w": "$2.4$ shows only $1$ decimal place, but $2.400$ shows that the next two digits are known to be $0$ after rounding.",
         "r": "Compare the decimal places.",
         "m": "R1",
         "rules": [
          [
           "Decimal places",
           "keep that many digits after the point, and round up when the next digit is $5$ or more",
           "three places against one"
          ]
         ],
         "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
        },
        {
         "k": "A length such as $2.43$ m rounds to $2.4$ but not to $2.400$."
        }
       ],
       "ans": "$2.4$ only promises the accuracy of $1$ decimal place"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the smallest length that rounds to $2.400$ m to $3$ decimal places.",
       "sol": [
        {
         "p": "Go half of one step of $0.001$ below the rounded value."
        },
        {
         "w": "$2.400 - 0.0005 = 2.3995$",
         "r": "Subtract half a step.",
         "m": "A1",
         "rules": [
          [
           "Bounds of a rounded value",
           "if $x$ rounds to $r$ in steps of $u$, then $r - \\dfrac{u}{2} \\le x < r + \\dfrac{u}{2}$",
           "$r = 2.400$, $u = 0.001$"
          ]
         ],
         "y": "Every value nearer to $r$ than to the next step rounds to $r$, and a halfway value rounds up."
        },
        {
         "f": "[[nl 2.399 2.401 0.0005 | [2.3995,2.4005)]]",
         "c": "Every length in this interval rounds to $2.400$."
        },
        {
         "k": "$2.3995$ has a fourth decimal of $5$, so it rounds up to $2.400$."
        }
       ],
       "ans": "$2.3995$ m"
      }
     ],
     "marks": 2
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Significant figures",
   "skills": "2",
   "topic": "Rounding and accuracy",
   "uses": [
    1
   ],
   "goal": "Round a number to a given number of significant figures.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Round $0.030482$ to $3$ significant figures.",
     "opts": [
      {
       "t": "$0.03048$",
       "fb": "That is $4$ significant figures.",
       "ok": false,
       "y": "Counted one figure too many."
      },
      {
       "t": "$0.0305$",
       "fb": "Count from the $3$: the digits are $3$, $0$, $4$, and the next digit is $8$.",
       "ok": true
      },
      {
       "t": "$0.0304$",
       "fb": "Look at the digit after the third figure.",
       "ok": false,
       "y": "Cut off without rounding."
      },
      {
       "t": "$0.030$",
       "fb": "That is $2$ significant figures.",
       "ok": false,
       "y": "Counted $3$ decimal places."
      }
     ],
     "sol": [
      {
       "p": "Zeros in front do not count, so start counting at the first digit that is not zero."
      },
      {
       "w": "$0.0304|82$",
       "r": "Count three figures from the $3$ and read the next digit, $8$."
      },
      {
       "w": "$0.0305$",
       "r": "Round the third figure up.",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         ""
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "k": "$0.0305$ has the three figures $3$, $0$ and $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Round $58962$ to $3$ significant figures.",
     "opts": [
      {
       "t": "$59000$",
       "fb": "The $9$ rounds up and the size of the number stays the same.",
       "ok": true
      },
      {
       "t": "$58900$",
       "fb": "The next digit is $6$, so round up.",
       "ok": false,
       "y": "Cut off without rounding."
      },
      {
       "t": "$590$",
       "fb": "The number must stay about $59000$.",
       "ok": false,
       "y": "Dropped the zeros that hold the place value."
      },
      {
       "t": "$589$",
       "fb": "The number must stay about $59000$.",
       "ok": false,
       "y": "Kept three digits and threw away the rest."
      }
     ],
     "sol": [
      {
       "p": "Round at the third figure, then fill the later places with zeros so the size does not change."
      },
      {
       "w": "$589|62$",
       "r": "Mark the cut after the third figure. The next digit is $6$."
      },
      {
       "w": "$59000$",
       "r": "Round $589$ up to $590$ and fill the two remaining places with zeros.",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         ""
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "k": "$59000$ is only $38$ away from $58962$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p2-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Three numbers",
     "stem": "Write each number correct to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$14.0449$",
       "sol": [
        {
         "p": "Count three figures from the first digit, including zeros that sit between or after figures."
        },
        {
         "w": "$14.0|449 \\approx 14.0$",
         "r": "Cut after the third figure. The next digit is $4$.",
         "m": "A1",
         "rules": [
          [
           "Significant figures",
           "count from the first digit that is not zero; round up when the next digit is $5$ or more",
           ""
          ]
         ],
         "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
        },
        {
         "k": "$14.0$ keeps the zero, so it shows three figures."
        }
       ],
       "ans": "$14.0$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$0.0059963$",
       "sol": [
        {
         "p": "Start counting at the $5$, not at the zeros in front."
        },
        {
         "w": "$0.00599|63 \\approx 0.00600$",
         "r": "Round up, which turns $599$ into $600$.",
         "m": "A1",
         "rules": [
          [
           "Significant figures",
           "count from the first digit that is not zero; round up when the next digit is $5$ or more",
           ""
          ]
         ],
         "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
        },
        {
         "k": "The two zeros at the end are the second and third figures."
        }
       ],
       "ans": "$0.00600$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$208516$",
       "sol": [
        {
         "p": "A large number keeps its size, so replace the later digits with zeros."
        },
        {
         "w": "$208|516 \\approx 209000$",
         "r": "Round the third figure up and fill with zeros.",
         "m": "A1",
         "rules": [
          [
           "Significant figures",
           "count from the first digit that is not zero; round up when the next digit is $5$ or more",
           ""
          ]
         ],
         "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
        },
        {
         "k": "$209000$ is within $500$ of $208516$."
        }
       ],
       "ans": "$209000$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p2-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Figures or places",
     "stem": "A calculator shows $0.0073951$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write the number correct to $3$ significant figures.",
       "sol": [
        {
         "p": "Count figures from the $7$."
        },
        {
         "w": "$0.00739|51 \\approx 0.00740$",
         "r": "Round the third figure up.",
         "m": "A1",
         "rules": [
          [
           "Significant figures",
           "count from the first digit that is not zero; round up when the next digit is $5$ or more",
           ""
          ]
         ],
         "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
        },
        {
         "k": "The answer shows the three figures $7$, $4$ and $0$."
        }
       ],
       "ans": "$0.00740$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the number correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Count places from the decimal point, not from the first figure."
        },
        {
         "w": "$0.007|3951 \\approx 0.007$",
         "r": "Cut after the third decimal. The next digit is $3$.",
         "m": "A1",
         "rules": [
          [
           "Decimal places",
           "keep that many digits after the point, and round up when the next digit is $5$ or more",
           "three places"
          ]
         ],
         "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
        },
        {
         "k": "Only one figure, the $7$, is left."
        }
       ],
       "ans": "$0.007$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Which of the two rounded values is closer to the calculator value? Explain why.",
       "sol": [
        {
         "p": "Compare how far each rounded value is from the number on the screen."
        },
        {
         "w": "$0.00740 - 0.0073951 = 0.0000049$ and $0.0073951 - 0.007 = 0.0003951$",
         "r": "Subtract to find each gap.",
         "m": "M1"
        },
        {
         "w": "$0.00740$ is closer, because $3$ decimal places leaves only one significant figure of this small number.",
         "r": "State the choice and the reason.",
         "m": "R1",
         "rules": [
          [
           "Significant figures",
           "count from the first digit that is not zero; round up when the next digit is $5$ or more",
           ""
          ]
         ],
         "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
        },
        {
         "k": "The first gap is about $80$ times smaller."
        }
       ],
       "ans": "$0.00740$, which keeps three figures"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Accuracy in IB answers",
   "skills": "3",
   "topic": "Rounding and accuracy",
   "uses": [
    1,
    2
   ],
   "goal": "Give a final answer exactly, or to $3$ significant figures.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An IB question does not state an accuracy. A calculator shows $23.48651$. Which final answer is best?",
     "opts": [
      {
       "t": "$23.4$",
       "fb": "Round, do not cut.",
       "ok": false,
       "y": "Cut off after the third figure."
      },
      {
       "t": "$23$",
       "fb": "This is only $2$ significant figures.",
       "ok": false,
       "y": "Rounded to the nearest whole number."
      },
      {
       "t": "$23.5$",
       "fb": "This is $3$ significant figures.",
       "ok": true
      },
      {
       "t": "$23.487$",
       "fb": "This is more than IB asks for.",
       "ok": false,
       "y": "Used $3$ decimal places, which is the AP rule."
      }
     ],
     "sol": [
      {
       "p": "With no accuracy stated, IB expects three significant figures."
      },
      {
       "w": "$23.4|8651$",
       "r": "Count three figures and read the next digit, $8$."
      },
      {
       "w": "$23.5$",
       "r": "Round the third figure up.",
       "rules": [
        [
         "Accuracy of a final answer",
         "give the exact value, or round to the accuracy the question or exam asks for",
         "three significant figures"
        ]
       ],
       "y": "Too few figures lose information, and the exam marks the answer against a set accuracy."
      },
      {
       "k": "$23.5$ has three figures."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A square has sides of $5$ cm. The question asks for the **exact** length of its diagonal. Which answer is correct?",
     "opts": [
      {
       "t": "$7.07$ cm",
       "fb": "This is rounded.",
       "ok": false,
       "y": "Gave $3$ significant figures when exact was asked."
      },
      {
       "t": "$7.0710678$ cm",
       "fb": "Any decimal here is rounded.",
       "ok": false,
       "y": "Thought more digits make a value exact."
      },
      {
       "t": "$5\\sqrt2$ cm",
       "fb": "A surd form is exact.",
       "ok": true
      },
      {
       "t": "$25$ cm",
       "fb": "Take the square root of the sum.",
       "ok": false,
       "y": "Added the squares and stopped."
      }
     ],
     "sol": [
      {
       "p": "\"Exact\" means no rounded decimals, so leave the square root in the answer."
      },
      {
       "f": "[[geo auto | poly 0,0 5,0 5,5 0,5 | seg 0,0 5,5 | side 0,0 5,0 5 cm | side 5,0 5,5 5 cm | name 2,3 d]]",
       "c": "The diagonal d is a hypotenuse."
      },
      {
       "w": "$d^2 = 5^2 + 5^2 = 50$, where $d$ is the diagonal in cm.",
       "r": "Apply the theorem to half of the square.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 5$, $b = 5$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$d = \\sqrt{50} = 5\\sqrt2$",
       "r": "Take the positive root and simplify it."
      },
      {
       "k": "Squaring the answer gives $25 \\times 2 = 50$, the sum of the two squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p3-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Two forms of one answer",
     "stem": "Solve $x^2 = 12$ for $x > 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Give the exact value of $x$.",
       "sol": [
        {
         "p": "Undo the square and keep the root form."
        },
        {
         "w": "$x = \\sqrt{12} = 2\\sqrt3$",
         "r": "Take the positive square root.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           ""
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "Square it: $(2\\sqrt3)^2 = 4 \\times 3 = 12$, the number in the equation."
        }
       ],
       "ans": "$2\\sqrt3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Give $x$ correct to $3$ significant figures.",
       "sol": [
        {
         "p": "Evaluate the exact value once and round at the end."
        },
        {
         "w": "$x = 3.4641\\ldots \\approx 3.46$",
         "r": "Evaluate and round to three figures.",
         "m": "A1",
         "rules": [
          [
           "Accuracy of a final answer",
           "give the exact value, or round to the accuracy the question or exam asks for",
           "three significant figures"
          ]
         ],
         "y": "Too few figures lose information, and the exam marks the answer against a set accuracy."
        },
        {
         "k": "Squaring the rounded value gives $11.97$, just under $12$ as rounding down predicts."
        }
       ],
       "ans": "$3.46$"
      }
     ],
     "marks": 2
    },
    {
     "id": "z0-p3-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Area of a circle",
     "stem": "A circle has radius $4.5$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its exact area.",
       "sol": [
        {
         "p": "Keep $\\pi$ as a symbol so that nothing is rounded."
        },
        {
         "w": "$\\text{Area} = \\pi(4.5)^2$",
         "r": "Put the radius into the area formula.",
         "m": "M1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$r = 4.5$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "w": "$\\text{Area} = 20.25\\pi$",
         "r": "Square the radius.",
         "m": "A1"
        },
        {
         "k": "$4.5^2$ lies between $16$ and $25$."
        }
       ],
       "ans": "$20.25\\pi$ cm$^2$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Give the area correct to $3$ significant figures.",
       "sol": [
        {
         "p": "Multiply by the stored value of $\\pi$, then round."
        },
        {
         "w": "$20.25\\pi = 63.617\\ldots \\approx 63.6$",
         "r": "Evaluate and round.",
         "m": "A1",
         "rules": [
          [
           "Accuracy of a final answer",
           "give the exact value, or round to the accuracy the question or exam asks for",
           "three significant figures"
          ]
         ],
         "y": "Too few figures lose information, and the exam marks the answer against a set accuracy."
        },
        {
         "k": "$20 \\times 3.14 = 62.8$, so about $64$ is sensible."
        }
       ],
       "ans": "$63.6$ cm$^2$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A student writes \"$20.25\\pi = 63.6$\". Correct the statement.",
       "sol": [
        {
         "p": "Ask whether the two sides are really equal."
        },
        {
         "w": "$20.25\\pi \\approx 63.6$, because $63.6$ is a rounded value.",
         "r": "Replace the equals sign.",
         "m": "R1",
         "rules": [
          [
           "Exact and approximate",
           "$=$ joins two equal values; $\\approx$ joins a value and a rounded one",
           ""
          ]
         ],
         "y": "A rounded decimal differs a little from the exact number, so calling them equal is not true."
        },
        {
         "k": "$20.25\\pi = 63.617\\ldots$, which is not $63.6$."
        }
       ],
       "ans": "$20.25\\pi \\approx 63.6$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 19,
   "title": "Accuracy in AP answers",
   "skills": "3",
   "topic": "Rounding and accuracy",
   "uses": [
    1
   ],
   "goal": "Give a final answer exactly, or correct to $3$ decimal places.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p19-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "An AP question does not state an accuracy. A calculator shows $5.26381$. Which final answer is **not** accurate enough?",
     "opts": [
      {
       "t": "$5.26381$",
       "fb": "This is the screen value.",
       "ok": false,
       "y": "Thought the answer must be rounded."
      },
      {
       "t": "$5.2638$",
       "fb": "Extra correct places are accurate.",
       "ok": false,
       "y": "Thought more places are not allowed."
      },
      {
       "t": "$5.26$",
       "fb": "It has only $2$ decimal places.",
       "ok": true
      },
      {
       "t": "$5.264$",
       "fb": "This has the $3$ places AP asks for.",
       "ok": false,
       "y": "Thought a rounded last digit is wrong."
      }
     ],
     "sol": [
      {
       "p": "AP expects a value that is correct to three decimal places, so count the places in each option."
      },
      {
       "w": "$5.264$, $5.2638$ and $5.26381$ are each correct to at least $3$ places.",
       "r": "Check the options with three or more places."
      },
      {
       "w": "$5.26$ has only $2$ places.",
       "r": "Identify the short one.",
       "rules": [
        [
         "Accuracy of a final answer",
         "give the exact value, or round to the accuracy the question or exam asks for",
         "three decimal places"
        ]
       ],
       "y": "Too few figures lose information, and the exam marks the answer against a set accuracy."
      },
      {
       "k": "$5.26$ differs from $5.26381$ by $0.004$, more than half of $0.001$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p19-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A calculator shows $7.41853$. Which is correct to $3$ decimal places?",
     "opts": [
      {
       "t": "$7.42$",
       "fb": "That is $2$ places.",
       "ok": false,
       "y": "Rounded to hundredths."
      },
      {
       "t": "$7.418$",
       "fb": "Look at the fourth decimal.",
       "ok": false,
       "y": "Cut off without rounding."
      },
      {
       "t": "$7.419$",
       "fb": "The fourth decimal is $5$, so round up.",
       "ok": true
      },
      {
       "t": "$7.41$",
       "fb": "That is $2$ places, and cut off.",
       "ok": false,
       "y": "Cut off after two places."
      }
     ],
     "sol": [
      {
       "p": "The fourth decimal decides the third."
      },
      {
       "w": "$7.418|53$",
       "r": "Cut after the third decimal and read the next digit, $5$."
      },
      {
       "w": "$7.419$",
       "r": "Round the third decimal up.",
       "rules": [
        [
         "Decimal places",
         "keep that many digits after the point, and round up when the next digit is $5$ or more",
         "three places"
        ]
       ],
       "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
      },
      {
       "k": "$7.41853$ is closer to $7.419$ than to $7.418$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p19-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Exact and decimal",
     "stem": "Solve $x^2 = 12$ for $x > 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Give the exact value of $x$.",
       "sol": [
        {
         "p": "Undo the square and leave the root in the answer."
        },
        {
         "w": "$x = \\sqrt{12} = 2\\sqrt3$",
         "r": "Take the positive square root.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           ""
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "Put it back into the equation: $4 \\times 3 = 12$."
        }
       ],
       "ans": "$2\\sqrt3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Give $x$ correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Evaluate the exact value and round once."
        },
        {
         "w": "$x = 3.46410\\ldots \\approx 3.464$",
         "r": "Evaluate and round.",
         "m": "A1",
         "rules": [
          [
           "Accuracy of a final answer",
           "give the exact value, or round to the accuracy the question or exam asks for",
           "three decimal places"
          ]
         ],
         "y": "Too few figures lose information, and the exam marks the answer against a set accuracy."
        },
        {
         "k": "$3.464^2 = 11.999\\ldots$, very close to $12$."
        }
       ],
       "ans": "$3.464$"
      }
     ],
     "marks": 2
    },
    {
     "id": "z0-p19-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Area of a circle",
     "stem": "A circle has radius $4.5$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its exact area.",
       "sol": [
        {
         "p": "An exact area keeps $\\pi$ as a symbol."
        },
        {
         "w": "$\\text{Area} = \\pi(4.5)^2$",
         "r": "Put the radius into the area formula.",
         "m": "M1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$r = 4.5$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "w": "$\\text{Area} = 20.25\\pi$",
         "r": "Square the radius.",
         "m": "A1"
        },
        {
         "k": "$4.5^2$ is between $4^2$ and $5^2$."
        }
       ],
       "ans": "$20.25\\pi$ cm$^2$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Give the area correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Use the calculator value of $\\pi$ and round only at the end."
        },
        {
         "w": "$20.25\\pi = 63.61725\\ldots \\approx 63.617$",
         "r": "Evaluate and round.",
         "m": "A1",
         "rules": [
          [
           "Accuracy of a final answer",
           "give the exact value, or round to the accuracy the question or exam asks for",
           "three decimal places"
          ]
         ],
         "y": "Too few figures lose information, and the exam marks the answer against a set accuracy."
        },
        {
         "k": "Using $3.14$ for $\\pi$ gives $63.585$, close but not close enough."
        }
       ],
       "ans": "$63.617$ cm$^2$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A student writes \"$20.25\\pi = 63.617$\". Correct the statement.",
       "sol": [
        {
         "p": "An equals sign claims the two values are the same."
        },
        {
         "w": "$20.25\\pi \\approx 63.617$, because $63.617$ is rounded.",
         "r": "Replace the equals sign.",
         "m": "R1",
         "rules": [
          [
           "Exact and approximate",
           "$=$ joins two equal values; $\\approx$ joins a value and a rounded one",
           ""
          ]
         ],
         "y": "A rounded decimal differs a little from the exact number, so calling them equal is not true."
        },
        {
         "k": "The next digits, $25\\ldots$, were dropped."
        }
       ],
       "ans": "$20.25\\pi \\approx 63.617$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 20,
   "title": "Accuracy of probabilities",
   "skills": "3",
   "topic": "Rounding and accuracy",
   "uses": [
    1
   ],
   "goal": "Give probabilities and proportions correct to $4$ decimal places.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p20-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A calculator shows a probability of $0.0668072$. Which is correct to $4$ decimal places?",
     "opts": [
      {
       "t": "$0.07$",
       "fb": "That is only $2$ places.",
       "ok": false,
       "y": "Rounded much too early."
      },
      {
       "t": "$0.067$",
       "fb": "That is $3$ places.",
       "ok": false,
       "y": "Kept only two digits after the zero."
      },
      {
       "t": "$0.668$",
       "fb": "The zero after the point must stay.",
       "ok": false,
       "y": "Moved the decimal point."
      },
      {
       "t": "$0.0668$",
       "fb": "The fifth decimal is $0$, so the fourth stays.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count four places after the point, including the zero."
      },
      {
       "w": "$0.0668|072$",
       "r": "Cut after the fourth decimal and read the next digit, $0$."
      },
      {
       "w": "$0.0668$",
       "r": "Keep the fourth decimal.",
       "rules": [
        [
         "Decimal places",
         "keep that many digits after the point, and round up when the next digit is $5$ or more",
         "four places"
        ]
       ],
       "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
      },
      {
       "k": "$0.0668$ is about $6.7\\%$, the same size as the screen value."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p20-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is $\\dfrac{7}{24}$ correct to $4$ decimal places?",
     "opts": [
      {
       "t": "$0.3$",
       "fb": "That is $1$ place.",
       "ok": false,
       "y": "Rounded to tenths."
      },
      {
       "t": "$0.2917$",
       "fb": "$\\dfrac{7}{24} = 0.29166\\ldots$, so round up.",
       "ok": true
      },
      {
       "t": "$0.2916$",
       "fb": "The fifth decimal is $6$.",
       "ok": false,
       "y": "Cut off the repeating decimal."
      },
      {
       "t": "$0.29$",
       "fb": "That is $2$ places.",
       "ok": false,
       "y": "Rounded to hundredths."
      }
     ],
     "sol": [
      {
       "p": "Divide first, then round once at the fourth decimal."
      },
      {
       "w": "$\\dfrac{7}{24} = 0.291666\\ldots$",
       "r": "Divide $7$ by $24$."
      },
      {
       "w": "$0.2917$",
       "r": "Round the fourth decimal up.",
       "rules": [
        [
         "Decimal places",
         "keep that many digits after the point, and round up when the next digit is $5$ or more",
         "four places"
        ]
       ],
       "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
      },
      {
       "k": "Multiply back: $0.2917 \\times 24$ is $7$ to within $0.001$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p20-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A sample proportion",
     "stem": "In a sample, $17$ of $60$ students walk to school.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the sample proportion, correct to $4$ decimal places.",
       "sol": [
        {
         "p": "A proportion is the part divided by the whole."
        },
        {
         "w": "$\\dfrac{17}{60}$",
         "r": "Divide the number who walk by the sample size.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{17}{60} = 0.28333\\ldots \\approx 0.2833$",
         "r": "Round at the fourth decimal.",
         "m": "A1",
         "rules": [
          [
           "Decimal places",
           "keep that many digits after the point, and round up when the next digit is $5$ or more",
           "four places"
          ]
         ],
         "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
        },
        {
         "k": "The sample size times $0.2833$ returns almost exactly $17$ walkers."
        }
       ],
       "ans": "$0.2833$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the proportion as a percent, correct to $2$ decimal places.",
       "sol": [
        {
         "p": "Multiply the unrounded proportion by $100$."
        },
        {
         "w": "$\\dfrac{17}{60} \\times 100 = 28.333\\ldots \\approx 28.33\\%$",
         "r": "Convert and round.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "A little over a quarter walk, and $28.33\\%$ is a little over $25\\%$."
        }
       ],
       "ans": "$28.33\\%$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p20-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Rounding a probability",
     "stem": "On any day a bus is on time with probability $0.85$, independently of other days. The probability that it is on time on all of $6$ days is $0.85^6$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find this probability, correct to $4$ decimal places.",
       "sol": [
        {
         "p": "Evaluate the power on the calculator and round at the end."
        },
        {
         "w": "$0.85^6 = 0.377149\\ldots \\approx 0.3771$",
         "r": "Evaluate and round.",
         "m": "A1",
         "rules": [
          [
           "Decimal places",
           "keep that many digits after the point, and round up when the next digit is $5$ or more",
           "four places"
          ]
         ],
         "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
        },
        {
         "k": "The value is below $0.85$, as repeated multiplying by a number below $1$ must be."
        }
       ],
       "ans": "$0.3771$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In $5000$ groups of $6$ days, about how many groups are expected to have the bus on time every day? Give the nearest whole number.",
       "sol": [
        {
         "p": "Multiply the number of groups by the unrounded probability."
        },
        {
         "w": "$5000 \\times 0.377149\\ldots$",
         "r": "Use the stored value of $0.85^6$.",
         "m": "M1"
        },
        {
         "w": "$1885.7\\ldots \\approx 1886$",
         "r": "Round to the nearest whole group.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "Using $0.4$ instead would give $2000$, which shows why early rounding matters."
        }
       ],
       "ans": "$1886$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Rounding in context",
   "skills": "4",
   "topic": "Rounding and accuracy",
   "uses": [
    1
   ],
   "goal": "Decide whether a situation needs rounding up, down or to the nearest value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A bus holds $44$ students. How many buses are needed for $310$ students?",
     "opts": [
      {
       "t": "$8$",
       "fb": "Seven buses leave $2$ students behind.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "Seven buses hold only $308$.",
       "ok": false,
       "y": "Rounded to the nearest whole number."
      },
      {
       "t": "$7.045$",
       "fb": "A part of a bus cannot be booked.",
       "ok": false,
       "y": "Gave three decimals out of habit."
      },
      {
       "t": "$7.05$",
       "fb": "A part of a bus cannot be booked.",
       "ok": false,
       "y": "Gave the quotient without reading the context."
      }
     ],
     "sol": [
      {
       "p": "The buses must cover every student, so a part of a bus means one more bus."
      },
      {
       "w": "$\\dfrac{310}{44} = 7.045\\ldots$",
       "r": "Divide the students by the seats on one bus."
      },
      {
       "w": "$8$ buses",
       "r": "Round up to cover everyone.",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "buses must cover $310$"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "Seven buses seat $308$, too few; eight seat $352$, enough."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Tickets cost $185$ baht each. How many can you buy with $2500$ baht?",
     "opts": [
      {
       "t": "$13.5$",
       "fb": "Half a ticket cannot be bought.",
       "ok": false,
       "y": "Gave the quotient."
      },
      {
       "t": "$13.51$",
       "fb": "Part of a ticket cannot be bought.",
       "ok": false,
       "y": "Gave the quotient to two places."
      },
      {
       "t": "$14$",
       "fb": "$14$ tickets cost $2590$ baht.",
       "ok": false,
       "y": "Rounded to the nearest whole number."
      },
      {
       "t": "$13$",
       "fb": "There is not enough money for a $14$th ticket.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The tickets must fit inside the money, so any part of a ticket is lost."
      },
      {
       "w": "$\\dfrac{2500}{185} = 13.51\\ldots$",
       "r": "Divide the money by the price."
      },
      {
       "w": "$13$ tickets",
       "r": "Round down.",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "tickets must fit inside $2500$"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "The $13$ tickets cost $2405$ baht, and one more would pass $2500$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p4-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Passing a target",
     "stem": "An investment is worth $V = 1200(1.035)^t$ baht after $t$ years.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the least whole number of years after which it is worth more than $2000$ baht.",
       "sol": [
        {
         "p": "The value only grows, so find where it reaches $2000$ and then move to the next whole year."
        },
        {
         "f": "[[plot -2 20 -200 2800 | fn 1200*1.035^x ; 0 20 | guide 0,2000 14.84,2000 | guide 14.84,0 14.84,2000 | pt 14.84,2000 nw (?, 2000) | xl t (years) | yl V (baht) | step 5 400]]",
         "c": "Go across from $2000$ to the curve, then down."
        },
        {
         "w": "$1200(1.035)^t = 2000$",
         "r": "Set the value equal to the target.",
         "m": "M1"
        },
        {
         "w": "$t = 14.84\\ldots$",
         "r": "Solve with the graph or a table.",
         "m": "A1"
        },
        {
         "w": "$t = 15$ years",
         "r": "Round up to the first whole year after the crossing.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "the value must be more than $2000$"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "Year $14$ gives $1942.43$, still short of the target, and year $15$ gives $2010.42$."
        },
        {
         "n": "Casio: in Graph, enter Y1$=1200 \\times 1.035^x$ and Y2$=2000$, then G-Solv, ISCT. In Desmos, graph both and tap the crossing."
        }
       ],
       "ans": "$15$ years"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p4-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Paint for a wall",
     "stem": "A wall is $6.4$ m by $2.8$ m and needs two coats of paint. One liter covers $11.5$ m$^2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the number of liters needed, correct to $2$ decimal places.",
       "sol": [
        {
         "p": "Two coats double the area, and each liter covers a fixed area."
        },
        {
         "w": "$\\dfrac{2 \\times 6.4 \\times 2.8}{11.5}$",
         "r": "Divide the total area to paint by the area per liter.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = 6.4$, $w = 2.8$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$\\dfrac{35.84}{11.5} = 3.1165\\ldots \\approx 3.12$",
         "r": "Evaluate and round.",
         "m": "A1"
        },
        {
         "k": "$3$ liters cover $34.5$ m$^2$, a little less than $35.84$."
        }
       ],
       "ans": "$3.12$ liters"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Paint is sold in $1$-liter cans. How many cans are needed?",
       "sol": [
        {
         "p": "The cans must cover the whole amount."
        },
        {
         "w": "$4$ cans",
         "r": "Round $3.12$ up.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "cans must cover $3.12$ liters"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "$4$ cans cover $46$ m$^2$, which is enough."
        }
       ],
       "ans": "$4$ cans"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Explain why rounding to the nearest whole number does not work here.",
       "sol": [
        {
         "p": "Compare the nearest whole number with the amount needed."
        },
        {
         "w": "The nearest whole number is $3$, which is less than the $3.12$ liters needed.",
         "r": "Say what would go wrong.",
         "m": "R1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           ""
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "With $3$ cans, $1.34$ m$^2$ stays unpainted."
        }
       ],
       "ans": "$3$ cans are not enough"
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
   "title": "Scientific notation",
   "skills": "5",
   "topic": "Rounding and accuracy",
   "uses": [
    1
   ],
   "goal": "Read calculator output and write numbers in scientific notation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A calculator shows $4.2\\text{E}{-}05$. What should you write?",
     "opts": [
      {
       "t": "$4.2 \\times 10^{5}$",
       "fb": "This is a very large number.",
       "ok": false,
       "y": "Dropped the sign of the exponent."
      },
      {
       "t": "$4.2 \\times 10^{-5}$",
       "fb": "E stands for \"times ten to the power\".",
       "ok": true
      },
      {
       "t": "$4.2^{-5}$",
       "fb": "The power belongs to $10$.",
       "ok": false,
       "y": "Read E as a power of the first number."
      },
      {
       "t": "$-4.2 \\times 10^{5}$",
       "fb": "The minus sign belongs to the exponent.",
       "ok": false,
       "y": "Moved the sign to the front."
      }
     ],
     "sol": [
      {
       "p": "The screen uses a short form, so translate each piece of it."
      },
      {
       "w": "$4.2\\text{E}{-}05 = 4.2 \\times 10^{-5}$",
       "r": "Replace E by a power of ten with the exponent $-5$.",
       "rules": [
        [
         "Calculator notation",
         "$a\\text{E}n$ on a screen means $a \\times 10^n$",
         "$a = 4.2$, $n = -5$"
        ]
       ],
       "y": "The calculator has no room for a raised power, so E stands for \"times ten to the power\"."
      },
      {
       "k": "$4.2 \\times 10^{-5} = 0.000042$, a small number."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which number is written in the form $a \\times 10^k$, where $1 \\le a < 10$ and $k$ is an integer?",
     "opts": [
      {
       "t": "$3.06 \\times 10^{-4}$",
       "fb": "The first factor is between $1$ and $10$.",
       "ok": true
      },
      {
       "t": "$0.306 \\times 10^{-3}$",
       "fb": "The first factor is below $1$.",
       "ok": false,
       "y": "Thought any decimal times a power of ten counts."
      },
      {
       "t": "$30.6 \\times 10^{-5}$",
       "fb": "The first factor is too big.",
       "ok": false,
       "y": "Checked only for a power of ten."
      },
      {
       "t": "$10 \\times 10^{4}$",
       "fb": "The first factor must be less than $10$.",
       "ok": false,
       "y": "Took $10$ as allowed."
      }
     ],
     "sol": [
      {
       "p": "All four are powers of ten, so test only the first factor."
      },
      {
       "w": "$3.06$ lies between $1$ and $10$; $30.6$, $0.306$ and $10$ do not.",
       "r": "Compare each first factor with the condition.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         ""
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "$30.6 \\times 10^{-5}$ rewrites as $3.06 \\times 10^{-4}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p5-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Multiply and divide",
     "stem": "Let $p = 6.4 \\times 10^7$ and $q = 2.5 \\times 10^{-3}$. Give each answer in the form $a \\times 10^k$, where $1 \\le a < 10$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $pq$.",
       "sol": [
        {
         "p": "Multiply the numbers and the powers of ten separately, then fix the first factor."
        },
        {
         "w": "$pq = (6.4 \\times 2.5) \\times (10^7 \\times 10^{-3}) = 16 \\times 10^4$",
         "r": "Group like factors and add the exponents.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$10^7$ and $10^{-3}$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$pq = 1.6 \\times 10^5$",
         "r": "Move one factor of ten into the power.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           ""
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "In ordinary numbers this is $64000000 \\times 0.0025 = 160000$."
        }
       ],
       "ans": "$1.6 \\times 10^5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\dfrac{p}{q}$.",
       "sol": [
        {
         "p": "Divide the numbers and the powers separately."
        },
        {
         "w": "$\\dfrac{p}{q} = \\dfrac{6.4}{2.5} \\times 10^{7-(-3)}$",
         "r": "Separate the two divisions.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$10^7$ over $10^{-3}$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$\\dfrac{p}{q} = 2.56 \\times 10^{10}$",
         "r": "Divide the numbers and subtract the exponents.",
         "m": "A1"
        },
        {
         "k": "Work backwards: $2.56 \\times 10^{10} \\times 2.5 \\times 10^{-3} = 6.4 \\times 10^7$."
        }
       ],
       "ans": "$2.56 \\times 10^{10}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "z0-p5-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Sunlight",
     "stem": "Light travels $2.998 \\times 10^8$ m each second. The Sun is $1.496 \\times 10^{11}$ m from Earth.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the time, in seconds, for light to reach Earth. Give it in the form $a \\times 10^k$, with $a$ correct to $2$ decimal places.",
       "sol": [
        {
         "p": "Time is distance divided by speed."
        },
        {
         "w": "$\\dfrac{1.496 \\times 10^{11}}{2.998 \\times 10^8}$",
         "r": "Divide the distance by the speed.",
         "m": "M1",
         "rules": [
          [
           "Speed",
           "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
           "distance $1.496 \\times 10^{11}$, speed $2.998 \\times 10^8$"
          ]
         ],
         "y": "Speed is the distance covered in one unit of time."
        },
        {
         "w": "$498.99\\ldots \\approx 4.99 \\times 10^2$",
         "r": "Evaluate, then write in scientific notation.",
         "m": "A1"
        },
        {
         "k": "Rough light speed times the time, $3 \\times 10^8 \\times 499$, gives about the Sun's distance."
        }
       ],
       "ans": "$4.99 \\times 10^2$ s"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find this time in minutes, correct to $2$ decimal places.",
       "sol": [
        {
         "p": "Divide the unrounded number of seconds by $60$."
        },
        {
         "w": "$\\dfrac{498.99\\ldots}{60} = 8.3166\\ldots \\approx 8.32$",
         "r": "Use the stored value.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "Sunlight takes a little over $8$ minutes."
        }
       ],
       "ans": "$8.32$ minutes"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Entering expressions",
   "skills": "6",
   "topic": "Calculator use",
   "uses": [],
   "goal": "Type fractions, roots, powers and negative numbers so the calculator reads them as intended.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You type on one line to find $\\dfrac{12 + 6}{5 - 2}$. Which entry is correct?",
     "opts": [
      {
       "t": "$12+6\\div(5-2)$",
       "fb": "The $12$ is not divided.",
       "ok": false,
       "y": "Put brackets on the bottom only."
      },
      {
       "t": "$(12+6)\\div5-2$",
       "fb": "The $2$ is subtracted after dividing.",
       "ok": false,
       "y": "Put brackets on the top only."
      },
      {
       "t": "$12+6\\div5-2$",
       "fb": "Without brackets only $6$ is divided by $5$.",
       "ok": false,
       "y": "Typed the fraction as it is read."
      },
      {
       "t": "$(12+6)\\div(5-2)$",
       "fb": "Brackets keep the whole top and the whole bottom together.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A fraction bar groups the top and the bottom, and a one-line entry needs brackets to do the same."
      },
      {
       "w": "$(12+6)\\div(5-2) = 18 \\div 3 = 6$",
       "r": "Bracket the numerator and the denominator.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         ""
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "The fraction is $\\dfrac{18}{3} = 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student types $-3^2$ and gets $-9$. What should they type to square $-3$?",
     "opts": [
      {
       "t": "$(-3)^2$",
       "fb": "The brackets make the sign part of the number being squared.",
       "ok": true
      },
      {
       "t": "$0-3^2$",
       "fb": "This is still $-9$.",
       "ok": false,
       "y": "Thought the minus key was the problem."
      },
      {
       "t": "$-(3^2)$",
       "fb": "This is the same as what they typed.",
       "ok": false,
       "y": "Added brackets around the power."
      },
      {
       "t": "$-(3)^2$",
       "fb": "The sign is still outside the square.",
       "ok": false,
       "y": "Bracketed only the digit."
      }
     ],
     "sol": [
      {
       "p": "A power is worked out before a minus sign, so the sign must be inside brackets."
      },
      {
       "w": "$(-3)^2 = 9$",
       "r": "Put the negative number in brackets.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         ""
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Multiplying the two negatives gives $(-3) \\times (-3) = 9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p6-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Three entries",
     "stem": "Use a calculator. Give each value correct to $3$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$\\sqrt{7.3^2 - 4.1^2}$",
       "sol": [
        {
         "p": "The root covers the whole difference, so both squares go inside it."
        },
        {
         "w": "$\\sqrt{36.48} = 6.03986\\ldots \\approx 6.040$",
         "r": "Enter the expression under one root.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           ""
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "$6.04^2 + 4.1^2 = 53.29 = 7.3^2$ to two places."
        }
       ],
       "ans": "$6.040$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\dfrac{5.2}{1.7 + 0.86}$",
       "sol": [
        {
         "p": "The whole sum is the denominator."
        },
        {
         "w": "$\\dfrac{5.2}{2.56} = 2.03125 \\approx 2.031$",
         "r": "Bracket the denominator.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           ""
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Undo the division: $2.031 \\times 2.56 = 5.199$."
        }
       ],
       "ans": "$2.031$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$12e^{-0.35 \\times 4}$",
       "sol": [
        {
         "p": "The whole product is the exponent."
        },
        {
         "w": "$12e^{-1.4} = 2.95916\\ldots \\approx 2.959$",
         "r": "Bracket the exponent.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           ""
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "The factor $e^{-1.4}$ is about $\\dfrac14$, and a quarter of $12$ is $3$."
        }
       ],
       "ans": "$2.959$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p6-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "The quadratic formula",
     "stem": "Let $x = \\dfrac{-b + \\sqrt{b^2 - 4ac}}{2a}$, where $a = 2$, $b = -7$ and $c = 1.5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $x$, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Substitute with brackets around each negative number, and group the top and bottom."
        },
        {
         "w": "$x = \\dfrac{-(-7) + \\sqrt{(-7)^2 - 4(2)(1.5)}}{2(2)}$",
         "r": "Substitute the three values.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 2$, $b = -7$, $c = 1.5$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{7 + \\sqrt{37}}{4} \\approx 3.271$",
         "r": "Evaluate in one entry.",
         "m": "A1"
        },
        {
         "k": "Substituting $3.271$ into $2x^2 - 7x + 1.5$ gives $0.002$, so it solves the equation."
        }
       ],
       "ans": "$3.271$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "A student types $(7+\\sqrt{37})\\div2\\times2$ and gets $13.083$. Explain the mistake.",
       "sol": [
        {
         "p": "Follow the calculator from left to right."
        },
        {
         "w": "The calculator divides by $2$ and then multiplies by $2$. The denominator needs brackets: $\\div(2 \\times 2)$.",
         "r": "Name the order used and the fix.",
         "m": "R1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           ""
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Dividing by $2$ and multiplying by $2$ returns $7 + \\sqrt{37} = 13.083$."
        }
       ],
       "ans": "The denominator $2 \\times 2$ needs brackets"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Keeping unrounded values",
   "skills": "7",
   "topic": "Calculator use",
   "uses": [
    1,
    6
   ],
   "goal": "Store a value and reuse it without rounding in the middle of a calculation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Part of a calculation gives $8.46153846\\ldots$, and the next part uses it. Which value should you use?",
     "opts": [
      {
       "t": "$8.5$",
       "fb": "Too much is lost.",
       "ok": false,
       "y": "Rounded to one place."
      },
      {
       "t": "$8.46$",
       "fb": "Round only the final answer.",
       "ok": false,
       "y": "Reused the rounded final answer."
      },
      {
       "t": "The stored calculator value",
       "fb": "Every digit is kept until the end.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "Too much is lost.",
       "ok": false,
       "y": "Rounded to a whole number."
      }
     ],
     "sol": [
      {
       "p": "The value is not final yet, so it should not be rounded."
      },
      {
       "w": "Store the value, or use Ans, in the next step.",
       "r": "Keep every digit.",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         ""
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "$8.46153846\\ldots \\times 13 = 110$, but $8.46 \\times 13 = 109.98$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student needs $500(1.0049)^{40}$ but rounds $1.0049$ to $1.00$ first. About how far below the correct value is the student's answer?",
     "opts": [
      {
       "t": "$2.45$",
       "fb": "That is only one period of growth.",
       "ok": false,
       "y": "Counted the error once, not $40$ times."
      },
      {
       "t": "$108$",
       "fb": "The rounded base loses all the growth.",
       "ok": true
      },
      {
       "t": "$98$",
       "fb": "That leaves out compounding.",
       "ok": false,
       "y": "Multiplied $2.45$ by $40$."
      },
      {
       "t": "$0$",
       "fb": "A small change matters after $40$ multiplications.",
       "ok": false,
       "y": "Thought a change in the third decimal cannot matter."
      }
     ],
     "sol": [
      {
       "p": "Work out both values and compare them."
      },
      {
       "w": "$500(1.0049)^{40} = 607.97\\ldots$",
       "r": "Evaluate with the full base."
      },
      {
       "w": "$607.97\\ldots - 500(1.00)^{40} = 107.97\\ldots \\approx 108$",
       "r": "Subtract the rounded result.",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         ""
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "$1.0049^{40}$ is about $1.216$, a rise of about $22\\%$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p7-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A cube on a hypotenuse",
     "stem": "A right triangle has legs of $6.2$ cm and $8$ cm.\n\n[[geo auto | poly 0,0 8,0 0,6.2 | rt 0,0 8,0 0,6.2 | side 0,0 8,0 8 cm | side 0,6.2 0,0 6.2 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the hypotenuse, correct to $2$ decimal places.",
       "sol": [
        {
         "p": "Two legs are known, so use the theorem for right triangles."
        },
        {
         "w": "$\\sqrt{6.2^2 + 8^2}$",
         "r": "Add the squares and take the root.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$a = 6.2$, $b = 8$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\sqrt{102.44} = 10.1212\\ldots \\approx 10.12$",
         "r": "Evaluate and store the value.",
         "m": "A1"
        },
        {
         "k": "The hypotenuse is longer than $8$ and shorter than $14.2$."
        }
       ],
       "ans": "$10.12$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A cube has edges equal to this hypotenuse. Find its volume, correct to $1$ decimal place.",
       "sol": [
        {
         "p": "The edge is not a final answer here, so cube the stored value."
        },
        {
         "w": "$(10.1212\\ldots)^3$",
         "r": "Cube the unrounded edge.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$1036.82\\ldots \\approx 1036.8$",
         "r": "Round at the end.",
         "m": "A1"
        },
        {
         "k": "A cube with edge $10$ has volume $1000$."
        }
       ],
       "ans": "$1036.8$ cm$^3$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What volume comes from using $10.1$ cm as the edge? Compare it with part (b).",
       "sol": [
        {
         "p": "Cube the rounded edge and see how much changes."
        },
        {
         "w": "$10.1^3 = 1030.301 \\approx 1030.3$, which is $6.5$ cm$^3$ too small.",
         "r": "Cube and compare with $1036.8$.",
         "m": "R1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "The two volumes differ by $1036.8 - 1030.3 = 6.5$."
        }
       ],
       "ans": "$1030.3$ cm$^3$, too small by $6.5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "z0-p7-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "A growing population",
     "stem": "A population is $P = 240a^t$ after $t$ years, and $P = 410$ when $t = 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $a$, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "One known point gives one equation for $a$."
        },
        {
         "w": "$240a^6 = 410$",
         "r": "Substitute $t = 6$ and $P = 410$.",
         "m": "M1"
        },
        {
         "w": "$a = \\left(\\dfrac{410}{240}\\right)^{1/6} \\approx 1.093$",
         "r": "Divide, then take the sixth root. Store the value.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           ""
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "After $6$ years the model gives $240(1.093)^6 = 409.2$, which matches the data point."
        }
       ],
       "ans": "$1.093$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the unrounded value of $a$ to find $P$ when $t = 20$, to the nearest whole number.",
       "sol": [
        {
         "p": "Reuse the stored base, since it is raised to a high power."
        },
        {
         "w": "$P = 240(1.09335\\ldots)^{20}$",
         "r": "Substitute $t = 20$.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$P = 1430.38\\ldots \\approx 1430$",
         "r": "Evaluate and round.",
         "m": "A1"
        },
        {
         "n": "In Desmos (built into AP exams), type $a = (410/240)^{1/6}$ on one line, then $240a^{20}$ on the next. This keeps every digit of $a$."
        },
        {
         "k": "The population grows by a factor of about $6$ in $20$ years."
        }
       ],
       "ans": "$1430$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How much lower is the answer if you use $a = 1.09$?",
       "sol": [
        {
         "p": "Repeat the calculation with the rounded base and subtract."
        },
        {
         "w": "$1430 - 240(1.09)^{20} = 1430 - 1345 = 85$",
         "r": "Evaluate and compare.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "A base that is $0.003$ smaller gives about $6\\%$ less after $20$ years."
        }
       ],
       "ans": "About $85$ lower"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Radian and degree mode",
   "skills": "8",
   "topic": "Calculator use",
   "uses": [
    6
   ],
   "goal": "Choose the angle mode that matches the question, and check which mode the calculator is in.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A calculator gives $\\sin(30) = -0.988$. What does this show?",
     "opts": [
      {
       "t": "It is in degree mode",
       "fb": "Degree mode gives $0.5$.",
       "ok": false,
       "y": "Did not know the value of $\\sin 30^\\circ$."
      },
      {
       "t": "It is in radian mode",
       "fb": "In degree mode $\\sin 30$ is $0.5$.",
       "ok": true
      },
      {
       "t": "$\\sin 30^\\circ$ is negative",
       "fb": "An angle of $30^\\circ$ is in the first quadrant.",
       "ok": false,
       "y": "Trusted the screen over the angle."
      },
      {
       "t": "$30$ is outside the domain of sine",
       "fb": "Sine takes every real number.",
       "ok": false,
       "y": "Read a surprising value as an error."
      }
     ],
     "sol": [
      {
       "p": "Compare the screen with the value you know for $30$ degrees."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne 30° | dash 0.866,0.5 0.866,0 | seg 0,0 0.154,-0.988 | pt 0.154,-0.988 se 30 radians | dash 0.154,-0.988 0.154,0]]",
       "c": "An angle of $30$ radians is almost five full turns, so it ends in another place."
      },
      {
       "w": "$\\sin 30^\\circ = 0.5$, but the screen shows $-0.988$, so it read $30$ as radians.",
       "r": "Test the mode with a known value.",
       "rules": [
        [
         "Radian and degree mode",
         "use radian mode for angles in radians and degree mode for angles in degrees",
         ""
        ]
       ],
       "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
      },
      {
       "k": "$30$ radians is between $9\\pi$ and $10\\pi$, where sine is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p8-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which question needs radian mode?",
     "opts": [
      {
       "t": "Find the angle, in degrees, of a ramp with slope $0.2$",
       "fb": "The answer is wanted in degrees.",
       "ok": false,
       "y": "Looked only at the input."
      },
      {
       "t": "Find the bearing of one ship from another",
       "fb": "Bearings are in degrees.",
       "ok": false,
       "y": "Forgot that bearings are measured in degrees."
      },
      {
       "t": "Find $f(2)$ when $f(t) = 3\\sin\\left(\\dfrac{\\pi t}{6}\\right)$",
       "fb": "The angle contains $\\pi$ and has no degree sign.",
       "ok": true
      },
      {
       "t": "Find the height of a triangle with a $40^\\circ$ angle",
       "fb": "The angle is in degrees.",
       "ok": false,
       "y": "Linked radian mode to any triangle."
      }
     ],
     "sol": [
      {
       "p": "Look at the units of the angle in each question."
      },
      {
       "w": "Only $\\dfrac{\\pi t}{6}$ is an angle in radians.",
       "r": "Find the angle with no degree sign that involves $\\pi$.",
       "rules": [
        [
         "Radian and degree mode",
         "use radian mode for angles in radians and degree mode for angles in degrees",
         ""
        ]
       ],
       "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
      },
      {
       "k": "At $t = 2$ the angle is $\\dfrac{\\pi}{3}$, and $3\\sin\\dfrac{\\pi}{3} = 2.598$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p8-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Water in a harbor",
     "stem": "The depth of water in a harbor is $h(t) = 5 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right)$ meters, where $t$ is in hours.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "State the mode you need, and why.",
       "sol": [
        {
         "p": "Read the units of the input to cosine."
        },
        {
         "w": "Radian mode, because $\\dfrac{\\pi t}{6}$ is an angle in radians.",
         "r": "Name the mode and the reason.",
         "m": "R1",
         "rules": [
          [
           "Radian and degree mode",
           "use radian mode for angles in radians and degree mode for angles in degrees",
           ""
          ]
         ],
         "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
        },
        {
         "k": "$h(12)$ should equal $h(0) = 8$, and it does in radian mode."
        }
       ],
       "ans": "Radian mode"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $h(2.5)$, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Substitute and evaluate in radian mode."
        },
        {
         "w": "$h(2.5) = 5 + 3\\cos\\left(\\dfrac{2.5\\pi}{6}\\right)$",
         "r": "Substitute $t = 2.5$.",
         "m": "M1"
        },
        {
         "w": "$h(2.5) \\approx 5.776$",
         "r": "Evaluate in radian mode.",
         "m": "A1",
         "rules": [
          [
           "Radian and degree mode",
           "use radian mode for angles in radians and degree mode for angles in degrees",
           ""
          ]
         ],
         "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
        },
        {
         "f": "[[plot -0.6 13 -1 10 | fn 5+3*cos(0.523599*x) ; 0 12.6 | guide 2.5,0 2.5,5.776 | guide 0,5.776 2.5,5.776 | pt 2.5,5.776 ne (2.5, 5.776) | xl t (hours) | yl h (m) | step 1 2]]",
         "c": "The point agrees with the graph of the depth."
        },
        {
         "n": "In Desmos, open the graph settings and choose Radians before you evaluate."
        },
        {
         "k": "At $t = 3$ the depth is $5$, so a little before it the depth is a little above $5$."
        }
       ],
       "ans": "$5.776$ m"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p8-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "A wrong area",
     "stem": "A triangle has sides of $8$ cm and $11$ cm with an angle of $52^\\circ$ between them. A student gets an area of $43.412$ cm$^2$.\n\n[[geo auto | poly 0,0 11,0 4.93,6.3 | side 0,0 11,0 11 cm | side 4.93,6.3 0,0 8 cm | ang 0,0 11,0 4.93,6.3 52°]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the correct area, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Two sides and the angle between them give the area directly."
        },
        {
         "w": "$\\text{Area} = \\dfrac12(8)(11)\\sin 52^\\circ$",
         "r": "Substitute the two sides and the angle.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 8$, $b = 11$, $C = 52^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$\\text{Area} \\approx 34.672$",
         "r": "Evaluate in degree mode.",
         "m": "A1"
        },
        {
         "k": "The area is at most $\\dfrac12(8)(11) = 44$."
        }
       ],
       "ans": "$34.672$ cm$^2$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Identify the student's mistake.",
       "sol": [
        {
         "p": "Work out what the other mode gives."
        },
        {
         "w": "The calculator was in radian mode: $44\\sin(52) = 43.412$.",
         "r": "Evaluate with $52$ read as radians.",
         "m": "R1",
         "rules": [
          [
           "Radian and degree mode",
           "use radian mode for angles in radians and degree mode for angles in degrees",
           ""
          ]
         ],
         "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
        },
        {
         "k": "The student's value is almost the largest possible area, which needs an angle near $90^\\circ$."
        }
       ],
       "ans": "The calculator was in radian mode"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Describe a quick check of the mode.",
       "sol": [
        {
         "p": "Use an angle whose sine you already know."
        },
        {
         "w": "Type $\\sin 30$. Degree mode gives $0.5$.",
         "r": "Choose a known value.",
         "m": "R1",
         "rules": [
          [
           "Radian and degree mode",
           "use radian mode for angles in radians and degree mode for angles in degrees",
           ""
          ]
         ],
         "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
        },
        {
         "k": "In radian mode the screen would show $-0.988$."
        }
       ],
       "ans": "Type $\\sin 30$ and look for $0.5$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Viewing windows",
   "skills": "9",
   "topic": "Calculator use",
   "uses": [
    6
   ],
   "goal": "Choose a window that shows the features of a graph that the question needs.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which window shows both zeros and the vertex of $y = x^2 - 40x + 300$?",
     "opts": [
      {
       "t": "$-10 \\le x \\le 10$ and $-10 \\le y \\le 10$",
       "fb": "The vertex is far outside.",
       "ok": false,
       "y": "Kept the standard window."
      },
      {
       "t": "$0 \\le x \\le 40$ and $-10 \\le y \\le 10$",
       "fb": "The lowest point is at $y = -100$.",
       "ok": false,
       "y": "Fixed the $x$ range but not the $y$ range."
      },
      {
       "t": "$0 \\le x \\le 40$ and $-120 \\le y \\le 320$",
       "fb": "The zeros are $10$ and $30$, and the lowest value is $-100$.",
       "ok": true
      },
      {
       "t": "$-40 \\le x \\le 0$ and $-120 \\le y \\le 320$",
       "fb": "The zeros are positive.",
       "ok": false,
       "y": "Read the sign of $-40x$ as moving left."
      }
     ],
     "sol": [
      {
       "p": "Find where the important points are before choosing the window."
      },
      {
       "w": "$x^2 - 40x + 300 = (x - 10)(x - 30)$",
       "r": "Factor to find the zeros."
      },
      {
       "w": "The vertex is at $(20, -100)$.",
       "r": "Take the midpoint of the zeros and evaluate.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         ""
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "f": "[[plot 0 40 -140 320 | 1,-40,300 | @ 10,0 30,0 20,-100 | step 10 100]]",
       "c": "The correct window shows all three points."
      },
      {
       "k": "The point $(20, -100)$ lies inside the chosen window."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "You graph $y = 50 + 0.2x^2$ with $x$ and $y$ both from $-10$ to $10$, and the screen is empty. Why?",
     "opts": [
      {
       "t": "The function has no graph",
       "fb": "Every input has an output.",
       "ok": false,
       "y": "Trusted the empty screen."
      },
      {
       "t": "Every $y$ value is at least $50$, above the window",
       "fb": "The graph is higher than the screen.",
       "ok": true
      },
      {
       "t": "The function has no zeros",
       "fb": "A graph with no zeros can still be seen.",
       "ok": false,
       "y": "Thought only zeros make a graph visible."
      },
      {
       "t": "The calculator is in degree mode",
       "fb": "There is no angle here.",
       "ok": false,
       "y": "Blamed the mode for any problem."
      }
     ],
     "sol": [
      {
       "p": "Find the smallest output and compare it with the top of the window."
      },
      {
       "f": "[[plot -15 15 -15 85 | fn 50+0.2*x^2 | poly -10,-10 10,-10 10,10 -10,10 | pt 0,50 se (0, 50) | step 5 10]]",
       "c": "The box is the window. The whole graph is above it."
      },
      {
       "w": "$0.2x^2 \\ge 0$, so $y \\ge 50$.",
       "r": "Find the least value of the function.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         ""
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "k": "At $x = 0$, $y = 50$, which is above $10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p9-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A thrown ball",
     "stem": "The height of a ball is $h(t) = 1.8 + 14t - 4.9t^2$ meters after $t$ seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find when the ball lands, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Landing means the height is $0$, and only a positive time makes sense."
        },
        {
         "w": "$1.8 + 14t - 4.9t^2 = 0$",
         "r": "Set the height equal to $0$.",
         "m": "M1"
        },
        {
         "w": "$t \\approx 2.980$",
         "r": "Find the positive zero with G-Solv, ROOT.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           ""
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "f": "[[plot -0.5 3.5 -2 14 | fn 1.8+14x-4.9x^2 ; 0 2.98 | pt 2.98,0 ne 2.980 | step 1 2 | xl t | yl h]]",
         "c": "The flight ends at the positive zero."
        },
        {
         "k": "$h(2.980) = 0.006$, very close to $0$."
        },
        {
         "n": "In Desmos, graph the function and tap the point on the $t$-axis."
        }
       ],
       "ans": "$2.980$ s"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the greatest height.",
       "sol": [
        {
         "p": "The highest point of the graph is the maximum."
        },
        {
         "w": "$h = 11.8$ m",
         "r": "Read the maximum with G-Solv, MAX.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "k": "The maximum is at $t = \\dfrac{14}{9.8}$, and $h$ there is $11.8$."
        }
       ],
       "ans": "$11.8$ m"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Give a window that shows the whole flight.",
       "sol": [
        {
         "p": "Cover the times from the throw to the landing, and the heights from the ground to the top."
        },
        {
         "w": "For example $0 \\le t \\le 3.5$ and $0 \\le h \\le 14$.",
         "r": "Go a little past $2.980$ and $11.8$.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           ""
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "k": "Both $2.980$ and $11.8$ lie inside these ranges."
        }
       ],
       "ans": "$0 \\le t \\le 3.5$, $0 \\le h \\le 14$"
      }
     ],
     "marks": 4
    },
    {
     "id": "z0-p9-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "The hidden zero",
     "stem": "Let $f(x) = 0.1x^3 - 2x^2 + 5x + 8$. With $x$ from $-10$ to $10$, a student sees only two zeros.\n\n[[plot -10 10 -60 25 | fn 0.1x^3-2x^2+5x+8 | step 5 10]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why there must be another zero.",
       "sol": [
        {
         "p": "Think about what happens far to the right of the window."
        },
        {
         "w": "$f(10) = -42$, so the graph is below the axis at the right edge.",
         "r": "Evaluate at the edge of the window.",
         "m": "M1"
        },
        {
         "w": "The $x^3$ term is positive, so $f(x)$ becomes positive for large $x$ and must cross again.",
         "r": "Use the end behavior.",
         "m": "R1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "k": "Further right the graph is above the axis, since $f(20) = 108 > 0$."
        }
       ],
       "ans": "The graph goes from below the axis to above it after $x = 10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find all three zeros, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Widen the window, then find each zero."
        },
        {
         "w": "$x \\approx -1.095$ and $x \\approx 4.370$",
         "r": "Find the zeros with G-Solv, ROOT.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           ""
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$x \\approx 16.724$",
         "r": "Widen the window to reach the third zero.",
         "m": "A1"
        },
        {
         "n": "In Desmos, graph the function, zoom out and tap each point where the curve meets the $x$-axis."
        },
        {
         "k": "The three zeros add to $19.999$, close to $20$, as a cubic with these coefficients requires."
        }
       ],
       "ans": "$-1.095$, $4.370$, $16.724$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Give a window that shows all the zeros and both turning points.",
       "sol": [
        {
         "p": "The turning points set the lowest and highest values needed."
        },
        {
         "w": "For example $-5 \\le x \\le 20$ and $-60 \\le y \\le 40$.",
         "r": "Include $x = 16.724$ and the low point near $y = -47$.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           ""
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "f": "[[plot -5 20 -60 40 | fn 0.1x^3-2x^2+5x+8 | step 5 20]]",
         "c": "All three zeros and both turning points show."
        },
        {
         "k": "The low point is near $(11.9, -47.2)$ and the high point near $(1.4, 11.4)$, both inside."
        }
       ],
       "ans": "$-5 \\le x \\le 20$, $-60 \\le y \\le 40$"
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
   "title": "Zeros and intersections",
   "skills": "10",
   "topic": "Calculator use",
   "uses": [
    9
   ],
   "goal": "Solve equations on a calculator and keep the solutions in the domain.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You graph $y = e^x$ and $y = 5 - x^2$ to solve $e^x = 5 - x^2$. What gives the solutions?",
     "opts": [
      {
       "t": "The $x$-coordinates of the intersections",
       "fb": "At those inputs both sides have the same value.",
       "ok": true
      },
      {
       "t": "The maximum of $y = 5 - x^2$",
       "fb": "This says nothing about where the sides are equal.",
       "ok": false,
       "y": "Picked a feature of one graph."
      },
      {
       "t": "The $y$-coordinates of the intersections",
       "fb": "These are values of the two sides.",
       "ok": false,
       "y": "Gave the height in place of the input."
      },
      {
       "t": "The $y$-intercepts",
       "fb": "These are values at $x = 0$.",
       "ok": false,
       "y": "Read any intercept as a solution."
      }
     ],
     "sol": [
      {
       "p": "A solution is an input that makes the two sides equal."
      },
      {
       "f": "[[plot -4 3 -2 8 | fn e^x | fd 5-x^2 | dots -2.211,0.11 1.241,3.46 | guide -2.211,0 -2.211,0.11 | guide 1.241,0 1.241,3.46 | step 1 1]]",
       "c": "Solid: $y = e^x$. Dashed: $y = 5 - x^2$. Read the $x$-values below the meeting points."
      },
      {
       "w": "The graphs meet where $e^x = 5 - x^2$, so read the $x$-values there.",
       "r": "Connect equal heights with the equation.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         ""
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "Put a solution back into both sides and they agree."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p10-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How many solutions does $x^3 - 4x + 1 = 0$ have for $0 \\le x \\le 3$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "The third zero is negative.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The graph crosses the axis in this interval.",
       "ok": false,
       "y": "Checked only the two end values, which are both positive."
      },
      {
       "t": "$3$",
       "fb": "One zero is outside the interval.",
       "ok": false,
       "y": "Ignored the domain."
      },
      {
       "t": "$1$",
       "fb": "There is a second crossing.",
       "ok": false,
       "y": "Stopped at the first zero."
      }
     ],
     "sol": [
      {
       "p": "Graph the function on the given interval only and count the crossings."
      },
      {
       "f": "[[plot -1 4 -4 8 | fn x^3-4x+1 ; 0 3 | step 1 2]]",
       "c": "On this interval the graph crosses twice."
      },
      {
       "w": "$x \\approx 0.254$ and $x \\approx 1.861$",
       "r": "Find the zeros with G-Solv, ROOT.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         ""
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "The signs of $f(0) = 1$, $f(1) = -2$ and $f(2) = 1$ change twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p10-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A log equation",
     "stem": "Solve $\\ln x = x - 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Give all solutions correct to $3$ decimal places.",
       "sol": [
        {
         "p": "The equation cannot be solved by algebra, so find where the two graphs meet."
        },
        {
         "w": "Graph $y = \\ln x$ and $y = x - 3$.",
         "r": "Enter each side as a function.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.5 7 -4 4 | fn ln(x) ; 0.02 7 | line 1,-3 | step 1 1]]",
         "c": "The graphs meet twice."
        },
        {
         "w": "$x \\approx 0.052$",
         "r": "Find the first intersection with G-Solv, ISCT.",
         "m": "A1"
        },
        {
         "w": "$x \\approx 4.505$",
         "r": "Find the second intersection.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "n": "In Desmos, graph both sides and tap each point where the graphs meet."
        },
        {
         "k": "$\\ln 4.505 = 1.505$, which equals $4.505 - 3$."
        },
        {
         "n": "The first solution is close to the $y$-axis. Zoom in so that it is not missed."
        }
       ],
       "ans": "$x \\approx 0.052$ and $x \\approx 4.505$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p10-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Medicine in the body",
     "stem": "The concentration of a medicine is $C(t) = 6te^{-0.4t}$ mg/L, where $t$ is the number of hours after a dose.\n\n[[plot -1 16 -1 7 | fn 6x*e^(-0.4x) ; 0 15 | step 5 2 | xl t | yl C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the two times when $C = 4$, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Draw the line at height $4$ and find both crossings."
        },
        {
         "w": "$6te^{-0.4t} = 4$",
         "r": "Set the concentration equal to $4$.",
         "m": "M1"
        },
        {
         "f": "[[plot -1 16 -1 7 | fn 6*x*e^(-0.4*x) ; 0 15 | ha 4 | guide 0.991,0 0.991,4 | guide 5.074,0 5.074,4 | pt 0.991,4 nw ? | pt 5.074,4 ne ? | step 5 2 | xl t | yl C]]",
         "c": "The curve meets the height $4$ twice."
        },
        {
         "w": "$t \\approx 0.991$",
         "r": "Find the first intersection with G-Solv, ISCT.",
         "m": "A1"
        },
        {
         "w": "$t \\approx 5.074$",
         "r": "Find the second intersection.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "n": "In Desmos, graph $y = 6xe^{-0.4x}$ and $y = 4$, then tap each intersection."
        },
        {
         "k": "The second time fits the model, because $6(5.074)e^{-0.4(5.074)} = 4.000$."
        }
       ],
       "ans": "$0.991$ h and $5.074$ h"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "For how long is the concentration above $4$ mg/L?",
       "sol": [
        {
         "p": "The curve is above the line between the two crossings."
        },
        {
         "w": "$5.073\\ldots - 0.990\\ldots \\approx 4.083$",
         "r": "Subtract the unrounded times.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           ""
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "The peak is $5.518$ mg/L at $t = 2.5$, which lies between the two times."
        }
       ],
       "ans": "$4.083$ hours"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 11,
   "title": "Maximum and minimum points",
   "skills": "11",
   "topic": "Calculator use",
   "uses": [
    9
   ],
   "goal": "Find the greatest and least values of a function, including at the ends of an interval.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A calculator shows a maximum of $f$ at $X = 2.25$, $Y = 18.6$. What is the maximum value of $f$?",
     "opts": [
      {
       "t": "$2.25$",
       "fb": "That is where the maximum happens.",
       "ok": false,
       "y": "Gave the input in place of the value."
      },
      {
       "t": "$18.6$",
       "fb": "The value of the function is the $y$-coordinate.",
       "ok": true
      },
      {
       "t": "$(2.25, 18.6)$",
       "fb": "That is the point, not the value.",
       "ok": false,
       "y": "Gave both coordinates."
      },
      {
       "t": "$20.85$",
       "fb": "The coordinates are not added.",
       "ok": false,
       "y": "Combined the two numbers."
      }
     ],
     "sol": [
      {
       "p": "A value of a function is an output."
      },
      {
       "f": "[[plot -1 6 -3 24 | fn 18.6-3*(x-2.25)^2 | guide 0,18.6 2.25,18.6 | guide 2.25,0 2.25,18.6 | pt 2.25,18.6 n (2.25, 18.6) | step 1 4]]",
       "c": "One example. The maximum value is a height."
      },
      {
       "w": "The maximum value is $f(2.25) = 18.6$.",
       "r": "Read the $y$-coordinate.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "The point is $(2.25, 18.6)$, and its height is $18.6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the greatest value of $f(x) = x^3 - 3x + 2$ for $-2 \\le x \\le 3$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "This is $f(0)$.",
       "ok": false,
       "y": "Read the $y$-intercept."
      },
      {
       "t": "$20$",
       "fb": "The right end is higher than the turning point.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "This is only the local maximum.",
       "ok": false,
       "y": "Did not check the ends of the interval."
      },
      {
       "t": "$3$",
       "fb": "That is the input where the greatest value happens.",
       "ok": false,
       "y": "Gave the $x$-value."
      }
     ],
     "sol": [
      {
       "p": "On a closed interval the greatest value can be at a turning point or at an end."
      },
      {
       "w": "$f(-1) = 4$ and $f(3) = 20$",
       "r": "Compare the local maximum with the right end.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "f": "[[plot -3 4 -4 22 | fn x^3-3x+2 ; -2 3 | @ -1,4 3,20 | step 1 5]]",
       "c": "The end point is the highest."
      },
      {
       "k": "$f(-2) = 0$, so the left end is not higher."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p11-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A rectangle under a curve",
     "stem": "A rectangle has its base on the $x$-axis and its upper corners on $y = 9 - x^2$. Its area is $A = 2x(9 - x^2)$.\n\n[[plot -4 4 -1 10 | fn 9-x^2 ; -3 3 | poly -2,0 2,0 2,5 -2,5 | pt 2,5 ne (x, y) | step 1 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "State the possible values of $x$.",
       "sol": [
        {
         "p": "Both the width and the height of the rectangle must be positive."
        },
        {
         "w": "$x > 0$ and $9 - x^2 > 0$, so $0 < x < 3$.",
         "r": "Require a positive width and height.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The upper limit $x = 3$ would flatten the rectangle to nothing."
        }
       ],
       "ans": "$0 < x < 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the greatest area and the value of $x$ that gives it, each correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Graph the area, not the parabola, and find its maximum."
        },
        {
         "w": "Graph $y = 2x(9 - x^2)$ for $0 < x < 3$.",
         "r": "Enter the area function.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.4 3.6 -3 25 | fn 2*x*(9-x^2) ; 0 3 | guide 1.732,0 1.732,20.785 | pt 1.732,20.785 n maximum | xl x | yl A | step 1 5]]",
         "c": "The highest point gives both answers."
        },
        {
         "w": "Greatest area $20.785$ at $x = 1.732$",
         "r": "Use G-Solv, MAX.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "n": "In Desmos, type the area as $y = 2x(9 - x^2)$ and tap the highest point for $0 < x < 3$."
        },
        {
         "k": "$A(1.5) = 20.25$ and $A(2) = 20$ are both smaller."
        }
       ],
       "ans": "$20.785$ at $x = 1.732$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p11-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Turning points and range",
     "stem": "Let $f(x) = x^4 - 5x^2 + 2x + 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the coordinates of all local maximum and minimum points, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "A quartic can turn three times, so use a window wide enough to see all the turns."
        },
        {
         "f": "[[plot -3 3 -8 8 | fn x^4-5x^2+2x+3 | step 1 2]]",
         "c": "The graph turns three times."
        },
        {
         "w": "Minimum $(-1.673, -6.507)$",
         "r": "Use G-Solv, MIN on the left.",
         "m": "A1"
        },
        {
         "w": "Maximum $(0.203, 3.202)$",
         "r": "Use G-Solv, MAX.",
         "m": "A1"
        },
        {
         "w": "Minimum $(1.470, -0.195)$",
         "r": "Use G-Solv, MIN on the right.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "n": "In Desmos, graph the function and tap each turning point to read its coordinates."
        },
        {
         "k": "$f(0) = 3$ is just below the maximum of $3.202$."
        }
       ],
       "ans": "$(-1.673, -6.507)$, $(0.203, 3.202)$, $(1.470, -0.195)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the range of $f$.",
       "sol": [
        {
         "p": "Both ends rise, so only the lowest point limits the outputs."
        },
        {
         "w": "$f(x) \\ge -6.507$",
         "r": "Use the lower of the two minimum values.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The other minimum, $-0.195$, is higher."
        }
       ],
       "ans": "$f(x) \\ge -6.507$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "Equation solvers",
   "skills": "12",
   "topic": "Calculator use",
   "uses": [],
   "goal": "Enter polynomial and simultaneous equations into the calculator's solvers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which values of $a$, $b$ and $c$ do you enter in a solver for $ax^2 + bx + c = 0$ to solve $3x^2 = 7x - 2$?",
     "opts": [
      {
       "t": "$a = 3$, $b = 7$, $c = -2$",
       "fb": "The terms must move to the left side first.",
       "ok": false,
       "y": "Read the numbers without moving them."
      },
      {
       "t": "$a = 3$, $b = 7$, $c = 2$",
       "fb": "The sign of the $x$ term changes.",
       "ok": false,
       "y": "Dropped the signs."
      },
      {
       "t": "$a = 3$, $b = -7$, $c = 2$",
       "fb": "Moving both terms left changes both signs.",
       "ok": true
      },
      {
       "t": "$a = 3$, $b = -7$, $c = -2$",
       "fb": "The constant also changes sign.",
       "ok": false,
       "y": "Changed one sign only."
      }
     ],
     "sol": [
      {
       "p": "The solver needs zero on one side."
      },
      {
       "w": "$3x^2 - 7x + 2 = 0$",
       "r": "Subtract $7x$ and add $2$ on both sides.",
       "rules": [
        [
         "Equation solver form",
         "enter $ax^2 + bx + c = 0$, or $ax + by = c$, with every term in its place",
         ""
        ]
       ],
       "y": "The solver reads each box as one coefficient, so a term on the wrong side changes the equation."
      },
      {
       "k": "One solution, $x = 2$, fits both forms: $3(2)^2 = 12$ and $7(2) - 2 = 12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p12-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A solver needs each equation as $ax + by = c$. What do you enter for $y = 4x - 5$?",
     "opts": [
      {
       "t": "$a = 4$, $b = -1$, $c = -5$",
       "fb": "The constant moves to the other side.",
       "ok": false,
       "y": "Kept the sign of the constant."
      },
      {
       "t": "$a = 4$, $b = -1$, $c = 5$",
       "fb": "This is $4x - y = 5$.",
       "ok": true
      },
      {
       "t": "$a = 4$, $b = 1$, $c = 5$",
       "fb": "The sign of $y$ changes when it crosses over.",
       "ok": false,
       "y": "Lost the sign of $y$."
      },
      {
       "t": "$a = 1$, $b = 4$, $c = -5$",
       "fb": "The first box is for $x$.",
       "ok": false,
       "y": "Entered the numbers in the order written."
      }
     ],
     "sol": [
      {
       "p": "Put the $x$ and $y$ terms on one side and the number on the other."
      },
      {
       "w": "$4x - y = 5$",
       "r": "Subtract $y$ and add $5$ on both sides.",
       "rules": [
        [
         "Equation solver form",
         "enter $ax^2 + bx + c = 0$, or $ax + by = c$, with every term in its place",
         ""
        ]
       ],
       "y": "The solver reads each box as one coefficient, so a term on the wrong side changes the equation."
      },
      {
       "k": "$x = 2$, $y = 3$ fits both $y = 4x - 5$ and $4x - y = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p12-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A cubic",
     "stem": "Solve $2x^3 - 5x^2 = 8x - 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Give all solutions correct to $3$ significant figures.",
       "sol": [
        {
         "p": "Rewrite with zero on one side, then use the polynomial solver."
        },
        {
         "w": "$2x^3 - 5x^2 - 8x + 6 = 0$",
         "r": "Move every term to the left.",
         "m": "M1",
         "rules": [
          [
           "Equation solver form",
           "enter $ax^2 + bx + c = 0$, or $ax + by = c$, with every term in its place",
           ""
          ]
         ],
         "y": "The solver reads each box as one coefficient, so a term on the wrong side changes the equation."
        },
        {
         "f": "[[plot -3 5 -14 14 | fn 2*x^3-5*x^2-8*x+6 | dots -1.5,0 0.586,0 3.414,0 | step 1 4]]",
         "c": "The graph crosses the $x$-axis three times, so look for three solutions."
        },
        {
         "w": "$x = -1.50$",
         "r": "Enter $2$, $-5$, $-8$, $6$ in the degree $3$ solver.",
         "m": "A1"
        },
        {
         "w": "$x = 0.586$ or $x = 3.41$",
         "r": "Read the other two roots.",
         "m": "A1"
        },
        {
         "k": "The roots add to $2.496$, close to $2.5 = \\dfrac{5}{2}$."
        }
       ],
       "ans": "$-1.50$, $0.586$, $3.41$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p12-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Three prices",
     "stem": "Two coffees, one tea and one muffin cost $140.50$ baht. One coffee, three teas and two muffins cost $204$ baht. Three coffees, two teas and four muffins cost $331$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write three equations. Define your letters.",
       "sol": [
        {
         "p": "Each sentence about an order gives one equation."
        },
        {
         "w": "Let $c$, $t$ and $m$ be the prices of a coffee, a tea and a muffin in baht.",
         "r": "Name the three prices.",
         "m": "M1"
        },
        {
         "w": "$2c + t + m = 140.5$, $c + 3t + 2m = 204$, $3c + 2t + 4m = 331$",
         "r": "Translate the three orders.",
         "m": "A1",
         "rules": [
          [
           "Equation solver form",
           "enter $ax^2 + bx + c = 0$, or $ax + by = c$, with every term in its place",
           ""
          ]
         ],
         "y": "The solver reads each box as one coefficient, so a term on the wrong side changes the equation."
        },
        {
         "k": "Each equation has one term for each item in the order."
        }
       ],
       "ans": "$2c + t + m = 140.5$, $c + 3t + 2m = 204$, $3c + 2t + 4m = 331$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find each price.",
       "sol": [
        {
         "p": "Enter the coefficients in the simultaneous equation solver with three unknowns."
        },
        {
         "w": "Enter $2, 1, 1, 140.5$; then $1, 3, 2, 204$; then $3, 2, 4, 331$.",
         "r": "Fill one row for each equation.",
         "m": "M1"
        },
        {
         "w": "Coffee $35$ baht, tea $28$ baht, muffin $42.50$ baht",
         "r": "Read the solution.",
         "m": "A1",
         "rules": [
          [
           "Equation solver form",
           "enter $ax^2 + bx + c = 0$, or $ax + by = c$, with every term in its place",
           ""
          ]
         ],
         "y": "The solver reads each box as one coefficient, so a term on the wrong side changes the equation."
        },
        {
         "k": "Squaring by hand agrees: $2(35) + 28 + 42.5 = 140.5$."
        }
       ],
       "ans": "Coffee $35$, tea $28$, muffin $42.50$ baht"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 13,
   "title": "Showing the setup",
   "skills": "13",
   "topic": "Calculator use",
   "uses": [
    10
   ],
   "goal": "Write the mathematics behind a calculator answer.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p13-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You solve $x^2e^x = 3$ on a calculator. Which working is best?",
     "opts": [
      {
       "t": "$x^2e^x = 3$, so $x \\approx 1.033$",
       "fb": "The equation and the value are both written.",
       "ok": true
      },
      {
       "t": "$1.033$",
       "fb": "Nothing shows where it came from.",
       "ok": false,
       "y": "Wrote only the answer."
      },
      {
       "t": "Used the graph, $x \\approx 1.033$",
       "fb": "Say which equation was graphed.",
       "ok": false,
       "y": "Named the tool, not the setup."
      },
      {
       "t": "Y1$=$X²e^X, G-Solv, $1.033$",
       "fb": "Key presses are not mathematics.",
       "ok": false,
       "y": "Copied the screen."
      }
     ],
     "sol": [
      {
       "p": "A reader needs the equation that was solved and the result."
      },
      {
       "f": "[[plot -4 2 -1 6 | fn x^2*e^x | ha 3 | guide 1.033,0 1.033,3 | pt 1.033,3 nw (?, 3)]]",
       "c": "The graph of $y = x^2e^x$ meets the height $3$ once."
      },
      {
       "w": "$x^2e^x = 3$, so $x \\approx 1.033$",
       "r": "State the equation, then the value.",
       "rules": [
        [
         "Showing the setup",
         "write the equation, function or formula in math notation, then the value",
         ""
        ]
       ],
       "y": "An examiner cannot see the screen, and key presses are not mathematics."
      },
      {
       "k": "Compare with the exact value: $1.033^2 e^{1.033} = 3.00$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p13-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Two sides of a triangle are $5$ and $8$, with a $70^\\circ$ angle between them. Which line shows the setup for the third side $c$?",
     "opts": [
      {
       "t": "$c = 5 + 8 - \\cos 70^\\circ$",
       "fb": "This is not a rule for triangles.",
       "ok": false,
       "y": "Combined the numbers without a rule."
      },
      {
       "t": "$\\sqrt{}$($5$^$2$+$8$^$2$-$2$*$5$*$8$*COS($70$))",
       "fb": "This is calculator syntax.",
       "ok": false,
       "y": "Copied the entry line."
      },
      {
       "t": "$c^2 = 5^2 + 8^2 - 2(5)(8)\\cos 70^\\circ$",
       "fb": "The formula is written with the values in it.",
       "ok": true
      },
      {
       "t": "Cosine rule, $c \\approx 7.85$",
       "fb": "No values are shown.",
       "ok": false,
       "y": "Named the rule and jumped to the answer."
      }
     ],
     "sol": [
      {
       "p": "The setup is the rule with the numbers substituted, in normal notation."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 1.71,4.70 | side 0,0 8,0 8 | side 1.71,4.70 0,0 5 | side 8,0 1.71,4.70 c | ang 0,0 8,0 1.71,4.70 70°]]",
       "c": "The unknown side c is opposite the given angle."
      },
      {
       "w": "$c^2 = 5^2 + 8^2 - 2(5)(8)\\cos 70^\\circ$",
       "r": "Substitute into the cosine rule.",
       "rules": [
        [
         "Showing the setup",
         "write the equation, function or formula in math notation, then the value",
         ""
        ]
       ],
       "y": "An examiner cannot see the screen, and key presses are not mathematics."
      },
      {
       "k": "The value $c \\approx 7.85$ lies between $8 - 5$ and $8 + 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p13-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Where two graphs meet",
     "stem": "The graphs of $y = 2^x$ and $y = 10 - x$ meet at $P$.\n\n[[plot -1 6 -1 12 | fn 2^x | line -1,10 | step 1 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write the equation you solve to find the $x$-coordinate of $P$.",
       "sol": [
        {
         "p": "At a meeting point the two $y$ values are equal."
        },
        {
         "w": "$2^x = 10 - x$",
         "r": "Set the two expressions equal.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "k": "The equation has one unknown, $x$."
        }
       ],
       "ans": "$2^x = 10 - x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the coordinates of $P$, correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Use the intersection command, then report both coordinates."
        },
        {
         "f": "[[plot -1 6 -1 12 | fn 2^x | line -1,10 | guide 2.84,0 2.84,7.16 | guide 0,7.16 2.84,7.16 | dots 2.84,7.16 | tag 3.3,7.9 e P(?, ?) | step 1 2]]",
         "c": "Read both coordinates of the point."
        },
        {
         "w": "$x \\approx 2.840$",
         "r": "Use G-Solv, ISCT.",
         "m": "A1"
        },
        {
         "w": "$y = 10 - 2.83996\\ldots \\approx 7.160$",
         "r": "Substitute the unrounded $x$.",
         "m": "A1",
         "rules": [
          [
           "Showing the setup",
           "write the equation, function or formula in math notation, then the value",
           ""
          ]
         ],
         "y": "An examiner cannot see the screen, and key presses are not mathematics."
        },
        {
         "n": "In Desmos, graph both functions and tap the point where they meet. It shows both coordinates."
        },
        {
         "k": "Testing a value confirms it: $2^{2.840} = 7.16$."
        }
       ],
       "ans": "$(2.840, 7.160)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p13-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "A complete answer",
     "stem": "A town of $300$ people grows by $10.5\\%$ each year. Asked when the population reaches $600$, a student writes only \"$6.94$\".",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a complete answer.",
       "sol": [
        {
         "p": "State the model and equation, say how it was solved, and give the unit."
        },
        {
         "w": "$300(1.105)^t = 600$, where $t$ is the number of years.",
         "r": "Write the equation.",
         "m": "M1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$a = 300$, $r = 0.105$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "f": "[[plot -1 11 -60 900 | fn 300*1.105^x ; 0 11 | ha 600 | guide 6.942,0 6.942,600 | pt 6.942,600 nw (?, 600) | pt 0,300 se (0, 300) | xl t (years) | yl people | step 1 100]]",
         "c": "Look for the time when the curve reaches the height $600$."
        },
        {
         "w": "The graphs of $y = 300(1.105)^t$ and $y = 600$ meet at $t = 6.942\\ldots$",
         "r": "State what was graphed.",
         "m": "A1"
        },
        {
         "w": "The population reaches $600$ after about $6.94$ years.",
         "r": "Answer in words with units.",
         "m": "A1",
         "rules": [
          [
           "Showing the setup",
           "write the equation, function or formula in math notation, then the value",
           ""
          ]
         ],
         "y": "An examiner cannot see the screen, and key presses are not mathematics."
        },
        {
         "k": "Substituting back shows $300(1.105)^{6.942} = 600.0$."
        }
       ],
       "ans": "$300(1.105)^t = 600$, so $t \\approx 6.942$ years"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 14,
   "title": "Writing inequalities",
   "skills": "14",
   "topic": "Inequality and interval notation",
   "uses": [],
   "goal": "Write inequalities from words, number lines and rounded values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p14-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which means \"$x$ is at least $5$ but less than $12$\"?",
     "opts": [
      {
       "t": "$5 < x < 12$",
       "fb": "\"At least $5$\" includes $5$.",
       "ok": false,
       "y": "Read \"at least\" as \"more than\"."
      },
      {
       "t": "$5 < x \\le 12$",
       "fb": "The two symbols are swapped.",
       "ok": false,
       "y": "Swapped which end is included."
      },
      {
       "t": "$5 \\le x \\le 12$",
       "fb": "\"Less than $12$\" does not include $12$.",
       "ok": false,
       "y": "Included both ends."
      },
      {
       "t": "$5 \\le x < 12$",
       "fb": "$5$ is allowed and $12$ is not.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Decide for each end whether the boundary value is allowed."
      },
      {
       "w": "At least $5$: $x \\ge 5$. Less than $12$: $x < 12$.",
       "r": "Translate each phrase.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         ""
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "f": "[[nl 0 15 1 | [5,12) ]]",
       "c": "Closed at 5, open at 12."
      },
      {
       "k": "$x = 5$ fits the words and $x = 12$ does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p14-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which inequality does the number line show?\n\n[[nl -5 5 1 | (-2,3] ]]",
     "opts": [
      {
       "t": "$-2 \\le x < 3$",
       "fb": "The open circle is at $-2$.",
       "ok": false,
       "y": "Swapped open and closed circles."
      },
      {
       "t": "$-2 < x \\le 3$",
       "fb": "Open at $-2$ and closed at $3$.",
       "ok": true
      },
      {
       "t": "$x < -2$ or $x \\ge 3$",
       "fb": "The shading is between the circles.",
       "ok": false,
       "y": "Described the unshaded parts."
      },
      {
       "t": "$-2 < x < 3$",
       "fb": "The circle at $3$ is closed.",
       "ok": false,
       "y": "Treated both circles as open."
      }
     ],
     "sol": [
      {
       "p": "Read the two ends and the circle at each one, then the shading."
      },
      {
       "w": "Open circle at $-2$, closed circle at $3$, shading between.",
       "r": "Read the picture.",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         ""
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "$x = 0$ is shaded and satisfies $-2 < x \\le 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p14-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Words to symbols",
     "stem": "Write each statement as an inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$x$ is no more than $8$.",
       "sol": [
        {
         "p": "\"No more than\" allows the value itself."
        },
        {
         "w": "$x \\le 8$",
         "r": "Translate the phrase.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           ""
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "$8$ is no more than $8$."
        }
       ],
       "ans": "$x \\le 8$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$x$ is positive and at most $20$.",
       "sol": [
        {
         "p": "There are two conditions, and only one of them includes its end."
        },
        {
         "w": "$0 < x \\le 20$",
         "r": "Combine the two conditions.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           ""
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "$0$ is not positive, and $20$ is allowed."
        }
       ],
       "ans": "$0 < x \\le 20$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$x$ is less than $-1$ or greater than $4$.",
       "sol": [
        {
         "p": "The two parts do not overlap, so they cannot be joined in one chain."
        },
        {
         "w": "$x < -1$ or $x > 4$",
         "r": "Write two inequalities joined by \"or\".",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           ""
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[nl -5 7 1 | (-oo,-1) U (4,oo)]]",
         "c": "Two separate rays."
        },
        {
         "k": "No number is both below $-1$ and above $4$."
        }
       ],
       "ans": "$x < -1$ or $x > 4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p14-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "A rounded mass",
     "stem": "A mass $m$ is $6.4$ kg, correct to $1$ decimal place.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the possible values of $m$ as an inequality.",
       "sol": [
        {
         "p": "Go half a step of $0.1$ to each side of $6.4$."
        },
        {
         "w": "$6.4 - 0.05 = 6.35$ and $6.4 + 0.05 = 6.45$",
         "r": "Find the two boundaries.",
         "m": "M1"
        },
        {
         "f": "[[nl 6.3 6.5 0.05 | [6.35,6.45)]]",
         "c": "Every mass in this interval rounds to $6.4$."
        },
        {
         "w": "$6.35 \\le m < 6.45$",
         "r": "Include the lower boundary only.",
         "m": "A1",
         "rules": [
          [
           "Bounds of a rounded value",
           "if $x$ rounds to $r$ in steps of $u$, then $r - \\dfrac{u}{2} \\le x < r + \\dfrac{u}{2}$",
           "$r = 6.4$, $u = 0.1$"
          ]
         ],
         "y": "Every value nearer to $r$ than to the next step rounds to $r$, and a halfway value rounds up."
        },
        {
         "k": "$6.42$ lies in the interval and rounds to $6.4$."
        }
       ],
       "ans": "$6.35 \\le m < 6.45$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Explain why one end uses $\\le$ and the other uses $<$.",
       "sol": [
        {
         "p": "Round each boundary itself and see where it goes."
        },
        {
         "w": "$6.35$ rounds up to $6.4$, so it is included. $6.45$ rounds up to $6.5$, so it is not.",
         "r": "Test both boundaries.",
         "m": "R1",
         "rules": [
          [
           "Decimal places",
           "keep that many digits after the point, and round up when the next digit is $5$ or more",
           "one place"
          ]
         ],
         "y": "A next digit of $5$ or more means the number is at least halfway to the next value."
        },
        {
         "k": "$6.449$ still rounds to $6.4$."
        }
       ],
       "ans": "Only $6.35$ rounds to $6.4$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 15,
   "title": "Interval notation",
   "skills": "15",
   "topic": "Inequality and interval notation",
   "uses": [
    14
   ],
   "goal": "Change between inequalities, number lines and interval notation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Write $-3 < x \\le 7$ in interval notation.",
     "opts": [
      {
       "t": "$[-3, 7)$",
       "fb": "The brackets are the wrong way round.",
       "ok": false,
       "y": "Swapped the two brackets."
      },
      {
       "t": "$(-3, 7)$",
       "fb": "$7$ is included.",
       "ok": false,
       "y": "Used round brackets for both."
      },
      {
       "t": "$(-3, 7]$",
       "fb": "Round at the excluded end, square at the included end.",
       "ok": true
      },
      {
       "t": "$[-3, 7]$",
       "fb": "$-3$ is not included.",
       "ok": false,
       "y": "Used square brackets for both."
      }
     ],
     "sol": [
      {
       "p": "Choose each bracket from the inequality sign next to that number."
      },
      {
       "w": "$-3$ is excluded and $7$ is included, so $(-3, 7]$.",
       "r": "Match each end to its bracket.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl -5 9 1 | (-3,7] ]]",
       "c": "The same interval on a number line."
      },
      {
       "k": "$7$ belongs to the interval and $-3$ does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Write $x \\ge 4$ in interval notation.",
     "opts": [
      {
       "t": "$(4, \\infty)$",
       "fb": "$4$ is included.",
       "ok": false,
       "y": "Used a round bracket for $\\ge$."
      },
      {
       "t": "$[4, \\infty)$",
       "fb": "Infinity always takes a round bracket.",
       "ok": true
      },
      {
       "t": "$[4, \\infty]$",
       "fb": "Infinity cannot be included.",
       "ok": false,
       "y": "Closed the infinite end."
      },
      {
       "t": "$(-\\infty, 4]$",
       "fb": "That is $x \\le 4$.",
       "ok": false,
       "y": "Read the direction backwards."
      }
     ],
     "sol": [
      {
       "p": "The set starts at $4$ and has no upper end."
      },
      {
       "f": "[[nl -1 9 1 | [4,oo)]]",
       "c": "The end at $4$ is included, and there is no right end."
      },
      {
       "w": "$[4, \\infty)$",
       "r": "Include $4$ and leave infinity open.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "$5$ is in the set and $3$ is not."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p15-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Both directions",
     "stem": "Change each to the other notation. A reversed square bracket, as in $]2, 5]$, is another way to show an excluded end.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write $(-\\infty, 2.5)$ as an inequality.",
       "sol": [
        {
         "p": "There is no lower end, so only one inequality is needed."
        },
        {
         "f": "[[nl -2 6 1 | (-oo,2.5)]]",
         "c": "The open circle shows that $2.5$ is left out."
        },
        {
         "w": "$x < 2.5$",
         "r": "Read the upper end, which is excluded.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "$2.4$ fits and $2.5$ does not."
        }
       ],
       "ans": "$x < 2.5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $-1 \\le x < 6$ in interval notation.",
       "sol": [
        {
         "p": "One end is included and the other is not."
        },
        {
         "f": "[[nl -3 8 1 | [-1,6)]]",
         "c": "Closed circle: included. Open circle: left out."
        },
        {
         "w": "$[-1, 6)$",
         "r": "Square at $-1$, round at $6$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "The smaller number is written first."
        }
       ],
       "ans": "$[-1, 6)$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Write $]2, 5]$ as an inequality.",
       "sol": [
        {
         "p": "The bracket at $2$ faces outward, which excludes $2$."
        },
        {
         "f": "[[nl 0 7 1 | (2,5] ]]",
         "c": "The reversed bracket at $2$ is an open circle."
        },
        {
         "w": "$2 < x \\le 5$",
         "r": "Exclude $2$ and include $5$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "$]2, 5]$ means the same as $(2, 5]$."
        }
       ],
       "ans": "$2 < x \\le 5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p15-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the errors",
     "stem": "Each interval is written incorrectly. Correct it and explain.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(5, 2]$, meant to show $2 < x \\le 5$.",
       "sol": [
        {
         "p": "Compare the order of the numbers and the bracket beside each."
        },
        {
         "f": "[[nl 0 7 1 | (2,5] ]]",
         "c": "Read the ends from left to right."
        },
        {
         "w": "$(2, 5]$",
         "r": "Write the smaller number first, keeping each bracket with its own end.",
         "m": "A1"
        },
        {
         "w": "The left number must be the lower end. $2$ is excluded and $5$ is included.",
         "r": "Explain the correction.",
         "m": "R1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "$3$ lies between $2$ and $5$."
        }
       ],
       "ans": "$(2, 5]$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$[3, \\infty]$, meant to show $x \\ge 3$.",
       "sol": [
        {
         "p": "Check the bracket at the infinite end."
        },
        {
         "w": "$[3, \\infty)$",
         "r": "Open the infinite end.",
         "m": "A1"
        },
        {
         "w": "$\\infty$ is not a number, so it cannot be included.",
         "r": "Explain the correction.",
         "m": "R1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "Every number from $3$ upward is still in the set."
        }
       ],
       "ans": "$[3, \\infty)$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 16,
   "title": "Union and intersection",
   "skills": "16",
   "topic": "Inequality and interval notation",
   "uses": [
    15
   ],
   "goal": "Combine intervals with union and intersection.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p16-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Write \"$x < -2$ or $x \\ge 5$\" in interval notation.",
     "opts": [
      {
       "t": "$(-\\infty, -2) \\cap [5, \\infty)$",
       "fb": "No number is in both rays.",
       "ok": false,
       "y": "Read \"or\" as an intersection."
      },
      {
       "t": "$(-\\infty, -2) \\cup [5, \\infty)$",
       "fb": "\"Or\" joins the two rays with a union.",
       "ok": true
      },
      {
       "t": "$(-2, 5]$",
       "fb": "That is the gap between them.",
       "ok": false,
       "y": "Described the values left out."
      },
      {
       "t": "$[5, -2)$",
       "fb": "An interval runs from the smaller number to the larger.",
       "ok": false,
       "y": "Joined the ends into one interval."
      }
     ],
     "sol": [
      {
       "p": "Each inequality is a ray, and \"or\" keeps both."
      },
      {
       "w": "$(-\\infty, -2) \\cup [5, \\infty)$",
       "r": "Write each ray and join them.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         ""
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "f": "[[nl -6 9 1 | (-oo,-2) U [5,oo)]]",
       "c": "Both rays are kept."
      },
      {
       "k": "$-3$ and $6$ are included, and $0$ is not."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p16-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Find $[-1, 6] \\cap (2, 9)$.",
     "opts": [
      {
       "t": "$[-1, 9)$",
       "fb": "That is the union.",
       "ok": false,
       "y": "Took the union."
      },
      {
       "t": "$(2, 9)$",
       "fb": "Numbers above $6$ are not in the first interval.",
       "ok": false,
       "y": "Kept the second interval."
      },
      {
       "t": "$(2, 6]$",
       "fb": "This is where the two intervals overlap.",
       "ok": true
      },
      {
       "t": "$[2, 6]$",
       "fb": "$2$ is not in the second interval.",
       "ok": false,
       "y": "Included an end that one interval leaves out."
      }
     ],
     "sol": [
      {
       "p": "An intersection keeps only the numbers that are in both."
      },
      {
       "f": "[[nl -3 11 1 | A: [-1,6] | B: (2,9)]]",
       "c": "Draw both intervals."
      },
      {
       "w": "$(2, 6]$",
       "r": "Keep the overlap, checking each end.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         ""
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "k": "$2$ is missing from $(2, 9)$, and $6$ is in both."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p16-f1",
     "type": "frq",
     "level": "On-level",
     "title": "Left out values",
     "stem": "Write each set in interval notation.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "All real numbers except $3$.",
       "sol": [
        {
         "p": "Removing one number splits the line into two rays."
        },
        {
         "f": "[[nl -2 8 1 | (-oo,3) U (3,oo)]]",
         "c": "One number is missing, so there are two pieces."
        },
        {
         "w": "$(-\\infty, 3) \\cup (3, \\infty)$",
         "r": "Join the parts on each side of $3$.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           ""
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "$3$ is in neither part."
        }
       ],
       "ans": "$(-\\infty, 3) \\cup (3, \\infty)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The domain of $f(x) = \\dfrac{1}{(x - 1)(x + 4)}$.",
       "sol": [
        {
         "p": "A fraction is undefined where its denominator is zero."
        },
        {
         "w": "$x \\ne 1$ and $x \\ne -4$",
         "r": "Set each factor of the denominator not equal to $0$.",
         "m": "M1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "f": "[[nl -7 4 1 | (-oo,-4) U (-4,1) U (1,oo)]]",
         "c": "Two numbers are missing, so there are three pieces."
        },
        {
         "w": "$(-\\infty, -4) \\cup (-4, 1) \\cup (1, \\infty)$",
         "r": "Cut the line at both values.",
         "m": "A1"
        },
        {
         "k": "$f(0) = -\\dfrac14$ exists, but $f(1)$ does not."
        }
       ],
       "ans": "$(-\\infty, -4) \\cup (-4, 1) \\cup (1, \\infty)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p16-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Two sets",
     "stem": "Let $A = (-4, 3]$ and $B = [0, 8)$.\n\n[[nl -6 10 1 | A: (-4,3] | B: [0,8)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $A \\cap B$.",
       "sol": [
        {
         "p": "Keep the numbers that are in both sets."
        },
        {
         "f": "[[nl -6 10 1 | A: (-4,3] | B: [0,8) | both: [0,3] ]]",
         "c": "The last line shows where the two sets overlap."
        },
        {
         "w": "$[0, 3]$",
         "r": "Take the overlap.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           ""
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "$0$ and $3$ are each in both sets."
        }
       ],
       "ans": "$[0, 3]$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $A \\cup B$.",
       "sol": [
        {
         "p": "Keep every number that is in at least one set."
        },
        {
         "f": "[[nl -6 10 1 | A: (-4,3] | B: [0,8) | either: (-4,8)]]",
         "c": "The last line shows everything that is in at least one set."
        },
        {
         "w": "$(-4, 8)$",
         "r": "Join from the lowest end to the highest, since the sets overlap.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           ""
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "Neither $-4$ nor $8$ is in either set."
        }
       ],
       "ans": "$(-4, 8)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the values that are in $A$ but not in $B$.",
       "sol": [
        {
         "p": "Remove from $A$ the part that $B$ also covers."
        },
        {
         "w": "$B$ begins at $0$ and includes $0$.",
         "r": "Find where the removal starts.",
         "m": "M1"
        },
        {
         "f": "[[nl -6 10 1 | A: (-4,3] | B: [0,8) | only A: (-4,0)]]",
         "c": "The last line shows the part of $A$ that is outside $B$."
        },
        {
         "w": "$(-4, 0)$",
         "r": "Keep what is left of $A$, excluding $0$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "$-1$ is in $A$ only, and $0$ is in both."
        }
       ],
       "ans": "$(-4, 0)$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 17,
   "title": "Domain and range",
   "skills": "17",
   "topic": "Inequality and interval notation",
   "uses": [
    15,
    16
   ],
   "goal": "State the domain and range of a function in either notation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p17-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the domain of the function shown?\n\n[[plot -5 6 -1 8 | fn 1+5((x+3)/7)^2 ; -3 4 | seg -3,1 -3,1 c | open 4,6 | dots -3,1]]",
     "opts": [
      {
       "t": "$[-3, 4)$",
       "fb": "The left end is included and the right end is not.",
       "ok": true
      },
      {
       "t": "$[1, 6)$",
       "fb": "These are the $y$ values.",
       "ok": false,
       "y": "Gave the range."
      },
      {
       "t": "$[-3, 4]$",
       "fb": "The point at $x = 4$ is open.",
       "ok": false,
       "y": "Ignored the open circle."
      },
      {
       "t": "$(-3, 4]$",
       "fb": "The closed point is on the left.",
       "ok": false,
       "y": "Swapped the two ends."
      }
     ],
     "sol": [
      {
       "p": "The domain is read along the horizontal axis."
      },
      {
       "w": "The graph runs from $x = -3$, included, to $x = 4$, excluded.",
       "r": "Read the ends from left to right.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         ""
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "$x = 0$ has a point on the graph, and $x = 4$ does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p17-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the range of $f(x) = (x - 2)^2 - 5$?",
     "opts": [
      {
       "t": "$(-\\infty, -5]$",
       "fb": "The parabola opens upward.",
       "ok": false,
       "y": "Turned the parabola upside down."
      },
      {
       "t": "$(-5, \\infty)$",
       "fb": "$-5$ is reached at $x = 2$.",
       "ok": false,
       "y": "Left out the vertex."
      },
      {
       "t": "$[-5, \\infty)$",
       "fb": "The lowest value is $-5$, and it is reached.",
       "ok": true
      },
      {
       "t": "$[2, \\infty)$",
       "fb": "$2$ is the input at the vertex.",
       "ok": false,
       "y": "Used the $x$ value of the vertex."
      }
     ],
     "sol": [
      {
       "p": "The square is never negative, so it sets the lowest value."
      },
      {
       "f": "[[plot -2 6 -7 6 | fn (x-2)^2-5 | pt 2,-5 s (2, −5)]]",
       "c": "The range is read up and down. The lowest height is at the vertex."
      },
      {
       "w": "$(x - 2)^2 \\ge 0$, so $f(x) \\ge -5$.",
       "r": "Find the least value.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "vertex $(2, -5)$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "The graph has its lowest point $(2, -5)$, and $f(0) = -1$ is higher."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p17-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A root function",
     "stem": "Let $f(x) = \\sqrt{2x - 7} + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain in interval notation.",
       "sol": [
        {
         "p": "The number under a square root cannot be negative."
        },
        {
         "w": "$2x - 7 \\ge 0$",
         "r": "Set the radicand at least $0$.",
         "m": "M1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           ""
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "w": "$[3.5, \\infty)$",
         "r": "Solve and write the interval.",
         "m": "A1"
        },
        {
         "k": "$f(3.5) = 1$, and $f(3)$ is not real."
        }
       ],
       "ans": "$[3.5, \\infty)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the range in interval notation.",
       "sol": [
        {
         "p": "A square root starts at $0$ and grows."
        },
        {
         "f": "[[plot -1 13 -1 6 | fn sqrt(2*x-7)+1 ; 3.5 13 | pt 3.5,1 w (3.5, 1)]]",
         "c": "The graph starts at its lowest point."
        },
        {
         "w": "$[1, \\infty)$",
         "r": "Add $1$ to the values $0$ and upward.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The lowest value, $1$, happens at $x = 3.5$."
        }
       ],
       "ans": "$[1, \\infty)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p17-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "A restricted domain",
     "stem": "Let $f(x) = x^2 - 6x + 4$ for $1 \\le x < 7$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the range of $f$.",
       "sol": [
        {
         "p": "The vertex may lie inside the domain, so check it as well as both ends."
        },
        {
         "w": "$x = -\\dfrac{-6}{2(1)} = 3$, and $f(3) = -5$",
         "r": "Find the vertex and check that it is in the domain.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$, $b = -6$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "f": "[[plot -1 8 -7 13 | fn x^2-6x+4 ; 1 7 | pt 3,-5 s (3, -5) | dots 1,-1 | open 7,11 | step 1 2]]",
         "c": "The graph on its domain. The lowest point is inside, and the right end is open."
        },
        {
         "w": "$f(1) = -1$ and $f(x)$ approaches $11$ as $x$ approaches $7$",
         "r": "Evaluate at both ends.",
         "m": "A1"
        },
        {
         "w": "$[-5, 11)$",
         "r": "Include the minimum and exclude $11$.",
         "m": "A1"
        },
        {
         "k": "$f(6) = 4$ lies inside the range."
        }
       ],
       "ans": "$[-5, 11)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "A student uses $f(1)$ and $f(7)$ and writes $[-1, 11)$. Explain the mistake.",
       "sol": [
        {
         "p": "Ask whether the lowest point is at an end."
        },
        {
         "w": "The lowest point is the vertex $(3, -5)$, which is inside the domain and not at an end.",
         "r": "Point to the vertex.",
         "m": "R1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "$f(3) = -5$ is below $-1$."
        }
       ],
       "ans": "The vertex gives the lowest value"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 18,
   "title": "Intervals from a graph",
   "skills": "18",
   "topic": "Inequality and interval notation",
   "uses": [
    15,
    16
   ],
   "goal": "Read from a graph where a function is negative or increasing, and solve inequalities.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "z0-p18-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The parabola shown has zeros at $x = -1$ and $x = 4$. Where is $f(x) < 0$?\n\n[[plot -4 7 -7 6 | fn (x+1)(x-4) | step 1 2]]",
     "opts": [
      {
       "t": "$[-1, 4]$",
       "fb": "At the zeros $f(x)$ equals $0$.",
       "ok": false,
       "y": "Included the zeros in a strict inequality."
      },
      {
       "t": "$(-1, 4)$",
       "fb": "The graph is below the axis between the zeros.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The zeros are $-1$ and $4$.",
       "ok": false,
       "y": "Swapped the signs of the zeros."
      },
      {
       "t": "$(-\\infty, -1) \\cup (4, \\infty)$",
       "fb": "There the graph is above the axis.",
       "ok": false,
       "y": "Described where $f$ is positive."
      }
     ],
     "sol": [
      {
       "p": "Negative means below the $x$-axis."
      },
      {
       "f": "[[plot -4 7 -7 6 | fd (x+1)*(x-4) | fn (x+1)*(x-4) ; -1 4 | open -1,0 4,0 | step 1 2]]",
       "c": "The solid part is below the $x$-axis."
      },
      {
       "w": "The graph is below the axis for $-1 < x < 4$.",
       "r": "Read the part under the axis.",
       "rules": [
        [
         "Sign from a graph",
         "$f(x) > 0$ where the graph is above the $x$-axis, and $f(x) < 0$ where it is below",
         ""
        ]
       ],
       "y": "The height of a point is the value of $f$ there."
      },
      {
       "k": "The graph at $x = 0$ is below the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p18-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A cubic graph has a local maximum at $(-2, 5)$ and a local minimum at $(3, -4)$. Where is it increasing?\n\n[[plot -6 7 -7 8 | fn -4+54(x^3/3-x^2/2-6x+13.5)/125 | @ -2,5 3,-4 | step 2 2]]",
     "opts": [
      {
       "t": "$(-\\infty, 5)$ and $(-4, \\infty)$",
       "fb": "Intervals are given by $x$ values.",
       "ok": false,
       "y": "Used the $y$ values."
      },
      {
       "t": "$(-2, 3)$",
       "fb": "The graph falls there.",
       "ok": false,
       "y": "Chose the decreasing part."
      },
      {
       "t": "$(-\\infty, -2)$ and $(3, \\infty)$",
       "fb": "The graph rises before the maximum and after the minimum.",
       "ok": true
      },
      {
       "t": "$(-4, 5)$",
       "fb": "These are $y$ values.",
       "ok": false,
       "y": "Read along the vertical axis."
      }
     ],
     "sol": [
      {
       "p": "Read from left to right and give the $x$ values where the graph rises."
      },
      {
       "f": "[[plot -6 7 -7 8 | fd -4+54*(x^3/3-x^2/2-6*x+13.5)/125 | fn -4+54*(x^3/3-x^2/2-6*x+13.5)/125 ; -6 -2 | fn -4+54*(x^3/3-x^2/2-6*x+13.5)/125 ; 3 7 | pt -2,5 n (−2, 5) | pt 3,-4 s (3, −4) | step 2 2]]",
       "c": "The solid parts go up from left to right."
      },
      {
       "w": "It rises up to $x = -2$, falls to $x = 3$, then rises.",
       "r": "Follow the curve.",
       "rules": [
        [
         "Increasing and decreasing",
         "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
         ""
        ]
       ],
       "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
      },
      {
       "k": "At $x = 5$ the graph is climbing."
      }
     ],
     "marks": 1
    },
    {
     "id": "z0-p18-f1",
     "type": "frq",
     "level": "On-level",
     "title": "A quadratic inequality",
     "stem": "Use a graph to solve $x^2 - 3x - 5 \\ge 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Give the answer as an inequality, with end values correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Find the zeros, then keep the parts of the graph on or above the axis."
        },
        {
         "w": "$x = -1.193$ and $x = 4.193$",
         "r": "Find the zeros with G-Solv, ROOT.",
         "m": "M1"
        },
        {
         "f": "[[plot -4 7 -9 8 | fn x^2-3x-5 | step 1 2]]",
         "c": "The graph is above the axis outside the zeros."
        },
        {
         "w": "$x \\le -1.193$ or $x \\ge 4.193$",
         "r": "Keep the outside parts, including the zeros.",
         "m": "A1",
         "rules": [
          [
           "Sign from a graph",
           "$f(x) > 0$ where the graph is above the $x$-axis, and $f(x) < 0$ where it is below",
           ""
          ]
         ],
         "y": "The height of a point is the value of $f$ there."
        },
        {
         "n": "In Desmos, graph the function and tap the two points on the $x$-axis."
        },
        {
         "k": "$x = 0$ gives $-5$, so the middle is not included."
        }
       ],
       "ans": "$x \\le -1.193$ or $x \\ge 4.193$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the answer in interval notation.",
       "sol": [
        {
         "p": "Two rays need a union."
        },
        {
         "w": "$(-\\infty, -1.193] \\cup [4.193, \\infty)$",
         "r": "Include both zeros with square brackets.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           ""
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "Infinity has round brackets."
        }
       ],
       "ans": "$(-\\infty, -1.193] \\cup [4.193, \\infty)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "z0-p18-f2",
     "type": "frq",
     "level": "Advanced",
     "title": "Below the line",
     "stem": "Consider $e^{0.3x} < 2x + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Sketch $y = e^{0.3x}$ and $y = 2x + 1$ on one set of axes.",
       "sol": [
        {
         "p": "Choose a window wide enough to show both places where the graphs meet."
        },
        {
         "w": "[[plot -2 12 -3 30 | fn e^(0.3x) | line 2,1 | step 2 5]]",
         "r": "Draw the line through its intercept and the exponential through (0, 1).",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           ""
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "w": "The graphs meet at $(0, 1)$ and again near $x = 10$.",
         "r": "Mark both meeting points.",
         "m": "A1"
        },
        {
         "k": "Both graphs pass through $(0, 1)$."
        }
       ],
       "ans": "A rising curve and a line meeting at $x = 0$ and near $x = 10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve the inequality, giving end values correct to $3$ decimal places.",
       "sol": [
        {
         "p": "Find the meeting points, then take the inputs where the curve is under the line."
        },
        {
         "w": "$x = 0$ and $x = 10.216$",
         "r": "Use G-Solv, ISCT.",
         "m": "M1"
        },
        {
         "w": "$0 < x < 10.216$",
         "r": "Keep the interval where the curve is below.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "n": "In Desmos, graph both sides and tap the two points where they meet."
        },
        {
         "k": "At $x = 5$, $e^{1.5} = 4.48$ is less than $11$."
        }
       ],
       "ans": "$0 < x < 10.216$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Explain why the end values are not included.",
       "sol": [
        {
         "p": "Think about what is true at an end value."
        },
        {
         "w": "At each end the two sides are equal, and $<$ does not allow equality.",
         "r": "State the reason.",
         "m": "R1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           ""
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "The left end shows it: $e^0$ and $2(0) + 1$ are both $1$."
        }
       ],
       "ans": "The two sides are equal there"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": []
};
