window.UNITS=window.UNITS||{};
window.UNITS.u1={
 "id": "u1",
 "no": 1,
 "title": "Solving Equations and Inequalities",
 "pages": [
  {
   "n": 1,
   "title": "Order of operations and fractions",
   "skills": "1.01, 1.02",
   "topic": "Arithmetic review",
   "uses": [],
   "goal": "Work out long calculations in the right order, and add, subtract, multiply and divide fractions.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "Everyone who reads $8 - 2 \\times 3^2$ has to get the same answer. The order of operations is the agreement that makes this happen.\n\n- **Grouping first:** brackets, and anything above or below a fraction bar or under a root.\n- **Then exponents and roots.**\n- **Then multiply and divide**, from left to right.\n- **Then add and subtract**, from left to right.\n\nMultiplying does not come before dividing. They rank equally, so you do whichever comes first from the left. The same is true of adding and subtracting."
    },
    {
     "k": "ex",
     "h": "A long calculation",
     "t": "Evaluate $20 - 2(7 - 4)^2 \\div 6 \\times 5$.",
     "sol": [
      {
       "p": "Several operations share one line, so rank them before touching any numbers: bracket first, then the square, then $\\times$ and $\\div$ as they appear."
      },
      {
       "w": "$20 - 2(3)^2 \\div 6 \\times 5$",
       "r": "Work out the bracket.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "brackets first: $7 - 4 = 3$"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$20 - 2 \\times 9 \\div 6 \\times 5$",
       "r": "Square the $3$. The exponent does not reach the $2$ in front.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "powers come before multiplying"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$20 - 18 \\div 6 \\times 5$",
       "r": "Start the multiplying and dividing at the left.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "$2 \\times 9$ is further left than $\\div\\, 6$"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$20 - 3 \\times 5 = 20 - 15$",
       "r": "Divide, then multiply.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "$\\div$ and $\\times$ rank equally, so $18 \\div 6$ comes first"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$20 - 15 = 5$",
       "r": "Subtract last.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "subtracting waits for all multiplying and dividing"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Treat it as $20$ minus one long term: $2 \\times 9 \\times 5 = 90$ and $90 \\div 6 = 15$, which leaves $5$."
      }
     ],
     "ans": "$5$"
    },
    {
     "k": "text",
     "h": "Fractions",
     "t": "To add or subtract, both fractions must be cut into equal-sized pieces, so you need a **common denominator**. To multiply, you don't: multiply the tops and multiply the bottoms. To divide, multiply by the **reciprocal** of the second fraction.\n\n[[geo -0.4 6.4 -0.75 1.65 | part 0,0 3,0 3,1 0,1 | poly 3,0 5,0 5,1 3,1 | plain 5,0 6,0 6,1 5,1 | seg 1,0 1,1 | seg 2,0 2,1 | seg 4,0 4,1 | name 1.5,1.3 1/2 = 3/6 | name 4,1.3 1/3 = 2/6 | name 3,-0.4 1/2 + 1/3 = 5/6]]\n\nHalves and thirds are different sizes, but both can be cut into sixths. Then you can count the pieces: $3 + 2 = 5$ sixths.\n\n$$\\frac{a}{b}+\\frac{c}{d}=\\frac{ad+bc}{bd}\\qquad \\frac{a}{b}\\times\\frac{c}{d}=\\frac{ac}{bd}\\qquad \\frac{a}{b}\\div\\frac{c}{d}=\\frac{a}{b}\\times\\frac{d}{c}$$"
    },
    {
     "k": "ex",
     "h": "Fractions in the right order",
     "t": "Evaluate $\\dfrac{3}{4} - \\dfrac{5}{6} \\div \\dfrac{10}{3}$. Give a simplified fraction.",
     "sol": [
      {
       "p": "A subtraction and a division sit side by side. The division binds more tightly, so the second and third fractions form one block that comes first."
      },
      {
       "w": "$\\dfrac{3}{4} - \\dfrac{5}{6} \\times \\dfrac{3}{10}$",
       "r": "Turn the division into a multiplication by flipping the divisor.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac{c}{d} = \\dfrac{10}{3}$, so multiply by $\\dfrac{3}{10}$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$\\dfrac{3}{4} - \\dfrac{15}{60} = \\dfrac{3}{4} - \\dfrac{1}{4}$",
       "r": "Multiply across, then reduce $\\dfrac{15}{60}$ by $15$.",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac{5 \\times 3}{6 \\times 10} = \\dfrac{15}{60}$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "w": "$\\dfrac{3 - 1}{4} = \\dfrac{2}{4}$",
       "r": "The bottoms match now, so subtract the tops.",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$a = 3$, $b = 1$, $c = 4$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$\\dfrac{2}{4} = \\dfrac{1}{2}$",
       "r": "Divide the top and bottom by $2$.",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$\\dfrac{2}{4} = \\dfrac{1 \\times 2}{2 \\times 2}$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "Add back what was taken away: $\\dfrac12 + \\dfrac14 = \\dfrac34$. Also $\\dfrac14 \\times \\dfrac{10}{3} = \\dfrac56$."
      }
     ],
     "ans": "$\\dfrac{1}{2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: a negative sign and a square",
     "t": "$-3^2$ and $(-3)^2$ are different. In $-3^2$ the exponent belongs only to the 3, so the value is $-9$. In $(-3)^2$ the whole of $-3$ is squared, so the value is $9$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p1-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which step comes first when you evaluate $12 + 4\\,(9 - 5)^2 \\div 8$?",
     "opts": [
      {
       "t": "Add $12$ and $4$",
       "fb": "Reading from left to right only applies to operations of equal rank. Adding is one of the last steps.",
       "ok": false,
       "y": "Worked straight from left to right without ranking the operations."
      },
      {
       "t": "Subtract $5$ from $9$",
       "fb": "Grouping comes first, so the bracket is worked out before anything else.",
       "ok": true
      },
      {
       "t": "Divide by $8$",
       "fb": "Dividing comes after grouping and exponents.",
       "ok": false,
       "y": "Started with a division that has to wait for the bracket and the square."
      },
      {
       "t": "Square the $5$",
       "fb": "The exponent belongs to the whole bracket, so you need the value of the bracket before you can square it.",
       "ok": false,
       "y": "Gave the exponent to the $5$ alone, although it sits outside the whole bracket."
      }
     ],
     "sol": [
      {
       "p": "Look for the most tightly grouped part of the expression. It needs a value before anything outside can use it."
      },
      {
       "w": "$12 + 4(4)^2 \\div 8$",
       "r": "Work inside the brackets: $9 - 5 = 4$.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "brackets come first"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$12 + 4 \\times 16 \\div 8$",
       "r": "Apply the exponent to the value of the bracket.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "powers come next: $4^2 = 16$"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$12 + 64 \\div 8 = 12 + 8$",
       "r": "Multiply, then divide, reading left to right.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "$\\times$ and $\\div$ before $+$"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$12 + 8 = 20$",
       "r": "Add at the end."
      },
      {
       "k": "Another order gives another value: adding first would make $16 \\times 16 \\div 8 = 32$. So the first step really decides the answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the value of $-5^2$?",
     "opts": [
      {
       "t": "$25$",
       "fb": "This is $(-5)^2$. Without brackets, the negative sign is not squared.",
       "ok": false,
       "y": "Squared the negative sign too, as if there were brackets around $-5$."
      },
      {
       "t": "$-10$",
       "fb": "Squaring means $5 \\times 5$, not $5 \\times 2$.",
       "ok": false,
       "y": "Multiplied the base by the exponent instead of using the base as a factor twice."
      },
      {
       "t": "$-25$",
       "fb": "The exponent belongs only to the 5. Square first, then make it negative.",
       "ok": true
      },
      {
       "t": "$10$",
       "fb": "Squaring means $5 \\times 5$, not $5 \\times 2$. Check the sign as well.",
       "ok": false,
       "y": "Doubled instead of squaring, and then lost the negative sign as well."
      }
     ],
     "sol": [
      {
       "p": "No brackets surround $-5$. Ask what the exponent is attached to before multiplying anything."
      },
      {
       "w": "$-5^2 = -(5^2)$",
       "r": "Attach the exponent to the $5$ only.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "the power is worked out before the negative sign is applied"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$-(5 \\times 5) = -25$",
       "r": "Square, then make the result negative."
      },
      {
       "w": "$(-5)^2 = (-5) \\times (-5) = 25$",
       "r": "Compare: brackets would put the whole of $-5$ under the square."
      },
      {
       "k": "Read $-5^2$ as $0 - 5^2$. That is $0 - 25 = -25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which calculation needs a common denominator before you can start combining the tops?",
     "opts": [
      {
       "t": "$\\frac{2}{3} + \\frac{1}{5}$",
       "fb": "Thirds and fifths are different-sized pieces, so they have to be rewritten before they are added.",
       "ok": true
      },
      {
       "t": "$\\frac{2}{3} \\times \\frac{1}{5}$",
       "fb": "To multiply, go straight to top times top and bottom times bottom.",
       "ok": false,
       "y": "Carried the rule for adding over to a product, which works straight across."
      },
      {
       "t": "$\\frac{2}{3} + \\frac{1}{3}$",
       "fb": "These are both thirds already, so the tops can be added right away.",
       "ok": false,
       "y": "Saw an addition without noticing that the two bottoms already match."
      },
      {
       "t": "$\\frac{2}{3} \\div \\frac{1}{5}$",
       "fb": "To divide, multiply by the reciprocal. No common denominator is needed.",
       "ok": false,
       "y": "Thought dividing needs matching bottoms, but flipping and multiplying needs none."
      }
     ],
     "sol": [
      {
       "p": "Only adding and subtracting count pieces, and counting needs pieces of one size. So check both the operation and the denominators."
      },
      {
       "f": "[[geo auto 270 170 | part 0,3.4 2,3.4 2,4.4 0,4.4 | part 2,3.4 4,3.4 4,4.4 2,4.4 | plain 4,3.4 6,3.4 6,4.4 4,4.4 | part 0,1.7 1.2,1.7 1.2,2.7 0,2.7 | plain 1.2,1.7 2.4,1.7 2.4,2.7 1.2,2.7 | plain 2.4,1.7 3.6,1.7 3.6,2.7 2.4,2.7 | plain 3.6,1.7 4.8,1.7 4.8,2.7 3.6,2.7 | plain 4.8,1.7 6,1.7 6,2.7 4.8,2.7 | part 0,0 0.4,0 0.4,1 0,1 | part 0.4,0 0.8,0 0.8,1 0.4,1 | part 0.8,0 1.2,0 1.2,1 0.8,1 | part 1.2,0 1.6,0 1.6,1 1.2,1 | part 1.6,0 2,0 2,1 1.6,1 | part 2,0 2.4,0 2.4,1 2,1 | part 2.4,0 2.8,0 2.8,1 2.4,1 | part 2.8,0 3.2,0 3.2,1 2.8,1 | part 3.2,0 3.6,0 3.6,1 3.2,1 | part 3.6,0 4,0 4,1 3.6,1 | part 4,0 4.4,0 4.4,1 4,1 | part 4.4,0 4.8,0 4.8,1 4.4,1 | part 4.8,0 5.2,0 5.2,1 4.8,1 | plain 5.2,0 5.6,0 5.6,1 5.2,1 | plain 5.6,0 6,0 6,1 5.6,1 | tag 0,3.9 w 2/3 | tag 0,2.2 w 1/5 | tag 0,0.5 w 13/15]]",
       "c": "Thirds and fifths are different sizes. In fifteenths, the two shaded parts can be added."
      },
      {
       "w": "$\\dfrac{2}{3} + \\dfrac{1}{5} = \\dfrac{2 \\times 5}{15} + \\dfrac{1 \\times 3}{15}$",
       "r": "Rewrite both fractions in fifteenths.",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$k = 5$ for $\\dfrac23$ and $k = 3$ for $\\dfrac15$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$\\dfrac{10}{15} + \\dfrac{3}{15} = \\dfrac{13}{15}$",
       "r": "Add the tops.",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$a = 10$, $b = 3$, $c = 15$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$\\dfrac{2}{3} \\times \\dfrac{1}{5} = \\dfrac{2}{15}$",
       "r": "Compare: a product needs no rewriting first.",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac{2 \\times 1}{3 \\times 5}$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "The sum should be a little under $1$, and $0.67 + 0.2 = 0.87$ matches $13 \\div 15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-m4",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the reciprocal of $2\\frac{1}{3}$?",
     "opts": [
      {
       "t": "$2\\frac{3}{1}$",
       "fb": "Flipping only the fraction part changes the number in the wrong way. Write it as a single fraction first.",
       "ok": false,
       "y": "Flipped only the fraction part and left the whole number where it was."
      },
      {
       "t": "$\\frac{7}{3}$",
       "fb": "This is the same number written as a single fraction. You still have to swap the top and the bottom.",
       "ok": false,
       "y": "Stopped after changing the form, which leaves the value exactly as it was."
      },
      {
       "t": "$\\frac{3}{7}$",
       "fb": "Write it as $\\frac{7}{3}$ first, then swap the top and the bottom.",
       "ok": true
      },
      {
       "t": "$-2\\frac{1}{3}$",
       "fb": "This is the opposite. A number times its reciprocal is 1, but a number plus its opposite is 0.",
       "ok": false,
       "y": "Mixed up the reciprocal with the opposite, which belongs to addition."
      }
     ],
     "sol": [
      {
       "p": "A mixed number hides an addition. Make it one single fraction before swapping anything."
      },
      {
       "w": "$2\\tfrac{1}{3} = \\dfrac{2 \\times 3 + 1}{3} = \\dfrac{7}{3}$",
       "r": "Write the mixed number as one fraction.",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$2 = \\dfrac{2 \\times 3}{3}$, then add the $\\dfrac13$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$\\dfrac{7}{3}$ becomes $\\dfrac{3}{7}$",
       "r": "Swap the top and the bottom.",
       "rules": [
        [
         "Reciprocal",
         "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
         "$a = 7$, $b = 3$"
        ]
       ],
       "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
      },
      {
       "k": "A number times its reciprocal is $1$: $\\dfrac73 \\times \\dfrac37 = \\dfrac{21}{21} = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Follow the order",
     "stem": "Evaluate each expression.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$30 - 4 \\times 5 + 2$",
       "sol": [
        {
         "p": "A product hides between a subtraction and an addition. Give it a value first, then travel from left to right."
        },
        {
         "w": "$30 - 20 + 2$",
         "r": "Multiply before adding or subtracting.",
         "m": "M1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "$4 \\times 5 = 20$"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "w": "$10 + 2 = 12$",
         "r": "Subtract, then add.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "$+$ and $-$ rank equally, so go from left to right"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "n": "Adding first gives $30 - 22 = 8$, which is wrong. The $2$ is added, not subtracted."
        },
        {
         "k": "Move the terms together with their signs: $30 + 2 - 20 = 12$."
        }
       ],
       "ans": "$12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{5}{6} - \\dfrac{3}{8}$",
       "sol": [
        {
         "p": "Sixths and eighths are pieces of different sizes. Find a size that both can be cut into."
        },
        {
         "w": "$\\dfrac{5 \\times 4}{24} - \\dfrac{3 \\times 3}{24} = \\dfrac{20}{24} - \\dfrac{9}{24}$",
         "r": "Write both fractions over $24$, the smallest number that $6$ and $8$ both divide into.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 4$ for $\\dfrac56$ and $k = 3$ for $\\dfrac38$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{20 - 9}{24} = \\dfrac{11}{24}$",
         "r": "Subtract the tops. $11$ and $24$ share no factor.",
         "m": "A1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$a = 20$, $b = 9$, $c = 24$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "f": "[[geo auto 300 170 | part 0,3.4 0.25,3.4 0.25,4.4 0,4.4 | part 0.25,3.4 0.5,3.4 0.5,4.4 0.25,4.4 | part 0.5,3.4 0.75,3.4 0.75,4.4 0.5,4.4 | part 0.75,3.4 1,3.4 1,4.4 0.75,4.4 | part 1,3.4 1.25,3.4 1.25,4.4 1,4.4 | part 1.25,3.4 1.5,3.4 1.5,4.4 1.25,4.4 | part 1.5,3.4 1.75,3.4 1.75,4.4 1.5,4.4 | part 1.75,3.4 2,3.4 2,4.4 1.75,4.4 | part 2,3.4 2.25,3.4 2.25,4.4 2,4.4 | part 2.25,3.4 2.5,3.4 2.5,4.4 2.25,4.4 | part 2.5,3.4 2.75,3.4 2.75,4.4 2.5,4.4 | part 2.75,3.4 3,3.4 3,4.4 2.75,4.4 | part 3,3.4 3.25,3.4 3.25,4.4 3,4.4 | part 3.25,3.4 3.5,3.4 3.5,4.4 3.25,4.4 | part 3.5,3.4 3.75,3.4 3.75,4.4 3.5,4.4 | part 3.75,3.4 4,3.4 4,4.4 3.75,4.4 | part 4,3.4 4.25,3.4 4.25,4.4 4,4.4 | part 4.25,3.4 4.5,3.4 4.5,4.4 4.25,4.4 | part 4.5,3.4 4.75,3.4 4.75,4.4 4.5,4.4 | part 4.75,3.4 5,3.4 5,4.4 4.75,4.4 | plain 5,3.4 5.25,3.4 5.25,4.4 5,4.4 | plain 5.25,3.4 5.5,3.4 5.5,4.4 5.25,4.4 | plain 5.5,3.4 5.75,3.4 5.75,4.4 5.5,4.4 | plain 5.75,3.4 6,3.4 6,4.4 5.75,4.4 | part 0,1.7 0.25,1.7 0.25,2.7 0,2.7 | part 0.25,1.7 0.5,1.7 0.5,2.7 0.25,2.7 | part 0.5,1.7 0.75,1.7 0.75,2.7 0.5,2.7 | part 0.75,1.7 1,1.7 1,2.7 0.75,2.7 | part 1,1.7 1.25,1.7 1.25,2.7 1,2.7 | part 1.25,1.7 1.5,1.7 1.5,2.7 1.25,2.7 | part 1.5,1.7 1.75,1.7 1.75,2.7 1.5,2.7 | part 1.75,1.7 2,1.7 2,2.7 1.75,2.7 | part 2,1.7 2.25,1.7 2.25,2.7 2,2.7 | plain 2.25,1.7 2.5,1.7 2.5,2.7 2.25,2.7 | plain 2.5,1.7 2.75,1.7 2.75,2.7 2.5,2.7 | plain 2.75,1.7 3,1.7 3,2.7 2.75,2.7 | plain 3,1.7 3.25,1.7 3.25,2.7 3,2.7 | plain 3.25,1.7 3.5,1.7 3.5,2.7 3.25,2.7 | plain 3.5,1.7 3.75,1.7 3.75,2.7 3.5,2.7 | plain 3.75,1.7 4,1.7 4,2.7 3.75,2.7 | plain 4,1.7 4.25,1.7 4.25,2.7 4,2.7 | plain 4.25,1.7 4.5,1.7 4.5,2.7 4.25,2.7 | plain 4.5,1.7 4.75,1.7 4.75,2.7 4.5,2.7 | plain 4.75,1.7 5,1.7 5,2.7 4.75,2.7 | plain 5,1.7 5.25,1.7 5.25,2.7 5,2.7 | plain 5.25,1.7 5.5,1.7 5.5,2.7 5.25,2.7 | plain 5.5,1.7 5.75,1.7 5.75,2.7 5.5,2.7 | plain 5.75,1.7 6,1.7 6,2.7 5.75,2.7 | part 0,0 0.25,0 0.25,1 0,1 | part 0.25,0 0.5,0 0.5,1 0.25,1 | part 0.5,0 0.75,0 0.75,1 0.5,1 | part 0.75,0 1,0 1,1 0.75,1 | part 1,0 1.25,0 1.25,1 1,1 | part 1.25,0 1.5,0 1.5,1 1.25,1 | part 1.5,0 1.75,0 1.75,1 1.5,1 | part 1.75,0 2,0 2,1 1.75,1 | part 2,0 2.25,0 2.25,1 2,1 | part 2.25,0 2.5,0 2.5,1 2.25,1 | part 2.5,0 2.75,0 2.75,1 2.5,1 | plain 2.75,0 3,0 3,1 2.75,1 | plain 3,0 3.25,0 3.25,1 3,1 | plain 3.25,0 3.5,0 3.5,1 3.25,1 | plain 3.5,0 3.75,0 3.75,1 3.5,1 | plain 3.75,0 4,0 4,1 3.75,1 | plain 4,0 4.25,0 4.25,1 4,1 | plain 4.25,0 4.5,0 4.5,1 4.25,1 | plain 4.5,0 4.75,0 4.75,1 4.5,1 | plain 4.75,0 5,0 5,1 4.75,1 | plain 5,0 5.25,0 5.25,1 5,1 | plain 5.25,0 5.5,0 5.5,1 5.25,1 | plain 5.5,0 5.75,0 5.75,1 5.5,1 | plain 5.75,0 6,0 6,1 5.75,1 | tag 0,3.9 w 20/24 | tag 0,2.2 w 9/24 | tag 0,0.5 w 11/24]]",
         "c": "With pieces of equal size, you can subtract the number of pieces."
        },
        {
         "k": "Put $\\dfrac38 = \\dfrac{9}{24}$ back on: $\\dfrac{11}{24} + \\dfrac{9}{24} = \\dfrac{20}{24}$, which is $\\dfrac56$."
        }
       ],
       "ans": "$\\dfrac{11}{24}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fractions and an exponent",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Evaluate $\\left(\\dfrac{1}{2} + \\dfrac{1}{3}\\right)^2 \\div \\dfrac{5}{9}$. Give a simplified fraction.",
       "sol": [
        {
         "p": "Work from the inside out: the bracket is one number, that number gets squared, and only then comes the division."
        },
        {
         "w": "$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$",
         "r": "Add inside the brackets using sixths.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac12 = \\dfrac36$ and $\\dfrac13 = \\dfrac26$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\left(\\dfrac{5}{6}\\right)^2 \\div \\dfrac{5}{9} = \\dfrac{25}{36} \\times \\dfrac{9}{5}$",
         "r": "Square the top and the bottom, then flip the divisor and multiply.",
         "m": "M1",
         "rules": [
          [
           "Power of a quotient",
           "$\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$",
           "$a = 5$, $b = 6$, $n = 2$"
          ],
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac{c}{d} = \\dfrac59$"
          ]
         ],
         "y": "The fraction is used as a factor $n$ times, so the tops multiply together and so do the bottoms.\nDividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "w": "$\\dfrac{225}{180} = \\dfrac{5}{4}$",
         "r": "Multiply, then divide the top and bottom by $45$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac{25 \\times 9}{36 \\times 5}$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "n": "You can cancel before you multiply: $\\frac{25}{5} = 5$ and $\\frac{9}{36} = \\frac{1}{4}$."
        },
        {
         "k": "Multiply the answer by the divisor: $\\dfrac54 \\times \\dfrac59 = \\dfrac{25}{36}$, which is $\\left(\\dfrac56\\right)^2$."
        }
       ],
       "ans": "$\\dfrac{5}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A student writes $18 \\div 3 \\times 2 = 18 \\div 6 = 3$. Explain the mistake and give the correct value.",
       "sol": [
        {
         "p": "Find which operation the student did first, then compare that with where the two operations stand on the line."
        },
        {
         "w": "The student multiplied $3 \\times 2$ before dividing",
         "r": "Name the step that broke the order.",
         "m": "R1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "$\\div$ and $\\times$ rank equally, so go from left to right"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "w": "$18 \\div 3 \\times 2 = 6 \\times 2 = 12$",
         "r": "Divide first, because it is further left.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "$18 \\div 3 = 6$ comes before $\\times\\, 2$"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Dividing by $3$ is multiplying by $\\dfrac13$, so the line is $18 \\times \\dfrac13 \\times 2 = 12$, in any order."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A fraction inside a fraction",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Evaluate $\\dfrac{\\frac{3}{4} - \\frac{1}{6}}{2 - \\frac{5}{8}}$. Give a simplified fraction.",
       "sol": [
        {
         "p": "The long bar groups everything above it and everything below it. Either tidy each group first, or remove all the small fractions at once."
        },
        {
         "h": "Method 1: Simplify the top and the bottom"
        },
        {
         "w": "$\\dfrac{3}{4} - \\dfrac{1}{6} = \\dfrac{9}{12} - \\dfrac{2}{12} = \\dfrac{7}{12}$",
         "r": "Work out the top by itself.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "twelfths: $k = 3$ for $\\dfrac34$ and $k = 2$ for $\\dfrac16$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$2 - \\dfrac{5}{8} = \\dfrac{16}{8} - \\dfrac{5}{8} = \\dfrac{11}{8}$",
         "r": "Do the same with the bottom.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$2 = \\dfrac{16}{8}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{7}{12} \\div \\dfrac{11}{8} = \\dfrac{7}{12} \\times \\dfrac{8}{11}$",
         "r": "The long bar means divide.",
         "m": "M1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac{c}{d} = \\dfrac{11}{8}$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "w": "$\\dfrac{56}{132} = \\dfrac{14}{33}$",
         "r": "Multiply, then divide the top and bottom by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac{7 \\times 8}{12 \\times 11}$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "h": "Method 2: Clear all the small fractions"
        },
        {
         "w": "$\\dfrac{24\\left(\\frac{3}{4} - \\frac{1}{6}\\right)}{24\\left(2 - \\frac{5}{8}\\right)}$",
         "r": "Multiply the top and the bottom by $24$, which $4$, $6$ and $8$ all divide into.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 24$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "Top: $18 - 4 = 14$",
         "r": "Multiply each term of the top by $24$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$24 \\times \\dfrac34 = 18$ and $24 \\times \\dfrac16 = 4$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "Bottom: $48 - 15 = 33$",
         "r": "Multiply each term of the bottom by $24$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$24 \\times 2 = 48$ and $24 \\times \\dfrac58 = 15$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{14}{33}$",
         "r": "Put the two results back together. They share no factor.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "In decimals the top is about $0.583$ and the bottom is $1.375$. Their quotient, about $0.424$, matches $14 \\div 33$."
        }
       ],
       "ans": "$\\dfrac{14}{33}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Put one pair of brackets into $4 + 6 \\times 3 - 1^2$ to make its value $29$.",
       "sol": [
        {
         "p": "Work backwards from $29$. The last term is $1$, so something before it has to make $30$."
        },
        {
         "w": "$(4 + 6) \\times 3 - 1^2$",
         "r": "Bracket the addition, so that it happens before the multiplication.",
         "m": "M1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "brackets move the addition to the front of the queue"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "w": "$10 \\times 3 - 1 = 30 - 1 = 29$",
         "r": "Work out the new expression.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "bracket, power, multiply, subtract"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Without the brackets the value is $4 + 18 - 1 = 21$, so the brackets make the difference."
        }
       ],
       "ans": "$(4 + 6) \\times 3 - 1^2$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Square roots and cube roots",
   "skills": "1.03",
   "topic": "Arithmetic review",
   "uses": [
    1
   ],
   "goal": "Write square roots and cube roots in simplest exact form, without a calculator.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "$\\sqrt{50}$ is a little more than 7, but its decimal never ends. To keep it exact, take out any perfect square hiding inside:\n\n$$\\sqrt{50} = \\sqrt{25 \\times 2} = \\sqrt{25} \\times \\sqrt{2} = 5\\sqrt{2}$$\n\nThis works because $\\sqrt{ab} = \\sqrt{a} \\times \\sqrt{b}$ when $a$ and $b$ are not negative. For a cube root, look for a perfect **cube** instead: $\\sqrt[3]{ab} = \\sqrt[3]{a} \\times \\sqrt[3]{b}$.\n\n| Perfect squares ¦ 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144\n| Perfect cubes ¦ 8, 27, 64, 125, 216"
    },
    {
     "k": "ex",
     "h": "Use the largest perfect square",
     "t": "Simplify $\\sqrt{72}$.",
     "sol": [
      {
       "p": "$72$ is not a perfect square, but it hides one. The bigger the square you find, the shorter the work."
      },
      {
       "w": "$\\sqrt{36 \\times 2}$",
       "r": "Split $72$ using $36$. Both $4$ and $9$ divide $72$ too, but $36$ is the largest square that does."
      },
      {
       "w": "$\\sqrt{36} \\times \\sqrt{2}$",
       "r": "Give each factor its own root.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 2$, $a = 36$, $b = 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$6 \\times \\sqrt{2} = 6\\sqrt{2}$",
       "r": "Replace $\\sqrt{36}$ by $6$.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$6^2 = 36$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "k": "Square the result: $(6\\sqrt2)^2 = 36 \\times 2 = 72$."
      }
     ],
     "ans": "$6\\sqrt{2}$"
    },
    {
     "k": "ex",
     "h": "Cube roots",
     "t": "Simplify $5\\sqrt[3]{-54}$.",
     "sol": [
      {
       "p": "This is a cube root, so hunt for a perfect cube inside $54$. The negative sign can come out with it."
      },
      {
       "w": "$5\\sqrt[3]{-27 \\times 2}$",
       "r": "Split off the cube $-27 = (-3)^3$."
      },
      {
       "w": "$5 \\times (-3) \\times \\sqrt[3]{2}$",
       "r": "Take the cube root of $-27$.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 3$, $a = -27$, $b = 2$"
        ],
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$(-3)^3 = -27$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$.\nA root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "$-15\\sqrt[3]{2}$",
       "r": "Multiply the numbers outside the root."
      },
      {
       "k": "Divide by $5$ and cube what is left: $(-3\\sqrt[3]{2})^3 = -27 \\times 2 = -54$."
      }
     ],
     "ans": "$-15\\sqrt[3]{2}$"
    },
    {
     "k": "text",
     "h": "Combining roots",
     "t": "$\\sqrt{2}$ behaves like a letter. Just as $3x + 4x = 7x$, we get $3\\sqrt{2} + 4\\sqrt{2} = 7\\sqrt{2}$. Roots that look different may match once they are simplified."
    },
    {
     "k": "ex",
     "h": "Simplify, then combine",
     "t": "Simplify $\\sqrt{75} - \\sqrt{12}$.",
     "sol": [
      {
       "p": "The numbers under the roots differ, so nothing combines yet. Simplify each root and see whether the same one appears."
      },
      {
       "w": "$\\sqrt{25 \\times 3} - \\sqrt{4 \\times 3}$",
       "r": "Find the square factor inside each number."
      },
      {
       "w": "$5\\sqrt{3} - 2\\sqrt{3}$",
       "r": "Take each square root out.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt{25} = 5$ and $\\sqrt{4} = 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$",
       "r": "Count how many $\\sqrt3$ are left.",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 5$, $q = -2$, $a = 3$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "In decimals, $8.660 - 3.464 = 5.196$, and $3 \\times 1.732 = 5.196$."
      }
     ],
     "ans": "$3\\sqrt{3}$"
    },
    {
     "k": "trap",
     "h": "Watch out: roots do not split over addition",
     "t": "$\\sqrt{9 + 16} = \\sqrt{25} = 5$, but $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$. You can split a root over multiplication and division, but never over addition or subtraction.\n\n[[geo auto 220 150 | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 4 | side 4,3 4,0 3 | side 0,0 4,3 √(9 + 16) = 5]]\n\nA right triangle shows it. The long side is $\\sqrt{9 + 16} = 5$, which is shorter than walking along the other two sides, $3 + 4 = 7$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to simplify $\\sqrt{48}$ in as few steps as possible. How should you split it?",
     "opts": [
      {
       "t": "$\\sqrt{24 \\times 2}$",
       "fb": "Neither 24 nor 2 is a perfect square, so nothing comes out of the root.",
       "ok": false,
       "y": "Halved the number without looking for a perfect square."
      },
      {
       "t": "$\\sqrt{16 \\times 3}$",
       "fb": "16 is the largest perfect square that divides 48, so one step finishes the job.",
       "ok": true
      },
      {
       "t": "$\\sqrt{6 \\times 8}$",
       "fb": "Neither 6 nor 8 is a perfect square, so nothing comes out of the root.",
       "ok": false,
       "y": "Chose any pair of factors, although a root can only take out a square."
      },
      {
       "t": "$\\sqrt{4 \\times 12}$",
       "fb": "This works, but 12 still contains a perfect square, so you would have to simplify again.",
       "ok": false,
       "y": "Stopped at the first square factor found, not the largest one."
      }
     ],
     "sol": [
      {
       "p": "Fewest steps means pulling out the whole square part at once. Which perfect squares divide $48$?"
      },
      {
       "w": "$48 = 16 \\times 3$",
       "r": "Pick the largest square that divides $48$. $4$ also works, but $16$ is bigger."
      },
      {
       "w": "$\\sqrt{48} = \\sqrt{16} \\times \\sqrt{3} = 4\\sqrt{3}$",
       "r": "Split the root and take $\\sqrt{16}$.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 2$, $a = 16$, $b = 3$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$\\sqrt{4 \\times 12} = 2\\sqrt{12} = 2 \\times 2\\sqrt{3}$",
       "r": "Compare: a smaller square needs a second step.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "first $48 = 4 \\times 12$, then $12 = 4 \\times 3$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "Since $1.732 \\times 4 = 6.928$ and $6.928^2 \\approx 48.0$, the simplified form has the right size."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which statement is true?",
     "opts": [
      {
       "t": "$\\sqrt{4 \\times 25} = \\sqrt{4} \\times \\sqrt{25}$",
       "fb": "A root can be split over multiplication. Both sides equal 10.",
       "ok": true
      },
      {
       "t": "$\\sqrt{4} + \\sqrt{25} = \\sqrt{4 \\times 25}$",
       "fb": "The left side is 7 and the right side is 10.",
       "ok": false,
       "y": "Turned a sum of two roots into a single root of a product."
      },
      {
       "t": "$\\sqrt{25 - 4} = \\sqrt{25} - \\sqrt{4}$",
       "fb": "The right side is 3, but $\\sqrt{21}$ is more than 4. Roots do not split over subtraction.",
       "ok": false,
       "y": "Split a root over subtraction, which only looks like the product case."
      },
      {
       "t": "$\\sqrt{4 + 25} = \\sqrt{4} + \\sqrt{25}$",
       "fb": "The right side is 7, but $\\sqrt{29}$ is less than 6. Roots do not split over addition.",
       "ok": false,
       "y": "Split a root over addition as if it were multiplication."
      }
     ],
     "sol": [
      {
       "p": "Every statement can be tested with numbers, because most of these roots are whole. Work out each side on its own."
      },
      {
       "w": "$\\sqrt{4 \\times 25} = \\sqrt{100} = 10$",
       "r": "Work out the left side of the first statement."
      },
      {
       "w": "$\\sqrt{4} \\times \\sqrt{25} = 2 \\times 5 = 10$",
       "r": "Work out its right side. The two sides agree.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 2$, $a = 4$, $b = 25$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$\\sqrt{9 + 16} = 5$, but $\\sqrt{9} + \\sqrt{16} = 7$",
       "r": "Compare: a root does not split over addition."
      },
      {
       "k": "A second pair behaves the same way: $\\sqrt{9 \\times 16} = 12$ and $\\sqrt9 \\times \\sqrt{16} = 12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which of these can be combined into a single term?",
     "opts": [
      {
       "t": "$4 + \\sqrt{2}$",
       "fb": "4 is not a multiple of $\\sqrt{2}$ that you can combine, just as $4 + x$ is not $4x$.",
       "ok": false,
       "y": "Treated a whole number and a root as the same kind of term."
      },
      {
       "t": "$\\sqrt{8} + \\sqrt{2}$",
       "fb": "$\\sqrt{8}$ simplifies to $2\\sqrt{2}$, so the total is $3\\sqrt{2}$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{5} + \\sqrt{2}$",
       "fb": "Both are already in simplest form and the numbers inside are different.",
       "ok": false,
       "y": "Thought any two square roots combine, whatever is inside them."
      },
      {
       "t": "$\\sqrt{3} + \\sqrt[3]{3}$",
       "fb": "One is a square root and the other is a cube root, so they are not like terms.",
       "ok": false,
       "y": "Matched the numbers under the roots and ignored that the two kinds of root differ."
      }
     ],
     "sol": [
      {
       "p": "Only like roots combine. Two roots can look different and still be alike, so simplify every term before judging."
      },
      {
       "w": "$\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$",
       "r": "Simplify $\\sqrt8$.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 4$, $b = 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$2\\sqrt{2} + \\sqrt{2} = 3\\sqrt{2}$",
       "r": "Count the copies of $\\sqrt2$.",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 2$, $q = 1$, $a = 2$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "Decimals agree: $2.828 + 1.414 = 4.242$, and $3 \\times 1.414 = 4.242$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Without a calculator, what can you say about $\\sqrt{60}$?",
     "opts": [
      {
       "t": "It is between 6 and 7",
       "fb": "$7^2 = 49$, which is already less than 60, so the root is more than 7.",
       "ok": false,
       "y": "Picked two whole numbers without checking that $60$ lies between their squares."
      },
      {
       "t": "It equals $15\\sqrt{4}$",
       "fb": "The perfect square comes out as its root and the other factor stays in: $\\sqrt{4 \\times 15} = 2\\sqrt{15}$.",
       "ok": false,
       "y": "Moved the square factor outside without taking its root."
      },
      {
       "t": "It is exactly 30",
       "fb": "That is half of 60. A square root asks which number times itself makes 60.",
       "ok": false,
       "y": "Halved the number instead of asking what number squares to it."
      },
      {
       "t": "It is between 7 and 8",
       "fb": "60 is between $49 = 7^2$ and $64 = 8^2$, so its root is between 7 and 8.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "No calculator, so trap $60$ between two perfect squares that you know."
      },
      {
       "w": "$7^2 = 49$ and $8^2 = 64$",
       "r": "Find the squares just below and just above $60$."
      },
      {
       "w": "$49 < 60 < 64$",
       "r": "Put the three numbers in order."
      },
      {
       "w": "$7 < \\sqrt{60} < 8$",
       "r": "Take the square root of each part.",
       "rules": [
        [
         "Roots keep order",
         "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
         "$49 < 60 < 64$"
        ]
       ],
       "y": "A square with more area has a longer side."
      },
      {
       "f": "[[nl 6 9 0.5 | {7.746}]]",
       "c": "√60 is about 7.75."
      },
      {
       "k": "Square a value in the gap: $7.75^2 \\approx 60.1$, so $\\sqrt{60}$ is just under $7.75$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Simplify each root",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{45}$",
       "sol": [
        {
         "p": "$45$ ends in $5$, so it splits easily. Is one of its factors a perfect square?"
        },
        {
         "w": "$\\sqrt{45} = \\sqrt{9 \\times 5}$",
         "r": "Split off $9$, the largest square that divides $45$.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{9} \\times \\sqrt{5} = 3\\sqrt{5}$",
         "r": "Take the square root of $9$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, $a = 9$, $b = 5$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "Squaring $3\\sqrt5$ gives $9 \\times 5$, which is $45$ again."
        }
       ],
       "ans": "$3\\sqrt{5}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\sqrt[3]{40}$",
       "sol": [
        {
         "p": "The index is $3$, so squares are no help here. Look for a cube, such as $8$ or $27$, inside $40$."
        },
        {
         "w": "$\\sqrt[3]{40} = \\sqrt[3]{8 \\times 5}$",
         "r": "Split off the cube $8 = 2^3$.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt[3]{8} \\times \\sqrt[3]{5} = 2\\sqrt[3]{5}$",
         "r": "Take the cube root of $8$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 3$, $a = 8$, $b = 5$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "Cubing gives $2^3 \\times 5 = 40$, the number we began with."
        }
       ],
       "ans": "$2\\sqrt[3]{5}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Combine roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\sqrt{18} + \\sqrt{50} - \\sqrt{8}$.",
       "sol": [
        {
         "p": "Three different numbers sit under the roots. Adding is only possible if they all reduce to one shared root."
        },
        {
         "w": "$\\sqrt{9 \\times 2} + \\sqrt{25 \\times 2} - \\sqrt{4 \\times 2}$",
         "r": "Find the square factor in each number.",
         "m": "M1"
        },
        {
         "w": "$3\\sqrt{2} + 5\\sqrt{2} - 2\\sqrt{2}$",
         "r": "Take each square root out.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$\\sqrt9 = 3$, $\\sqrt{25} = 5$ and $\\sqrt4 = 2$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$(3 + 5 - 2)\\sqrt{2} = 6\\sqrt{2}$",
         "r": "All three now count $\\sqrt2$, so combine them.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "the counts are $3$, $5$ and $-2$"
          ]
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
        },
        {
         "k": "Estimate term by term: $4.24 + 7.07 - 2.83 = 8.48$, and $6 \\times 1.414 \\approx 8.48$."
        }
       ],
       "ans": "$6\\sqrt{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Simplify $2\\sqrt{3} \\times 5\\sqrt{6}$.",
       "sol": [
        {
         "p": "In a product, the outside numbers multiply together and so do the roots. Then look for a square left under the root."
        },
        {
         "h": "Method 1: Multiply, then simplify"
        },
        {
         "w": "$2 \\times 5 \\times \\sqrt{3 \\times 6} = 10\\sqrt{18}$",
         "r": "Multiply the numbers outside, then the numbers inside.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "used backwards: $\\sqrt3 \\cdot \\sqrt6 = \\sqrt{18}$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$10 \\times \\sqrt{9 \\times 2} = 10 \\times 3\\sqrt{2} = 30\\sqrt{2}$",
         "r": "Take out the square factor $9$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$, $b = 2$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "h": "Method 2: Split the root first"
        },
        {
         "w": "$5\\sqrt{6} = 5\\sqrt{3} \\times \\sqrt{2}$, so $2\\sqrt{3} \\times 5\\sqrt{3} \\times \\sqrt{2}$",
         "r": "Break $\\sqrt6$ apart so that a second $\\sqrt3$ appears.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$6 = 3 \\times 2$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$10 \\times 3 \\times \\sqrt{2} = 30\\sqrt{2}$",
         "r": "Pair up the two roots of $3$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$\\sqrt3 \\times \\sqrt3 = 3$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "h": "Then"
        },
        {
         "k": "Square both ends: $4 \\times 3 \\times 25 \\times 6 = 1800$, and $900 \\times 2 = 1800$."
        }
       ],
       "ans": "$30\\sqrt{2}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A square inside a square",
     "stem": "A square has an area of $98$ cm². A smaller square has an area of $32$ cm².\n\n[[geo auto 280 150 | poly 0,0 7,0 7,7 0,7 | poly 9,0 13,0 13,4 9,4 | name 3.5,3.5 98 cm² | name 11,2 32 cm²]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the exact difference between their side lengths.",
       "sol": [
        {
         "p": "The areas are given, but the question asks about sides. Go back from each area to its side before comparing."
        },
        {
         "f": "[[geo auto 300 170 | poly 0,0 7,0 7,7 0,7 | poly 9,0 13,0 13,4 9,4 | name 3.5,3.5 98 cm² | name 11,2 32 cm² | side 7,0 0,0 √98 | side 13,0 9,0 √32]]",
         "c": "Each side is the square root of the area."
        },
        {
         "w": "$\\text{side} = \\sqrt{\\text{area}}$, so the sides are $\\sqrt{98}$ cm and $\\sqrt{32}$ cm",
         "r": "Undo the square in the area formula.",
         "m": "M1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "$A$ is the area and $s$ the side: $A = 98$, then $A = 32$"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
        },
        {
         "w": "$\\sqrt{49 \\times 2} = 7\\sqrt{2}$ and $\\sqrt{16 \\times 2} = 4\\sqrt{2}$",
         "r": "Simplify each side length.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "the square factors are $49$ and $16$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$7\\sqrt{2} - 4\\sqrt{2} = 3\\sqrt{2}$ cm",
         "r": "Subtract the shorter side from the longer one.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$p = 7$, $q = -4$, $a = 2$"
          ]
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
        },
        {
         "k": "Decimals give $9.90 - 5.66 = 4.24$ cm, and $3 \\times 1.414 = 4.24$."
        }
       ],
       "ans": "$3\\sqrt{2}$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A third square has a side equal to the sum of the first two sides. Find its exact area.",
       "sol": [
        {
         "p": "It is the sides that are added, not the areas. Build the new side first, then square it."
        },
        {
         "w": "$\\text{side} = 7\\sqrt{2} + 4\\sqrt{2} = 11\\sqrt{2}$ cm",
         "r": "Add the two side lengths.",
         "m": "M1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$p = 7$, $q = 4$, $a = 2$"
          ]
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
        },
        {
         "w": "$\\text{area} = (11\\sqrt{2})^2 = 11^2 \\times (\\sqrt{2})^2 = 121 \\times 2 = 242$ cm²",
         "r": "Square the number and the root separately.",
         "m": "A1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "the side is $11\\sqrt2$"
          ],
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$a = 11$, $b = \\sqrt2$, $n = 2$"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares.\n$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "k": "The big square holds both old squares, $98 + 32$, and two rectangles of $7\\sqrt2$ by $4\\sqrt2$, which is $56$ each. The total is $242$."
        }
       ],
       "ans": "$242$ cm²"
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
   "title": "Scientific notation and significant figures",
   "skills": "1.04, 1.05",
   "topic": "Arithmetic review",
   "uses": [
    1
   ],
   "goal": "Write and calculate with very large and very small numbers, and round to a given number of significant figures.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "A number in **scientific notation** is $a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer. The exponent tells you the size of the number, and $a$ holds its digits.\n\n- $4{,}700{,}000 = 4.7 \\times 10^6$. The number is large, so the exponent is positive.\n- $0.00082 = 8.2 \\times 10^{-4}$. The number is between 0 and 1, so the exponent is negative."
    },
    {
     "k": "text",
     "h": "Calculating",
     "t": "To multiply, multiply the front numbers and **add** the exponents. To divide, divide the front numbers and **subtract** the exponents. To add or subtract, first rewrite the numbers with the **same power of 10**."
    },
    {
     "k": "ex",
     "h": "Multiply, then tidy up",
     "t": "Work out $(6 \\times 10^5)(4 \\times 10^{-2})$ in scientific notation.",
     "sol": [
      {
       "p": "Multiplying can be done in any order, so pair the front numbers with each other and the powers of ten with each other."
      },
      {
       "w": "$24 \\times 10^{3}$",
       "r": "Multiply $6$ by $4$, and add the exponents $5$ and $-2$.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = 10$, $m = 5$, $n = -2$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$2.4 \\times 10^1 \\times 10^3$",
       "r": "$24$ is not less than $10$, so write it as $2.4 \\times 10$.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "the front number must be at least $1$ and less than $10$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$2.4 \\times 10^4$",
       "r": "Combine the two powers of ten.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$m = 1$, $n = 3$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "In ordinary numbers, $600{,}000 \\times 0.04 = 24{,}000$."
      }
     ],
     "ans": "$2.4 \\times 10^4$"
    },
    {
     "k": "ex",
     "h": "Add with matching powers",
     "t": "Work out $3.2 \\times 10^5 + 4 \\times 10^4$ in scientific notation.",
     "sol": [
      {
       "p": "The two powers of ten differ, so the front numbers count different units. Match the units before adding."
      },
      {
       "w": "$3.2 \\times 10^5 + 0.4 \\times 10^5$",
       "r": "Rewrite the smaller number with $10^5$. Its front number becomes ten times smaller.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$4 \\times 10^4 = 0.4 \\times 10^5$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$(3.2 + 0.4) \\times 10^5$",
       "r": "Take out the shared power of ten.",
       "rules": [
        [
         "Combining like powers of ten",
         "$p \\times 10^n + q \\times 10^n = (p + q) \\times 10^n$",
         "$p = 3.2$, $q = 0.4$, $n = 5$"
        ]
       ],
       "y": "Both amounts count the same unit, $10^n$, so only the counts in front are added."
      },
      {
       "w": "$3.6 \\times 10^5$",
       "r": "Add the front numbers."
      },
      {
       "k": "Written out in full, $320{,}000 + 40{,}000 = 360{,}000$."
      }
     ],
     "ans": "$3.6 \\times 10^5$"
    },
    {
     "k": "text",
     "h": "Significant figures",
     "t": "**Significant figures** are the digits that carry information about a number. Start counting at the first digit that is not zero.\n\n| Number ¦ Significant figures ¦ Why\n| $5072$ ¦ 4 ¦ Zeros between other digits count.\n| $0.0031$ ¦ 2 ¦ Zeros at the front only show the size.\n| $4.50$ ¦ 3 ¦ A final zero after the decimal point counts, because someone chose to write it.\n\nTo round, keep the digits you need and look at the next one. If it is 5 or more, round up."
    },
    {
     "k": "ex",
     "h": "Round to 3 significant figures",
     "t": "Round $0.040268$ to 3 significant figures.",
     "sol": [
      {
       "p": "Zeros at the front only place the decimal point. Find the first digit that is not zero and count three from there."
      },
      {
       "w": "$0.0\\mathbf{402}68$",
       "r": "Mark the three figures: $4$, $0$ and $2$.",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         "counting starts at the $4$"
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "w": "The next digit is $6$, so the $2$ becomes $3$.",
       "r": "Look at the digit just after the third figure.",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         "$6$ is $5$ or more, so round up"
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "w": "$0.040268 \\approx 0.0403$",
       "r": "Write the rounded number."
      },
      {
       "k": "The number lies between $0.0402$ and $0.0403$, and it is nearer to the second one."
      }
     ],
     "ans": "$0.0403$"
    },
    {
     "k": "trap",
     "h": "Watch out: keep the size of the number",
     "t": "Rounding $68{,}412$ to 2 significant figures gives $68{,}000$, not $68$. Fill the places you rounded with zeros so that the number stays about the same size.\n\n[[nl 68000 69000 250 | {68412}]]\n\nThe two nearest thousands are $68{,}000$ and $69{,}000$, and $68{,}412$ is closer to $68{,}000$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which number is written in scientific notation?",
     "opts": [
      {
       "t": "$7.03 \\times 10^{-5}$",
       "fb": "The front number is at least 1 and less than 10, and the power is an integer.",
       "ok": true
      },
      {
       "t": "$70.3 \\times 10^{-6}$",
       "fb": "The value is fine, but 70.3 is not less than 10.",
       "ok": false,
       "y": "Saw that the value is right but did not test the size of the front number."
      },
      {
       "t": "$7.03 \\times 5^{10}$",
       "fb": "Scientific notation always uses powers of 10.",
       "ok": false,
       "y": "Accepted any number times a power, without checking that the base is $10$."
      },
      {
       "t": "$0.703 \\times 10^{-4}$",
       "fb": "The value is fine, but 0.703 is less than 1.",
       "ok": false,
       "y": "Let the front number drop below $1$."
      }
     ],
     "sol": [
      {
       "p": "This form has two conditions to pass: one on the front number, and one on the base and exponent."
      },
      {
       "w": "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
       "r": "State the form that is required.",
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
       "w": "$1 \\le 7.03 < 10$ and $-5$ is an integer",
       "r": "Test both conditions. A negative exponent is allowed."
      },
      {
       "k": "Written out, the number is $0.0000703$. Moving its point $5$ places gives $7.03$ again."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to find $5 \\times 10^7 + 3 \\times 10^6$?",
     "opts": [
      {
       "t": "Multiply 5 and 3 to get 15",
       "fb": "The question asks for a sum, not a product.",
       "ok": false,
       "y": "Multiplied the front numbers, although the question is a sum."
      },
      {
       "t": "Rewrite $3 \\times 10^6$ as $0.3 \\times 10^7$",
       "fb": "Adding needs matching powers of 10, just as fractions need matching denominators.",
       "ok": true
      },
      {
       "t": "Add 5 and 3 to get 8",
       "fb": "The 5 and the 3 count different powers of 10, so they can't be added yet.",
       "ok": false,
       "y": "Added front numbers that count different sizes of unit."
      },
      {
       "t": "Add the exponents to get $10^{13}$",
       "fb": "Adding exponents is for multiplying numbers, not for adding them.",
       "ok": false,
       "y": "Borrowed the exponent rule for multiplying and used it on a sum."
      }
     ],
     "sol": [
      {
       "p": "The operation is addition, and the two powers of ten differ. What must match before front numbers can be added?"
      },
      {
       "w": "$3 \\times 10^6 = 0.3 \\times 10^7$",
       "r": "Raise the power by $1$, and divide the front number by $10$ to keep the value.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$3 = 0.3 \\times 10$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$5 \\times 10^7 + 0.3 \\times 10^7 = (5 + 0.3) \\times 10^7$",
       "r": "Take out the common factor $10^7$.",
       "rules": [
        [
         "Combining like powers of ten",
         "$p \\times 10^n + q \\times 10^n = (p + q) \\times 10^n$",
         "$p = 5$, $q = 0.3$, $n = 7$"
        ]
       ],
       "y": "Both amounts count the same unit, $10^n$, so only the counts in front are added."
      },
      {
       "w": "$5.3 \\times 10^7$",
       "r": "Add the front numbers."
      },
      {
       "k": "In full, $50{,}000{,}000 + 3{,}000{,}000 = 53{,}000{,}000$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many significant figures does $0.00460$ have?",
     "opts": [
      {
       "t": "3",
       "fb": "Counting starts at the 4, and the final zero counts because it comes after the decimal point.",
       "ok": true
      },
      {
       "t": "2",
       "fb": "The final zero counts. It says that the number was measured to that place.",
       "ok": false,
       "y": "Dropped the final zero, which records how precisely the number was measured."
      },
      {
       "t": "5",
       "fb": "Zeros at the front only show the size of the number, so they don't count.",
       "ok": false,
       "y": "Counted the two zeros straight after the point, which only place the point."
      },
      {
       "t": "6",
       "fb": "Start counting at the first digit that is not zero.",
       "ok": false,
       "y": "Counted every digit written, including all the leading zeros."
      }
     ],
     "sol": [
      {
       "p": "A zero can be a placeholder or a measured digit. Sort the zeros by whether they come before or after the first nonzero digit."
      },
      {
       "w": "$0.00\\mathbf{460}$",
       "r": "Start counting at $4$, the first digit that is not zero.",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         "the three zeros in front are not counted"
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "w": "$4$, $6$, $0$: three figures",
       "r": "Keep the final zero. It is after the decimal point, so it was written on purpose."
      },
      {
       "k": "In scientific notation it is $4.60 \\times 10^{-3}$, and the front number shows three digits."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two answers are $4 \\times 10^{-3}$ and $9 \\times 10^{-5}$. What can you conclude?",
     "opts": [
      {
       "t": "The second is larger, because $5 > 3$",
       "fb": "The exponents are negative. A more negative exponent means a smaller number.",
       "ok": false,
       "y": "Ignored the minus signs on the exponents."
      },
      {
       "t": "The second is larger, because $9 > 4$",
       "fb": "Compare the powers of 10 first. The front numbers only matter when the powers match.",
       "ok": false,
       "y": "Compared the front numbers first, which only decides when the powers match."
      },
      {
       "t": "Both are negative numbers",
       "fb": "A negative exponent makes a small positive number, not a negative one.",
       "ok": false,
       "y": "Read a negative exponent as making the whole number negative."
      },
      {
       "t": "The first is larger, because $-3 > -5$",
       "fb": "The power decides the size: 0.004 is larger than 0.00009.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The power of ten sets the size of each number, so compare the exponents before the front numbers."
      },
      {
       "w": "$4 \\times 10^{-3} = 0.004$",
       "r": "Move the decimal point $3$ places to the left.",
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
       "w": "$9 \\times 10^{-5} = 0.00009$",
       "r": "Move it $5$ places to the left.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 10$, $n = 5$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$0.004 > 0.00009$",
       "r": "Compare them. $-3$ is greater than $-5$."
      },
      {
       "k": "Divide the first by the second: $\\dfrac{4 \\times 10^{-3}}{9 \\times 10^{-5}} = \\dfrac{400}{9}$, about $44$. A quotient above $1$ means the first is larger."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Convert and round",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write $0.0000609$ in scientific notation.",
       "sol": [
        {
         "p": "The number is tiny, so expect a negative exponent. Count the places from the point to just after the first nonzero digit."
        },
        {
         "w": "$0.0000609 = 6.09 \\times 10^{-5}$",
         "r": "Move the point $5$ places right, to reach a number between $1$ and $10$.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$a = 6.09$, $n = -5$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "Undo it: moving the point of $6.09$ five places left gives $0.0000609$ again."
        }
       ],
       "ans": "$6.09 \\times 10^{-5}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $3.8 \\times 10^4$ as an ordinary number.",
       "sol": [
        {
         "p": "A positive exponent means a large number: each factor of $10$ pushes the point one place to the right."
        },
        {
         "w": "$3.8 \\times 10^4 = 3.8 \\times 10{,}000 = 38{,}000$",
         "r": "Move the decimal point $4$ places to the right.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$n = 4$, so four places"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "The first digit of $38{,}000$ sits in the ten-thousands place, which matches $10^4$."
        }
       ],
       "ans": "$38{,}000$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Round $27{,}486$ to 3 significant figures.",
       "sol": [
        {
         "p": "Three figures keep the $2$, the $7$ and the $4$. The digit after them decides, and zeros must hold the other places."
        },
        {
         "w": "$\\mathbf{274}86 \\to 27{,}500$",
         "r": "Round the third figure and fill the last two places with zeros.",
         "m": "A1",
         "rules": [
          [
           "Significant figures",
           "count from the first digit that is not zero; round up when the next digit is $5$ or more",
           "the next digit is $8$, so the $4$ goes up to $5$"
          ]
         ],
         "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
        },
        {
         "k": "The number is only $14$ away from $27{,}500$, but $86$ away from $27{,}400$."
        }
       ],
       "ans": "$27{,}500$"
      }
     ],
     "marks": 3
    },
    {
     "id": "p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Calculate in scientific notation",
     "stem": "Give each answer in scientific notation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{3 \\times 10^8}{6 \\times 10^{3}}$",
       "sol": [
        {
         "p": "Split the division into front numbers and powers of ten, then repair the form if the front number falls outside $1$ to $10$."
        },
        {
         "w": "$\\dfrac{3}{6} \\times 10^{8 - 3} = 0.5 \\times 10^5$",
         "r": "Divide the front numbers and subtract the exponents.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = 10$, $m = 8$, $n = 3$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$5 \\times 10^{-1} \\times 10^5 = 5 \\times 10^4$",
         "r": "$0.5$ is less than $1$, so write it as $5 \\times 10^{-1}$.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "the front number must be from $1$ up to $10$"
          ],
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$m = -1$, $n = 5$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved.\n$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "k": "Multiply back: $(5 \\times 10^4)(6 \\times 10^3) = 30 \\times 10^7$, which is $3 \\times 10^8$."
        }
       ],
       "ans": "$5 \\times 10^4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$6.1 \\times 10^{-3} - 5 \\times 10^{-4}$",
       "sol": [
        {
         "p": "Subtraction needs a shared power of ten, exactly as addition does. Convert the smaller term."
        },
        {
         "w": "$5 \\times 10^{-4} = 0.5 \\times 10^{-3}$",
         "r": "Write both numbers with $10^{-3}$.",
         "m": "M1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$5 = 0.5 \\times 10$, and $10 \\times 10^{-4} = 10^{-3}$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "w": "$6.1 \\times 10^{-3} - 0.5 \\times 10^{-3} = (6.1 - 0.5) \\times 10^{-3} = 5.6 \\times 10^{-3}$",
         "r": "Subtract the front numbers.",
         "m": "A1",
         "rules": [
          [
           "Combining like powers of ten",
           "$p \\times 10^n + q \\times 10^n = (p + q) \\times 10^n$",
           "$p = 6.1$, $q = -0.5$, $n = -3$"
          ]
         ],
         "y": "Both amounts count the same unit, $10^n$, so only the counts in front are added."
        },
        {
         "k": "As decimals, $0.0061 - 0.0005 = 0.0056$."
        }
       ],
       "ans": "$5.6 \\times 10^{-3}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sheets of paper",
     "stem": "A stack of $500$ sheets of paper is $5.2$ cm thick.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the thickness of one sheet in centimeters. Give your answer in scientific notation.",
       "sol": [
        {
         "p": "The thickness of the stack is shared equally by all the sheets, so one sheet comes from a division."
        },
        {
         "w": "$\\dfrac{5.2}{500} = \\dfrac{5.2}{5 \\times 10^2}$",
         "r": "Divide the thickness of the stack by the number of sheets.",
         "m": "M1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$500 = 5 \\times 10^2$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "w": "$1.04 \\times 10^{-2}$ cm",
         "r": "Divide $5.2$ by $5$, and bring the $10^2$ to the top.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$\\dfrac{1}{10^2} = 10^{-2}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "Stacking $500$ sheets of $0.0104$ cm gives $500 \\times 0.0104 = 5.2$ cm."
        }
       ],
       "ans": "$1.04 \\times 10^{-2}$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A school uses $2.5 \\times 10^6$ sheets in a year. Find the height of a stack of all of them, in **meters**.",
       "sol": [
        {
         "p": "Multiply the number of sheets by the thickness of one. The product comes out in centimeters, so convert at the end."
        },
        {
         "w": "$(2.5 \\times 10^6)(1.04 \\times 10^{-2})$",
         "r": "Multiply the number of sheets by the thickness of one sheet.",
         "m": "M1"
        },
        {
         "w": "$(2.5 \\times 1.04) \\times 10^{6 + (-2)} = 2.6 \\times 10^4$ cm",
         "r": "Multiply the front numbers and add the exponents.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = 10$, $m = 6$, $n = -2$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$\\dfrac{2.6 \\times 10^4}{10^2} = 2.6 \\times 10^2$ m, which is $260$ m",
         "r": "Change centimeters to meters.",
         "m": "A1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$\\dfrac{1 \\text{ m}}{100 \\text{ cm}} = 1$, and $100 = 10^2$"
          ],
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$m = 4$, $n = 2$"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$.\nDividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "k": "The sheets make $5000$ stacks of $500$, and $5000 \\times 5.2$ cm is $26{,}000$ cm, or $260$ m."
        }
       ],
       "ans": "$2.6 \\times 10^2$ m, which is $260$ m"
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
   "title": "Linear equations with variables on both sides",
   "skills": "1.06",
   "topic": "Linear equations",
   "uses": [
    1
   ],
   "goal": "Solve linear equations, and recognize the ones that have no solution or are true for every number.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "An equation says that two expressions are equal. Doing the same thing to both sides keeps them equal, so you can simplify step by step until the variable is alone.\n\n- Expand brackets and combine like terms on each side.\n- Collect the variable terms on one side and the numbers on the other.\n- Divide by the number in front of the variable.\n- Check by putting your answer into the original equation."
    },
    {
     "k": "ex",
     "h": "Variables on both sides",
     "t": "Solve $5(x - 2) = 2x + 11$.",
     "sol": [
      {
       "p": "$x$ appears on both sides and one side is bracketed. Open the bracket first, then gather the $x$-terms on one side."
      },
      {
       "w": "$5x - 10 = 2x + 11$",
       "r": "Expand the left side.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 5$, $b = x$, $c = 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$3x - 10 = 11$",
       "r": "Subtract $2x$ from both sides."
      },
      {
       "w": "$3x = 21$",
       "r": "Add $10$ to both sides."
      },
      {
       "w": "$x = 7$",
       "r": "Divide both sides by $3$."
      },
      {
       "f": "[[plot -2 10 -20 40 | grid | line 5,-10 | dash 2,11 | pt 7,25 se (7, 25) | tag 1.5,14 n y = 2x + 11 | tag 4,10 se y = 5(x − 2)]]",
       "c": "The two sides are equal where the lines cross, at $x = 7$."
      },
      {
       "k": "Put $7$ into each side of the original: $5(7 - 2) = 25$ and $2(7) + 11 = 25$."
      }
     ],
     "ans": "$x = 7$"
    },
    {
     "k": "text",
     "h": "Seeing the solution",
     "t": "Draw each side as its own line. The solution is the $x$-value where the two sides have the same height.\n\n[[desmos sides]]"
    },
    {
     "k": "text",
     "h": "When the variable disappears",
     "t": "Sometimes every $x$ cancels. Read what is left.\n\n| What is left ¦ What it means\n| A false statement, such as $4 = 9$ ¦ **No solution.** The lines are parallel and never meet.\n| A true statement, such as $6 = 6$ ¦ **All real numbers.** The two sides are the same line. This is called an **identity**.\n| $x = 0$ ¦ **One solution**, which is zero."
    },
    {
     "k": "ex",
     "h": "A special case",
     "t": "Solve $2(3x + 1) = 6x - 5$.",
     "sol": [
      {
       "p": "Expand first and compare the two sides. If the $x$-terms match they will cancel, and the numbers left will decide."
      },
      {
       "w": "$6x + 2 = 6x - 5$",
       "r": "Expand the left side.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 2$, $b = 3x$, $c = 1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2 = -5$",
       "r": "Subtract $6x$ from both sides.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "$2 = -5$ is false, so there is no solution"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "f": "[[plot -4 4 -10 10 | grid | line 6,2 | dash 6,-5]]",
       "c": "Both sides have slope $6$, so the lines are parallel and never meet."
      },
      {
       "k": "At $x = 0$ the sides are $2$ and $-5$. At $x = 10$ they are $62$ and $55$. The gap stays at $7$."
      }
     ],
     "ans": "No solution"
    },
    {
     "k": "trap",
     "h": "Watch out: $x = 0$ is a solution",
     "t": "If you reach $4x = 0$, then $x = 0$. That is one ordinary solution. \"No solution\" is only for when you are left with a false statement and no variable."
    }
   ],
   "graphs": {
    "sides": {
     "cap": "The two sides of 3x − 2 = m x + b. Drag m and b. What happens to the solution when m is 3?",
     "view": [
      -10.0,
      10.0,
      -12.0,
      18.0
     ],
     "items": [
      {
       "latex": "y=3x-2",
       "color": "blue"
      },
      {
       "latex": "y=mx+b",
       "color": "orange"
      },
      {
       "latex": "m=1",
       "slider": [
        -5.0,
        5.0,
        1.0
       ]
      },
      {
       "latex": "b=4",
       "slider": [
        -10.0,
        10.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is the best first step for solving $4(x + 3) = 7x - 6$?",
     "opts": [
      {
       "t": "Combine to get $11x$",
       "fb": "The $x$-terms are on opposite sides. Move one across by subtracting it from both sides.",
       "ok": false,
       "y": "Added terms from opposite sides instead of moving one across by subtracting."
      },
      {
       "t": "Expand to get $4x + 12 = 7x - 6$",
       "fb": "Clearing the brackets lets you collect like terms.",
       "ok": true
      },
      {
       "t": "Subtract 3 from both sides",
       "fb": "The 3 is inside a bracket that is multiplied by 4, so it can't be removed on its own yet.",
       "ok": false,
       "y": "Pulled a number out of a bracket while it was still being multiplied by $4$."
      },
      {
       "t": "Expand to get $4x + 3 = 7x - 6$",
       "fb": "The 4 must multiply both terms in the bracket.",
       "ok": false,
       "y": "Gave the $4$ to the first term in the bracket only."
      }
     ],
     "sol": [
      {
       "p": "The $x$ and the $3$ are locked inside a bracket. Free them before moving any term across the equals sign."
      },
      {
       "w": "$4x + 12 = 7x - 6$",
       "r": "Expand the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 4$, $b = x$, $c = 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$12 = 3x - 6$",
       "r": "Subtract $4x$ from both sides."
      },
      {
       "w": "$18 = 3x$, so $x = 6$",
       "r": "Add $6$ to both sides, then divide by $3$."
      },
      {
       "k": "Both sides come to $36$ when $x = 6$: $4 \\times 9$ on the left and $42 - 6$ on the right."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You solve an equation correctly and reach $7 = 7$. What does this tell you?",
     "opts": [
      {
       "t": "Every real number is a solution",
       "fb": "The two sides are always equal, whatever $x$ is. The equation is an identity.",
       "ok": true
      },
      {
       "t": "You made a mistake",
       "fb": "The variable can cancel in correct work. The statement that is left tells you which special case you have.",
       "ok": false,
       "y": "Assumed that a variable can never cancel in correct work."
      },
      {
       "t": "There is no solution",
       "fb": "That happens when the last line is false, such as $7 = 3$.",
       "ok": false,
       "y": "Mixed up the two special cases. A true statement is not a false one."
      },
      {
       "t": "The solution is $x = 7$",
       "fb": "The variable has gone, so this line says nothing about one particular value of $x$.",
       "ok": false,
       "y": "Read the number left over as a value of $x$, although no $x$ remains."
      }
     ],
     "sol": [
      {
       "p": "The variable has disappeared. Ask whether the statement left behind is true or false."
      },
      {
       "f": "[[plot -5 5 -4 6 | grid | line 1,1 | dash 1,1]]",
       "c": "An example. When both sides are always equal, the two graphs are the same line."
      },
      {
       "w": "$7 = 7$ is true, and there is no $x$ in it",
       "r": "Read the last line.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement left is true"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "w": "Every real number is a solution",
       "r": "For example, $2(x + 3) + 1 = 2x + 7$ leads to this line, and any $x$ fits it."
      },
      {
       "k": "Pick $x = 100$ in $2(x + 3) + 1 = 2x + 7$. Both sides are $207$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graphs of $y = 2x + 5$ and $y = 2x - 1$ are parallel. What does this say about $2x + 5 = 2x - 1$?",
     "opts": [
      {
       "t": "Every number is a solution",
       "fb": "That needs the two graphs to be the same line.",
       "ok": false,
       "y": "Confused two lines with equal slopes with one line drawn twice."
      },
      {
       "t": "It has no solution",
       "fb": "The lines never meet, so the two sides are never equal.",
       "ok": true
      },
      {
       "t": "It has one solution",
       "fb": "One solution needs one crossing point, and parallel lines don't cross.",
       "ok": false,
       "y": "Expected every linear equation to have one answer, without looking at the slopes."
      },
      {
       "t": "Its solution is $x = 2$",
       "fb": "2 is the gradient of both lines, not a place where they meet.",
       "ok": false,
       "y": "Took the shared slope for the meeting point."
      }
     ],
     "sol": [
      {
       "p": "A solution is an $x$ at which the two graphs have the same height. Picture whether parallel lines ever share a point."
      },
      {
       "f": "[[plot -5 5 -6 8 | grid | line 2,5 | dash 2,-1]]",
       "c": "Parallel lines never meet, so the two sides are never equal."
      },
      {
       "w": "$2x + 5 = 2x - 1$ asks where the two lines meet",
       "r": "Read each side as the height of a line.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes are $2$, and the intercepts $5$ and $-1$ differ"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "$5 = -1$, which is false",
       "r": "Subtract $2x$ from both sides.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement left is false"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "k": "The first line is always $6$ units higher, since $(2x + 5) - (2x - 1) = 6$. So the gap never closes."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $9 - 2(x - 4) = 3$ and writes $9 - 2x - 8 = 3$. What went wrong?",
     "opts": [
      {
       "t": "Nothing, the line is correct",
       "fb": "Look again at the sign of the last term in the expansion.",
       "ok": false,
       "y": "Did not test the sign of a negative times a negative."
      },
      {
       "t": "They should have worked out $9 - 2$ first",
       "fb": "Multiplying by the bracket comes before subtracting, so 9 has to wait.",
       "ok": false,
       "y": "Thought the subtraction comes before the multiplication by the bracket."
      },
      {
       "t": "$-2 \\times -4$ is $+8$, not $-8$",
       "fb": "The $-2$ multiplies both terms, and a negative times a negative is positive.",
       "ok": true
      },
      {
       "t": "The 4 should not be multiplied",
       "fb": "The number outside multiplies every term in the bracket.",
       "ok": false,
       "y": "Believed the number outside reaches only the variable."
      }
     ],
     "sol": [
      {
       "p": "Expand the bracket yourself and compare term by term. Watch the sign that travels with the $2$."
      },
      {
       "w": "$9 - 2(x) - 2(-4) = 9 - 2x + 8$",
       "r": "Multiply both terms in the bracket by $-2$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = -2$, $b = x$, $c = 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$17 - 2x = 3$",
       "r": "Combine $9 + 8$."
      },
      {
       "w": "$-2x = -14$, so $x = 7$",
       "r": "Subtract $17$ from both sides, then divide by $-2$."
      },
      {
       "k": "In the original, $x = 7$ gives $9 - 2 \\times 3 = 3$. The student's line leads to $x = -1$, which gives $19$ instead."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$7x - 5 = 3x + 19$",
       "sol": [
        {
         "p": "Gather the unknown on the side that has more of it, here the left, so that its coefficient stays positive."
        },
        {
         "w": "$4x - 5 = 19$",
         "r": "Subtract $3x$ from both sides.",
         "m": ""
        },
        {
         "w": "$4x = 24$",
         "r": "Add $5$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{24}{4} = 6$",
         "r": "Divide both sides by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -10 50 | line 7,-5 | dash 3,19 | pt 6,37 w (6, 37)]]",
         "c": "The graphs of the two sides meet at x = 6."
        },
        {
         "k": "Substituting $6$, the left side is $42 - 5$ and the right side is $18 + 19$. Both are $37$."
        }
       ],
       "ans": "$x = 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$3(x + 4) = 5x$",
       "sol": [
        {
         "p": "A bracket hides one of the $x$-terms. Open it, then collect the two $x$-terms on one side."
        },
        {
         "w": "$3x + 12 = 5x$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 3$, $b = x$, $c = 4$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$12 = 2x$",
         "r": "Subtract $3x$ from both sides.",
         "m": ""
        },
        {
         "w": "$x = 6$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "Each side of the original comes to $30$ when $x = 6$."
        }
       ],
       "ans": "$x = 6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "One, none or all",
     "stem": "State whether each equation has one solution, no solution or all real numbers as solutions. If it has one, find it.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$4(2x - 1) - 3x = 5x + 6$",
       "sol": [
        {
         "p": "Three outcomes are possible, so tidy both sides fully and only then compare the $x$-terms."
        },
        {
         "w": "$8x - 4 - 3x = 5x + 6$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ multiplies both $2x$ and $-1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x - 4 = 5x + 6$",
         "r": "Combine $8x - 3x$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$8x$ and $-3x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$-4 = 6$, which is false, so there is no solution",
         "r": "Subtract $5x$ from both sides. The $x$-terms cancel.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "the statement left is false"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "At $x = 1$ the sides are $1$ and $11$. At $x = 2$ they are $6$ and $16$. They stay $10$ apart."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$6 - 2(x - 1) = 8 - 5x$",
       "sol": [
        {
         "p": "Expand with care over the minus sign. If the $x$-terms on the two sides differ, expect exactly one solution."
        },
        {
         "w": "$6 - 2x + 2 = 8 - 5x$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies both $x$ and $-1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$8 - 2x = 8 - 5x$",
         "r": "Combine $6 + 2$.",
         "m": ""
        },
        {
         "w": "$3x = 0$",
         "r": "Add $5x$ to both sides, then subtract $8$.",
         "m": "A1"
        },
        {
         "w": "One solution, $x = 0$",
         "r": "Divide by $3$. Zero is an ordinary solution.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 5 -4 14 | grid | line -2,8 | dash -5,8 | pt 0,8 ne (0, 8)]]",
         "c": "The two sides are equal only at x = 0."
        },
        {
         "k": "At $x = 0$ the left side is $6 - 2(-1) = 8$, and the right side is also $8$."
        }
       ],
       "ans": "One solution, $x = 0$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the unknown numbers",
     "stem": "The equation $a(x + 2) = 6x + b$ contains two constants, $a$ and $b$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$ and $b$ so that every real number is a solution.",
       "sol": [
        {
         "p": "If every real number works, the two sides must be the same expression. So expand, then match them part by part."
        },
        {
         "w": "$ax + 2a = 6x + b$",
         "r": "Expand the left side.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a$ multiplies both $x$ and $2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$a = 6$",
         "r": "Match the numbers in front of $x$.",
         "m": "A1"
        },
        {
         "w": "$b = 2a = 2(6) = 12$",
         "r": "Match the constant terms.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "$6x$ cancels from both sides, and $12 = 12$ is true"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "With $a = 6$ and $b = 12$, try $x = 5$: $6 \\times 7 = 42$ and $30 + 12 = 42$."
        }
       ],
       "ans": "$a = 6$ and $b = 12$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "For which values of $a$ and $b$ is there no solution?",
       "sol": [
        {
         "p": "No solution needs the $x$-terms to cancel while the numbers left over disagree."
        },
        {
         "w": "$a = 6$ and $b \\ne 12$",
         "r": "With $a = 6$, subtracting $6x$ leaves $12 = b$. Make that false.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "$12 = b$ is false when $b \\ne 12$"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "Test $b = 0$: the equation $6x + 12 = 6x$ would need $12 = 0$."
        }
       ],
       "ans": "$a = 6$ and $b \\ne 12$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve the equation when $a = 4$ and $b = 3$.",
       "sol": [
        {
         "p": "Once $a$ and $b$ are given, this is an ordinary equation with a single unknown."
        },
        {
         "w": "$4(x + 2) = 6x + 3$, so $4x + 8 = 6x + 3$",
         "r": "Substitute $a = 4$ and $b = 3$, then expand.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ multiplies both $x$ and $2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5 = 2x$, so $x = \\dfrac{5}{2}$",
         "r": "Subtract $4x$ and $3$ from both sides, then divide by $2$.",
         "m": "A1"
        },
        {
         "k": "At $x = 2.5$ the two sides are $4 \\times 4.5 = 18$ and $15 + 3 = 18$."
        }
       ],
       "ans": "$x = \\dfrac{5}{2}$"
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
   "title": "Proportions, and equations with fractions and decimals",
   "skills": "1.07, 1.08",
   "topic": "Linear equations",
   "uses": [
    1,
    4
   ],
   "goal": "Clear fractions and decimals so that a messy equation becomes an ordinary linear one.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "Fractions make an equation look harder than it is. Multiply **every term** on both sides by a common denominator, and they disappear. What is left is a linear equation like the ones on page 4.\n\nFor decimals, multiply by 10, 100 or 1000 instead."
    },
    {
     "k": "ex",
     "h": "Clear the fractions",
     "t": "Solve $\\dfrac{x}{3} - \\dfrac{x - 2}{4} = 1$.",
     "sol": [
      {
       "p": "Two denominators, $3$ and $4$, are in the way. One multiplication of the whole equation removes both."
      },
      {
       "w": "$12 \\cdot \\dfrac{x}{3} - 12 \\cdot \\dfrac{x-2}{4} = 12 \\cdot 1$",
       "r": "Multiply every term by $12$.",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$12$ is the smallest number that $3$ and $4$ both divide into"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$4x - 3(x - 2) = 12$",
       "r": "Cancel each denominator. Keep a bracket, because the fraction bar was grouping $x - 2$."
      },
      {
       "w": "$4x - 3x + 6 = 12$",
       "r": "Expand the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-3$ multiplies both $x$ and $-2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x + 6 = 12$, so $x = 6$",
       "r": "Combine the $x$-terms, then subtract $6$.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$4x$ and $-3x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Put $6$ back into the question: the fractions become $2$ and $1$, and their difference is $1$."
      }
     ],
     "ans": "$x = 6$"
    },
    {
     "k": "ex",
     "h": "Clear the decimals",
     "t": "Solve $0.4x + 1.25 = 0.15x + 2$.",
     "sol": [
      {
       "p": "The longest decimal has two places, so a single power of ten turns every term into a whole number."
      },
      {
       "w": "$40x + 125 = 15x + 200$",
       "r": "Multiply every term by $100$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$100$ multiplies each term on both sides"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$25x = 75$",
       "r": "Subtract $15x$ and $125$ from both sides."
      },
      {
       "w": "$x = 3$",
       "r": "Divide both sides by $25$."
      },
      {
       "k": "With $x = 3$ both sides of the original are $2.45$: $1.2 + 1.25$ and $0.45 + 2$."
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "k": "text",
     "h": "Proportions",
     "t": "A **proportion** is an equation of the form $\\dfrac{a}{b} = \\dfrac{c}{d}$. Multiplying both sides by $bd$ gives the shortcut called cross multiplying:\n\n$$\\frac{a}{b} = \\frac{c}{d} \\quad\\Rightarrow\\quad ad = bc \\qquad (b \\ne 0,\\ d \\ne 0)$$"
    },
    {
     "k": "ex",
     "h": "A proportion",
     "t": "Solve $\\dfrac{x + 1}{6} = \\dfrac{x - 3}{2}$.",
     "sol": [
      {
       "p": "Each side is one single fraction, so this is a proportion and can be cross multiplied straight away."
      },
      {
       "w": "$2(x + 1) = 6(x - 3)$",
       "r": "Multiply each top by the other bottom, with brackets around the tops.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x + 1$, $b = 6$, $c = x - 3$, $d = 2$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$2x + 2 = 6x - 18$",
       "r": "Expand both brackets.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ and $6$ each multiply both terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$20 = 4x$",
       "r": "Add $18$ to both sides and subtract $2x$."
      },
      {
       "w": "$x = 5$",
       "r": "Divide both sides by $4$."
      },
      {
       "k": "At $x = 5$ both fractions equal $1$: $\\dfrac{6}{6}$ and $\\dfrac{2}{2}$."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "k": "trap",
     "h": "Watch out: cross multiplying is only for proportions",
     "t": "In $\\dfrac{x}{2} + 3 = \\dfrac{x}{5}$, the left side is not a single fraction, so you can't cross multiply. Multiply every term by 10 instead: $5x + 30 = 2x$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step for $\\dfrac{x}{4} + \\dfrac{1}{6} = 2$?",
     "opts": [
      {
       "t": "Multiply only the fractions by 12",
       "fb": "Every term must be multiplied, including the 2, or the two sides stop being equal.",
       "ok": false,
       "y": "Left the whole number out of the multiplication."
      },
      {
       "t": "Multiply every term by 12",
       "fb": "12 is the lowest common multiple of 4 and 6, so both fractions clear.",
       "ok": true
      },
      {
       "t": "Multiply every term by 10",
       "fb": "$4 + 6$ is not a common denominator. You need a number that both 4 and 6 divide into.",
       "ok": false,
       "y": "Added the two denominators to get a multiplier."
      },
      {
       "t": "Cross multiply",
       "fb": "The left side has two terms, so this is not a proportion.",
       "ok": false,
       "y": "Treated a sum on one side as though it were a single fraction."
      }
     ],
     "sol": [
      {
       "p": "Fractions disappear when every term is multiplied by a number that both denominators divide into."
      },
      {
       "w": "Multiples of $4$: $4, 8, 12$. Multiples of $6$: $6, 12$",
       "r": "Find the first multiple that both lists share.",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "it is $12$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$12 \\cdot \\frac{x}{4} + 12 \\cdot \\frac{1}{6} = 12 \\cdot 2$",
       "r": "Multiply **every** term by $12$, including the $2$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$12$ multiplies each term"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$3x + 2 = 24$",
       "r": "Cancel the denominators."
      },
      {
       "w": "$3x = 22$, so $x = \\frac{22}{3}$",
       "r": "Subtract $2$, then divide by $3$."
      },
      {
       "k": "A quick size test: $\\dfrac{22}{3}$ is about $7.33$, a quarter of it is $1.83$, and adding $\\dfrac16$ reaches $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation can be solved by cross multiplying right away?",
     "opts": [
      {
       "t": "$\\dfrac{x + 2}{5} = \\dfrac{x}{3}$",
       "fb": "Each side is a single fraction, so it is a proportion.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x}{5} + 2 = \\dfrac{x}{3}$",
       "fb": "The left side has an extra term. Multiply every term by 15 instead.",
       "ok": false,
       "y": "Ignored the $+2$, which stops the left side from being one fraction."
      },
      {
       "t": "$\\dfrac{x}{5} - \\dfrac{x}{3} = 2$",
       "fb": "Two fractions on the same side do not make a proportion.",
       "ok": false,
       "y": "Saw two fractions without checking that they are on opposite sides."
      },
      {
       "t": "$\\dfrac{x}{5} \\times \\dfrac{x}{3} = 2$",
       "fb": "This is a product of fractions, not two equal ratios.",
       "ok": false,
       "y": "Took any equation with two fractions for a proportion."
      }
     ],
     "sol": [
      {
       "p": "Cross multiplying needs one fraction equal to one fraction. Count the terms on each side of each option."
      },
      {
       "w": "$\\dfrac{a}{b} = \\dfrac{c}{d}$ gives $ad = bc$",
       "r": "State the shape that is needed.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         ""
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$3(x + 2) = 5x$",
       "r": "Apply it to the equation with that shape.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x + 2$, $b = 5$, $c = x$, $d = 3$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$3x + 6 = 5x$, so $x = 3$",
       "r": "Expand, subtract $3x$, then divide by $2$."
      },
      {
       "k": "At $x = 3$ both fractions equal $1$, so the proportion holds."
      }
     ],
     "marks": 1
    },
    {
     "id": "p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student multiplies $\\dfrac{x}{2} - \\dfrac{x + 4}{3} = 1$ by 6 and writes $3x - 2x + 8 = 6$. What is the mistake?",
     "opts": [
      {
       "t": "They should have multiplied by 5",
       "fb": "You need a common multiple of 2 and 3. Adding them doesn't give one.",
       "ok": false,
       "y": "Added the denominators to find a common multiple."
      },
      {
       "t": "The last sign: $-2(x + 4)$ is $-2x - 8$",
       "fb": "The fraction bar groups $x + 4$, so the minus sign applies to both terms.",
       "ok": true
      },
      {
       "t": "The right side should still be 1",
       "fb": "Every term is multiplied by 6, so $6 \\times 1 = 6$ is correct.",
       "ok": false,
       "y": "Thought the right side is left alone when the fractions are cleared."
      },
      {
       "t": "$3x$ should be $2x$",
       "fb": "$6 \\cdot \\frac{x}{2} = 3x$, so that term is correct.",
       "ok": false,
       "y": "Divided $6$ by the wrong denominator."
      }
     ],
     "sol": [
      {
       "p": "Redo the multiplication by $6$ and watch how the minus sign meets each term of $x + 4$."
      },
      {
       "w": "$6 \\cdot \\frac{x}{2} - 6 \\cdot \\frac{x + 4}{3} = 6 \\cdot 1$, so $3x - 2(x + 4) = 6$",
       "r": "Keep a bracket, because the fraction bar groups $x + 4$.",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$6$ is the smallest number that $2$ and $3$ divide into"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$3x - 2x - 8 = 6$",
       "r": "Expand the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies both $x$ and $4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 14$",
       "r": "Combine like terms, then add $8$."
      },
      {
       "k": "With $x = 14$ the two fractions are $7$ and $6$, which differ by $1$ as the equation asks."
      }
     ],
     "marks": 1
    },
    {
     "id": "p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $\\dfrac{3}{x - 2} = \\dfrac{6}{2x - 4}$ leads to $6x - 12 = 6x - 12$. What is the solution set?",
     "opts": [
      {
       "t": "All real numbers except 2",
       "fb": "The two sides always match, but $x = 2$ would make both denominators zero.",
       "ok": true
      },
      {
       "t": "$x = 2$ only",
       "fb": "2 is the one value that is not allowed, because it makes the denominators zero.",
       "ok": false,
       "y": "Picked out the one value that cannot be used."
      },
      {
       "t": "All real numbers",
       "fb": "Almost. Put $x = 2$ into the original denominators and see what happens.",
       "ok": false,
       "y": "Forgot that the starting equation has no value at $x = 2$."
      },
      {
       "t": "No solution",
       "fb": "The last line is true, not false, so there are solutions.",
       "ok": false,
       "y": "Read a true statement as though it were a false one."
      }
     ],
     "sol": [
      {
       "p": "The algebra can end in a true statement, but the original has denominators. So also ask which values are forbidden."
      },
      {
       "w": "$3(2x - 4) = 6(x - 2)$, so $6x - 12 = 6x - 12$",
       "r": "Cross multiply and expand.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = 3$, $b = x - 2$, $c = 6$, $d = 2x - 4$"
        ],
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels.\n$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x - 2 = 0$ when $x = 2$, and $2x - 4 = 0$ when $x = 2$",
       "r": "Find where a denominator is zero.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x = 2$ must be left out"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "All real numbers except $2$",
       "r": "Put the two findings together."
      },
      {
       "k": "Try $x = 5$: both sides of the original equal $1$. At $x = 2$ neither side has a value."
      }
     ],
     "marks": 1
    },
    {
     "id": "p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Proportions and decimals",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{x}{12} = \\dfrac{5}{8}$",
       "sol": [
        {
         "p": "There is one fraction on each side, with $x$ on top. Either cross multiply, or simply undo the division by $12$."
        },
        {
         "h": "Method 1: Cross multiply"
        },
        {
         "w": "$8x = 12 \\times 5 = 60$",
         "r": "Multiply each top by the other bottom.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = x$, $b = 12$, $c = 5$, $d = 8$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x = \\dfrac{60}{8} = \\dfrac{15}{2}$",
         "r": "Divide by $8$, then divide the top and bottom by $4$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac{60}{8} = \\dfrac{15 \\times 4}{2 \\times 4}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "h": "Method 2: Multiply by the denominator of $x$"
        },
        {
         "w": "$x = 12 \\times \\dfrac{5}{8}$",
         "r": "Multiply both sides by $12$ to leave $x$ alone.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{60}{8} = \\dfrac{15}{2}$",
         "r": "Multiply, then divide the top and bottom by $4$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac{60}{8} = \\dfrac{15 \\times 4}{2 \\times 4}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "h": "Then"
        },
        {
         "k": "Dividing $\\dfrac{15}{2}$ by $12$ gives $\\dfrac{15}{24}$, and that reduces to $\\dfrac58$."
        }
       ],
       "ans": "$x = \\dfrac{15}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$0.3x - 1.2 = 0.9$",
       "sol": [
        {
         "p": "The decimals only make the numbers awkward. Clear them first, or carry on with them as they are."
        },
        {
         "h": "Method 1: Clear the decimals"
        },
        {
         "w": "$3x - 12 = 9$",
         "r": "Multiply every term by $10$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$10$ multiplies each term"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$3x = 21$, so $x = 7$",
         "r": "Add $12$ to both sides, then divide by $3$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Work with the decimals"
        },
        {
         "w": "$0.3x = 0.9 + 1.2 = 2.1$",
         "r": "Add $1.2$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{2.1}{0.3} = 7$",
         "r": "Divide both sides by $0.3$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Going forwards from $7$: three tenths of it is $2.1$, and taking $1.2$ away leaves $0.9$."
        }
       ],
       "ans": "$x = 7$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Clear the fractions",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\dfrac{2x - 1}{3} = \\dfrac{x + 5}{4}$",
       "sol": [
        {
         "p": "Here one fraction equals one fraction, so a single cross multiplication removes both denominators."
        },
        {
         "w": "$4(2x - 1) = 3(x + 5)$",
         "r": "Cross multiply, with brackets around each top.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 2x - 1$, $b = 3$, $c = x + 5$, $d = 4$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$8x - 4 = 3x + 15$",
         "r": "Expand both sides.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ and $3$ each multiply both terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x = 19$, so $x = \\dfrac{19}{5}$",
         "r": "Subtract $3x$ and add $4$, then divide by $5$.",
         "m": "A1"
        },
        {
         "k": "With this value of $x$, both fractions in the question work out to $\\dfrac{11}{5}$."
        }
       ],
       "ans": "$x = \\dfrac{19}{5}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\dfrac{x}{2} - \\dfrac{x - 1}{5} = 2$",
       "sol": [
        {
         "p": "Two fractions sit on the same side, so cross multiplying is out. Multiply every term by a common denominator."
        },
        {
         "w": "$10 \\cdot \\dfrac{x}{2} - 10 \\cdot \\dfrac{x - 1}{5} = 10 \\cdot 2$, so $5x - 2(x - 1) = 20$",
         "r": "Multiply every term by $10$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$10$ is the smallest number that $2$ and $5$ divide into"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$5x - 2x + 2 = 20$",
         "r": "Expand the bracket.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies both $x$ and $-1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$3x = 18$, so $x = 6$",
         "r": "Combine like terms, subtract $2$, then divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$5x$ and $-2x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "A value of $6$ turns the left side into $3 - 1$, which equals the $2$ on the right."
        }
       ],
       "ans": "$x = 6$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two taps",
     "stem": "Tap A fills a tank in 6 hours. Tap B fills the same tank in 4 hours.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What fraction of the tank does tap A fill in $t$ hours?",
       "sol": [
        {
         "p": "The whole tank takes $6$ hours. Ask what share of it is filled in just one hour."
        },
        {
         "w": "$\\dfrac{1}{6} \\times t = \\dfrac{t}{6}$",
         "r": "Multiply the share filled in one hour by the number of hours.",
         "m": "A1",
         "rules": [
          [
           "Rate of work",
           "part of the job done $=$ rate $\\times$ time, and the whole job is $1$",
           "the rate of tap A is $\\dfrac16$ of the tank per hour"
          ]
         ],
         "y": "A worker who needs $6$ hours does $\\dfrac16$ of the job in each hour."
        },
        {
         "k": "After $6$ hours the expression gives $\\dfrac{6}{6} = 1$, which is a full tank."
        }
       ],
       "ans": "$\\dfrac{t}{6}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Both taps are open. Write and solve an equation to find how long they take to fill the tank.",
       "sol": [
        {
         "p": "The shares of the two taps add up. The job is done when the total share is $1$, a whole tank."
        },
        {
         "w": "$\\dfrac{t}{6} + \\dfrac{t}{4} = 1$",
         "r": "Add the two shares and set them equal to one tank.",
         "m": "M1",
         "rules": [
          [
           "Rate of work",
           "part of the job done $=$ rate $\\times$ time, and the whole job is $1$",
           "tap B fills $\\dfrac14$ of the tank per hour"
          ]
         ],
         "y": "A worker who needs $6$ hours does $\\dfrac16$ of the job in each hour."
        },
        {
         "w": "$12 \\cdot \\dfrac{t}{6} + 12 \\cdot \\dfrac{t}{4} = 12$, so $2t + 3t = 12$",
         "r": "Multiply every term by $12$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$12$ for $6$ and $4$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$5t = 12$, so $t = \\dfrac{12}{5} = 2.4$ hours, which is $2$ hours $24$ minutes",
         "r": "Combine like terms, divide by $5$, then change $0.4$ h into minutes.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$2t$ and $3t$"
          ],
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$0.4 \\text{ h} \\times \\dfrac{60 \\text{ min}}{1 \\text{ h}} = 24$ min"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all.\nMultiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "f": "[[plot 0 5 0 1.3 | fn 5x/12 ; 0 2.4 | ha 1 | pt 2.4,1 nw (2.4, 1) | xl time t (h) | yl part of tank filled]]",
         "c": "Together the taps fill 5/12 of the tank each hour."
        },
        {
         "k": "Two taps must beat tap B alone, which needs $4$ hours. In $2.4$ hours they fill $0.4$ and $0.6$ of the tank."
        }
       ],
       "ans": "$t = \\dfrac{12}{5}$ hours, which is 2 hours 24 minutes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A drain empties the full tank in 12 hours. How long does it take to fill the tank if the drain is also open?",
       "sol": [
        {
         "p": "The drain works against the taps, so its share is taken away from theirs."
        },
        {
         "w": "$\\dfrac{t}{6} + \\dfrac{t}{4} - \\dfrac{t}{12} = 1$",
         "r": "Subtract the share that the drain removes.",
         "m": "M1",
         "rules": [
          [
           "Rate of work",
           "part of the job done $=$ rate $\\times$ time, and the whole job is $1$",
           "the drain empties $\\dfrac{1}{12}$ of the tank per hour"
          ]
         ],
         "y": "A worker who needs $6$ hours does $\\dfrac16$ of the job in each hour."
        },
        {
         "w": "$2t + 3t - t = 12$, so $4t = 12$ and $t = 3$ hours",
         "r": "Multiply every term by $12$, combine, then divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$12$ for $6$, $4$ and $12$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "k": "In $3$ hours the taps add $\\dfrac12 + \\dfrac34$ of a tank and the drain removes $\\dfrac14$. That leaves exactly $1$."
        }
       ],
       "ans": "$t = 3$ hours"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 15,
   "title": "Rearranging formulas",
   "skills": "N1.23",
   "topic": "Linear equations",
   "uses": [
    4,
    5
   ],
   "goal": "Make any letter in a formula the subject, using the same steps that solve an equation.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "A **formula** links several quantities. To **make a letter the subject** means to rewrite the formula so that this letter is alone on one side.\n\nTreat every other letter as if it were a number. Then undo what was done to your letter, one step at a time, in the opposite order.\n\n[[geo auto | poly 0,0 7,0 7,3 0,3 | side 7,0 0,0 l | side 7,3 7,0 w]]\n\nFor a rectangle, $P = 2l + 2w$ gives the perimeter from the sides. Rearranged, the same formula gives a side from the perimeter."
    },
    {
     "k": "ex",
     "h": "Undo one step at a time",
     "t": "Make $w$ the subject of $P = 2l + 2w$.",
     "sol": [
      {
       "p": "The letter $w$ is multiplied by $2$ and then has $2l$ added. Undo the adding first, then the multiplying."
      },
      {
       "w": "$P - 2l = 2w$",
       "r": "Subtract $2l$ from both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $2l$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$w = \\dfrac{P - 2l}{2}$",
       "r": "Divide both sides by $2$."
      },
      {
       "k": "With $l = 5$ and $w = 3$ the perimeter is $16$, and $\\dfrac{16 - 2(5)}{2} = 3$."
      }
     ],
     "ans": "$w = \\dfrac{P - 2l}{2}$"
    },
    {
     "k": "ex",
     "h": "The letter appears twice",
     "t": "Make $x$ the subject of $ax + b = cx + d$.",
     "sol": [
      {
       "p": "The letter $x$ is on both sides. Collect those terms on one side, then take $x$ out as a common factor."
      },
      {
       "w": "$ax - cx = d - b$",
       "r": "Move the $x$-terms left and the other terms right."
      },
      {
       "w": "$x(a - c) = d - b$",
       "r": "Take out the common factor $x$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x(a - c) = ax - cx$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = \\dfrac{d - b}{a - c}$",
       "r": "Divide both sides by the bracket."
      },
      {
       "k": "With $a = 5$, $c = 2$, $b = 1$, $d = 10$ this gives $x = 3$, and $5(3) + 1 = 2(3) + 10$."
      }
     ],
     "ans": "$x = \\dfrac{d - b}{a - c}$, when $a \\neq c$"
    },
    {
     "k": "ex",
     "h": "A fraction and a square",
     "t": "The volume of a cone is $V = \\dfrac{1}{3}\\pi r^2 h$. Make $h$ the subject.",
     "sol": [
      {
       "p": "The height is only multiplied by other things. Clear the fraction, then divide by everything that sits beside $h$."
      },
      {
       "f": "[[solid cone 3 5 | r r | h h]]",
       "c": "The cone has base radius $r$ and height $h$."
      },
      {
       "w": "$3V = \\pi r^2 h$",
       "r": "Multiply both sides by $3$."
      },
      {
       "w": "$h = \\dfrac{3V}{\\pi r^2}$",
       "r": "Divide both sides by $\\pi r^2$."
      },
      {
       "k": "Put $h = 5$ back with $r = 3$: the volume is $\\dfrac13 \\pi (9)(5) = 15\\pi$, as it was."
      }
     ],
     "ans": "$h = \\dfrac{3V}{\\pi r^2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: divide every term",
     "t": "From $2w = P - 2l$, the result is $w = \\dfrac{P - 2l}{2}$, which is $\\dfrac{P}{2} - l$. Writing $w = \\dfrac{P}{2} - 2l$ divides only one of the two terms."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Make $t$ the subject of $v = u + at$.",
     "opts": [
      {
       "t": "$t = \\dfrac{a}{v - u}$",
       "fb": "Test with numbers: $u = 1$, $a = 2$, $t = 3$.",
       "ok": false,
       "y": "Turned the fraction upside down."
      },
      {
       "t": "$t = v - u - a$",
       "fb": "Ask what operation joins $a$ to $t$.",
       "ok": false,
       "y": "Undid a multiplication by subtracting."
      },
      {
       "t": "$t = \\dfrac{v}{a} - u$",
       "fb": "Dividing by $a$ must reach every term on that side.",
       "ok": false,
       "y": "Divided only one of the two terms by $a$."
      },
      {
       "t": "$t = \\dfrac{v - u}{a}$",
       "fb": "Subtract $u$ first, then divide the whole side by $a$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The letter $t$ is multiplied by $a$, and $u$ is then added. Undo these in reverse order."
      },
      {
       "w": "$v - u = at$",
       "r": "Subtract $u$ from both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $u$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$t = \\dfrac{v - u}{a}$",
       "r": "Divide both sides by $a$."
      },
      {
       "k": "With $u = 1$, $a = 2$, $t = 3$ we get $v = 7$, and $\\dfrac{7 - 1}{2} = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student rearranges $y = 3x + 12$ and writes $x = \\dfrac{y}{3} - 12$. What went wrong?",
     "opts": [
      {
       "t": "The $y$ should not be divided by $3$",
       "fb": "The whole side $y - 12$ is divided.",
       "ok": false,
       "y": "Divided the wrong term only."
      },
      {
       "t": "The $12$ must be divided by $3$ as well",
       "fb": "Every term on that side is divided by $3$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Put $x = 1$ and $y = 15$ into the result.",
       "ok": false,
       "y": "Did not test the rearranged formula with numbers."
      },
      {
       "t": "The $12$ should have been added",
       "fb": "Test $x = 1$, where $y = 15$.",
       "ok": false,
       "y": "Changed the operation instead of fixing the division."
      }
     ],
     "sol": [
      {
       "p": "Rearrange it yourself and compare with the student's line."
      },
      {
       "w": "$y - 12 = 3x$",
       "r": "Subtract $12$ from both sides."
      },
      {
       "w": "$x = \\dfrac{y - 12}{3} = \\dfrac{y}{3} - 4$",
       "r": "Divide the whole side by $3$.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $12$, then divide by $3$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "$x = 1$ gives $y = 15$, and $\\dfrac{15}{3} - 4 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p15-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To make $x$ the subject of $k = \\dfrac{x}{5} - m$, what is the best first step?",
     "opts": [
      {
       "t": "Add $m$ to both sides",
       "fb": "This leaves the term with $x$ alone, ready to clear the fraction.",
       "ok": true
      },
      {
       "t": "Subtract $k$ from both sides",
       "fb": "This moves the wrong term.",
       "ok": false,
       "y": "Moved the side that was already apart from $x$."
      },
      {
       "t": "Divide both sides by $5$",
       "fb": "That makes the fraction smaller, not gone.",
       "ok": false,
       "y": "Divided when the letter was already divided."
      },
      {
       "t": "Multiply only the left side by $5$",
       "fb": "Both sides must change together.",
       "ok": false,
       "y": "Changed one side of an equation and not the other."
      }
     ],
     "sol": [
      {
       "p": "Find what is furthest from $x$ on its side and undo that first."
      },
      {
       "w": "$k + m = \\dfrac{x}{5}$, so $x = 5(k + m)$",
       "r": "Add $m$, then multiply both sides by $5$.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $m$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "With $x = 20$ and $m = 1$, $k = 3$, and $5(3 + 1) = 20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Temperature",
     "stem": "The formula $F = \\dfrac{9}{5}C + 32$ changes degrees Celsius to degrees Fahrenheit.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Make $C$ the subject.",
       "sol": [
        {
         "p": "The letter $C$ is multiplied by a fraction and then has $32$ added. Undo these in reverse order."
        },
        {
         "w": "$F - 32 = \\dfrac{9}{5}C$",
         "r": "Subtract $32$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $32$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$C = \\dfrac{5}{9}(F - 32)$",
         "r": "Multiply both sides by $\\dfrac{5}{9}$.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal",
           "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
           "$a = 9$, $b = 5$"
          ]
         ],
         "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
        },
        {
         "k": "Water boils at $C = 100$, where $F = 212$, and $\\dfrac{5}{9}(180) = 100$."
        }
       ],
       "ans": "$C = \\dfrac{5}{9}(F - 32)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $C$ when $F = 77$.",
       "sol": [
        {
         "p": "Use the rearranged formula, so only arithmetic is left."
        },
        {
         "w": "$C = \\dfrac{5}{9}(77 - 32) = 25$",
         "r": "Substitute $F = 77$.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$F = 77$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "k": "Converting $25$ °C forward again gives $45 + 32 = 77$ °F."
        }
       ],
       "ans": "$25$"
      }
     ],
     "marks": 3
    },
    {
     "id": "p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A trapezoid",
     "stem": "The area of the trapezoid shown is $A = \\dfrac{h}{2}(a + b)$.\n\n[[geo auto | poly 0,0 9,0 6,4 2,4 | side 2,4 6,4 a | side 9,0 0,0 b | dash 2,0 2,4 | side 2,4 2,0 h | rt 2,0 9,0 2,4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Make $h$ the subject.",
       "sol": [
        {
         "p": "The height multiplies a bracket. Clear the $2$, then divide by the whole bracket."
        },
        {
         "w": "$2A = h(a + b)$",
         "r": "Multiply both sides by $2$.",
         "m": "M1"
        },
        {
         "w": "$h = \\dfrac{2A}{a + b}$",
         "r": "Divide both sides by $(a + b)$.",
         "m": "A1"
        },
        {
         "k": "With $a = 4$, $b = 9$, $h = 4$ the area is $26$, and $\\dfrac{52}{13} = 4$."
        }
       ],
       "ans": "$h = \\dfrac{2A}{a + b}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Make $b$ the subject.",
       "sol": [
        {
         "p": "This time the letter is inside the bracket. Remove what multiplies the bracket before touching $a$."
        },
        {
         "w": "$\\dfrac{2A}{h} = a + b$",
         "r": "Multiply by $2$ and divide by $h$.",
         "m": "M1"
        },
        {
         "w": "$b = \\dfrac{2A}{h} - a$",
         "r": "Subtract $a$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $a$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "With $A = 26$, $h = 4$, $a = 4$ this gives $13 - 4 = 9$."
        }
       ],
       "ans": "$b = \\dfrac{2A}{h} - a$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p15-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A letter in two places",
     "stem": "These need the letter to be collected before it can be made the subject.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Make $x$ the subject of $y = \\dfrac{3x + 1}{x - 2}$.",
       "sol": [
        {
         "p": "The letter $x$ is in the top and the bottom. Clear the fraction, gather every $x$-term on one side, then factor."
        },
        {
         "w": "$y(x - 2) = 3x + 1$",
         "r": "Multiply both sides by $x - 2$.",
         "m": "M1"
        },
        {
         "w": "$xy - 3x = 2y + 1$",
         "r": "Expand, then collect the $x$-terms on the left.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$y$ multiplies $x$ and $-2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x(y - 3) = 2y + 1$",
         "r": "Take out the common factor $x$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$x(y - 3) = xy - 3x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = \\dfrac{2y + 1}{y - 3}$",
         "r": "Divide both sides by $y - 3$.",
         "m": "A1"
        },
        {
         "k": "At $x = 3$ the formula gives $y = 10$, and $\\dfrac{21}{7} = 3$."
        }
       ],
       "ans": "$x = \\dfrac{2y + 1}{y - 3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Make $a$ the subject of $ax + 7 = 3a + b$.",
       "sol": [
        {
         "p": "The letter $a$ appears on both sides, once beside $x$ and once beside $3$."
        },
        {
         "w": "$ax - 3a = b - 7$",
         "r": "Collect the $a$-terms on the left.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $3a$ and $7$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$a(x - 3) = b - 7$",
         "r": "Take out the common factor $a$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a(x - 3) = ax - 3a$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$a = \\dfrac{b - 7}{x - 3}$",
         "r": "Divide both sides by $x - 3$.",
         "m": "A1"
        },
        {
         "k": "Choose $x = 5$ and $b = 13$, which gives $a = 3$. Both sides of the first equation are then $22$."
        }
       ],
       "ans": "$a = \\dfrac{b - 7}{x - 3}$"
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
   "title": "One-step inequalities",
   "skills": "1.09, 1.10, 1.11, 1.12",
   "topic": "Linear inequalities",
   "uses": [
    1
   ],
   "goal": "Solve inequalities by adding, subtracting, multiplying and dividing, and know when the sign flips.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "An inequality such as $x + 3 < 7$ asks for **every** number that makes it true. You solve it like an equation, by doing the same thing to both sides.\n\nThere is one difference. When you multiply or divide both sides by a **negative** number, the inequality sign flips."
    },
    {
     "k": "text",
     "h": "Why the sign flips",
     "t": "Start with something true: $2 < 5$. Multiply both sides by $-1$, and each number moves to the opposite side of zero. The number that was further right is now further left.\n\n[[nl -6 6 | Before: {2} U {5} | After: {-2} U {-5}]]\n\nSo $2 < 5$, but $-2 > -5$. Adding, subtracting, and multiplying or dividing by a positive number keep the order, so the sign stays the same.\n\n| What you do to both sides ¦ The sign\n| Add or subtract any number ¦ Stays\n| Multiply or divide by a positive number ¦ Stays\n| Multiply or divide by a negative number ¦ **Flips**"
    },
    {
     "k": "ex",
     "h": "Add or subtract",
     "t": "Solve $x - 4 \\ge -1$ and graph the solution.",
     "sol": [
      {
       "p": "Only a $-4$ keeps $x$ from being alone, and undoing a subtraction never changes the direction of the sign."
      },
      {
       "w": "$x \\ge 3$",
       "r": "Add $4$ to both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $4$ keeps the sign $\\ge$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "f": "[[nl -2 8 | [3,oo)]]",
       "c": "The circle is closed because 3 itself works."
      },
      {
       "k": "The end value gives $3 - 4 = -1$, which is allowed, while $2 - 4 = -2$ is not."
      }
     ],
     "ans": "$x \\ge 3$"
    },
    {
     "k": "ex",
     "h": "Divide by a negative number",
     "t": "Solve $-3x < 12$ and graph the solution.",
     "sol": [
      {
       "p": "$x$ is multiplied by a negative number. Undoing that means dividing by a negative, the one move that turns the sign round."
      },
      {
       "w": "$x > -4$",
       "r": "Divide both sides by $-3$ and turn the sign round.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "dividing by $c = -3$ turns $<$ into $>$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "f": "[[nl -8 2 | (-4,oo)]]",
       "c": "The circle is open because $-4$ gives $12 < 12$, which is false."
      },
      {
       "k": "Test one value on each side of $-4$: $x = 0$ gives $0 < 12$, true, and $x = -5$ gives $15 < 12$, false."
      }
     ],
     "ans": "$x > -4$"
    },
    {
     "k": "trap",
     "h": "Watch out: a negative answer does not mean a flip",
     "t": "In $3x < -12$ you divide by **positive** 3, so $x < -4$ and the sign stays. What matters is the sign of the number you divide by, not the sign of the number on the other side."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which step makes the inequality sign flip?",
     "opts": [
      {
       "t": "Dividing both sides by 2",
       "fb": "2 is positive, so the order stays.",
       "ok": false,
       "y": "Expected every division to reverse the sign, even by a positive number."
      },
      {
       "t": "Adding $-2$ to both sides",
       "fb": "This is the same as subtracting 2. Only multiplying or dividing by a negative flips the sign.",
       "ok": false,
       "y": "Reacted to seeing a negative number, although it is only being added."
      },
      {
       "t": "Dividing both sides by $-2$",
       "fb": "Multiplying or dividing by a negative number reverses the order.",
       "ok": true
      },
      {
       "t": "Subtracting 2 from both sides",
       "fb": "Both numbers move the same distance the same way, so their order stays.",
       "ok": false,
       "y": "Thought that taking away a number can change which side is larger."
      }
     ],
     "sol": [
      {
       "p": "The order of two numbers reverses only when both are multiplied or divided by something negative. Look at what each option uses."
      },
      {
       "w": "$4 < 6$",
       "r": "Start with a true statement to test on."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −6 | seg 1,-0.15 1,0.15 | name 1,-0.65 −5 | seg 2,-0.15 2,0.15 | name 2,-0.65 −4 | seg 3,-0.15 3,0.15 | name 3,-0.65 −3 | seg 4,-0.15 4,0.15 | name 4,-0.65 −2 | seg 5,-0.15 5,0.15 | name 5,-0.65 −1 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 7,-0.15 7,0.15 | name 7,-0.65 1 | seg 8,-0.15 8,0.15 | name 8,-0.65 2 | seg 9,-0.15 9,0.15 | name 9,-0.65 3 | seg 10,-0.15 10,0.15 | name 10,-0.65 4 | seg 11,-0.15 11,0.15 | name 11,-0.65 5 | seg 12,-0.15 12,0.15 | name 12,-0.65 6 | dot 10,0 | name 10,0.7 4 | dot 12,0 | name 12,0.7 6 | dot 4,0 | name 4,0.7 4 ÷ (−2) | dot 3,0 | name 3,1.5 6 ÷ (−2)]]",
       "c": "$6$ is to the right of $4$. After dividing by $-2$ it is on the left."
      },
      {
       "w": "$\\frac{4}{-2} = -2$ and $\\frac{6}{-2} = -3$",
       "r": "Divide both sides by $-2$."
      },
      {
       "w": "$-2 > -3$",
       "r": "Compare the results. The order has turned round.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$a = 4$, $b = 6$, $c = -2$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "k": "On a number line, $-2$ lies to the right of $-3$, although $4$ lies to the left of $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "How should you start solving $\\dfrac{x}{-5} \\le 2$?",
     "opts": [
      {
       "t": "Add 5 to both sides",
       "fb": "$x$ is divided by $-5$. Adding 5 does not undo that.",
       "ok": false,
       "y": "Tried to undo a division by using an addition."
      },
      {
       "t": "Multiply both sides by $-5$ and flip the sign",
       "fb": "This undoes the division. The number is negative, so the sign flips.",
       "ok": true
      },
      {
       "t": "Multiply both sides by $-5$ and keep the sign",
       "fb": "Multiplying by a negative number reverses the order.",
       "ok": false,
       "y": "Undid the division correctly but left the direction of the sign as it was."
      },
      {
       "t": "Multiply both sides by 5 and flip the sign",
       "fb": "Multiplying by 5 leaves $-x$, and 5 is positive, so the sign would not flip.",
       "ok": false,
       "y": "Multiplied by $5$, which leaves $-x$ and gives no reason to flip."
      }
     ],
     "sol": [
      {
       "p": "To free $x$, undo the division by $-5$. The sign of that number decides what happens to the inequality."
      },
      {
       "w": "$\\dfrac{x}{-5} \\times (-5) \\ge 2 \\times (-5)$",
       "r": "Multiply both sides by $-5$ and turn the sign round.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -5$, so $\\le$ becomes $\\ge$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$x \\ge -10$",
       "r": "Work out both sides."
      },
      {
       "f": "[[nl -14 4 2 | [-10,oo)]]",
       "c": ""
      },
      {
       "k": "A number from the answer, $x = 0$, gives $0 \\le 2$. One outside it, $x = -15$, gives $3 \\le 2$, false."
      }
     ],
     "marks": 1
    },
    {
     "id": "p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $5x > -20$ and writes $x < -4$. What went wrong?",
     "opts": [
      {
       "t": "The sign flipped, but 5 is positive",
       "fb": "Only the number you divide by matters. $-20$ being negative does not cause a flip.",
       "ok": true
      },
      {
       "t": "Nothing, the answer is correct",
       "fb": "Test $x = 0$: $5(0) > -20$ is true, but 0 is not in the student's answer.",
       "ok": false,
       "y": "Accepted a flip just because a negative number appears, without testing."
      },
      {
       "t": "$-20 \\div 5$ is 4",
       "fb": "A negative divided by a positive is negative, so $-4$ is right.",
       "ok": false,
       "y": "Dropped the negative sign when dividing by a positive number."
      },
      {
       "t": "They should have subtracted 5",
       "fb": "$5x$ means 5 times $x$, so dividing is the right step.",
       "ok": false,
       "y": "Read $5x$ as $5$ added to $x$."
      }
     ],
     "sol": [
      {
       "p": "Find the number that was divided by, and check its sign. The sign on the other side plays no part."
      },
      {
       "w": "$\\dfrac{5x}{5} > \\dfrac{-20}{5}$",
       "r": "Divide both sides by $5$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 5$ keeps $>$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$x > -4$",
       "r": "Work out each side."
      },
      {
       "f": "[[nl -10 4 1 | (-4,oo)]]",
       "c": ""
      },
      {
       "k": "Try $x = 0$: $5(0) > -20$ is true, yet $0 < -4$ is false. So the student's answer misses a solution."
      }
     ],
     "marks": 1
    },
    {
     "id": "p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You find that $x > 3$. Which statement is true?",
     "opts": [
      {
       "t": "3.01 is a solution, but 3 is not",
       "fb": "Every number greater than 3 works, however close it is. 3 itself does not.",
       "ok": true
      },
      {
       "t": "4 is the smallest solution",
       "fb": "$x$ does not have to be a whole number. 3.5 works too.",
       "ok": false,
       "y": "Counted only whole numbers as possible solutions."
      },
      {
       "t": "3 is the smallest solution",
       "fb": "The sign is $>$, so 3 is not included.",
       "ok": false,
       "y": "Included the boundary although the sign has no \"equal to\" part."
      },
      {
       "t": "There are 3 solutions",
       "fb": "There are infinitely many. The 3 marks where they begin.",
       "ok": false,
       "y": "Read the number $3$ as a count of answers."
      }
     ],
     "sol": [
      {
       "p": "The sign is strict. Think about which numbers very close to $3$ pass and which fail."
      },
      {
       "f": "[[nl 0 8 | (3,oo)]]",
       "c": "Draw the solution. The circle is open because $3$ is left out."
      },
      {
       "w": "$3.01 > 3$ is true, and $3 > 3$ is false",
       "r": "Test each number in the inequality.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "substitute $3.01$, then $3$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "Numbers even closer also pass, such as $3.0001 > 3$, so there is no smallest solution."
      }
     ],
     "marks": 1
    },
    {
     "id": "p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One step each",
     "stem": "Solve each inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$x + 9 \\le 4$",
       "sol": [
        {
         "p": "One addition stands between $x$ and the answer, so undo it with a subtraction."
        },
        {
         "w": "$x \\le 4 - 9$, so $x \\le -5$",
         "r": "Subtract $9$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $9$ keeps $\\le$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "f": "[[nl -10 2 1 | (-oo,-5]]]",
         "c": ""
        },
        {
         "k": "The boundary fits: $-5 + 9 = 4$. A larger value such as $-4$ gives $5$, which is too big."
        }
       ],
       "ans": "$x \\le -5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$6x > 42$",
       "sol": [
        {
         "p": "Here $x$ is multiplied by a positive number, so dividing is safe and the direction holds."
        },
        {
         "w": "$x > \\dfrac{42}{6}$, so $x > 7$",
         "r": "Divide both sides by $6$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 6$ keeps $>$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[nl 2 14 1 | (7,oo)]]",
         "c": ""
        },
        {
         "k": "At $x = 8$ the left side is $48 > 42$. At $x = 7$ it is exactly $42$, which is not greater."
        }
       ],
       "ans": "$x > 7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$-4x \\ge 10$",
       "sol": [
        {
         "p": "The number on $x$ is negative. Divide by it, and remember what a negative divisor does to the sign."
        },
        {
         "w": "$\\dfrac{-4x}{-4} \\le \\dfrac{10}{-4}$",
         "r": "Divide both sides by $-4$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -4$, so $\\ge$ becomes $\\le$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$x \\le -\\dfrac{5}{2}$",
         "r": "Divide the top and bottom of the fraction by $2$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac{10}{4} = \\dfrac{5 \\times 2}{2 \\times 2}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "f": "[[nl -6 2 1 | (-oo,-2.5]]]",
         "c": ""
        },
        {
         "k": "Since $-4(-3) = 12 \\ge 10$, the value $-3$ works. The value $0$ gives $0 \\ge 10$, false."
        }
       ],
       "ans": "$x \\le -\\dfrac{5}{2}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve and test",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $-\\dfrac{2}{3}x < 8$.",
       "sol": [
        {
         "p": "The coefficient is a negative fraction. Clear it in one move with its reciprocal, or in two moves, watching each sign."
        },
        {
         "h": "Method 1: Multiply by the reciprocal"
        },
        {
         "w": "$x > 8 \\times \\left(-\\dfrac{3}{2}\\right)$",
         "r": "Multiply both sides by $-\\frac{3}{2}$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -\\dfrac32$, so $<$ becomes $>$"
          ],
          [
           "Reciprocal",
           "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
           "$-\\dfrac23$ times $-\\dfrac32$ is $1$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$.\n$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
        },
        {
         "w": "$x > -12$",
         "r": "Work out $\\frac{8 \\times 3}{2} = 12$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Two steps"
        },
        {
         "w": "$-2x < 24$",
         "r": "Multiply both sides by $3$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = 3$, so the sign stays"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$x > -12$",
         "r": "Divide both sides by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -2$, so $<$ becomes $>$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "h": "Then"
        },
        {
         "f": "[[nl -16 2 2 | (-12,oo)]]",
         "c": ""
        },
        {
         "k": "At the boundary, $-\\dfrac23 (-12) = 8$, which is exactly the number on the right."
        }
       ],
       "ans": "$x > -12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Test one number from your solution and one number outside it to show that the direction is right.",
       "sol": [
        {
         "p": "A test needs one number that should work and one that should not, on opposite sides of $-12$."
        },
        {
         "w": "Inside, $x = 0$: $\\; -\\dfrac{2}{3}(0) = 0$, and $0 < 8$ is true",
         "r": "Choose an easy number greater than $-12$.",
         "m": "A1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "substitute $x = 0$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "w": "Outside, $x = -15$: $\\; -\\dfrac{2}{3}(-15) = 10$, and $10 < 8$ is false",
         "r": "Choose a number less than $-12$.",
         "m": "A1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "substitute $x = -15$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "k": "Exactly at $-12$ the left side equals $8$, so this is where true changes to false."
        }
       ],
       "ans": "The direction is right"
      }
     ],
     "marks": 4
    },
    {
     "id": "p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown signs",
     "stem": "It is given that $a < b$, and that neither number is zero.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Decide whether $5 - a > 5 - b$ is always, sometimes or never true. Explain why.",
       "sol": [
        {
         "p": "Compare $-a$ with $-b$ first, because the $5$ is added to both and cannot change their order."
        },
        {
         "w": "$a < b$, so $-a > -b$",
         "r": "Multiply both sides by $-1$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -1$, so the sign flips"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$5 - a > 5 - b$, so it is always true",
         "r": "Add $5$ to both sides. This works for any $a < b$.",
         "m": "R1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $5$ keeps $>$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "k": "With $a = -3$ and $b = 2$, the two sides are $8$ and $3$, and $8 > 3$."
        }
       ],
       "ans": "Always true"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Decide whether $\\dfrac{1}{a} > \\dfrac{1}{b}$ is always, sometimes or never true. Support your answer with examples.",
       "sol": [
        {
         "p": "Taking reciprocals behaves differently for different signs, so try numbers of the same sign and then of mixed signs."
        },
        {
         "w": "$a = 2$, $b = 4$: $\\; \\dfrac{1}{2} > \\dfrac{1}{4}$ is true",
         "r": "Try two positive numbers.",
         "m": "M1"
        },
        {
         "w": "$a = -2$, $b = 4$: $\\; -\\dfrac{1}{2} > \\dfrac{1}{4}$ is false",
         "r": "Try numbers with different signs.",
         "m": "M1"
        },
        {
         "w": "Sometimes true",
         "r": "One true case and one false case show that it depends on the numbers.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 5 -4 4 | fn 1/x ; -5 -0.2 | fn 1/x ; 0.2 5 | grid]]",
         "c": "The graph of y = 1/x falls on each side of 0, but it jumps up from the negative side to the positive side."
        },
        {
         "k": "Two negative numbers agree with the first case: $a = -4$, $b = -2$ gives $-\\dfrac14 > -\\dfrac12$, true."
        }
       ],
       "ans": "Sometimes true"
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
   "title": "Multi-step inequalities",
   "skills": "1.13",
   "topic": "Linear inequalities",
   "uses": [
    4,
    6
   ],
   "goal": "Solve inequalities with brackets and with variables on both sides.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "A multi-step inequality uses the same steps as a linear equation: expand, collect the variable on one side, then divide. Only the last step can flip the sign, and only if you multiply or divide by a negative number.\n\nYou can often avoid the flip by collecting the variable on the side where its coefficient stays **positive**."
    },
    {
     "k": "ex",
     "h": "Variables on both sides",
     "t": "Solve $2(x - 5) > 6x + 2$.",
     "sol": [
      {
       "p": "$x$ sits on both sides. Collect it where its coefficient ends up positive, and no flip will be needed."
      },
      {
       "w": "$2x - 10 > 6x + 2$",
       "r": "Expand the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 2$, $b = x$, $c = 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-10 > 4x + 2$",
       "r": "Subtract $2x$ from both sides, so that $4x$ is positive.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $2x$ keeps the sign"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$-12 > 4x$",
       "r": "Subtract $2$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $2$ keeps the sign"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$-3 > x$",
       "r": "Divide both sides by $4$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 4$ keeps the sign"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$x < -3$",
       "r": "Read it from the other end. The sign still points at $x$."
      },
      {
       "f": "[[nl -8 2 | (-oo,-3)]]",
       "c": "Open circle at $-3$, shaded to the left."
      },
      {
       "k": "At $x = -4$ the original reads $-18 > -22$, true. At $x = 0$ it reads $-10 > 2$, false."
      }
     ],
     "ans": "$x < -3$"
    },
    {
     "k": "text",
     "h": "Reading it backwards",
     "t": "$-3 > x$ and $x < -3$ say the same thing. The small end of the sign points at $x$ both times. Write your answer with $x$ first, because it is easier to read and to graph."
    },
    {
     "k": "ex",
     "h": "A word problem",
     "t": "A taxi costs 35 baht plus 7 baht for each kilometer. Nok has 126 baht. How far can Nok travel?",
     "sol": [
      {
       "p": "\"Has $126$ baht\" sets a ceiling on the cost. Write the cost in terms of the distance, then cap it."
      },
      {
       "w": "$35 + 7d \\le 126$",
       "r": "Let $d$ be the distance in km. The cost can be at most what Nok has.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most $126$\" means $\\le 126$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$7d \\le 91$",
       "r": "Subtract $35$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $35$ keeps $\\le$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$d \\le 13$",
       "r": "Divide both sides by $7$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 7$ keeps $\\le$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[plot 0 20 0 175 | grid | line 7,35 | dash 0,126 | pt 13,126 se (13, 126) | guide 13,126 13,0 | xl distance d (km) | yl cost (baht)]]",
       "c": "The cost stays at or below $126$ baht up to $13$ km."
      },
      {
       "k": "A $13$ km ride costs $35 + 7 \\times 13 = 126$ baht, all of Nok's money. At $14$ km it is $133$ baht."
      }
     ],
     "ans": "At most 13 km"
    },
    {
     "k": "text",
     "h": "Special cases",
     "t": "As with equations, the variable can cancel.\n\n- $2x + 1 < 2x + 5$ leaves $1 < 5$, which is always true. The solution is **all real numbers**.\n- $2x + 9 < 2x + 5$ leaves $9 < 5$, which is never true. There is **no solution**."
    },
    {
     "k": "trap",
     "h": "Watch out: words into symbols",
     "t": "\"At least 5\" means $x \\ge 5$, because 5 is the least it can be. \"At most 5\" means $x \\le 5$. Test a number: if you need at least 5 baht, is 8 enough?\n\n[[nl 0 10 | x ≥ 5: [5,oo) | x ≤ 5: (-oo,5]]]"
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which first step for $3x + 4 < 8x - 11$ avoids dividing by a negative number later?",
     "opts": [
      {
       "t": "Subtract $8x$ from both sides",
       "fb": "This is allowed, but it leaves $-5x$, so you would have to flip the sign later.",
       "ok": false,
       "y": "Chose a move that is allowed but leaves $-5x$ behind."
      },
      {
       "t": "Subtract $3x$ from both sides",
       "fb": "This leaves $4 < 5x - 11$, where the coefficient of $x$ is positive.",
       "ok": true
      },
      {
       "t": "Divide both sides by 3",
       "fb": "This creates fractions in every other term.",
       "ok": false,
       "y": "Divided too early and created fractions in every other term."
      },
      {
       "t": "Subtract 8 from both sides",
       "fb": "The 8 multiplies $x$, so subtracting 8 doesn't remove it.",
       "ok": false,
       "y": "Tried to remove the number multiplying $x$ by subtracting it."
      }
     ],
     "sol": [
      {
       "p": "A flip happens only when you divide by a negative. So keep the $x$-terms on the side that has more of them."
      },
      {
       "w": "$4 < 5x - 11$",
       "r": "Subtract $3x$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $3x$ keeps $<$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$15 < 5x$",
       "r": "Add $11$ to both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $11$ keeps $<$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$3 < x$, so $x > 3$",
       "r": "Divide both sides by $5$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 5$ keeps the sign"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl -2 8 1 | (3,oo)]]",
       "c": "The solution, x > 3."
      },
      {
       "k": "The value $x = 4$ turns the original into $16 < 21$, true. The value $x = 2$ gives $10 < 5$, false."
      }
     ],
     "marks": 1
    },
    {
     "id": "p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "You reach $-6 \\ge x$. Which answer says the same thing?",
     "opts": [
      {
       "t": "$x \\le 6$",
       "fb": "You only swapped sides, so the number keeps its sign.",
       "ok": false,
       "y": "Changed the sign of the number, although nothing was multiplied by $-1$."
      },
      {
       "t": "$x < -6$",
       "fb": "The original includes $-6$, so the new one must too.",
       "ok": false,
       "y": "Lost the \"equal to\" part while swapping the sides."
      },
      {
       "t": "$x \\le -6$",
       "fb": "The sign still points at $x$. $x$ is less than or equal to $-6$.",
       "ok": true
      },
      {
       "t": "$x \\ge -6$",
       "fb": "Swapping the sides without turning the sign round changes the meaning.",
       "ok": false,
       "y": "Swapped the two sides but left the sign facing the same way on the page."
      }
     ],
     "sol": [
      {
       "p": "Swapping the two sides means reading the statement from right to left. The open end of the sign must still face the same quantity."
      },
      {
       "w": "$-6 \\ge x$ means \"$-6$ is greater than or equal to $x$\"",
       "r": "Read it in words."
      },
      {
       "w": "$x \\le -6$",
       "r": "Say the same thing starting from $x$."
      },
      {
       "f": "[[nl -12 0 2 | (-oo,-6]]]",
       "c": "Both forms describe this graph."
      },
      {
       "k": "Try $x = -10$: it fits $-6 \\ge x$, and it fits $x \\le -6$ too."
      }
     ],
     "marks": 1
    },
    {
     "id": "p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving an inequality leads to $0 > 4$. What is the solution?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "That would need a statement that is always true, such as $0 < 4$.",
       "ok": false,
       "y": "Treated a false statement as one that is always true."
      },
      {
       "t": "$x = 0$",
       "fb": "The 0 is what is left after the $x$-terms cancel. It isn't a value of $x$.",
       "ok": false,
       "y": "Read the $0$ as a value of $x$."
      },
      {
       "t": "$x > 4$",
       "fb": "The variable has cancelled, so $x$ is not being compared with 4.",
       "ok": false,
       "y": "Put $x$ back into a line where it no longer appears."
      },
      {
       "t": "No solution",
       "fb": "The statement is false whatever $x$ is, so no number works.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The $x$-terms are gone. What remains is a plain statement about numbers, so judge whether it is true."
      },
      {
       "f": "[[plot -4 4 -2 8 | grid | line 1,1 | dash 1,5]]",
       "c": "An example, x + 1 > x + 5. The solid line is never above the dashed line."
      },
      {
       "w": "$0 > 4$ is false, and there is no $x$ in it",
       "r": "Judge the statement that is left.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "$0 > 4$ is false"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "w": "No solution",
       "r": "No value of $x$ can change a false statement into a true one."
      },
      {
       "k": "For example, $x + 1 > x + 5$ leads here, and at $x = 100$ it claims $101 > 105$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p7-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A lift can carry **at most** 900 kg. It holds $n$ boxes of 60 kg and a worker of 80 kg. Which inequality fits?",
     "opts": [
      {
       "t": "$140n \\le 900$",
       "fb": "There is only one worker, so the 80 is not multiplied by $n$.",
       "ok": false,
       "y": "Gave every box its own worker."
      },
      {
       "t": "$60n + 80 \\le 900$",
       "fb": "The total can equal 900 but can't go above it.",
       "ok": true
      },
      {
       "t": "$60n + 80 < 900$",
       "fb": "\"At most 900\" allows exactly 900.",
       "ok": false,
       "y": "Shut out a load of exactly $900$ kg, which is still allowed."
      },
      {
       "t": "$60n + 80 \\ge 900$",
       "fb": "This says the load must be 900 kg or more.",
       "ok": false,
       "y": "Read \"at most\" as if it meant \"at least\"."
      }
     ],
     "sol": [
      {
       "p": "Find the total mass in the lift first, then turn the words \"at most\" into a sign."
      },
      {
       "w": "$60n + 80$",
       "r": "Add the mass of $n$ boxes to the mass of the worker."
      },
      {
       "f": "[[geo auto 330 110 | poly 0,0 7.6,0 7.6,1.2 0,1.2 | name 3.8,0.6 60n | part 7.6,0 9.2,0 9.2,1.2 7.6,1.2 | name 8.4,0.6 80 | dim 0,1.2 10.4,1.2 at most 900 kg | seg 10.4,-0.2 10.4,1.4 | seg 5.2,2.313 5.2,2.313]]",
       "c": "The boxes and the worker together cannot pass the limit."
      },
      {
       "w": "$60n + 80 \\le 900$",
       "r": "Put the limit on the total.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most $900$\" means $\\le 900$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$60n \\le 820$, so $n \\le 13\\frac{2}{3}$",
       "r": "Subtract $80$, then divide by $60$. The lift can take $13$ boxes.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $80$ keeps $\\le$"
        ],
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 60$ keeps $\\le$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays.\nA positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "Thirteen boxes make $780 + 80 = 860$ kg, which is allowed. Fourteen make $920$ kg, which is too heavy."
      }
     ],
     "marks": 1
    },
    {
     "id": "p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two steps",
     "stem": "Solve each inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$4x - 7 \\ge 13$",
       "sol": [
        {
         "p": "Peel away the $-7$ first and then the $4$. Neither move turns the sign, since the divisor is positive."
        },
        {
         "w": "$4x \\ge 20$",
         "r": "Add $7$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $7$ keeps $\\ge$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x \\ge \\dfrac{20}{4}$, so $x \\ge 5$",
         "r": "Divide both sides by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 4$ keeps $\\ge$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[nl 0 10 1 | [5,oo)]]",
         "c": ""
        },
        {
         "k": "At $x = 5$ the left side is exactly $13$. At $x = 6$ it is $17$, which also passes."
        }
       ],
       "ans": "$x \\ge 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$9 - 2x < 1$",
       "sol": [
        {
         "p": "The $x$-term is being subtracted. Either divide by the negative and flip, or move it across so that it turns positive."
        },
        {
         "h": "Method 1: Divide by a negative number"
        },
        {
         "w": "$-2x < -8$",
         "r": "Subtract $9$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $9$ keeps $<$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x > \\dfrac{-8}{-2}$, so $x > 4$",
         "r": "Divide both sides by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -2$, so $<$ becomes $>$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "h": "Method 2: Keep $x$ positive"
        },
        {
         "w": "$9 < 1 + 2x$",
         "r": "Add $2x$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $2x$ keeps $<$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$8 < 2x$, so $4 < x$ and $x > 4$",
         "r": "Subtract $1$, then divide by $2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 2$ keeps the sign"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "h": "Then"
        },
        {
         "f": "[[nl 0 10 1 | (4,oo)]]",
         "c": ""
        },
        {
         "k": "Substituting $5$ gives $9 - 10 = -1 < 1$, while $3$ gives $3$, which is not below $1$."
        }
       ],
       "ans": "$x > 4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Brackets on both sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $3(2x - 1) - 4 \\le 8x + 5$.",
       "sol": [
        {
         "p": "Tidy the left side first. Then collect $x$ on the right, where there is more of it."
        },
        {
         "w": "$6x - 3 - 4 \\le 8x + 5$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies both $2x$ and $-1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$6x - 7 \\le 8x + 5$",
         "r": "Combine $-3 - 4$.",
         "m": "A1"
        },
        {
         "w": "$-12 \\le 2x$",
         "r": "Subtract $6x$ and $5$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting keeps $\\le$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$-6 \\le x$, so $x \\ge -6$",
         "r": "Divide by $2$, then write $x$ first.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 2$ keeps the sign"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[nl -10 2 1 | [-6,oo)]]",
         "c": ""
        },
        {
         "k": "At $x = -6$ both sides are $-43$, so the boundary is right. At $x = 0$ it reads $-7 \\le 5$, true."
        }
       ],
       "ans": "$x \\ge -6$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write down the smallest **integer** that is a solution.",
       "sol": [
        {
         "p": "The question wants one whole number, so see whether the end of the solution set is included."
        },
        {
         "w": "$x \\ge -6$ includes $-6$, so the smallest integer is $-6$",
         "r": "Look at the sign at the end of the set.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "$\\ge$ means \"at least\", so $-6$ itself counts"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "One lower, at $x = -7$, the sides are $-49$ and $-51$, and $-49 \\le -51$ is false."
        }
       ],
       "ans": "$-6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Compare two gyms",
     "stem": "Gym A charges 1,500 baht to join and 900 baht each month. Gym B charges 300 baht to join and 1,100 baht each month.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write and solve an inequality to find when gym A is cheaper in total.",
       "sol": [
        {
         "p": "\"Cheaper\" compares two totals that both grow with time. Write each total, then ask when one is smaller."
        },
        {
         "w": "A: $1500 + 900m$, $\\;$ B: $300 + 1100m$",
         "r": "Let $m$ be the number of months. Add the joining fee to the monthly charges.",
         "m": "M1"
        },
        {
         "w": "$1500 + 900m < 300 + 1100m$",
         "r": "Write that the total for gym A is less.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"cheaper\" means $<$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$1200 < 200m$",
         "r": "Subtract $900m$ and $300$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting keeps $<$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$6 < m$, so gym A is cheaper for more than $6$ months",
         "r": "Divide both sides by $200$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 200$ keeps the sign"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[plot 0 12 0 14000 | line 900,1500 | dash 1100,300 | pt 6,6900 nw (6, 6900) | tag 11,11400 s A | tag 10.4,11740 nw B | xl months m | yl total cost (baht)]]",
         "c": "After 6 months, line A is below line B."
        },
        {
         "k": "At $6$ months both gyms total $6900$ baht. At $7$ months A costs $7800$ and B costs $8000$."
        }
       ],
       "ans": "Gym A is cheaper for more than 6 months"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Gym B wants to change its monthly price so that gym A is **never** cheaper, however long someone stays. What is the highest whole number of baht it can charge each month? Explain.",
       "sol": [
        {
         "p": "Put an unknown price in place of $1100$. Then look at which side of the inequality can still grow large."
        },
        {
         "w": "$1500 + 900m < 300 + pm$, so $1200 < (p - 900)m$",
         "r": "Let $p$ be the monthly price at gym B. Gym A is cheaper when this holds.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $900m$ and $300$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "If $p \\le 900$ the right side is never positive, so the highest price is $900$ baht",
         "r": "Ask when the right side can ever pass $1200$. A price above $900$ lets it grow.",
         "m": "R1"
        },
        {
         "k": "At $p = 900$ gym B stays $1200$ baht cheaper for ever. At $p = 901$, gym A wins after $1200$ months."
        }
       ],
       "ans": "$900$ baht"
      }
     ],
     "marks": 6
    },
    {
     "id": "p7-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A discount that starts part-way",
     "stem": "A printer charges $150$ baht for each T-shirt. If the cost before discount is **at least** $3000$ baht, the printer takes $600$ baht off the total. A club can pay **at most** $3300$ baht. Let $n$ be the number of T-shirts.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which values of $n$ does the discount apply?",
       "sol": [
        {
         "p": "The rule for the discount is about the cost before it, so write that cost and compare it with the threshold."
        },
        {
         "w": "$150n \\ge 3000$",
         "r": "Write the condition for the discount.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at least $3000$\" means $\\ge 3000$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$n \\ge 20$",
         "r": "Divide both sides by $150$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 150$ keeps $\\ge$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "Twenty shirts cost exactly $3000$ baht, which reaches the threshold."
        }
       ],
       "ans": "$n \\ge 20$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "For which values of $n$ can the club pay? Treat orders with and without the discount separately.",
       "sol": [
        {
         "p": "The price follows two different rules, one on each side of $20$ shirts. Solve each case only where its rule applies."
        },
        {
         "w": "Without the discount, $n < 20$: $\\; 150n \\le 3300$, so $n \\le 22$",
         "r": "Write the first case.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 150$ keeps $\\le$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "Every order with $1 \\le n \\le 19$ fits",
         "r": "Keep only the values that are also below $20$.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "$n < 20$ AND $n \\le 22$"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "With the discount, $n \\ge 20$: $\\; 150n - 600 \\le 3300$, so $150n \\le 3900$",
         "r": "Write the second case and add $600$.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $600$ keeps $\\le$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$n \\le 26$, so $20 \\le n \\le 26$ fits. Together, $1 \\le n \\le 26$",
         "r": "Divide by $150$, then join the two cases.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 150$ keeps $\\le$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[plot 0 30 0 4500 | dots 5,750 10,1500 15,2250 19,2850 20,2400 23,2850 26,3300 27,3450 | dash 0,3300 | tag 20,2400 se 20 shirts | tag 26,3300 nw 26 shirts | xl number of shirts n | yl amount paid (baht) | step 5 500]]",
         "c": "Some orders and what they cost. The amount drops when the discount starts, then climbs to the limit."
        },
        {
         "k": "$19$ shirts cost $2850$ baht. $20$ shirts cost $3000 - 600 = 2400$ baht. Both are allowed."
        }
       ],
       "ans": "$1 \\le n \\le 26$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What is the greatest number of T-shirts the club can order? Justify your answer.",
       "sol": [
        {
         "p": "Test the last value that fits and the one after it."
        },
        {
         "w": "$26$ shirts cost $3300$ baht, and $27$ shirts cost $3450$ baht, which is too much",
         "r": "Compare both amounts with $3300$.",
         "m": "R1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at most $3300$\" allows exactly $3300$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "The amount paid keeps rising after $20$ shirts, so no larger order can fit."
        }
       ],
       "ans": "$26$"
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
   "title": "Interval, inequality and number line forms",
   "skills": "1.14",
   "topic": "Linear inequalities",
   "uses": [
    7
   ],
   "goal": "Move between three ways of writing the same set of numbers.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "A set of solutions can be written in three ways. Being able to switch between them makes compound and absolute value inequalities much easier.\n\n| Inequality ¦ Interval ¦ Number line\n| $x > 2$ ¦ $(2, \\infty)$ ¦ [[nl -2 6 | (2,oo)]]\n| $x \\le 2$ ¦ $(-\\infty, 2]$ ¦ [[nl -2 6 | (-oo,2]]]\n| $-1 \\le x < 4$ ¦ $[-1, 4)$ ¦ [[nl -2 6 | [-1,4)]]"
    },
    {
     "k": "text",
     "h": "Reading the symbols",
     "t": "- A **square bracket** and a **closed circle** mean that the endpoint is included. They match $\\le$ and $\\ge$.\n- A **round bracket** and an **open circle** mean that the endpoint is left out. They match $<$ and $>$.\n- **Infinity** always takes a round bracket, because it is not a number you can reach.\n- Write the smaller number first, exactly as it sits on the number line."
    },
    {
     "k": "ex",
     "h": "From solving to all three forms",
     "t": "Solve $5 - 2x \\ge 11$. Give the solution in all three forms.",
     "sol": [
      {
       "p": "Solve as usual, watching for a negative divisor. Then write the same set as an interval and as a picture."
      },
      {
       "w": "$-2x \\ge 6$",
       "r": "Subtract $5$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $5$ keeps $\\ge$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x \\le -3$",
       "r": "Divide both sides by $-2$ and flip the sign.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -2$, so $\\ge$ becomes $\\le$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$(-\\infty, -3]$",
       "r": "Turn the inequality into an interval.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$-3$ is included, so it takes $]$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl -8 2 | (-oo,-3]]]",
       "c": "Closed circle at $-3$, shaded to the left."
      },
      {
       "k": "The value $x = -4$ gives $13 \\ge 11$, true, and $x = 0$ gives $5 \\ge 11$, false."
      }
     ],
     "ans": "$x \\le -3$, or $(-\\infty, -3]$"
    },
    {
     "k": "ex",
     "h": "From a graph to symbols",
     "t": "Write this set as an inequality and as an interval.\n\n[[nl -5 5 | (-3,1]]]",
     "sol": [
      {
       "p": "Read the picture one end at a time: where the shading stops, and whether each circle is filled."
      },
      {
       "w": "$x > -3$ and $x \\le 1$",
       "r": "Turn each circle into a sign.",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "open at $-3$, closed at $1$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "$-3 < x \\le 1$",
       "r": "Join the two with $x$ in the middle.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND, since both statements hold at once"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "$(-3, 1]$",
       "r": "Copy each end into a bracket.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "round at $-3$, square at $1$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The number $0$ is shaded and fits both forms. The number $-3$ is not shaded, and both forms leave it out."
      }
     ],
     "ans": "$-3 < x \\le 1$, or $(-3, 1]$"
    },
    {
     "k": "trap",
     "h": "Watch out: two meanings for $(2, 5)$",
     "t": "As an interval, $(2, 5)$ is every number between 2 and 5. As coordinates, it is a single point. The question tells you which one is meant.\n\n[[nl 0 7 | (2,5)]]\n\n[[plot -1 6 -1 6 | grid | pt 2,5 e (2, 5)]]\n\nThe first picture is the interval. The second is the point."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which interval matches this graph?\n\n[[nl -4 6 | [-2,oo)]]",
     "opts": [
      {
       "t": "$[-2, \\infty]$",
       "fb": "Infinity is not a number, so it can't be included.",
       "ok": false,
       "y": "Put a square bracket on infinity, which is never reached."
      },
      {
       "t": "$(\\infty, -2]$",
       "fb": "Intervals are written from left to right on the number line, with the smaller end first.",
       "ok": false,
       "y": "Wrote the two ends from right to left."
      },
      {
       "t": "$[-2, \\infty)$",
       "fb": "The closed circle means $-2$ is included, and infinity always takes a round bracket.",
       "ok": true
      },
      {
       "t": "$(-2, \\infty)$",
       "fb": "A round bracket leaves $-2$ out, but the circle is closed.",
       "ok": false,
       "y": "Missed that the circle is filled, which keeps the end value."
      }
     ],
     "sol": [
      {
       "p": "Two details decide an interval: is the end filled in, and which way does the shading run?"
      },
      {
       "f": "[[nl -4 6 | [-2,oo)]]",
       "c": "The filled circle means that $-2$ is included."
      },
      {
       "w": "$x \\ge -2$",
       "r": "Read the circle and the direction of the shading.",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "a closed circle means $\\ge$ here"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "$[-2, \\infty)$",
       "r": "Write the smaller end first.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "include $-2$, and never include $\\infty$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "Both $-2$ and $100$ are shaded on the graph and belong to the interval, while $-3$ is in neither."
      }
     ],
     "marks": 1
    },
    {
     "id": "p8-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does the interval $(3, 8]$ mean?",
     "opts": [
      {
       "t": "$x = 4, 5, 6, 7$ or $8$",
       "fb": "An interval includes every real number between its ends, such as 3.7.",
       "ok": false,
       "y": "Kept only the whole numbers in the interval."
      },
      {
       "t": "$3 \\le x < 8$",
       "fb": "The brackets are the wrong way round. The round one is next to 3.",
       "ok": false,
       "y": "Read each bracket at the wrong end."
      },
      {
       "t": "$x < 3$ or $x \\ge 8$",
       "fb": "An interval is the part between its ends, not the parts outside.",
       "ok": false,
       "y": "Took the interval to be everything outside its two ends."
      },
      {
       "t": "$3 < x \\le 8$",
       "fb": "The round bracket leaves out 3 and the square bracket includes 8.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at each bracket separately: one kind keeps its end value and the other leaves it out."
      },
      {
       "w": "$x > 3$ and $x \\le 8$",
       "r": "Turn each bracket into a sign.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$($ leaves out $3$, $]$ includes $8$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "$3 < x \\le 8$",
       "r": "Join the two conditions with $x$ in the middle.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND, since both must hold"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "f": "[[nl 1 10 | (3,8]]]",
       "c": "On a number line: open circle at $3$, closed circle at $8$."
      },
      {
       "k": "The numbers $3.5$ and $8$ belong, but $3$ and $8.5$ do not, which agrees with the signs."
      }
     ],
     "marks": 1
    },
    {
     "id": "p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes the solution of $-x < 4$ as $(-\\infty, -4)$. What should it be?",
     "opts": [
      {
       "t": "$(-4, \\infty)$",
       "fb": "Multiplying by $-1$ flips the sign, so $x > -4$.",
       "ok": true
      },
      {
       "t": "$(\\infty, -4)$",
       "fb": "The smaller end always comes first.",
       "ok": false,
       "y": "Listed the larger end first."
      },
      {
       "t": "$[-4, \\infty)$",
       "fb": "The direction is right, but $x = -4$ gives $4 < 4$, which is false.",
       "ok": false,
       "y": "Used a square bracket where the sign is strict."
      },
      {
       "t": "$(-\\infty, 4)$",
       "fb": "Test $x = -10$: $-(-10) < 4$ is $10 < 4$, which is false.",
       "ok": false,
       "y": "Changed the sign of the number but kept the direction of the inequality."
      }
     ],
     "sol": [
      {
       "p": "The student's answer keeps the direction, although $x$ carries a negative sign. Undo that sign properly."
      },
      {
       "w": "$x > -4$",
       "r": "Multiply both sides of $-x < 4$ by $-1$.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -1$, so the sign flips"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$(-4, \\infty)$",
       "r": "Include every number to the right of $-4$.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$-4$ is left out"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl -8 4 1 | (-4,oo)]]",
       "c": ""
      },
      {
       "k": "A value of $10$ gives $-10 < 4$, which is true, yet $10$ is missing from the student's interval."
      }
     ],
     "marks": 1
    },
    {
     "id": "p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Is $x = 5$ in the interval $[1, 5)$?",
     "opts": [
      {
       "t": "No, because intervals never include their ends",
       "fb": "The square bracket shows that 1 is included.",
       "ok": false,
       "y": "Reached \"no\" with a false reason, since a square bracket does keep its end."
      },
      {
       "t": "Yes, because 5 is written in the interval",
       "fb": "5 marks where the interval stops. The type of bracket says whether it is included.",
       "ok": false,
       "y": "Counted a number as inside because it is printed there."
      },
      {
       "t": "Yes, because 1 is included",
       "fb": "Each end has its own bracket, so the two ends can behave differently.",
       "ok": false,
       "y": "Let the bracket at one end decide for the other end."
      },
      {
       "t": "No, because the round bracket leaves out 5",
       "fb": "4.999 is in the interval, but 5 itself is not.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Only the bracket next to $5$ matters for this question."
      },
      {
       "f": "[[nl -1 7 1 | [1,5)]]",
       "c": "The open circle shows that 5 is left out."
      },
      {
       "w": "$[1, 5)$ means $1 \\le x < 5$",
       "r": "Write the interval as an inequality.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$)$ leaves out $5$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "$1 \\le 5 < 5$ is false",
       "r": "Substitute $x = 5$. The second part fails.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$5$ is not less than $5$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "Values just below, such as $4.99$, do fit, so the set stops just short of $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Change the form",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write $x < 7$ as an interval.",
       "sol": [
        {
         "p": "Decide which way the set runs without end, and whether $7$ itself belongs."
        },
        {
         "w": "$(-\\infty, 7)$",
         "r": "Include every number to the left of $7$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "a strict sign takes a round bracket"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl 0 10 1 | (-oo,7)]]",
         "c": ""
        },
        {
         "k": "The number $6.9$ lies in the interval and is less than $7$. The number $7$ is in neither."
        }
       ],
       "ans": "$(-\\infty, 7)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $[-4, 0]$ as an inequality.",
       "sol": [
        {
         "p": "The shape of each bracket tells you which sign to use at that end."
        },
        {
         "w": "$-4 \\le x \\le 0$",
         "r": "Include both ends.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$[$ and $]$ both include the end"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -6 3 1 | [-4,0]]]",
         "c": ""
        },
        {
         "k": "Both $-4$ and $0$ satisfy the inequality, as two square brackets promise."
        }
       ],
       "ans": "$-4 \\le x \\le 0$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Draw $(-1, 3]$ on a number line.",
       "sol": [
        {
         "p": "Turn each bracket into its circle, then fill the part between."
        },
        {
         "w": "Open circle at $-1$, closed circle at $3$",
         "r": "Choose a circle for each end.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$($ is open and $]$ is closed"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "w": "[[nl -4 6 | (-1,3]]]",
         "r": "Shade the numbers between them.",
         "m": "A1"
        },
        {
         "k": "The number $0$ is shaded and $-1$ is not, just as $-1 < x \\le 3$ requires."
        }
       ],
       "ans": "Open circle at $-1$, closed circle at $3$, shaded between them"
      }
     ],
     "marks": 4
    },
    {
     "id": "p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve and show",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $7 - 3(x + 1) < 10$. Give your answer as an inequality, as an interval and on a number line.",
       "sol": [
        {
         "p": "Open the bracket with its minus sign, solve, and expect the sign to turn if you divide by a negative."
        },
        {
         "w": "$7 - 3x - 3 < 10$, so $4 - 3x < 10$",
         "r": "Expand the bracket, then combine $7 - 3$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-3$ multiplies both $x$ and $1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-3x < 6$, so $x > -2$",
         "r": "Subtract $4$, then divide by $-3$ and flip.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $4$ keeps $<$"
          ],
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -3$, so $<$ becomes $>$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays.\nA negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$(-2, \\infty)$",
         "r": "Write the set as an interval.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$-2$ is not included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "w": "[[nl -6 4 | (-2,oo)]]",
         "r": "Draw an open circle at $-2$ and shade to the right.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ the left side is $4 < 10$, true. At $x = -3$ it is $13$, which is not below $10$."
        }
       ],
       "ans": "$x > -2$, or $(-2, \\infty)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Overlapping sets",
     "stem": "Set $P$ is $[-3, 4)$ and set $Q$ is $(1, 6]$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw both sets, one above the other, on the same scale.",
       "sol": [
        {
         "p": "Give each set its own row on one shared scale, so that the two can be compared."
        },
        {
         "w": "$P$: closed circle at $-3$, open at $4$. $\\;Q$: open circle at $1$, closed at $6$",
         "r": "Match a circle to each bracket.",
         "m": "M1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "square bracket: closed. Round bracket: open."
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "w": "[[nl -5 8 | P: [-3,4) | Q: (1,6]]]",
         "r": "Draw both sets on the same scale.",
         "m": "A1"
        },
        {
         "k": "Each row has one filled end and one open end, just as each interval has one bracket of each shape."
        }
       ],
       "ans": "As shown in the working"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the set of numbers that are in **both** $P$ and $Q$ as an interval.",
       "sol": [
        {
         "p": "A number in both sets must be shaded in both rows, so look for where the two bars run side by side."
        },
        {
         "w": "The overlap goes from $1$ to $4$",
         "r": "Find the part that is shaded in both rows.",
         "m": "M1"
        },
        {
         "w": "$(1, 4)$",
         "r": "Decide about each end: $Q$ leaves out $1$, and $P$ leaves out $4$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "round brackets at both ends"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -5 8 1 | both: (1,4)]]",
         "c": ""
        },
        {
         "k": "The number $2$ is in both $P$ and $Q$, while $1$ fails $Q$ and $4$ fails $P$."
        }
       ],
       "ans": "$(1, 4)$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How many **integers** are in both sets?",
       "sol": [
        {
         "p": "Count only the whole numbers that lie strictly inside the overlap."
        },
        {
         "w": "$2$ and $3$, so two integers",
         "r": "List the integers between the ends.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$(1, 4)$ leaves out $1$ and $4$"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "List each set's integers: $P$ runs from $-3$ to $3$ and $Q$ from $2$ to $6$. They share $2$ and $3$."
        }
       ],
       "ans": "Two"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Compound inequalities",
   "skills": "1.15",
   "topic": "Compound inequalities",
   "uses": [
    7,
    8
   ],
   "goal": "Solve two inequalities joined by AND or OR.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "A **compound inequality** joins two conditions. The joining word decides what counts as a solution.\n\n- **AND** means that both conditions must be true. Keep the **overlap** (the intersection).\n- **OR** means that at least one must be true. Keep **everything shaded** (the union).\n\n[[nl -4 8 | x > 1: (1,oo) | x ≤ 5: (-oo,5] | AND: (1,5] | OR: (-oo,oo)]]"
    },
    {
     "k": "ex",
     "h": "AND, written as one line",
     "t": "Solve $-3 \\le 2x + 1 < 9$.",
     "sol": [
      {
       "p": "$x$ is in the middle of a three-part statement. Whatever undoes the $+1$ and the $2$ must happen to all three parts."
      },
      {
       "w": "$-4 \\le 2x < 8$",
       "r": "Subtract $1$ from all **three** parts.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $1$ keeps both signs"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$-2 \\le x < 4$",
       "r": "Divide all three parts by $2$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$c = 2$, so both signs stay"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl -5 7 | [-2,4)]]",
       "c": "The solution is the part between."
      },
      {
       "k": "The end $x = -2$ makes the middle $-3$, which is allowed. The end $x = 4$ makes it $9$, which is not."
      }
     ],
     "ans": "$[-2, 4)$"
    },
    {
     "k": "ex",
     "h": "OR",
     "t": "Solve $3x - 2 < -8$ or $x + 4 \\ge 9$.",
     "sol": [
      {
       "p": "Two separate conditions are joined by OR. Solve each one alone, then keep whatever either allows."
      },
      {
       "w": "$x < -2$ or $x \\ge 5$",
       "r": "Solve each inequality separately.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $2$ in the first, subtract $4$ in the second"
        ],
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide the first by $3$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays.\nA positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl -6 9 | (-oo,-2) U [5,oo)]]",
       "c": "Keep both pieces."
      },
      {
       "w": "$(-\\infty, -2) \\cup [5, \\infty)$",
       "r": "Join the two pieces with $\\cup$, which means \"union\".",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps both pieces"
        ],
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "only $5$ is included"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers.\nA square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The value $-3$ passes the first test, $6$ passes the second, and $0$ passes neither."
      }
     ],
     "ans": "$x < -2$ or $x \\ge 5$"
    },
    {
     "k": "text",
     "h": "See the two conditions",
     "t": "[[desmos and-or]]\n\nDrag $a$ past $b$. The overlap shrinks, then vanishes. That is the special case on the next page."
    },
    {
     "k": "trap",
     "h": "Watch out: flip both signs",
     "t": "Dividing $-6 < -2x \\le 8$ by $-2$ flips **both** signs: $3 > x \\ge -4$. Then rewrite it from smallest to largest: $-4 \\le x < 3$."
    }
   ],
   "graphs": {
    "and-or": {
     "cap": "The blue region is x > a and the orange region is x < b. Both conditions are true where the colors overlap.",
     "view": [
      -10.0,
      10.0,
      -6.0,
      6.0
     ],
     "items": [
      {
       "latex": "x>a",
       "color": "blue"
      },
      {
       "latex": "x<b",
       "color": "orange"
      },
      {
       "latex": "a=-3",
       "slider": [
        -8.0,
        8.0,
        1.0
       ]
      },
      {
       "latex": "b=4",
       "slider": [
        -8.0,
        8.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "p9-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which numbers solve \"$x > 2$ and $x < 7$\"?",
     "opts": [
      {
       "t": "Numbers that make at least one statement true",
       "fb": "That describes OR.",
       "ok": false,
       "y": "Gave the meaning of OR."
      },
      {
       "t": "Only the numbers 2 and 7",
       "fb": "Those are the endpoints, and neither is included.",
       "ok": false,
       "y": "Listed the two boundary values, which fail the strict signs."
      },
      {
       "t": "Numbers that make both statements true",
       "fb": "AND keeps only the overlap, which is $2 < x < 7$.",
       "ok": true
      },
      {
       "t": "Numbers that make exactly one statement true",
       "fb": "AND needs both statements to be true at once.",
       "ok": false,
       "y": "Thought AND shares the numbers out between the two statements."
      }
     ],
     "sol": [
      {
       "p": "The joining word is AND. Ask how many of the two statements a number has to pass."
      },
      {
       "w": "$x > 2$ and $x < 7$ gives $2 < x < 7$",
       "r": "Require both statements at the same time.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND keeps the overlap"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "f": "[[nl 0 9 | (2,7)]]",
       "c": "Keep the overlap of the two sets."
      },
      {
       "k": "A value of $5$ passes both tests, while $9$ passes only $x > 2$, so it is rejected."
      }
     ],
     "marks": 1
    },
    {
     "id": "p9-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step for $1 < 3x - 5 \\le 10$?",
     "opts": [
      {
       "t": "Split it with OR",
       "fb": "One line with $x$ in the middle means AND.",
       "ok": false,
       "y": "Split a between-statement into an either-or."
      },
      {
       "t": "Add 5 to the middle only",
       "fb": "The statement stays true only if every part changes in the same way.",
       "ok": false,
       "y": "Changed one part and left the other two, which breaks the statement."
      },
      {
       "t": "Add 5 to all three parts",
       "fb": "This undoes the $-5$ and keeps the statement balanced.",
       "ok": true
      },
      {
       "t": "Divide all three parts by 3",
       "fb": "This is allowed, but $-5$ would become $-\\frac{5}{3}$, and every later step would have fractions.",
       "ok": false,
       "y": "Divided first, which is allowed but creates fractions."
      }
     ],
     "sol": [
      {
       "p": "$x$ sits in the middle with a $3$ and a $-5$ attached. Undo the subtraction before the multiplication."
      },
      {
       "w": "$1 + 5 < 3x - 5 + 5 \\le 10 + 5$",
       "r": "Add $5$ to all **three** parts.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $5$ keeps both signs"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$6 < 3x \\le 15$",
       "r": "Work out each part."
      },
      {
       "w": "$2 < x \\le 5$",
       "r": "Divide all three parts by $3$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$c = 3$, so both signs stay"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl 0 8 1 | (2,5]]]",
       "c": ""
      },
      {
       "k": "With $x = 3$ the middle is $4$, between $1$ and $10$. With $x = 6$ it is $13$, too big."
      }
     ],
     "marks": 1
    },
    {
     "id": "p9-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which graph shows $x \\le -1$ or $x > 3$?",
     "opts": [
      {
       "t": "[[nl -4 6 | [-1,3)]]",
       "fb": "This is the part between, where neither statement is true apart from the endpoint $-1$.",
       "ok": false,
       "y": "Shaded the gap between the two numbers instead of the two outer parts."
      },
      {
       "t": "[[nl -4 6 | (-oo,-1) U [3,oo)]]",
       "fb": "The pieces are right, but the circles are the wrong way round.",
       "ok": false,
       "y": "Swapped which circle is filled and which is open."
      },
      {
       "t": "[[nl -4 6 | (-oo,-1]]]",
       "fb": "This shows only the first condition. OR includes the second one too.",
       "ok": false,
       "y": "Drew the first condition and forgot the second."
      },
      {
       "t": "[[nl -4 6 | (-oo,-1] U (3,oo)]]",
       "fb": "OR keeps both pieces, with a closed circle at $-1$ and an open circle at 3.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Build the picture one condition at a time, then let OR keep both shadings."
      },
      {
       "w": "$x \\le -1$: closed circle at $-1$, shaded to the left",
       "r": "Draw the first set.",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "$\\le$ takes a closed circle"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "$x > 3$: open circle at $3$, shaded to the right",
       "r": "Draw the second set.",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "$>$ takes an open circle"
        ],
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps both sets"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution.\nAND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "f": "[[nl -4 6 | (-oo,-1] U (3,oo)]]",
       "c": "OR keeps everything that is in at least one set."
      },
      {
       "k": "The numbers $-2$ and $4$ are shaded, each fitting one condition. The number $0$ fits neither and is blank."
      }
     ],
     "marks": 1
    },
    {
     "id": "p9-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes \"$x < -2$ or $x > 5$\" as $5 < x < -2$. Why is this wrong?",
     "opts": [
      {
       "t": "The signs should be $\\le$",
       "fb": "The endpoints are not included in either piece.",
       "ok": false,
       "y": "Blamed the type of sign instead of the way the pieces were joined."
      },
      {
       "t": "It should be $-2 < x < 5$",
       "fb": "That is the part between, which is exactly the part that is not included.",
       "ok": false,
       "y": "Turned the statement into the gap between the two numbers, which is the excluded part."
      },
      {
       "t": "Nothing, they mean the same",
       "fb": "Try $x = 10$. It fits the first statement, but $10 < -2$ is false.",
       "ok": false,
       "y": "Assumed that any two inequalities can be squeezed into one line."
      },
      {
       "t": "It says that $x$ is both above 5 and below $-2$",
       "fb": "One line with $x$ in the middle means AND, and no number does both.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the student's one-line statement as two conditions, and ask whether any number can meet both."
      },
      {
       "f": "[[nl -5 8 1 | (-oo,-2) U (5,oo)]]",
       "c": ""
      },
      {
       "w": "$5 < x < -2$ means $x > 5$ **and** $x < -2$",
       "r": "Split the line into its two claims.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "one line with $x$ in the middle is an AND"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "No number is above $5$ and below $-2$",
       "r": "So the student's statement has no solution."
      },
      {
       "w": "$(-\\infty, -2) \\cup (5, \\infty)$",
       "r": "Write the two separate pieces as a union.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "neither $-2$ nor $5$ is included"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "A value of $10$ satisfies \"$x < -2$ or $x > 5$\", but $10 < -2$ is false, so the two forms differ."
      }
     ],
     "marks": 1
    },
    {
     "id": "p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Between two numbers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $-7 < 4x + 5 \\le 13$. Give your answer as an interval.",
       "sol": [
        {
         "p": "One chain has $x$ in the middle: strip off the $5$ and then the $4$ from all three parts."
        },
        {
         "w": "$-7 - 5 < 4x \\le 13 - 5$, so $-12 < 4x \\le 8$",
         "r": "Subtract $5$ from all three parts.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $5$ keeps both signs"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$-3 < x \\le 2$",
         "r": "Divide all three parts by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = 4$, so both signs stay"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$(-3, 2]$",
         "r": "Write the set as an interval.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$-3$ is left out and $2$ is included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -6 5 1 | (-3,2]]]",
         "c": ""
        },
        {
         "k": "At $x = 2$ the middle is $13$, which is allowed. At $x = -3$ it is $-7$, which the strict sign shuts out."
        }
       ],
       "ans": "$(-3, 2]$"
      }
     ],
     "marks": 3
    },
    {
     "id": "p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "AND and OR",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2x + 3 > 11$ or $5 - x \\ge 6$. Give your answer as an interval.",
       "sol": [
        {
         "p": "Treat the two inequalities as separate problems, and join the answers with OR at the end."
        },
        {
         "w": "$2x > 8$, so $x > 4$",
         "r": "Solve the first: subtract $3$, then divide by $2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 2$ keeps $>$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$-x \\ge 1$, so $x \\le -1$",
         "r": "Solve the second: subtract $5$, then multiply by $-1$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -1$, so $\\ge$ becomes $\\le$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$(-\\infty, -1] \\cup (4, \\infty)$",
         "r": "Put the two pieces together.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "OR keeps both pieces"
          ],
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$-1$ is included and $4$ is not"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers.\nA square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -4 7 1 | (-oo,-1] U (4,oo)]]",
         "c": ""
        },
        {
         "k": "The value $5$ passes the first test, $-2$ passes the second, and $0$ passes neither."
        }
       ],
       "ans": "$(-\\infty, -1] \\cup (4, \\infty)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $x - 3 < 2$ and $4 - 3x \\le 10$. Show the solution on a number line.",
       "sol": [
        {
         "p": "AND needs one number to pass both tests, so solve each and then look for the overlap."
        },
        {
         "w": "$x < 5$",
         "r": "Solve the first: add $3$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $3$ keeps $<$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$-3x \\le 6$, so $x \\ge -2$",
         "r": "Solve the second: subtract $4$, then divide by $-3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -3$, so $\\le$ becomes $\\ge$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "[[nl -5 8 | [-2,5)]] $\\quad [-2, 5)$",
         "r": "AND keeps the overlap: closed circle at $-2$, open circle at $5$.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "AND keeps the overlap"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "Zero fits both originals, $6$ fails $x - 3 < 2$, and $-3$ fails $4 - 3x \\le 10$."
        }
       ],
       "ans": "$[-2, 5)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Safe temperatures",
     "stem": "A freezer must stay between $-22$ °C and $-16$ °C, inclusive. Its display uses Fahrenheit, where $F = \\dfrac{9}{5}C + 32$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write the safe range as a compound inequality in $C$.",
       "sol": [
        {
         "p": "The word \"inclusive\" tells you which kind of sign belongs at both ends."
        },
        {
         "w": "$-22 \\le C \\le -16$",
         "r": "Put $C$ between the two temperatures.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "both ends count, so use $\\le$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "f": "[[nl -24 -14 1 | [-22,-16]]]",
         "c": "Safe temperatures in °C."
        },
        {
         "k": "A reading of $-20$ °C fits the statement and $-25$ °C does not, as you would expect for this freezer."
        }
       ],
       "ans": "$-22 \\le C \\le -16$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the safe range in degrees Fahrenheit.",
       "sol": [
        {
         "p": "The formula links $F$ to $C$. Either build $F$ from the whole inequality, or write $C$ in terms of $F$ and substitute."
        },
        {
         "h": "Method 1: Build $F$ from $C$"
        },
        {
         "w": "$\\dfrac{9}{5}(-22) \\le \\dfrac{9}{5}C \\le \\dfrac{9}{5}(-16)$",
         "r": "Multiply all three parts by $\\frac{9}{5}$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = \\dfrac95$, so the signs stay"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$-39.6 \\le \\dfrac{9}{5}C \\le -28.8$",
         "r": "Work out each end.",
         "m": "A1"
        },
        {
         "w": "$-7.6 \\le F \\le 3.2$",
         "r": "Add $32$ to all three parts, which turns the middle into $F$.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $32$ keeps the signs"
          ],
          [
           "Celsius to Fahrenheit",
           "$F = \\dfrac95 C + 32$",
           ""
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays.\nA step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
        },
        {
         "h": "Method 2: Solve the formula for $C$"
        },
        {
         "w": "$C = \\dfrac{5}{9}(F - 32)$, so $-22 \\le \\dfrac{5}{9}(F - 32) \\le -16$",
         "r": "Make $C$ the subject, then substitute it.",
         "m": "M1",
         "rules": [
          [
           "Celsius to Fahrenheit",
           "$F = \\dfrac95 C + 32$",
           "solved for $C$"
          ]
         ],
         "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
        },
        {
         "w": "$-39.6 \\le F - 32 \\le -28.8$",
         "r": "Multiply all three parts by $\\frac{9}{5}$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = \\dfrac95$, so the signs stay"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$-7.6 \\le F \\le 3.2$",
         "r": "Add $32$ to all three parts.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $32$ keeps the signs"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "h": "Then"
        },
        {
         "k": "Run it backwards: $\\dfrac59(-7.6 - 32) = -22$ and $\\dfrac59(3.2 - 32) = -16$."
        }
       ],
       "ans": "$-7.6 \\le F \\le 3.2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The display shows whole numbers only. Write an OR statement for the whole-number readings $F$ that are **not** safe.",
       "sol": [
        {
         "p": "List the whole-number readings that are safe first. Everything beyond them on either side is unsafe."
        },
        {
         "w": "Safe readings: $-7, -6, \\ldots, 3$",
         "r": "Take the whole numbers from $-7.6$ to $3.2$.",
         "m": "M1"
        },
        {
         "w": "$F \\le -8$ or $F \\ge 4$",
         "r": "Write the whole numbers on each side of that list.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "two separate pieces, joined by OR"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[nl -12 8 2 | (-oo,-8] U [4,oo)]]",
         "c": "Unsafe readings in °F. Only whole numbers are shown on the display."
        },
        {
         "k": "The readings $-8$ and $4$ fall outside $-7.6$ to $3.2$, while $-7$ and $3$ are still inside."
        }
       ],
       "ans": "$F \\le -8$ or $F \\ge 4$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Compound special cases",
   "skills": "1.16",
   "topic": "Compound inequalities",
   "uses": [
    9
   ],
   "goal": "Recognize compound inequalities with no solution, or with every real number as a solution.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "Two conditions can fail to overlap, or can cover the whole line between them. Draw one above the other and look.\n\n**AND with no overlap: no solution.**\n\n[[nl -3 8 | x > 5: (5,oo) | x < 1: (-oo,1) | AND: none]]\n\n**OR that covers everything: all real numbers.**\n\n[[nl -3 8 | x > 1: (1,oo) | x < 5: (-oo,5) | OR: (-oo,oo)]]"
    },
    {
     "k": "text",
     "h": "What to look for",
     "t": "| Joined by ¦ Arrows point ¦ Result\n| AND ¦ toward each other, and overlap ¦ The part between\n| AND ¦ away from each other ¦ **No solution**, written $\\varnothing$\n| OR ¦ away from each other ¦ Two separate pieces\n| OR ¦ toward each other, and overlap ¦ **All real numbers**, written $(-\\infty, \\infty)$\n\nWhen both arrows point the **same way**, one condition sits inside the other. AND keeps the smaller set, and OR keeps the larger one."
    },
    {
     "k": "ex",
     "h": "AND",
     "t": "Solve $2x - 1 > 9$ and $3 - x \\ge 1$.",
     "sol": [
      {
       "p": "Solve the two separately, then test whether any number can sit in both answers."
      },
      {
       "w": "$x > 5$",
       "r": "Add $1$, then divide by $2$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 2$ keeps $>$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$x \\le 2$",
       "r": "Subtract $3$, then multiply by $-1$.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -1$, so $\\ge$ becomes $\\le$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "f": "[[nl -2 9 | x > 5: (5,oo) | x ≤ 2: (-oo,2]]]",
       "c": "No number is in both rows."
      },
      {
       "k": "A value of $6$ passes only the first test and $0$ only the second. Nothing is above $5$ and at most $2$."
      }
     ],
     "ans": "No solution"
    },
    {
     "k": "ex",
     "h": "Same direction",
     "t": "Solve $x + 1 > 4$ or $2x > -2$.",
     "sol": [
      {
       "p": "Both answers will point the same way, so one set sits inside the other. OR keeps the bigger one."
      },
      {
       "w": "$x > 3$ or $x > -1$",
       "r": "Solve each inequality.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "the second is divided by $c = 2$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$x > -1$",
       "r": "Keep the larger set, since every number above $3$ is also above $-1$.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps everything in either set"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "f": "[[nl -4 7 | x > 3: (3,oo) | x > −1: (-1,oo) | OR: (-1,oo)]]",
       "c": ""
      },
      {
       "k": "The value $0$ fails $x + 1 > 4$ but passes $2x > -2$, so it belongs. The value $-2$ fails both."
      }
     ],
     "ans": "$(-1, \\infty)$"
    },
    {
     "k": "trap",
     "h": "Watch out: check the endpoints when the numbers match",
     "t": "\"$x \\le 4$ and $x \\ge 4$\" has exactly one solution, $x = 4$. \"$x < 4$ or $x > 4$\" is every number **except** 4. When both numbers are the same, test that number.\n\n[[nl 0 8 | x ≤ 4: (-oo,4] | x ≥ 4: [4,oo) | AND: {4}]]"
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which compound inequality has no solution?",
     "opts": [
      {
       "t": "$x < -1$ and $x > 6$",
       "fb": "No number is below $-1$ and above 6 at the same time.",
       "ok": true
      },
      {
       "t": "$x > -1$ and $x < 6$",
       "fb": "These overlap between $-1$ and 6.",
       "ok": false,
       "y": "Missed that the two sets overlap between the two numbers."
      },
      {
       "t": "$x < -1$ or $x > 6$",
       "fb": "OR needs only one to be true, so there are two pieces of solutions.",
       "ok": false,
       "y": "Read OR as though both statements had to hold."
      },
      {
       "t": "$x > -1$ and $x > 6$",
       "fb": "These overlap wherever $x > 6$.",
       "ok": false,
       "y": "Took two conditions pointing the same way for a clash."
      }
     ],
     "sol": [
      {
       "p": "No solution needs an AND whose two pieces never meet. Picture each pair on a number line."
      },
      {
       "w": "$x < -1$ and $x > 6$",
       "r": "Look for AND with shadings that run away from each other.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND needs a number in both sets"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "f": "[[nl -4 9 | x < -1: (-oo,-1) | x > 6: (6,oo) | AND: none]]",
       "c": "The arrows point away from each other, so there is no overlap."
      },
      {
       "k": "The two sets are more than $7$ units apart, so no single number can reach into both."
      }
     ],
     "marks": 1
    },
    {
     "id": "p10-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You solve an OR statement and get $x > -2$ or $x < 3$. What is the solution?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "Every number is above $-2$, or below 3, or both.",
       "ok": true
      },
      {
       "t": "$x < -2$ or $x > 3$",
       "fb": "Check $x = 0$: it solves the original but isn't in this set.",
       "ok": false,
       "y": "Kept only the numbers outside the two ends."
      },
      {
       "t": "No solution",
       "fb": "Try $x = 0$. It makes both statements true.",
       "ok": false,
       "y": "Expected arrows in opposite directions to cancel each other out."
      },
      {
       "t": "$-2 < x < 3$",
       "fb": "That is the overlap, which would answer AND.",
       "ok": false,
       "y": "Found the overlap, which would answer an AND statement."
      }
     ],
     "sol": [
      {
       "p": "With OR, a number needs to pass only one test. Ask whether any number fails both."
      },
      {
       "f": "[[nl -5 6 | x > -2: (-2,oo) | x < 3: (-oo,3)]]",
       "c": "Draw one set above the other."
      },
      {
       "w": "Every number is in at least one row",
       "r": "Check whether the two shadings leave a gap.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps whatever either row covers"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "All real numbers",
       "r": "Name the set that covers the whole line."
      },
      {
       "k": "To fail both, a number would have to be at most $-2$ and at least $3$ at once, which is impossible."
      }
     ],
     "marks": 1
    },
    {
     "id": "p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the solution of \"$x \\ge 7$ and $x \\le 7$\"?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "That would be the answer for OR.",
       "ok": false,
       "y": "Gave the answer for joining the two with OR."
      },
      {
       "t": "All real numbers except 7",
       "fb": "That is \"$x > 7$ or $x < 7$\".",
       "ok": false,
       "y": "Forgot that the number $7$ itself passes both tests."
      },
      {
       "t": "No solution",
       "fb": "Test $x = 7$. Both signs include equality.",
       "ok": false,
       "y": "Treated the signs as strict and lost the shared end value."
      },
      {
       "t": "$x = 7$ only",
       "fb": "7 makes both true, and it is the only number that does.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Both conditions use the same number. Test that number first, then one on each side of it."
      },
      {
       "f": "[[nl 3 11 1 | x ≥ 7: [7,oo) | x ≤ 7: (-oo,7] | AND: {7}]]",
       "c": "The two sets share only one number."
      },
      {
       "w": "$7 \\ge 7$ and $7 \\le 7$ are both true",
       "r": "Test the shared number.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "substitute $x = 7$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "w": "$x = 8$ fails $x \\le 7$, and $x = 6$ fails $x \\ge 7$",
       "r": "Test a number on each side.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND rejects a number that fails either test"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "The two shadings run in opposite directions from $7$ and share only their filled ends."
      }
     ],
     "marks": 1
    },
    {
     "id": "p10-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the simplest way to write \"$x > 2$ and $x > 6$\"?",
     "opts": [
      {
       "t": "$x > 2$",
       "fb": "4 is above 2 but not above 6, so it fails the second condition.",
       "ok": false,
       "y": "Kept the looser condition, as an OR statement would."
      },
      {
       "t": "$2 < x < 6$",
       "fb": "Both signs point the same way, so the solution is not the part between.",
       "ok": false,
       "y": "Turned two signs that point the same way into a between-statement."
      },
      {
       "t": "$x > 6$",
       "fb": "A number above 6 is always above 2 as well, so only the stricter condition matters.",
       "ok": true
      },
      {
       "t": "No solution",
       "fb": "$x = 10$ makes both true.",
       "ok": false,
       "y": "Assumed two conditions on the same side must clash."
      }
     ],
     "sol": [
      {
       "p": "Both conditions point right. Which numbers pass the harder test as well as the easier one?"
      },
      {
       "f": "[[nl 0 10 | x > 2: (2,oo) | x > 6: (6,oo)]]",
       "c": "Draw both sets. Both arrows point right."
      },
      {
       "w": "$x > 6$",
       "r": "Keep the overlap, which is the smaller of the two sets.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND keeps numbers that are in both sets"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "A value of $7$ passes both, but $4$ passes only the first, so it is not a solution."
      }
     ],
     "marks": 1
    },
    {
     "id": "p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Spot the special case",
     "stem": "Write the solution of each compound inequality in its simplest form.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$x > 8$ and $x < 3$",
       "sol": [
        {
         "p": "Ask whether the two conditions can overlap before writing any algebra."
        },
        {
         "w": "No solution",
         "r": "Look for a number above $8$ and below $3$.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "AND, and the two sets do not overlap"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[nl 0 11 1 | x > 8: (8,oo) | x < 3: (-oo,3) | AND: none]]",
         "c": ""
        },
        {
         "k": "The number $10$ is above $8$ but not below $3$, and $0$ is the other way round."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$x > -4$ or $x \\le 0$",
       "sol": [
        {
         "p": "These two sets run toward each other. See whether they leave a gap."
        },
        {
         "w": "All real numbers",
         "r": "Lay one set over the other. Together they cover the line.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "OR keeps whatever either set covers"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[nl -7 4 1 | x > -4: (-4,oo) | x ≤ 0: (-oo,0] | OR: (-oo,oo)]]",
         "c": ""
        },
        {
         "k": "The value $-100$ passes $x \\le 0$, $100$ passes $x > -4$, and $-2$ passes both."
        }
       ],
       "ans": "All real numbers"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$x < 5$ and $x < -1$",
       "sol": [
        {
         "p": "Both conditions point in the same direction, so one of them is stricter."
        },
        {
         "w": "$x < -1$",
         "r": "Keep the smaller set, since every number below $-1$ is also below $5$.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "AND keeps numbers that are in both sets"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[nl -5 8 1 | x < 5: (-oo,5) | x < -1: (-oo,-1) | AND: (-oo,-1)]]",
         "c": ""
        },
        {
         "k": "Zero is below $5$ but not below $-1$, so it has to be left out."
        }
       ],
       "ans": "$x < -1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve, then decide",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $4x + 1 \\le -7$ and $6 - x < 3$.",
       "sol": [
        {
         "p": "Solve each inequality on its own first. The word AND then asks for their overlap."
        },
        {
         "w": "$4x \\le -8$, so $x \\le -2$",
         "r": "Solve the first: subtract $1$, then divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 4$ keeps $\\le$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$-x < -3$, so $x > 3$",
         "r": "Solve the second: subtract $6$, then multiply by $-1$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -1$, so $<$ becomes $>$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "[[nl -6 7 | x ≤ -2: (-oo,-2] | x > 3: (3,oo) | AND: none]] No solution",
         "r": "AND needs an overlap, and there is none.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "AND needs an overlap"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "Nothing can be at most $-2$ and also greater than $3$, so the two shadings never line up."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $5 - 2x > 1$ or $3x + 2 \\ge -1$.",
       "sol": [
        {
         "p": "Find where each inequality holds, then collect everything that either of them covers."
        },
        {
         "w": "$-2x > -4$, so $x < 2$",
         "r": "Solve the first: subtract $5$, then divide by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -2$, so $>$ becomes $<$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$3x \\ge -3$, so $x \\ge -1$",
         "r": "Solve the second: subtract $2$, then divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 3$ keeps $\\ge$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "[[nl -5 6 | x < 2: (-oo,2) | x ≥ -1: [-1,oo) | OR: (-oo,oo)]] All real numbers",
         "r": "OR keeps everything shaded, and the two rows cover the whole line.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "OR keeps whatever either row covers"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "The value $-5$ works in the first, $5$ in the second, and $0$ in both."
        }
       ],
       "ans": "All real numbers"
      }
     ],
     "marks": 6
    },
    {
     "id": "p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choose the number",
     "stem": "In each statement, $k$ is a constant.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which values of $k$ does \"$x > k$ and $x < 4$\" have no solution?",
       "sol": [
        {
         "p": "Move $k$ along the number line and watch for the moment the two sets stop overlapping."
        },
        {
         "w": "Overlap only when $k < 4$, so no overlap when $k > 4$",
         "r": "Picture sliding $k$ to the right until it passes $4$.",
         "m": "M1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "AND needs an overlap"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[nl 0 9 1 | x > 5: (5,oo) | x < 4: (-oo,4) | AND: none]]",
         "c": "An example with k = 5."
        },
        {
         "w": "$k = 4$: $\\; x > 4$ and $x < 4$ has no solution, so $k \\ge 4$",
         "r": "Test the end value on its own.",
         "m": "A1"
        },
        {
         "k": "With $k = 3$ the number $3.5$ fits both. With $k = 4$ or $k = 5$ nothing does."
        }
       ],
       "ans": "$k \\ge 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which values of $k$ is every real number a solution of \"$x \\ge k$ or $x < 4$\"?",
       "sol": [
        {
         "p": "An OR statement covers the whole line only if its two sets leave no gap between them."
        },
        {
         "w": "Gap from $4$ to $k$ only when $k > 4$",
         "r": "Picture the two sets as $k$ moves.",
         "m": "M1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "OR keeps whatever either set covers"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "$k = 4$: $\\; x \\ge 4$ or $x < 4$ covers everything, so $k \\le 4$",
         "r": "Test the end value on its own.",
         "m": "A1"
        },
        {
         "k": "With $k = 5$ the number $4.5$ is missed. With $k = 3$ nothing is missed."
        }
       ],
       "ans": "$k \\le 4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which value of $k$ does \"$2x + 1 \\ge k$ and $x \\le 4$\" have exactly one solution?",
       "sol": [
        {
         "p": "A between-set shrinks to one number when its two ends coincide. So solve for the end that involves $k$."
        },
        {
         "w": "$x \\ge \\dfrac{k - 1}{2}$ and $x \\le 4$",
         "r": "Solve the first inequality for $x$.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $1$"
          ],
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $c = 2$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays.\nA positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[nl 0 9 1 | x ≥ 4: [4,oo) | x ≤ 4: (-oo,4] | AND: {4}]]",
         "c": "The two rays share exactly one number when they start at the same point."
        },
        {
         "w": "$\\dfrac{k - 1}{2} = 4$, so $k - 1 = 8$ and $k = 9$",
         "r": "Make the two ends the same number.",
         "m": "A1"
        },
        {
         "k": "With $k = 9$ the first condition reads $2x + 1 \\ge 9$, so $x \\ge 4$, and only $4$ also has $x \\le 4$."
        }
       ],
       "ans": "$k = 9$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Absolute value equations",
   "skills": "1.17",
   "topic": "Absolute value equations",
   "uses": [
    4
   ],
   "goal": "Use distance to turn one absolute value equation into two linear equations.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "$|x|$ is the **distance** from $x$ to zero. Distance has no direction, so two different numbers can be the same distance away: $|4| = 4$ and $|-4| = 4$.\n\nIn the same way, $|x - 3|$ is the distance from $x$ to 3. So $|x - 3| = 2$ asks: **which numbers are 2 away from 3?**\n\n[[anim abs-distance | Two numbers are exactly 2 away from 3. Click the animation to pause it.]]"
    },
    {
     "k": "text",
     "h": "The two cases",
     "t": "If $|A| = c$ and $c$ is positive, then $A$ is $c$ or $-c$:\n\n$$|A| = c \\quad\\Rightarrow\\quad A = c \\ \\text{ or } \\ A = -c$$\n\nBefore you split into cases, get the absolute value **by itself** on one side."
    },
    {
     "k": "ex",
     "h": "Isolate, then split",
     "t": "Solve $2|x + 1| - 3 = 7$.",
     "sol": [
      {
       "p": "The absolute value is buried under a $2$ and a $-3$. Free it first, because only a lone absolute value can be split into two cases."
      },
      {
       "w": "$2|x + 1| = 10$",
       "r": "Add $3$ to both sides."
      },
      {
       "w": "$|x + 1| = 5$",
       "r": "Divide both sides by $2$. The absolute value is now alone."
      },
      {
       "w": "$x + 1 = 5$ or $x + 1 = -5$",
       "r": "Write one case for each sign.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x + 1$, $k = 5$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 4$ or $x = -6$",
       "r": "Subtract $1$ in each case."
      },
      {
       "f": "[[nl -8 6 | {-6} U {-1} U {4}]]",
       "c": "$|x + 1|$ is the distance from $x$ to $-1$. Both solutions are $5$ away from $-1$."
      },
      {
       "k": "Put both back: $2|5| - 3 = 7$ and $2|-5| - 3 = 7$."
      }
     ],
     "ans": "$x = 4$ or $x = -6$"
    },
    {
     "k": "ex",
     "h": "A coefficient inside",
     "t": "Solve $|3x - 6| = 9$.",
     "sol": [
      {
       "p": "The absolute value already stands alone, so the whole inside must be $9$ or $-9$."
      },
      {
       "w": "$3x - 6 = 9$ or $3x - 6 = -9$",
       "r": "Write the two cases.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 3x - 6$, $k = 9$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$3x = 15$ or $3x = -3$",
       "r": "Add $6$ in both cases."
      },
      {
       "w": "$x = 5$ or $x = -1$",
       "r": "Divide by $3$ in both cases."
      },
      {
       "f": "[[plot -4 8 -3 14 | grid | fn abs(3x-6) | dash 0,9 | pt -1,9 sw (−1, 9) | pt 5,9 se (5, 9)]]",
       "c": "The graph of $y = |3x - 6|$ has height $9$ at two places."
      },
      {
       "k": "Inside the bars, $x = 5$ gives $9$ and $x = -1$ gives $-9$, and both have absolute value $9$."
      }
     ],
     "ans": "$x = 5$ or $x = -1$"
    },
    {
     "k": "text",
     "h": "Seeing two solutions",
     "t": "[[desmos vee]]"
    },
    {
     "k": "trap",
     "h": "Watch out: don't split too early",
     "t": "In $2|x + 1| - 3 = 7$, writing $2(x + 1) - 3 = 7$ or $2(x + 1) - 3 = -7$ is wrong. The $-7$ rule only works when the absolute value is alone on its side."
    }
   ],
   "graphs": {
    "vee": {
     "cap": "The V is y = |x − h| and the line is y = c. The solutions of |x − h| = c are the x-values where they cross.",
     "view": [
      -10.0,
      10.0,
      -3.0,
      11.0
     ],
     "items": [
      {
       "latex": "y=\\left|x-h\\right|",
       "color": "blue"
      },
      {
       "latex": "y=c",
       "color": "orange"
      },
      {
       "latex": "h=3",
       "slider": [
        -8.0,
        8.0,
        1.0
       ]
      },
      {
       "latex": "c=2",
       "slider": [
        -2.0,
        9.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "p11-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $|x - 5| = 3$ say in words?",
     "opts": [
      {
       "t": "$x$ is 5 units away from 3",
       "fb": "The number being subtracted is the center, and the other side is the distance.",
       "ok": false,
       "y": "Swapped the center with the distance."
      },
      {
       "t": "$x$ is 3 units away from $-5$",
       "fb": "That would be $|x + 5| = 3$.",
       "ok": false,
       "y": "Read the minus sign as if the center were negative."
      },
      {
       "t": "$x$ is 3 units away from 5",
       "fb": "$|x - 5|$ is the distance between $x$ and 5.",
       "ok": true
      },
      {
       "t": "$x$ is 3 more than 5",
       "fb": "That gives only $x = 8$. It misses the number on the other side of 5.",
       "ok": false,
       "y": "Measured in one direction only, which finds just one of the two numbers."
      }
     ],
     "sol": [
      {
       "p": "An absolute value of a difference measures a gap on the number line. Find what is subtracted from $x$, and what the gap equals."
      },
      {
       "f": "[[nl 0 10 1 | {2} U {5} U {8}]]",
       "c": "The points 2 and 8 are both 3 units from 5."
      },
      {
       "w": "$|x - 5|$ is the distance from $x$ to $5$",
       "r": "Read the expression inside the bars.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$|x - 5| = 3$: $x$ is $3$ units away from $5$",
       "r": "Say the whole equation in words."
      },
      {
       "w": "$5 + 3 = 8$ and $5 - 3 = 2$",
       "r": "Go $3$ units each way to find both numbers."
      },
      {
       "k": "Measure the gaps back: $8$ and $2$ each sit exactly $3$ steps from $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p11-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to solve $4|x - 2| + 1 = 13$?",
     "opts": [
      {
       "t": "Subtract 1 from both sides",
       "fb": "This starts to get the absolute value alone. Dividing by 4 comes next.",
       "ok": true
      },
      {
       "t": "Write $4(x - 2) + 1 = -13$ as a second case",
       "fb": "You can only split once the absolute value is alone.",
       "ok": false,
       "y": "Split before the absolute value was alone, so the $+1$ got caught up in the cases."
      },
      {
       "t": "Add 2 to both sides",
       "fb": "The 2 is inside the absolute value, so it can't be moved yet.",
       "ok": false,
       "y": "Moved a number out of the bars as if the bars were not there."
      },
      {
       "t": "Expand to get $|4x - 8|$",
       "fb": "This is possible because 4 is positive, but the $+1$ would still be in the way.",
       "ok": false,
       "y": "Rearranged inside the bars while the $+1$ outside was still in the way."
      }
     ],
     "sol": [
      {
       "p": "Splitting into cases has to wait until the absolute value is alone. Look at what is wrapped around it, outermost first."
      },
      {
       "f": "[[plot -3 7 -2 7 | grid | fn abs(x-2) | dash 0,3 | pt -1,3 sw −1 | pt 5,3 se 5]]",
       "c": "After isolating, the equation is |x − 2| = 3."
      },
      {
       "w": "$4|x - 2| = 12$",
       "r": "Subtract $1$ from both sides."
      },
      {
       "w": "$|x - 2| = 3$",
       "r": "Divide both sides by $4$."
      },
      {
       "w": "$x - 2 = 3$ or $x - 2 = -3$",
       "r": "Now write the two cases.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x - 2$, $k = 3$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 5$ or $x = -1$",
       "r": "Add $2$ in each case."
      },
      {
       "k": "Substituting, $4|5 - 2| + 1 = 13$ and $4|-1 - 2| + 1 = 13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $|2x + 1| = 9$ and writes $x = 4$ or $x = -4$. What went wrong?",
     "opts": [
      {
       "t": "The second case should be $2x + 1 = -9$",
       "fb": "The two cases make the inside opposite, not the final answers. This gives $x = -5$.",
       "ok": true
      },
      {
       "t": "Nothing, both answers are correct",
       "fb": "Check $x = -4$: $|2(-4) + 1| = 7$, not 9.",
       "ok": false,
       "y": "Assumed the two answers of an absolute value equation are always opposites."
      },
      {
       "t": "There should be only one solution",
       "fb": "9 is positive, so there are two.",
       "ok": false,
       "y": "Thought only one answer is possible, although two numbers are $9$ away from zero."
      },
      {
       "t": "The first case should give $x = 5$",
       "fb": "$2(4) + 1 = 9$, so $x = 4$ is correct.",
       "ok": false,
       "y": "Misread the first case, although $2(4) + 1$ is already $9$."
      }
     ],
     "sol": [
      {
       "p": "The two cases belong to the inside of the bars, not to $x$. Write both and compare with the student's answers."
      },
      {
       "f": "[[plot -7 6 -2 12 | grid | fn abs(2x+1) | dash 0,9 | pt -5,9 sw x = −5 | pt 4,9 se x = 4]]",
       "c": ""
      },
      {
       "w": "$2x + 1 = 9$ or $2x + 1 = -9$",
       "r": "Make the whole inside $9$, then $-9$.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 2x + 1$, $k = 9$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$2x = 8$ or $2x = -10$",
       "r": "Subtract $1$ in each case."
      },
      {
       "w": "$x = 4$ or $x = -5$",
       "r": "Divide by $2$. The two answers are not opposites."
      },
      {
       "k": "At $-5$ the inside is $-9$, as needed. At the student's $-4$ it is $-7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p11-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation has the solutions $x = -1$ and $x = 7$?",
     "opts": [
      {
       "t": "$|x + 3| = 4$",
       "fb": "This is centered at $-3$. Its solutions are 1 and $-7$.",
       "ok": false,
       "y": "Used the right middle number with the wrong sign."
      },
      {
       "t": "$|x - 3| = 4$",
       "fb": "3 is halfway between $-1$ and 7, and each is 4 away from it.",
       "ok": true
      },
      {
       "t": "$|x - 4| = 3$",
       "fb": "The center and the distance are swapped. Its solutions are 7 and 1.",
       "ok": false,
       "y": "Swapped the center and the distance."
      },
      {
       "t": "$|x - 7| = 1$",
       "fb": "Its solutions are 6 and 8, the numbers 1 away from 7.",
       "ok": false,
       "y": "Took one of the two solutions as the center."
      }
     ],
     "sol": [
      {
       "p": "Picture the two solutions on a number line. The equation records their middle and how far each is from it."
      },
      {
       "f": "[[nl -3 9 1 | {-1} U {3} U {7}]]",
       "c": "Both solutions are 4 units from 3."
      },
      {
       "w": "Center: $\\frac{-1 + 7}{2} = 3$",
       "r": "Find the number halfway between the two solutions.",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = -1$, $q = 7$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "Distance: $7 - 3 = 4$",
       "r": "Measure from the center to a solution."
      },
      {
       "w": "$|x - 3| = 4$",
       "r": "Write \"distance from the center equals that number\".",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 3$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Test both: $|-1 - 3| = 4$ and $|7 - 3| = 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two solutions",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$|x + 4| = 10$",
       "sol": [
        {
         "p": "The bars are already alone. Either split into two cases, or read the equation as a distance from a center."
        },
        {
         "h": "Method 1: Two cases"
        },
        {
         "w": "$x + 4 = 10$ or $x + 4 = -10$",
         "r": "Write one case for each sign.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x + 4$, $k = 10$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 6$ or $x = -14$",
         "r": "Subtract $4$ in each case.",
         "m": "A1"
        },
        {
         "h": "Method 2: Distance"
        },
        {
         "w": "$|x - (-4)| = 10$, so $x$ is $10$ units from $-4$",
         "r": "Write the inside as a subtraction to see the center.",
         "m": "M1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = -4$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "w": "$x = -4 + 10 = 6$ or $x = -4 - 10 = -14$",
         "r": "Go $10$ units each way.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -17 9 -3 14 | grid | fn abs(x+4) | dash 0,10 | pt -14,10 sw −14 | pt 6,10 se 6]]",
         "c": ""
        },
        {
         "k": "Both answers sit $10$ from $-4$, one on each side, and their middle is $\\dfrac{6 + (-14)}{2} = -4$."
        }
       ],
       "ans": "$x = 6$ or $x = -14$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$3|x| - 5 = 16$",
       "sol": [
        {
         "p": "Treat $|x|$ as one block and solve for that block first. Only then split it into two values of $x$."
        },
        {
         "w": "$3|x| = 21$",
         "r": "Add $5$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$|x| = 7$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "w": "$x = 7$ or $x = -7$",
         "r": "Find the two numbers that are $7$ away from zero.",
         "m": "A1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x$, $k = 7$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "f": "[[plot -10 10 -2 10 | grid | fn abs(x) | dash 0,7 | pt -7,7 sw −7 | pt 7,7 se 7]]",
         "c": "The graph of |x| = 7."
        },
        {
         "k": "With $x = -7$, $3|-7| - 5 = 21 - 5 = 16$, and $x = 7$ gives the same."
        }
       ],
       "ans": "$x = 7$ or $x = -7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $5 - 2|3x - 1| = -9$.",
       "sol": [
        {
         "p": "The bars sit inside a subtraction and a multiplication. Undo those in turn, watching the negative sign on the $2$."
        },
        {
         "w": "$-2|3x - 1| = -14$",
         "r": "Subtract $5$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$|3x - 1| = 7$",
         "r": "Divide both sides by $-2$.",
         "m": "A1"
        },
        {
         "w": "$3x - 1 = 7$ or $3x - 1 = -7$",
         "r": "Write the two cases.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = 3x - 1$, $k = 7$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$3x = 8$ or $3x = -6$, so $x = \\dfrac{8}{3}$ or $x = -2$",
         "r": "Add $1$ in each case, then divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 5 -2 11 | grid | fn abs(3x-1) | dash 0,7 | pt -2,7 sw −2 | pt 2.667,7 se 8/3]]",
         "c": "After isolating, the equation is |3x − 1| = 7."
        },
        {
         "k": "In the original, $x = -2$ gives $5 - 2|-7| = -9$. So does $x = \\dfrac83$, where the inside is $7$."
        }
       ],
       "ans": "$x = \\dfrac{8}{3}$ or $x = -2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Build the equation",
     "stem": "A machine fills bags of rice. Each bag should hold $5$ kg, and the heaviest and lightest bags it accepts are both $0.08$ kg from that.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an absolute value equation for the heaviest and lightest masses, $m$.",
       "sol": [
        {
         "p": "Both extreme masses are the same gap from $5$ kg. A gap between two numbers is what an absolute value measures."
        },
        {
         "w": "Center $5$, distance $0.08$",
         "r": "Pick out the middle value and the gap.",
         "m": "M1"
        },
        {
         "w": "$|m - 5| = 0.08$",
         "r": "Write the gap between $m$ and $5$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$x$ is the mass $m$, and $c = 5$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "The masses $5.08$ and $4.92$ are both $0.08$ from $5$."
        }
       ],
       "ans": "$|m - 5| = 0.08$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve your equation.",
       "sol": [
        {
         "p": "The equation has a lone absolute value, so open it into a heavier case and a lighter case."
        },
        {
         "w": "$m - 5 = 0.08$ or $m - 5 = -0.08$",
         "r": "Write the two cases.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = m - 5$, $k = 0.08$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$m = 5.08$ kg or $m = 4.92$ kg",
         "r": "Add $5$ in each case.",
         "m": "A1"
        },
        {
         "f": "[[nl 4.88 5.12 0.04 | {4.92} U {5} U {5.08}]]",
         "c": "The two masses are the same distance from 5 kg."
        },
        {
         "k": "The two masses average $\\dfrac{4.92 + 5.08}{2} = 5$ kg, the target."
        }
       ],
       "ans": "$4.92$ kg and $5.08$ kg"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A second machine accepts bags from $1.85$ kg to $2.05$ kg. Write an absolute value equation whose solutions are these two masses.",
       "sol": [
        {
         "p": "This runs the other way round: the two answers are known, so find their middle and their distance from it."
        },
        {
         "w": "Center: $\\dfrac{1.85 + 2.05}{2} = \\dfrac{3.90}{2} = 1.95$",
         "r": "Take the mean of the two masses.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = 1.85$, $q = 2.05$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "Distance: $2.05 - 1.95 = 0.10$",
         "r": "Subtract the center from the larger mass.",
         "m": "A1"
        },
        {
         "w": "$|m - 1.95| = 0.1$",
         "r": "Write the gap between $m$ and the center.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = 1.95$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "f": "[[nl 1.8 2.1 0.05 | {1.85} U {1.95} U {2.05}]]",
         "c": "The middle of the two masses is 1.95, and each is 0.1 from it."
        },
        {
         "k": "Opening the bars gives $m - 1.95 = \\pm 0.1$, so $m = 2.05$ or $m = 1.85$."
        }
       ],
       "ans": "$|m - 1.95| = 0.1$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Extraneous solutions and special cases",
   "skills": "1.18, 1.19",
   "topic": "Absolute value equations",
   "uses": [
    11
   ],
   "goal": "Check answers that may be false, and recognize equations with one solution or none.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "An absolute value is a distance, so it is **never negative**. That gives three outcomes once the absolute value is alone:\n\n| Equation ¦ Solutions ¦ Why\n| $|A| = \\text{positive}$ ¦ Usually two ¦ Two numbers are that far away.\n| $|A| = 0$ ¦ One ¦ Only the center is 0 away from itself.\n| $|A| = \\text{negative}$ ¦ None ¦ A distance can't be negative."
    },
    {
     "k": "ex",
     "h": "No solution",
     "t": "Solve $|2x - 5| + 8 = 3$.",
     "sol": [
      {
       "p": "Get the bars alone, then look at the number on the other side before doing anything else."
      },
      {
       "w": "$|2x - 5| = -5$",
       "r": "Subtract $8$ from both sides."
      },
      {
       "w": "A distance can't equal $-5$.",
       "r": "Stop here. Don't split into cases.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = 2x - 5$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "f": "[[plot -3 8 -2 16 | grid | abs 2,2.5,8 | dash 0,3 | pt 2.5,8 s (2.5, 8)]]",
       "c": "The lowest point of $y = |2x - 5| + 8$ has height $8$, so it never reaches the line $y = 3$."
      },
      {
       "k": "The left side of the original is at least $0 + 8 = 8$, so it can never come down to $3$."
      }
     ],
     "ans": "No solution"
    },
    {
     "k": "text",
     "h": "When there is a variable on both sides",
     "t": "In $|x - 1| = 2x - 5$, the right side might be positive or negative, depending on $x$. Splitting into cases still finds every possible answer, but it can also produce an answer that makes the right side negative. That is an **extraneous solution**: it came from correct algebra, but it does not solve the original equation.\n\nSo with a variable on both sides, checking is part of the method."
    },
    {
     "k": "ex",
     "h": "Find the extraneous solution",
     "t": "Solve $|x - 1| = 2x - 5$.",
     "sol": [
      {
       "p": "The right side contains $x$, so its sign is unknown. Solve both cases, then test each answer in the original."
      },
      {
       "w": "$x - 1 = 2x - 5$ or $x - 1 = -(2x - 5)$",
       "r": "Write the two cases. The second uses the opposite of the **whole** right side.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x - 1$, $k = 2x - 5$, which must not turn out negative"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 4$ or $3x = 6$",
       "r": "Solve each case. The second gives $x = 2$."
      },
      {
       "w": "$x = 4$: $|3| = 3$ and $2(4) - 5 = 3$",
       "r": "Test the first answer. It works, so keep it.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = 4$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = 2$: $|1| = 1$ but $2(2) - 5 = -1$",
       "r": "Test the second answer. It fails, so reject it.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = 2$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "Every solution needs $2x - 5 \\ge 0$, so $x \\ge 2.5$. Of the two answers, only $4$ passes."
      }
     ],
     "ans": "$x = 4$"
    },
    {
     "k": "text",
     "h": "Why the false answer appears",
     "t": "[[desmos extra]]"
    },
    {
     "k": "trap",
     "h": "Watch out: a negative answer can be fine",
     "t": "Reject a solution because it **fails the check**, not because it is negative. $x = -6$ solves $|x + 1| = 5$ perfectly well."
    }
   ],
   "graphs": {
    "extra": {
     "cap": "The V meets the solid line once, at x = 4. The dashed line is its opposite, and it meets the V at x = 2. That crossing is the extraneous solution.",
     "view": [
      -3.0,
      9.0,
      -5.0,
      8.0
     ],
     "items": [
      {
       "latex": "y=\\left|x-1\\right|",
       "color": "blue"
      },
      {
       "latex": "y=2x-5",
       "color": "orange"
      },
      {
       "latex": "y=-\\left(2x-5\\right)",
       "color": "grey",
       "dashed": true
      },
      {
       "latex": "(4,3)",
       "color": "blue",
       "label": "solution"
      },
      {
       "latex": "(2,1)",
       "color": "grey",
       "label": "extraneous"
      }
     ]
    }
   },
   "qs": [
    {
     "id": "p12-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is an extraneous solution?",
     "opts": [
      {
       "t": "An answer from correct algebra that fails in the original equation",
       "fb": "The steps allow for possibilities that the original equation does not, so checking is needed.",
       "ok": true
      },
      {
       "t": "An answer caused by an arithmetic mistake",
       "fb": "It can appear even when every step is right.",
       "ok": false,
       "y": "Blamed a slip, although completely correct steps can produce one."
      },
      {
       "t": "Any negative answer",
       "fb": "Negative answers are often correct. Only the check decides.",
       "ok": false,
       "y": "Judged a solution by its sign instead of substituting it."
      },
      {
       "t": "The second of two answers",
       "fb": "Either one, both or neither may fail the check.",
       "ok": false,
       "y": "Expected the position of an answer in the list to decide."
      }
     ],
     "sol": [
      {
       "p": "Think about what splitting into two cases ignores, namely the sign of the other side."
      },
      {
       "w": "Correct algebra can give extra answers",
       "r": "Notice that the two cases never ask whether the other side is negative.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "so a negative other side can never match"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "Substitute each answer into the **original** equation",
       "r": "Test them. An answer that gives two different sides is extraneous.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         ""
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "Sound algebra on $|x - 1| = 2x - 5$ gives $x = 2$, yet the two sides there are $1$ and $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p12-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you notice first about $|4x + 7| = -2$?",
     "opts": [
      {
       "t": "It splits into $4x + 7 = 2$ and $4x + 7 = -2$",
       "fb": "Splitting only makes sense when the other side is zero or positive.",
       "ok": false,
       "y": "Split into cases without checking that the right side can be a distance."
      },
      {
       "t": "Its only solution is $x = -\\frac{9}{4}$",
       "fb": "Check it: the inside is $-2$, but $|-2| = 2$, not $-2$.",
       "ok": false,
       "y": "Accepted an answer from one case without substituting it."
      },
      {
       "t": "An absolute value can't be negative",
       "fb": "The left side is a distance, so there is no solution and no need to solve further.",
       "ok": true
      },
      {
       "t": "The $-2$ can be changed to 2",
       "fb": "That makes a different equation.",
       "ok": false,
       "y": "Altered the question instead of answering it."
      }
     ],
     "sol": [
      {
       "p": "Before splitting any absolute value equation, check the sign of the number it is equal to."
      },
      {
       "f": "[[plot -6 3 -4 8 | grid | fn abs(4x+7) | dash 0,-2]]",
       "c": "The graph of |4x + 7| is never below the x-axis, so it never meets y = −2."
      },
      {
       "w": "$|4x + 7| \\ge 0$ for every $x$",
       "r": "Recall what a distance can be.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = 4x + 7$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "$0 > -2$",
       "r": "Compare with the right side. The two sides can never be equal, so there is no solution."
      },
      {
       "k": "The left side is smallest at $x = -\\dfrac74$, where it is $0$. Even that is above $-2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p12-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For which value of $k$ does $|x - 6| = k$ have exactly one solution?",
     "opts": [
      {
       "t": "$k = 0$",
       "fb": "Only $x = 6$ is a distance of 0 from 6.",
       "ok": true
      },
      {
       "t": "$k = -6$",
       "fb": "A distance can't be negative, so this gives none.",
       "ok": false,
       "y": "Used a negative distance, which gives no solutions at all."
      },
      {
       "t": "$k = 6$",
       "fb": "This gives two solutions, 12 and 0.",
       "ok": false,
       "y": "Picked the number that is already inside the bars."
      },
      {
       "t": "$k = 1$",
       "fb": "This gives two solutions, 7 and 5.",
       "ok": false,
       "y": "Thought the value $1$ stands for one solution."
      }
     ],
     "sol": [
      {
       "p": "Think of $k$ as a distance from $6$. For which distance do the two points merge into one?"
      },
      {
       "f": "[[plot 0 12 -2 7 | fn abs(x-6) | grid | pt 6,0 s 6]]",
       "c": "The graph touches the x-axis once. A line above 0 meets it twice."
      },
      {
       "w": "$x - 6 = k$ or $x - 6 = -k$",
       "r": "Write the two cases.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x - 6$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$k = -k$ only when $k = 0$",
       "r": "Ask when the two cases become the same equation."
      },
      {
       "w": "$x - 6 = 0$, so $x = 6$",
       "r": "Solve that single equation."
      },
      {
       "k": "With $k = 0$ only $6$ works. With $k = 1$ both $5$ and $7$ work."
      }
     ],
     "marks": 1
    },
    {
     "id": "p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The two cases of $|x + 2| = 3x$ give $x = 1$ and $x = -\\frac{1}{2}$. What is the solution?",
     "opts": [
      {
       "t": "$x = -\\frac{1}{2}$ only",
       "fb": "Substitute both. Only $x = 1$ gives $3 = 3$.",
       "ok": false,
       "y": "Kept the wrong candidate, comparing the sizes of the sides but not their signs."
      },
      {
       "t": "Both values",
       "fb": "Substitute $x = -\\frac{1}{2}$: the left side is $\\frac{3}{2}$ but the right side is $-\\frac{3}{2}$.",
       "ok": false,
       "y": "Kept every answer that the two cases produced."
      },
      {
       "t": "$x = 1$ only",
       "fb": "When $x = -\\frac{1}{2}$, the right side is negative, but an absolute value can't be.",
       "ok": true
      },
      {
       "t": "No solution",
       "fb": "Substitute $x = 1$: $|3| = 3$ and $3(1) = 3$.",
       "ok": false,
       "y": "Threw both away without testing $x = 1$ properly."
      }
     ],
     "sol": [
      {
       "p": "The algebra gives two candidates, but the right side $3x$ can be negative. Substitute each into the original."
      },
      {
       "f": "[[plot -5 4 -5 7 | grid | fn abs(x+2) | dash 3,0 | pt 1,3 nw (1, 3) | open -0.5,-1.5]]",
       "c": "The graphs of |x + 2| and 3x meet only at x = 1. At x = −½ the line is below the x-axis."
      },
      {
       "w": "$x = 1$: $\\; |1 + 2| = 3$ and $3(1) = 3$",
       "r": "Test the first candidate. The sides are equal, so keep it.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = 1$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = -\\frac{1}{2}$: $\\; |-\\frac{1}{2} + 2| = \\frac{3}{2}$ but $3(-\\frac{1}{2}) = -\\frac{3}{2}$",
       "r": "Test the second. The sides differ, so reject it.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = -\\frac12$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "The left side is never negative, so $3x \\ge 0$. A negative $x$ cannot be a solution."
      }
     ],
     "marks": 1
    },
    {
     "id": "p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "How many solutions?",
     "stem": "State the number of solutions, then find any that exist.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$|x + 9| = 0$",
       "sol": [
        {
         "p": "Only one number has absolute value $0$, so there is no second case to write."
        },
        {
         "w": "$x + 9 = 0$",
         "r": "Make the inside equal to $0$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "it is $0$ only when the inside is $0$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "w": "One solution, $x = -9$",
         "r": "Subtract $9$ from both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -15 2 -2 8 | fn abs(x+9) | grid | pt -9,0 s −9]]",
         "c": ""
        },
        {
         "k": "At $-9$ the left side is $0$, while the neighbors $-8$ and $-10$ both give $1$."
        }
       ],
       "ans": "One solution, $x = -9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$|3x| + 6 = 2$",
       "sol": [
        {
         "p": "Move the $6$ away first. What the bars must then equal decides everything."
        },
        {
         "w": "$|3x| = -4$",
         "r": "Subtract $6$ from both sides.",
         "m": "M1"
        },
        {
         "w": "No solution",
         "r": "Do not split: a distance cannot be $-4$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = 3x$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "f": "[[plot -5 5 -6 8 | grid | fn abs(3x) | dash 0,-4]]",
         "c": "After isolating, the equation is |3x| = −4. The graph never reaches y = −4."
        },
        {
         "k": "Whatever $x$ is, $|3x| + 6$ is at least $6$, so it never reaches $2$."
        }
       ],
       "ans": "No solution"
      }
     ],
     "marks": 4
    },
    {
     "id": "p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve and check",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $|2x + 3| = x + 6$. Check each answer.",
       "sol": [
        {
         "p": "The right side has an $x$, so a case could produce a false answer. Split, solve, then test both."
        },
        {
         "w": "$2x + 3 = x + 6$ or $2x + 3 = -(x + 6)$",
         "r": "Write the two cases, taking the opposite of the **whole** right side.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = 2x + 3$, $k = x + 6$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 3$",
         "r": "First case: subtract $x$ and $3$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$2x + 3 = -x - 6$, so $3x = -9$ and $x = -3$",
         "r": "Second case: expand, add $x$, subtract $3$ and divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the minus sign changes both terms of $x + 6$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = 3$: $\\; |9| = 9$ and $3 + 6 = 9$. $\\quad x = -3$: $\\; |-3| = 3$ and $-3 + 6 = 3$",
         "r": "Substitute both into the original.",
         "m": "M1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "substitute $x = 3$, then $x = -3$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$x = 3$ or $x = -3$",
         "r": "Both work, so neither is extraneous.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 6 -2 12 | grid | fn abs(2x+3) | dash 1,6 | pt -3,3 w (−3, 3) | pt 3,9 nw (3, 9)]]",
         "c": ""
        },
        {
         "k": "The right side $x + 6$ is $9$ and $3$ at the two answers. Both are positive, as a distance must be."
        }
       ],
       "ans": "$x = 3$ or $x = -3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "When does it fail?",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $|x - 4| = 3x + 2$.",
       "sol": [
        {
         "p": "A variable on both sides warns of extraneous answers. Write both cases and keep only what survives a test."
        },
        {
         "w": "$x - 4 = 3x + 2$, so $-6 = 2x$ and $x = -3$",
         "r": "First case: subtract $x$ and $2$ from both sides, then divide by $2$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x - 4$, $k = 3x + 2$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x - 4 = -3x - 2$, so $4x = 2$ and $x = \\dfrac{1}{2}$",
         "r": "Second case: use $-(3x + 2)$. Add $3x$ and $4$, then divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the minus sign changes both terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = -3$: $\\; |-7| = 7$ but $3(-3) + 2 = -7$",
         "r": "Test the first. The sides differ, so reject $x = -3$.",
         "m": "M1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "substitute $x = -3$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$x = \\dfrac{1}{2}$: $\\; \\left|-\\dfrac{7}{2}\\right| = \\dfrac{7}{2}$ and $\\dfrac{3}{2} + 2 = \\dfrac{7}{2}$, so $x = \\dfrac{1}{2}$",
         "r": "Test the second. The sides are equal, so keep it.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "substitute $x = \\dfrac12$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "f": "[[plot -6 7 -8 9 | grid | fn abs(x-4) | dash 3,2 | pt 0.5,3.5 e (½, 3½) | open -3,-7]]",
         "c": "The line meets the graph only at x = ½. The other answer, −3, belongs to a part of the line below the x-axis."
        },
        {
         "k": "On the graph the line crosses the V just once, on its left arm, between $x = 0$ and $x = 1$."
        }
       ],
       "ans": "$x = \\dfrac{1}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why any solution of this equation must satisfy $x \\ge -\\dfrac{2}{3}$.",
       "sol": [
        {
         "p": "Compare the signs of the two sides: one of them can never drop below zero."
        },
        {
         "w": "$|x - 4| \\ge 0$, so $3x + 2 \\ge 0$",
         "r": "The sides are equal, so the right side cannot be negative either.",
         "m": "R1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = x - 4$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "w": "$3x \\ge -2$, so $x \\ge -\\dfrac{2}{3}$",
         "r": "Subtract $2$, then divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 3$ keeps $\\ge$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "At $x = -1$ the right side would be $-1$, and no absolute value can equal that."
        }
       ],
       "ans": "$3x + 2$ can't be negative, so $x \\ge -\\dfrac{2}{3}$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Absolute value inequalities",
   "skills": "1.20, 1.21",
   "topic": "Absolute value inequalities",
   "uses": [
    9,
    11
   ],
   "goal": "Turn an absolute value inequality into an AND or an OR.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "Keep thinking about distance.\n\n- $|x| < 3$ means that $x$ is **less than 3 away** from zero. That is the part between $-3$ and 3, so it is an **AND**.\n- $|x| > 3$ means that $x$ is **more than 3 away** from zero. That is the two outer parts, so it is an **OR**.\n\n[[nl -6 6 | Less: (-3,3) | More: (-oo,-3) U (3,oo)]]\n\nFor a positive number $c$:\n\n$$|A| < c \\ \\Rightarrow\\ -c < A < c \\qquad\\qquad |A| > c \\ \\Rightarrow\\ A < -c \\ \\text{ or } \\ A > c$$\n\nThe same is true with $\\le$ and $\\ge$, with the endpoints included."
    },
    {
     "k": "ex",
     "h": "Less than: the part between",
     "t": "Solve $|2x - 3| \\le 7$.",
     "sol": [
      {
       "p": "\"At most $7$ from zero\" keeps the inside close to zero, trapped between two values."
      },
      {
       "w": "$-7 \\le 2x - 3 \\le 7$",
       "r": "Write the inside between $-7$ and $7$.",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = 2x - 3$, $k = 7$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$-4 \\le 2x \\le 10$",
       "r": "Add $3$ to all three parts.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $3$ keeps both signs"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$-2 \\le x \\le 5$",
       "r": "Divide all three parts by $2$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$c = 2$, so both signs stay"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl -5 8 | [-2,5]]]",
       "c": "One piece."
      },
      {
       "k": "Each end gives exactly $7$ inside the bars, while $x = 6$ gives $9$, outside the limit."
      }
     ],
     "ans": "$[-2, 5]$"
    },
    {
     "k": "ex",
     "h": "Greater than: the outer parts",
     "t": "Solve $3|x + 1| - 2 > 10$.",
     "sol": [
      {
       "p": "First get the bars alone. Then \"greater than\" sends the inside far from zero, in either direction."
      },
      {
       "w": "$|x + 1| > 4$",
       "r": "Add $2$, then divide by $3$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 3$ keeps $>$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$x + 1 < -4$ or $x + 1 > 4$",
       "r": "Write the two far-away pieces.",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "$A = x + 1$, $k = 4$"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "w": "$x < -5$ or $x > 3$",
       "r": "Subtract $1$ in each piece.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $1$ keeps each sign"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "f": "[[nl -8 6 | (-oo,-5) U (3,oo)]]",
       "c": "Two pieces."
      },
      {
       "k": "The value $-6$ gives $13 > 10$, true, while $0$ gives $1 > 10$, false."
      }
     ],
     "ans": "$(-\\infty, -5) \\cup (3, \\infty)$"
    },
    {
     "k": "text",
     "h": "See it on a graph",
     "t": "[[desmos below]]"
    },
    {
     "k": "trap",
     "h": "Watch out: isolating can flip the sign",
     "t": "$5 - |x| > 2$ gives $-|x| > -3$, and dividing by $-1$ gives $|x| < 3$. An inequality that started with $>$ became an AND. Isolate the absolute value **before** you choose between AND and OR."
    }
   ],
   "graphs": {
    "below": {
     "cap": "The solutions of |x − h| < c are the x-values where the V is below the line. They are shaded.",
     "view": [
      -10.0,
      10.0,
      -3.0,
      11.0
     ],
     "items": [
      {
       "latex": "y=\\left|x-h\\right|",
       "color": "blue"
      },
      {
       "latex": "y=c",
       "color": "orange"
      },
      {
       "latex": "\\left|x-h\\right|<c",
       "color": "orange"
      },
      {
       "latex": "h=1",
       "slider": [
        -8.0,
        8.0,
        1.0
       ]
      },
      {
       "latex": "c=4",
       "slider": [
        -2.0,
        9.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "p13-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which statement matches $|x - 2| < 5$?",
     "opts": [
      {
       "t": "$x$ is more than 5 away from 2",
       "fb": "That is $|x - 2| > 5$.",
       "ok": false,
       "y": "Read \"less than\" as \"more than\"."
      },
      {
       "t": "$x$ is less than 2 away from 5",
       "fb": "The number being subtracted is the center, so the center is 2.",
       "ok": false,
       "y": "Swapped the center and the distance."
      },
      {
       "t": "$x$ is less than 5 away from 2",
       "fb": "So $x$ is between $-3$ and 7.",
       "ok": true
      },
      {
       "t": "$x$ is less than 7",
       "fb": "That is only half of it. $x$ must also be greater than $-3$.",
       "ok": false,
       "y": "Kept the upper end only and forgot the lower one."
      }
     ],
     "sol": [
      {
       "p": "Turn the symbols into a sentence about distance: which point is the center, and must the distance be small or large?"
      },
      {
       "f": "[[nl -5 9 1 | (-3,7)]]",
       "c": "The numbers less than 5 away from 2."
      },
      {
       "w": "$|x - 2|$ is the distance from $x$ to $2$",
       "r": "Say the inequality in words: this distance is less than $5$.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 2$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$-5 < x - 2 < 5$",
       "r": "Use the pattern for \"less than\".",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = x - 2$, $k = 5$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$-3 < x < 7$",
       "r": "Add $2$ to all three parts.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $2$ keeps both signs"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "The number $6$ is $4$ from $2$ and fits. The number $8$ is $6$ from $2$ and does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "p13-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "How should $|3x + 1| \\ge 8$ be rewritten?",
     "opts": [
      {
       "t": "$3x \\ge 7$",
       "fb": "This keeps only the right-hand piece.",
       "ok": false,
       "y": "Dropped the negative side altogether."
      },
      {
       "t": "$3x + 1 \\ge 8$ or $3x + 1 \\ge -8$",
       "fb": "The sign has to flip in the negative case, because those numbers lie to the left.",
       "ok": false,
       "y": "Kept the sign facing the same way in the negative case."
      },
      {
       "t": "$3x + 1 \\le -8$ or $3x + 1 \\ge 8$",
       "fb": "At least 8 away from zero means far out on either side.",
       "ok": true
      },
      {
       "t": "$-8 \\le 3x + 1 \\le 8$",
       "fb": "That is for \"less than or equal to 8 away\".",
       "ok": false,
       "y": "Used the pattern that belongs to \"less than or equal to\"."
      }
     ],
     "sol": [
      {
       "p": "The sign says \"at least this far from zero\", and numbers that far away lie on both sides."
      },
      {
       "f": "[[plot -6 6 -2 14 | fn abs(3x+1) | grid | dash 0,8 | pt -3,8 sw −3 | pt 2.333,8 se 7/3]]",
       "c": "The graph is on or above y = 8 in two separate parts."
      },
      {
       "w": "$3x + 1 \\le -8$ or $3x + 1 \\ge 8$",
       "r": "Write the left-hand piece and the right-hand piece.",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "$A = 3x + 1$, $k = 8$"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "w": "$x \\le -3$ or $x \\ge \\frac{7}{3}$",
       "r": "Subtract $1$, then divide by $3$ in each piece.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 3$ keeps each sign"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "The ends $-3$ and $\\dfrac73$ put exactly $8$ inside the bars. At $0$ the left side is only $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $4 - |x| \\ge 1$ and concludes that the solution is an OR, because the sign is $\\ge$. What did they miss?",
     "opts": [
      {
       "t": "Nothing, OR is right",
       "fb": "Test $x = 10$: $4 - 10 = -6$, which is not at least 1.",
       "ok": false,
       "y": "Chose OR from the first sign, before the bars were alone."
      },
      {
       "t": "$|x|$ can never be more than 1",
       "fb": "$|x|$ can be any number that isn't negative.",
       "ok": false,
       "y": "Set a ceiling on $|x|$ that does not exist."
      },
      {
       "t": "OR is only used with $>$, not with $\\ge$",
       "fb": "Both $>$ and $\\ge$ give an OR, once the absolute value is alone.",
       "ok": false,
       "y": "Thought that $\\ge$ and $>$ lead to different joining words."
      },
      {
       "t": "Isolating $|x|$ flips the sign to $|x| \\le 3$",
       "fb": "Dividing by $-1$ turns it into \"less than\", which is an AND.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The bars are not alone yet, so the sign you see is not the one that decides between AND and OR."
      },
      {
       "f": "[[nl -6 6 1 | [-3,3]]]",
       "c": "Every solution is at most 3 away from 0."
      },
      {
       "w": "$-|x| \\ge -3$",
       "r": "Subtract $4$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $4$ keeps $\\ge$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$|x| \\le 3$",
       "r": "Divide by $-1$ and flip the sign.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -1$, so $\\ge$ becomes $\\le$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$-3 \\le x \\le 3$",
       "r": "Now the sign says \"less than\", so write one middle piece.",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = x$, $k = 3$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "k": "Zero gives $4 \\ge 1$, true. Five gives $-1 \\ge 1$, false, so the far parts are not solutions."
      }
     ],
     "marks": 1
    },
    {
     "id": "p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The solution of an absolute value inequality is $(-\\infty, -4) \\cup (10, \\infty)$. Which inequality is it?",
     "opts": [
      {
       "t": "$|x - 7| > 3$",
       "fb": "The center and the distance are swapped. Its endpoints are 4 and 10.",
       "ok": false,
       "y": "Swapped the center and the distance."
      },
      {
       "t": "$|x - 3| > 7$",
       "fb": "The center is halfway between $-4$ and 10, and both ends are 7 away.",
       "ok": true
      },
      {
       "t": "$|x + 3| > 7$",
       "fb": "This is centered at $-3$, so its endpoints are $-10$ and 4.",
       "ok": false,
       "y": "Put the center on the wrong side of zero."
      },
      {
       "t": "$|x - 3| < 7$",
       "fb": "This gives the part between $-4$ and 10.",
       "ok": false,
       "y": "Chose the sign that gives the part between the two numbers."
      }
     ],
     "sol": [
      {
       "p": "Two outer pieces mean \"farther than\". Find the middle of the gap and how far its ends are from it."
      },
      {
       "f": "[[nl -7 13 1 | (-oo,-4) U {3} U (10,oo)]]",
       "c": "The middle of −4 and 10 is 3, and both are 7 away from it."
      },
      {
       "w": "Center: $\\frac{-4 + 10}{2} = 3$",
       "r": "Find the number halfway between the two ends.",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = -4$, $q = 10$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "Distance: $10 - 3 = 7$",
       "r": "Measure from the center to an end."
      },
      {
       "w": "$|x - 3| > 7$",
       "r": "Ask for numbers farther than that from the center.",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "two outer pieces, with the ends left out"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "k": "The number $11$ is $8$ from $3$, so it is in. Zero is $3$ from $3$, so it is out."
      }
     ],
     "marks": 1
    },
    {
     "id": "p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Between or outside",
     "stem": "Solve each inequality. Give your answers as intervals.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$|x - 6| < 2$",
       "sol": [
        {
         "p": "A \"less than\" absolute value inequality traps $x$ close to $6$."
        },
        {
         "w": "$-2 < x - 6 < 2$",
         "r": "Write the inside between $-2$ and $2$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = x - 6$, $k = 2$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$4 < x < 8$",
         "r": "Add $6$ to all three parts.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "adding $6$ keeps both signs"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$(4, 8)$",
         "r": "Write the set as an interval.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "neither end is included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl 1 11 1 | (4,8)]]",
         "c": ""
        },
        {
         "k": "The middle of $4$ and $8$ is $6$, and each end is $2$ away from it."
        }
       ],
       "ans": "$(4, 8)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$|x + 3| \\ge 5$",
       "sol": [
        {
         "p": "\"At least $5$ from $-3$\" means going out to the left or out to the right."
        },
        {
         "w": "$x + 3 \\le -5$ or $x + 3 \\ge 5$",
         "r": "Write the two outer pieces.",
         "m": "M1",
         "rules": [
          [
           "Absolute value outside a bound",
           "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
           "$A = x + 3$, $k = 5$"
          ]
         ],
         "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
        },
        {
         "w": "$x \\le -8$ or $x \\ge 2$",
         "r": "Subtract $3$ in each piece.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $3$ keeps each sign"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$(-\\infty, -8] \\cup [2, \\infty)$",
         "r": "Join the two pieces.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$-8$ and $2$ are included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -11 5 1 | (-oo,-8] U [2,oo)]]",
         "c": ""
        },
        {
         "k": "Zero gives $3 \\ge 5$, false, so the middle is left out. At $-10$ it reads $7 \\ge 5$, true."
        }
       ],
       "ans": "$(-\\infty, -8] \\cup [2, \\infty)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate, then choose",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $9 - 2|x + 4| > -1$. Show the solution on a number line.",
       "sol": [
        {
         "p": "Isolate the bars before choosing between AND and OR, because dividing by a negative will turn the sign."
        },
        {
         "w": "$-2|x + 4| > -10$",
         "r": "Subtract $9$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $9$ keeps $>$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$|x + 4| < 5$",
         "r": "Divide both sides by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -2$, so $>$ becomes $<$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$-5 < x + 4 < 5$",
         "r": "It now says \"less than\", so trap the inside.",
         "m": "M1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = x + 4$, $k = 5$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$-9 < x < 1$, or $(-9, 1)$",
         "r": "Subtract $4$ from all three parts.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $4$ keeps both signs"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "[[nl -12 4 2 | (-9,1)]]",
         "r": "Draw open circles at both ends and shade between them.",
         "m": "A1"
        },
        {
         "k": "At $x = -4$ the original reads $9 > -1$, true. At $x = 3$ it reads $-5 > -1$, false."
        }
       ],
       "ans": "$(-9, 1)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two conditions at once",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find all $x$ for which $1 < |x - 2| \\le 5$. Give your answer as intervals.",
       "sol": [
        {
         "p": "One absolute value has two limits. Read it as two conditions that must both hold, then overlap them."
        },
        {
         "w": "$|x - 2| \\le 5$: $\\; -5 \\le x - 2 \\le 5$, so $-3 \\le x \\le 7$",
         "r": "Deal with \"up to $5$ away from $2$\".",
         "m": "A1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$k = 5$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$|x - 2| > 1$: $\\; x - 2 < -1$ or $x - 2 > 1$, so $x < 1$ or $x > 3$",
         "r": "Deal with \"more than $1$ away from $2$\".",
         "m": "A1",
         "rules": [
          [
           "Absolute value outside a bound",
           "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
           "$k = 1$"
          ]
         ],
         "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
        },
        {
         "w": "[[nl -5 9 | ≤ 5: [-3,7] | > 1: (-oo,1) U (3,oo) | both: [-3,1) U (3,7]]]",
         "r": "Both conditions must be true, so keep the overlap.",
         "m": "M1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "both conditions, so AND"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "$[-3, 1) \\cup (3, 7]$",
         "r": "Write both pieces of the overlap.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$-3$ and $7$ are included, $1$ and $3$ are not"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "Zero is $2$ away from $2$, inside the limits. The number $2$ is too close and $9$ is too far."
        }
       ],
       "ans": "$[-3, 1) \\cup (3, 7]$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The solution of $|x - a| \\le b$ is $[-1.5, 6.5]$. Find $a$ and $b$.",
       "sol": [
        {
         "p": "For a between-type solution, $a$ is the middle of the interval and $b$ reaches from there to either end."
        },
        {
         "w": "$a = \\dfrac{-1.5 + 6.5}{2} = \\dfrac{5}{2} = 2.5$",
         "r": "Take the mean of the two ends.",
         "m": "A1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = -1.5$, $q = 6.5$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "$b = 6.5 - 2.5 = 4$",
         "r": "Measure from the center to an end.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "from $a$ to the end $6.5$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "f": "[[nl -3 8 1 | [-1.5,6.5]]]",
         "c": ""
        },
        {
         "k": "Solving $|x - 2.5| \\le 4$ gives $-4 \\le x - 2.5 \\le 4$, which is $-1.5 \\le x \\le 6.5$."
        }
       ],
       "ans": "$a = 2.5$ and $b = 4$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Absolute value inequality special cases",
   "skills": "1.22",
   "topic": "Absolute value inequalities",
   "uses": [
    10,
    13
   ],
   "goal": "Recognize absolute value inequalities that are always true, never true, or true for one number.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "Before you solve, ask one question: **can a distance do that?** An absolute value is always zero or more, so comparing it with zero or a negative number gives a special case.\n\n| Inequality ¦ Can a distance do that? ¦ Solution\n| $|A| < -2$ ¦ Never. No distance is below $-2$. ¦ No solution\n| $|A| > -2$ ¦ Always. Every distance is above $-2$. ¦ All real numbers\n| $|A| < 0$ ¦ Never. ¦ No solution\n| $|A| \\ge 0$ ¦ Always. ¦ All real numbers\n| $|A| \\le 0$ ¦ Only if the distance is exactly 0. ¦ The one value where $A = 0$\n| $|A| > 0$ ¦ Always, unless the distance is 0. ¦ All real numbers except where $A = 0$"
    },
    {
     "k": "ex",
     "h": "Never true",
     "t": "Solve $|5x - 2| + 7 < 4$.",
     "sol": [
      {
       "p": "Isolate the bars, then ask whether a distance could possibly be that small."
      },
      {
       "w": "$|5x - 2| < -3$",
       "r": "Subtract $7$ from both sides."
      },
      {
       "w": "A distance can't be less than $-3$.",
       "r": "Stop here. No value of $x$ can work.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = 5x - 2$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "f": "[[plot -3 4 -5 12 | grid | abs 5,0.4,0 | dash 0,-3]]",
       "c": "$y = |5x - 2|$ is never below the line $y = -3$."
      },
      {
       "k": "The left side of the original is smallest at $x = 0.4$, where it is $7$. That is not below $4$."
      }
     ],
     "ans": "No solution"
    },
    {
     "k": "ex",
     "h": "Always true",
     "t": "Solve $6 - |x + 1| \\le 8$.",
     "sol": [
      {
       "p": "Get the bars alone, minding the negative sign in front of them, and then compare with zero."
      },
      {
       "w": "$-|x + 1| \\le 2$",
       "r": "Subtract $6$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $6$ keeps $\\le$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$|x + 1| \\ge -2$",
       "r": "Divide both sides by $-1$.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -1$, so $\\le$ becomes $\\ge$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "Every distance is at least $-2$.",
       "r": "Conclude that every number works.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x + 1$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "f": "[[plot -8 6 -2 10 | grid | abs -1,-1,6 | dash 0,8 | pt -1,6 n (−1, 6)]]",
       "c": "The highest point of $y = 6 - |x + 1|$ has height $6$, so the graph is always below the line $y = 8$."
      },
      {
       "k": "The largest the left side can be is $6 - 0 = 6$, which is always within the limit of $8$."
      }
     ],
     "ans": "All real numbers"
    },
    {
     "k": "text",
     "h": "Move the line below the V",
     "t": "[[desmos floor]]"
    },
    {
     "k": "trap",
     "h": "Watch out: the zero cases",
     "t": "$|x - 4| > 0$ is **not** true for every number. When $x = 4$ the distance is exactly 0, and $0 > 0$ is false. Its solution is all real numbers except 4.\n\n[[nl 0 8 | (-oo,4) U (4,oo)]]"
    }
   ],
   "graphs": {
    "floor": {
     "cap": "Drag c below zero. The V never goes below the line, so |x − 2| > c is always true and |x − 2| < c never is.",
     "view": [
      -6.0,
      10.0,
      -5.0,
      9.0
     ],
     "items": [
      {
       "latex": "y=\\left|x-2\\right|",
       "color": "blue"
      },
      {
       "latex": "y=c",
       "color": "orange"
      },
      {
       "latex": "c=3",
       "slider": [
        -4.0,
        7.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "p14-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first with $|x + 8| - 5 < -9$?",
     "opts": [
      {
       "t": "Add 5 to both sides",
       "fb": "Isolate first. You get $|x + 8| < -4$, which is never true.",
       "ok": true
      },
      {
       "t": "Say there is no solution because of the $-9$",
       "fb": "The conclusion is right here, but only after isolating. For $|x| - 5 < -1$ the same shortcut would be wrong.",
       "ok": false,
       "y": "Judged from a number that still had the $-5$ attached to the other side."
      },
      {
       "t": "Write $-9 < x + 8 < 9$",
       "fb": "The absolute value isn't alone yet, and the right side is negative.",
       "ok": false,
       "y": "Split while the bars were not alone, and kept a negative limit."
      },
      {
       "t": "Flip the sign",
       "fb": "Nothing has been multiplied or divided by a negative number.",
       "ok": false,
       "y": "Turned the sign without multiplying or dividing by a negative."
      }
     ],
     "sol": [
      {
       "p": "A special case can only be judged once the bars stand alone. Clear the $-5$ away."
      },
      {
       "f": "[[plot -14 0 -6 6 | grid | fn abs(x+8) | dash 0,-4]]",
       "c": "After isolating, the inequality is |x + 8| < −4. The graph is never that low."
      },
      {
       "w": "$|x + 8| < -4$",
       "r": "Add $5$ to both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $5$ keeps $<$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$|x + 8| \\ge 0$, so it is never below $-4$",
       "r": "Compare with what a distance can be.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x + 8$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "k": "The smallest value of the original left side is $0 - 5 = -5$, and $-5$ is not below $-9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p14-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which inequality is true for every real number?",
     "opts": [
      {
       "t": "$|x - 9| < 1$",
       "fb": "This is only true between 8 and 10.",
       "ok": false,
       "y": "Mistook \"true for some numbers\" for \"true for all\"."
      },
      {
       "t": "$|x - 9| > -1$",
       "fb": "Every distance is zero or more, so it is always above $-1$.",
       "ok": true
      },
      {
       "t": "$|x - 9| \\le 0$",
       "fb": "This is only true at $x = 9$.",
       "ok": false,
       "y": "Picked the inequality that only the center satisfies."
      },
      {
       "t": "$|x - 9| > 0$",
       "fb": "This fails at $x = 9$, where the distance is exactly 0.",
       "ok": false,
       "y": "Overlooked the one value where the distance is exactly zero."
      }
     ],
     "sol": [
      {
       "p": "Which comparison is satisfied even by the smallest possible distance, zero?"
      },
      {
       "f": "[[plot -1 16 -3 8 | grid | fn abs(x-9) | dash 0,-1]]",
       "c": "The whole graph is above y = −1."
      },
      {
       "w": "$|x - 9| \\ge 0$ for every $x$",
       "r": "Recall what a distance can be.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x - 9$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "$0 > -1$, so $|x - 9| > -1$ for every $x$",
       "r": "Compare the smallest distance with $-1$."
      },
      {
       "k": "Even at $x = 9$, where the bars give $0$, it holds, and at $x = 100$ it reads $91 > -1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p14-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the solution of $|2x - 6| \\le 0$?",
     "opts": [
      {
       "t": "$x \\le 3$",
       "fb": "Test $x = 0$: $|-6| = 6$, which is not at most 0.",
       "ok": false,
       "y": "Solved as though the bars were ordinary brackets."
      },
      {
       "t": "All real numbers",
       "fb": "Test $x = 0$: $|-6| = 6$, which is not at most 0.",
       "ok": false,
       "y": "Expected a limit of zero to be satisfied everywhere."
      },
      {
       "t": "$x = 3$",
       "fb": "A distance can't be below 0, but it can equal 0. That happens when $2x - 6 = 0$.",
       "ok": true
      },
      {
       "t": "No solution",
       "fb": "The sign includes equality. Test $x = 3$.",
       "ok": false,
       "y": "Read the sign as strictly less than."
      }
     ],
     "sol": [
      {
       "p": "The limit is zero itself, so look at the two halves of \"less than or equal\" one at a time."
      },
      {
       "f": "[[plot -1 7 -2 7 | fn abs(2x-6) | grid | pt 3,0 s 3]]",
       "c": "The graph is never below the x-axis, and it touches the axis only at x = 3."
      },
      {
       "w": "$|2x - 6| \\ge 0$, so $|2x - 6| \\le 0$ needs $|2x - 6| = 0$",
       "r": "A distance cannot go below $0$, so only \"equal\" is possible.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = 2x - 6$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "$2x - 6 = 0$, so $x = 3$",
       "r": "Add $6$, then divide by $2$."
      },
      {
       "k": "The value $3$ gives $0 \\le 0$, true, while $2.9$ gives $0.2 \\le 0$, false."
      }
     ],
     "marks": 1
    },
    {
     "id": "p14-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $|x| > -3$ by writing $x < 3$ or $x > -3$, and concludes \"all real numbers\". Which comment is best?",
     "opts": [
      {
       "t": "The answer is wrong; it should be $x > -3$",
       "fb": "Test $x = -10$: $|-10| = 10 > -3$ is true, so numbers below $-3$ work too.",
       "ok": false,
       "y": "Took the bars away and kept the number as it was."
      },
      {
       "t": "The answer is right, but the rule for splitting needs a positive number",
       "fb": "The clear reason is that $|x|$ is never negative, so it is always above $-3$.",
       "ok": true
      },
      {
       "t": "The answer is wrong; it should be $x > 3$ or $x < -3$",
       "fb": "That is $|x| > 3$. Test $x = 0$ in the original.",
       "ok": false,
       "y": "Replaced $-3$ by $3$, which is a different question."
      },
      {
       "t": "The answer is wrong; there is no solution",
       "fb": "Test $x = 0$: $0 > -3$ is true.",
       "ok": false,
       "y": "Expected a negative limit to make it impossible, whichever way the sign points."
      }
     ],
     "sol": [
      {
       "p": "A right answer can come from a wrong method. Check what splitting requires, and what the bars already guarantee."
      },
      {
       "f": "[[plot -6 6 -5 6 | grid | fn abs(x) | dash 0,-3]]",
       "c": "The whole graph is above y = −3."
      },
      {
       "w": "$|x| \\ge 0 > -3$ for every $x$",
       "r": "Compare the bars with $-3$ directly.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "Splitting needs a positive number, and $-3$ is not one",
       "r": "The two-case rule does not cover this inequality, although it gave the right set.",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "it requires $k > 0$"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "k": "Sample the line: $-10$, $0$ and $10$ give $10$, $0$ and $10$, each above $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Can a distance do that?",
     "stem": "Write the solution of each inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$|x + 5| < -1$",
       "sol": [
        {
         "p": "Compare the two sides before any algebra: one is a distance and the other is negative."
        },
        {
         "w": "$|x + 5| \\ge 0$, so it is never below $-1$: no solution",
         "r": "Decide without splitting.",
         "m": "A1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = x + 5$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "f": "[[plot -11 2 -3 6 | grid | fn abs(x+5) | dash 0,-1]]",
         "c": "The graph is never below y = −1."
        },
        {
         "k": "Even the smallest left side, $0$ at $x = -5$, is not below $-1$."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$|4x| \\ge -6$",
       "sol": [
        {
         "p": "Here a distance is asked to be at least a negative number."
        },
        {
         "w": "$|4x| \\ge 0 > -6$ for every $x$: all real numbers",
         "r": "Compare the smallest possible distance with $-6$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = 4x$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "k": "At $x = 0$ it reads $0 \\ge -6$, and every other $x$ makes the left side larger still."
        }
       ],
       "ans": "All real numbers"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$|x - 7| \\le 0$",
       "sol": [
        {
         "p": "A distance that is at most zero has only one possible value."
        },
        {
         "w": "$x - 7 = 0$, so $x = 7$",
         "r": "A distance cannot be below $0$, so make it exactly $0$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = x - 7$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "f": "[[nl 3 11 1 | {7}]]",
         "c": ""
        },
        {
         "k": "At $8$ it reads $1 \\le 0$, false, and the same happens for any number other than $7$."
        }
       ],
       "ans": "$x = 7$"
      }
     ],
     "marks": 3
    },
    {
     "id": "p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate, then decide",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $3|x - 2| + 10 \\le 4$.",
       "sol": [
        {
         "p": "Peel off the $10$ and the $3$, then look at what the distance is being asked to do."
        },
        {
         "w": "$3|x - 2| \\le -6$",
         "r": "Subtract $10$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $10$ keeps $\\le$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$|x - 2| \\le -2$",
         "r": "Divide both sides by $3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $c = 3$ keeps $\\le$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "No solution",
         "r": "A distance cannot be $-2$ or less.",
         "m": "R1",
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
         "f": "[[plot -3 7 -4 6 | grid | fn abs(x-2) | dash 0,-2]]",
         "c": "After isolating, the inequality is |x − 2| ≤ −2."
        },
        {
         "k": "The original left side is at least $10$ for every $x$, so it can never be $4$ or less."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $7 - 4|x + 3| < 7$.",
       "sol": [
        {
         "p": "The $7$ appears on both sides. Remove it, divide by the negative, and see what the bars must then do."
        },
        {
         "w": "$-4|x + 3| < 0$",
         "r": "Subtract $7$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $7$ keeps $<$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$|x + 3| > 0$",
         "r": "Divide both sides by $-4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -4$, so $<$ becomes $>$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "All real numbers except $-3$",
         "r": "Every distance is above $0$, unless $x + 3 = 0$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "it is $0$ only at $x = -3$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "f": "[[nl -8 2 1 | (-oo,-3) U (-3,oo)]]",
         "c": ""
        },
        {
         "k": "At $x = -3$ the left side is exactly $7$, not below it. At $x = 0$ it is $-5$."
        }
       ],
       "ans": "All real numbers except $-3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Control the solution",
     "stem": "Here $k$ is a constant, and the inequality is $|x - 5| + k < 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which values of $k$ is there no solution?",
       "sol": [
        {
         "p": "Isolate the bars. With a letter on the other side, ask which of its values make the demand impossible."
        },
        {
         "w": "$|x - 5| < 3 - k$",
         "r": "Subtract $k$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtracting $k$ keeps $<$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$3 - k \\le 0$, so $k \\ge 3$",
         "r": "A distance cannot be less than zero or less than a negative number.",
         "m": "A1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = x - 5$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "k": "At $k = 3$ the demand is $|x - 5| < 0$, impossible. At $k = 2$ it is $|x - 5| < 1$, which $5$ satisfies."
        }
       ],
       "ans": "$k \\ge 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve the inequality when $k = -1$.",
       "sol": [
        {
         "p": "Put the value of $k$ in, and an ordinary \"less than\" inequality remains."
        },
        {
         "w": "$|x - 5| < 3 - (-1)$, so $|x - 5| < 4$",
         "r": "Substitute $k = -1$.",
         "m": "M1"
        },
        {
         "w": "$-4 < x - 5 < 4$, so $1 < x < 9$, or $(1, 9)$",
         "r": "Trap the inside, then add $5$ to all three parts.",
         "m": "A1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = x - 5$, $k = 4$ in the rule"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "f": "[[nl -1 11 1 | (1,9)]]",
         "c": ""
        },
        {
         "k": "In the original with $k = -1$, the value $5$ gives $-1 < 3$, true, and the end $9$ gives $3 < 3$, false."
        }
       ],
       "ans": "$(1, 9)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the value of $k$ for which the solution is $(3, 7)$.",
       "sol": [
        {
         "p": "Work backwards: rebuild an absolute value inequality from the interval, then match it with the given one."
        },
        {
         "w": "Center $5$ and distance $7 - 5 = 2$, so $|x - 5| < 2$",
         "r": "Write the inequality that has the solution $(3, 7)$.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = 3$, $q = 7$"
          ],
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "the part between, so use $<$"
          ]
         ],
         "y": "The point halfway between two numbers is their average.\nThe numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$3 - k = 2$, so $k = 1$",
         "r": "Compare with $|x - 5| < 3 - k$.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 10 1 | (3,7)]]",
         "c": "The ends 3 and 7 are both 2 away from 5."
        },
        {
         "k": "With $k = 1$ the ends $3$ and $7$ make the left side exactly $3$, so they are the boundaries."
        }
       ],
       "ans": "$k = 1$"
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
   "title": "Absolute value statements from a range",
   "skills": "N1.26",
   "topic": "Absolute value inequalities",
   "uses": [
    11,
    13
   ],
   "goal": "Look at a set of numbers and write the one absolute value statement that describes it.",
   "blocks": [
    {
     "k": "text",
     "h": "Middle and distance",
     "t": "An absolute value statement about $x$ says how far $x$ is from a **center**:\n\n$$|x - c| \\le d \\quad \\text{means } x \\text{ is at most } d \\text{ away from } c$$\n\nTo write one from a picture, find two things: the **center** $c$, which is the number halfway between the ends, and the **distance** $d$ from the center to either end.\n\n[[nl -1 9 1 | [1,7]]]\n\nHere the ends are $1$ and $7$. The center is $4$ and each end is $3$ away, so the set is $|x - 4| \\le 3$."
    },
    {
     "k": "text",
     "h": "Which sign?",
     "t": "| The picture shows ¦ The statement\n| Only the two end points ¦ $|x - c| = d$\n| The part between the ends ¦ $|x - c| < d$ or $\\le d$\n| The two parts outside the ends ¦ $|x - c| > d$ or $\\ge d$\n\nUse $\\le$ or $\\ge$ when the end dots are filled, and $<$ or $>$ when they are open."
    },
    {
     "k": "ex",
     "h": "Outside the ends",
     "t": "Write an absolute value inequality for the numbers shown.\n\n[[nl -6 8 1 | (-oo,-3) U (5,oo)]]",
     "sol": [
      {
       "p": "The shading is away from the middle, and the end dots are open. Find the center and the distance first."
      },
      {
       "w": "Center: $\\dfrac{-3 + 5}{2} = 1$",
       "r": "Average the two ends.",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = -3$, $q = 5$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "Distance: $5 - 1 = 4$",
       "r": "Measure from the center to an end."
      },
      {
       "w": "$|x - 1| > 4$",
       "r": "Outside means greater than, and open dots leave out the ends.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 1$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "$x = 6$ is shaded and $|6 - 1| = 5 > 4$. $x = 0$ is not shaded and $|0 - 1| = 1$."
      }
     ],
     "ans": "$|x - 1| > 4$"
    },
    {
     "k": "ex",
     "h": "From words",
     "t": "A fridge must stay between $2$ °C and $8$ °C, and it may touch either value. Write an absolute value inequality for its temperature $T$.",
     "sol": [
      {
       "p": "An allowed band is the part between two ends. Describe it by its middle and its half-width."
      },
      {
       "w": "Center $5$, distance $3$",
       "r": "The middle of $2$ and $8$ is $5$.",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = 2$, $q = 8$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "f": "[[nl 0 10 1 | [2,8]]]",
       "c": "The band reaches $3$ each side of $5$."
      },
      {
       "w": "$|T - 5| \\le 3$",
       "r": "At most $3$ degrees from $5$.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "$T = 2$ and $T = 8$ both give $3$, so both ends are allowed."
      }
     ],
     "ans": "$|T - 5| \\le 3$"
    },
    {
     "k": "trap",
     "h": "Watch out: half the width",
     "t": "From $1$ to $7$ the width is $6$, but the distance from the center to an end is $3$. Writing $|x - 4| \\le 6$ describes $-2$ to $10$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "p16-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which statement describes the numbers shown?\n\n[[nl -6 10 1 | [-2,6]]]",
     "opts": [
      {
       "t": "$|x - 2| \\le 4$",
       "fb": "The center is $2$ and each filled end is $4$ away.",
       "ok": true
      },
      {
       "t": "$|x - 2| \\le 8$",
       "fb": "Measure from the middle to one end only.",
       "ok": false,
       "y": "Used the whole width as the distance."
      },
      {
       "t": "$|x + 2| \\le 4$",
       "fb": "Find where the bars are zero and compare with the middle of the picture.",
       "ok": false,
       "y": "Gave the center the wrong sign."
      },
      {
       "t": "$|x - 2| \\ge 4$",
       "fb": "Test a number in the middle of the shading.",
       "ok": false,
       "y": "Described the parts outside the ends."
      }
     ],
     "sol": [
      {
       "p": "Read the two ends, then find the middle and how far the ends are from it."
      },
      {
       "w": "Center $2$, distance $4$",
       "r": "The ends are $-2$ and $6$.",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = -2$, $q = 6$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "$|x - 2| \\le 4$",
       "r": "The shading is between the ends.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 2$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "$|6 - 2| = 4$ and $|-2 - 2| = 4$, so both ends are included."
      }
     ],
     "marks": 1
    },
    {
     "id": "p16-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $|x - 1| < 5$ for the numbers shown. What should change?\n\n[[nl -8 10 1 | (-oo,-4) U (6,oo)]]",
     "opts": [
      {
       "t": "The $<$ should be $>$",
       "fb": "The shading is farther than $5$ from $1$.",
       "ok": true
      },
      {
       "t": "The $1$ should be $-1$",
       "fb": "Check which number is halfway between $-4$ and $6$.",
       "ok": false,
       "y": "Doubted the center, which is correct."
      },
      {
       "t": "The $5$ should be $10$",
       "fb": "Measure from the center to one end.",
       "ok": false,
       "y": "Took the full width as the distance."
      },
      {
       "t": "The $<$ should be $\\le$",
       "fb": "Look at whether the end dots are filled.",
       "ok": false,
       "y": "Changed whether the ends count, not which side is shaded."
      }
     ],
     "sol": [
      {
       "p": "Test one shaded number in the student's statement."
      },
      {
       "w": "$x = 8$: $\\; |8 - 1| = 7$, which is not less than $5$",
       "r": "Substitute a shaded number."
      },
      {
       "w": "$|x - 1| > 5$",
       "r": "The shaded numbers are more than $5$ from $1$.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 1$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "$x = 0$ is not shaded, and $|0 - 1| = 1$ is not greater than $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p16-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want one absolute value inequality for $3 < x < 11$. What do you find first?",
     "hint": "sketch",
     "opts": [
      {
       "t": "The middle of the two ends, $7$",
       "fb": "The statement is built around that center.",
       "ok": true
      },
      {
       "t": "The smaller end, $3$, to use as the center",
       "fb": "An end cannot be in the middle.",
       "ok": false,
       "y": "Built the statement around an end point."
      },
      {
       "t": "The width, $8$, to use as the distance",
       "fb": "The distance is measured from the middle.",
       "ok": false,
       "y": "Used the whole width instead of half."
      },
      {
       "t": "The sum, $14$",
       "fb": "Halve it before using it.",
       "ok": false,
       "y": "Added the ends without halving."
      }
     ],
     "sol": [
      {
       "p": "An absolute value measures from one special point, so ask which point that is."
      },
      {
       "f": "[[nl 1 13 1 | (3,11)]]",
       "c": "The interval is centered halfway between its ends."
      },
      {
       "w": "Center $\\dfrac{3 + 11}{2} = 7$, distance $4$",
       "r": "Average the ends, then measure to an end.",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = 3$, $q = 11$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "k": "$|x - 7| < 4$ gives $-4 < x - 7 < 4$, which is $3 < x < 11$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p16-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Between two ends",
     "stem": "The numbers shown are a set of values of $x$.\n\n[[nl -9 3 1 | (-7,1)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an absolute value inequality for the set.",
       "sol": [
        {
         "p": "The shading lies between two open dots. Find the middle, then the distance to an end."
        },
        {
         "w": "Center $-3$, distance $4$",
         "r": "Average $-7$ and $1$, then measure to an end.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = -7$, $q = 1$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "$|x + 3| < 4$",
         "r": "Write the distance from $-3$ as less than $4$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = -3$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "$x = -3$ is shaded and gives $0 < 4$."
        }
       ],
       "ans": "$|x + 3| < 4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is $x = -6.5$ in the set? Use your inequality.",
       "sol": [
        {
         "p": "Put the number into the left side and compare."
        },
        {
         "w": "$|-6.5 + 3| = 3.5 < 4$, so yes",
         "r": "Substitute $x = -6.5$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = -3$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "On the number line, $-6.5$ lies just inside the left end at $-7$."
        }
       ],
       "ans": "Yes, it is in the set"
      }
     ],
     "marks": 3
    },
    {
     "id": "p16-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Outside two ends",
     "stem": "The numbers shown are a set of values of $x$.\n\n[[nl -2 14 1 | (-oo,2] U [10,oo)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write an absolute value inequality for the set.",
       "sol": [
        {
         "p": "The shading runs away from two filled dots. The same center and distance apply, with the sign that means farther."
        },
        {
         "w": "Center $\\dfrac{2 + 10}{2} = 6$",
         "r": "Average the two ends.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = 2$, $q = 10$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "Distance $10 - 6 = 4$",
         "r": "Measure to an end.",
         "m": "A1"
        },
        {
         "w": "$|x - 6| \\ge 4$",
         "r": "Farther than or exactly $4$ from $6$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = 6$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "$x = 0$ gives $6 \\ge 4$, and $x = 6$ gives $0$, which fails as it should."
        }
       ],
       "ans": "$|x - 6| \\ge 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve your inequality to show that it gives the set shown.",
       "sol": [
        {
         "p": "An absolute value that is large splits into two separate cases."
        },
        {
         "w": "$x - 6 \\ge 4$ or $x - 6 \\le -4$",
         "r": "Write the two cases.",
         "m": "M1",
         "rules": [
          [
           "Absolute value outside a bound",
           "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
           "$A = x - 6$, $k = 4$"
          ]
         ],
         "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
        },
        {
         "w": "$x \\ge 10$ or $x \\le 2$",
         "r": "Add $6$ in each case.",
         "m": "A1"
        },
        {
         "k": "These are the two shaded parts."
        }
       ],
       "ans": "$x \\le 2$ or $x \\ge 10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p16-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Parts from a machine",
     "stem": "A machine accepts a rod only if its length $L$, in cm, is from $49.6$ to $50.4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an absolute value inequality for the accepted lengths.",
       "sol": [
        {
         "p": "The accepted lengths are a band around one target length."
        },
        {
         "w": "Center $50$, distance $0.4$",
         "r": "Find the middle and half the width.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = 49.6$, $q = 50.4$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "$|L - 50| \\le 0.4$",
         "r": "Both ends are accepted.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = 50$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "$L = 49.6$ gives $0.4$, which is allowed."
        }
       ],
       "ans": "$|L - 50| \\le 0.4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A second machine rejects a rod if $L < 119.75$ or $L > 120.25$. Write an absolute value inequality for the rejected lengths.",
       "sol": [
        {
         "p": "Rejected lengths are the two parts outside a band."
        },
        {
         "w": "Center $120$, distance $0.25$",
         "r": "Find the middle of the two limits.",
         "m": "M1"
        },
        {
         "w": "$|L - 120| > 0.25$",
         "r": "Rejected means farther than $0.25$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = 120$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "$L = 120.3$ is rejected, and $0.3 > 0.25$."
        }
       ],
       "ans": "$|L - 120| > 0.25$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The inequality $|2x - k| < m$ has the solution $3 < x < 9$. Find $k$ and $m$.",
       "sol": [
        {
         "p": "Divide inside the bars by $2$ so that the statement reads as a distance from a center, then match it to the set."
        },
        {
         "w": "$\\left|x - \\dfrac{k}{2}\\right| < \\dfrac{m}{2}$",
         "r": "Divide both sides by $2$.",
         "m": "M1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = \\dfrac{k}{2}$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "w": "$\\dfrac{k}{2} = 6$, so $k = 12$",
         "r": "The center of $3$ and $9$ is $6$.",
         "m": "A1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = 3$, $q = 9$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "$\\dfrac{m}{2} = 3$, so $m = 6$",
         "r": "The distance from $6$ to an end is $3$.",
         "m": "A1"
        },
        {
         "k": "$|2x - 12| < 6$ gives $-6 < 2x - 12 < 6$, so $3 < x < 9$."
        }
       ],
       "ans": "$k = 12$, $m = 6$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the value of $6 - 2(-3)^2$?",
   "opts": [
    {
     "t": "$36$",
     "fb": "This subtracts before multiplying. $6 - 2$ comes last, not first.",
     "ok": false,
     "y": "Subtracted $2$ from $6$ before multiplying."
    },
    {
     "t": "$-12$",
     "fb": "Square first to get 9, multiply by 2, then subtract from 6.",
     "ok": true
    },
    {
     "t": "$24$",
     "fb": "This squares 3 as $-9$. The brackets mean that $-3$ is squared, which gives $+9$.",
     "ok": false,
     "y": "Squared $-3$ to a negative number, but a negative times a negative is positive."
    },
    {
     "t": "$-30$",
     "fb": "This squares $2 \\times (-3)$ as a whole. The exponent belongs to the bracket only.",
     "ok": false,
     "y": "Multiplied the $2$ into the bracket before squaring."
    }
   ],
   "sol": [
    {
     "p": "Settle the order before calculating: the bracket is squared, then multiplied, and the subtraction waits until last."
    },
    {
     "w": "$6 - 2(9)$",
     "r": "Work out the square.",
     "rules": [
      [
       "Order of operations",
       "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
       "the power comes first: $(-3)^2 = 9$"
      ]
     ],
     "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
    },
    {
     "w": "$6 - 18$",
     "r": "Multiply.",
     "rules": [
      [
       "Order of operations",
       "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
       "multiply before subtracting"
      ]
     ],
     "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
    },
    {
     "w": "$-12$",
     "r": "Subtract."
    },
    {
     "k": "Put the product back: $-12 + 18 = 6$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which number is the largest?",
   "opts": [
    {
     "t": "$\\sqrt[3]{125}$",
     "fb": "This is 5.",
     "ok": false,
     "y": "Judged by the large number under the root instead of its cube root."
    },
    {
     "t": "$\\sqrt{90}$",
     "fb": "90 is between 81 and 100, so its root is between 9 and 10.",
     "ok": true
    },
    {
     "t": "$8.9 \\times 10^0$",
     "fb": "$10^0 = 1$, so this is 8.9, which is less than 9.",
     "ok": false,
     "y": "Read $10^0$ as making the number bigger, although it equals $1$."
    },
    {
     "t": "$9.9 \\times 10^{-1}$",
     "fb": "This is 0.99. A negative exponent makes the number smaller.",
     "ok": false,
     "y": "Compared the front numbers and ignored the negative power."
    }
   ],
   "sol": [
    {
     "p": "The four numbers are in different forms. Put each one in the same form, as a rough decimal."
    },
    {
     "f": "[[nl 0 10 1 | {0.99} U {5} U {8.9} U {9.487}]]",
     "c": "In order: 0.99, 5, 8.9 and √90, which is about 9.49."
    },
    {
     "w": "$\\sqrt{81} < \\sqrt{90} < \\sqrt{100}$, so $9 < \\sqrt{90} < 10$",
     "r": "Trap $\\sqrt{90}$ between two whole numbers.",
     "rules": [
      [
       "Roots keep order",
       "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
       "$81 < 90 < 100$"
      ]
     ],
     "y": "A square with more area has a longer side."
    },
    {
     "w": "$\\sqrt{90}$ is the largest",
     "r": "Every other number is less than $9$."
    },
    {
     "k": "Compare squares instead: $90$ beats $8.9^2 = 79.21$ and $5^2 = 25$, and $0.99^2$ is below $1$."
    }
   ],
   "marks": 1,
   "pages": [
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "For which value of $k$ does $kx + 3 = 4x - 1$ have no solution?",
   "opts": [
    {
     "t": "$k = -4$",
     "fb": "This gives $-4x + 3 = 4x - 1$, which has the solution $x = \\frac{1}{2}$.",
     "ok": false,
     "y": "Chose the opposite coefficient, which still leaves $x$ in the equation."
    },
    {
     "t": "$k = 3$",
     "fb": "This gives $3x + 3 = 4x - 1$, which has the solution $x = 4$.",
     "ok": false,
     "y": "Picked the number that stands alone on the left."
    },
    {
     "t": "$k = 0$",
     "fb": "This gives $3 = 4x - 1$, which has the solution $x = 1$.",
     "ok": false,
     "y": "Thought that removing $x$ from one side removes the solution."
    },
    {
     "t": "$k = 4$",
     "fb": "The $x$-terms cancel and leave $3 = -1$, which is false.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "No solution means the two sides are parallel lines: the same number of $x$'s, but different constants."
    },
    {
     "f": "[[plot -4 4 -7 9 | grid | line 4,3 | dash 4,-1]]",
     "c": "With k = 4 the two lines are parallel."
    },
    {
     "w": "$4x + 3 = 4x - 1$",
     "r": "Make the $x$-terms match by trying $k = 4$."
    },
    {
     "w": "$3 = -1$, which is false",
     "r": "Subtract $4x$ from both sides.",
     "rules": [
      [
       "Variable cancels out",
       "a true statement left: every real number is a solution; a false one: no solution",
       "a false statement is left"
      ]
     ],
     "y": "With the variable gone, no choice of it can change whether the statement is true."
    },
    {
     "k": "With $k = 4$ the left side stays $4$ above the right side, whatever $x$ is."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the best first step for solving $\\dfrac{x - 1}{4} = \\dfrac{x}{6} + 1$?",
   "opts": [
    {
     "t": "Subtract 1 from both tops",
     "fb": "The 1 on the right is a separate term, not part of a top.",
     "ok": false,
     "y": "Treated the separate $1$ as part of the numerators."
    },
    {
     "t": "Multiply every term by 10",
     "fb": "4 and 6 don't both divide into 10.",
     "ok": false,
     "y": "Added the denominators instead of finding a common multiple."
    },
    {
     "t": "Cross multiply to get $6(x - 1) = 4x + 1$",
     "fb": "The right side has two terms, so it isn't a proportion.",
     "ok": false,
     "y": "Cross multiplied although the right side is a sum, and lost the $1$."
    },
    {
     "t": "Multiply every term by 12",
     "fb": "12 is the lowest common denominator, and this clears both fractions.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The right side has two terms, so clear both denominators by multiplying the whole equation."
    },
    {
     "w": "$12 \\cdot \\frac{x - 1}{4} = 12 \\cdot \\frac{x}{6} + 12 \\cdot 1$",
     "r": "Multiply every term by $12$, including the $1$.",
     "rules": [
      [
       "Least common denominator",
       "multiply every term by the smallest number that all the denominators divide into",
       "$4$ and $6$ both divide into $12$"
      ]
     ],
     "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
    },
    {
     "w": "$3(x - 1) = 2x + 12$",
     "r": "Cancel the denominators."
    },
    {
     "w": "$3x - 3 = 2x + 12$, so $x = 15$",
     "r": "Expand, subtract $2x$, then add $3$.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$3$ multiplies both $x$ and $-1$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "Substituting $15$ gives $3.5$ on the left, matching $2.5$ plus $1$ on the right."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which step contains the mistake?\n\n$8 - 3x > 20$\n\nStep 1: $-3x > 12$\n\nStep 2: $x > -4$",
   "opts": [
    {
     "t": "Step 2, because the sign should flip",
     "fb": "Dividing by $-3$ reverses the order, so $x < -4$.",
     "ok": true
    },
    {
     "t": "Step 2, because $12 \\div (-3)$ is 4",
     "fb": "A positive divided by a negative is negative.",
     "ok": false,
     "y": "Forgot that a positive divided by a negative is negative."
    },
    {
     "t": "Step 1, because 8 should be added",
     "fb": "Subtracting 8 from both sides is correct.",
     "ok": false,
     "y": "Tried to remove the $8$ by adding it, which would not cancel it."
    },
    {
     "t": "There is no mistake",
     "fb": "Test $x = 0$: $8 > 20$ is false, but 0 is in the final answer.",
     "ok": false,
     "y": "Did not notice that dividing by a negative reverses the order."
    }
   ],
   "sol": [
    {
     "p": "Redo each step yourself and compare. Look closely wherever a negative number divides."
    },
    {
     "f": "[[nl -10 2 1 | (-oo,-4)]]",
     "c": ""
    },
    {
     "w": "$-3x > 12$",
     "r": "Subtract $8$ from both sides. This agrees with Step 1.",
     "rules": [
      [
       "Adding to both sides",
       "if $a < b$, then $a + c < b + c$, and the same for subtracting",
       "subtracting $8$ keeps $>$"
      ]
     ],
     "y": "Both sides move the same distance along the number line, so their order stays."
    },
    {
     "w": "$x < -4$",
     "r": "Divide by $-3$. Step 2 failed to turn the sign here.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "$c = -3$, so $>$ becomes $<$"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "k": "The value $-5$ gives $23 > 20$, true. The value $0$ gives $8 > 20$, false, yet Step 2 includes it."
    }
   ],
   "marks": 1,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which compound inequality matches $[-5, 2)$?",
   "opts": [
    {
     "t": "$x > -5$ and $x \\le 2$",
     "fb": "The endpoints are the wrong way round.",
     "ok": false,
     "y": "Matched each bracket to the wrong sign."
    },
    {
     "t": "$x \\le -5$ or $x > 2$",
     "fb": "This is the part outside.",
     "ok": false,
     "y": "Described the numbers outside the interval."
    },
    {
     "t": "$x \\ge -5$ or $x < 2$",
     "fb": "OR would cover the whole number line.",
     "ok": false,
     "y": "Joined the two with OR, which every number satisfies."
    },
    {
     "t": "$x \\ge -5$ and $x < 2$",
     "fb": "One interval is an overlap, which means AND. The square bracket includes $-5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "An interval is one unbroken stretch, so both end conditions hold together. Read each bracket for its sign."
    },
    {
     "f": "[[nl -7 5 1 | [-5,2)]]",
     "c": ""
    },
    {
     "w": "Square bracket at $-5$: $\\; x \\ge -5$. Round bracket at $2$: $\\; x < 2$",
     "r": "Read each end of the interval.",
     "rules": [
      [
       "Interval notation",
       "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
       "$[$ includes $-5$ and $)$ leaves out $2$"
      ]
     ],
     "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
    },
    {
     "w": "$x \\ge -5$ and $x < 2$, or $-5 \\le x < 2$",
     "r": "Join the two with AND, since one stretch is an overlap.",
     "rules": [
      [
       "Compound inequality",
       "AND: both statements are true; OR: at least one is true",
       "AND keeps the overlap"
      ]
     ],
     "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
    },
    {
     "k": "The number $-5$ passes both conditions, $2$ fails the second, and $-6$ fails the first."
    }
   ],
   "marks": 1,
   "pages": [
    8,
    9
   ],
   "calc": false
  },
  {
   "id": "a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two conditions are $x > a$ and $x < b$, and together they have no solution. What must be true?",
   "opts": [
    {
     "t": "$a \\ge b$",
     "fb": "Then no number is above $a$ and below $b$ at once.",
     "ok": true
    },
    {
     "t": "$a = b$ only",
     "fb": "This gives no solution, but so does any $a$ greater than $b$.",
     "ok": false,
     "y": "Caught the case where the ends meet but missed those farther apart."
    },
    {
     "t": "$a$ and $b$ are both negative",
     "fb": "Their signs don't matter. Only their order does.",
     "ok": false,
     "y": "Let the signs of the numbers decide instead of their order."
    },
    {
     "t": "$a < b$",
     "fb": "Then every number between $a$ and $b$ works.",
     "ok": false,
     "y": "Described exactly the case that does have solutions."
    }
   ],
   "sol": [
    {
     "p": "No solution means no number lies above $a$ and also below $b$. Picture where $a$ must sit compared with $b$."
    },
    {
     "f": "[[nl 0 9 1 | x > 6: (6,oo) | x < 3: (-oo,3) | AND: none]]",
     "c": "An example with a = 6 and b = 3."
    },
    {
     "w": "$a < b$: the numbers between $a$ and $b$ work",
     "r": "Rule out this order, which leaves an overlap.",
     "rules": [
      [
       "Compound inequality",
       "AND: both statements are true; OR: at least one is true",
       "AND needs an overlap"
      ]
     ],
     "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
    },
    {
     "w": "$a = b$: $\\; x > a$ and $x < a$ has no solution",
     "r": "Test the case where the two ends meet."
    },
    {
     "w": "$a \\ge b$",
     "r": "Include every order that leaves no overlap."
    },
    {
     "k": "Take $a = b = 2$: nothing is both above and below $2$. Take $a = 1$, $b = 2$: then $1.5$ fits."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a-s-m8",
   "type": "mcq",
   "kind": "Definition",
   "stem": "On a number line, the solutions of $|x + 6| = 2$ are the points that are",
   "opts": [
    {
     "t": "2 units from 6",
     "fb": "That would be $|x - 6| = 2$.",
     "ok": false,
     "y": "Took the sign written inside the bars as the sign of the center."
    },
    {
     "t": "6 units from 2",
     "fb": "The center and the distance are swapped.",
     "ok": false,
     "y": "Swapped the center and the distance."
    },
    {
     "t": "6 units from $-2$",
     "fb": "The number inside gives the center, not the distance.",
     "ok": false,
     "y": "Used the number inside the bars as the distance."
    },
    {
     "t": "2 units from $-6$",
     "fb": "$|x + 6| = |x - (-6)|$, so the center is $-6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Rewrite the sum inside the bars as a difference, so that the center can be read off."
    },
    {
     "f": "[[nl -10 0 1 | {-8} U {-6} U {-4}]]",
     "c": ""
    },
    {
     "w": "$|x + 6| = |x - (-6)|$",
     "r": "Write the inside as a subtraction.",
     "rules": [
      [
       "Distance on a number line",
       "$|x - c|$ is the distance from $x$ to $c$",
       "$c = -6$"
      ]
     ],
     "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
    },
    {
     "w": "$x$ is $2$ units from $-6$",
     "r": "Read the equation as a sentence."
    },
    {
     "w": "$-6 + 2 = -4$ and $-6 - 2 = -8$",
     "r": "Go $2$ units each way to find the points."
    },
    {
     "k": "Put the points back: $|-4 + 6|$ is $2$, and so is $|-8 + 6|$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "a-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "You solve $|x + 1| = 4x - 2$ and get two possible answers. What must you do next?",
   "opts": [
    {
     "t": "Write both as the solution",
     "fb": "One of them may not solve the original equation.",
     "ok": false,
     "y": "Trusted both cases without substituting."
    },
    {
     "t": "Substitute both into the original equation",
     "fb": "The right side could be negative for one of them, which would make it extraneous.",
     "ok": true
    },
    {
     "t": "Reject any negative one",
     "fb": "A negative $x$ can be a solution. What can't be negative is the right side.",
     "ok": false,
     "y": "Rejected by the sign of $x$, although it is the right side that matters."
    },
    {
     "t": "Reject the smaller one",
     "fb": "Size doesn't decide. The check does.",
     "ok": false,
     "y": "Chose which answer to drop by its size, without testing."
    }
   ],
   "sol": [
    {
     "p": "Ask what an absolute value can never be, and what that means for the right side $4x - 2$."
    },
    {
     "f": "[[plot -4 5 -5 7 | grid | fn abs(x+1) | dash 4,-2 | pt 1,2 e (1, 2)]]",
     "c": "The graphs meet only once, although the algebra gives two possible answers."
    },
    {
     "w": "$x + 1 = 4x - 2$ gives $x = 1$, and $x + 1 = -(4x - 2)$ gives $x = \\frac{1}{5}$",
     "r": "Find the two possible answers.",
     "rules": [
      [
       "Absolute value equation",
       "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
       "$A = x + 1$, $k = 4x - 2$"
      ]
     ],
     "y": "Two numbers are $k$ units from zero, one on each side."
    },
    {
     "w": "$x = 1$: $\\; |2| = 2$ and $4(1) - 2 = 2$",
     "r": "Substitute. The sides are equal, so keep it.",
     "rules": [
      [
       "Solution of an equation",
       "a value that makes both sides equal",
       "substitute $x = 1$"
      ]
     ],
     "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
    },
    {
     "w": "$x = \\frac{1}{5}$: $\\; \\frac{6}{5}$ but $\\frac{4}{5} - 2 = -\\frac{6}{5}$",
     "r": "Substitute. The sides differ, so reject it.",
     "rules": [
      [
       "Solution of an equation",
       "a value that makes both sides equal",
       "substitute $x = \\frac15$"
      ]
     ],
     "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
    },
    {
     "k": "The right side must be at least $0$, so a solution needs $x \\ge \\dfrac12$. Only $1$ does that."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a-s-m10",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has exactly the solutions $-2 < x < 8$?",
   "opts": [
    {
     "t": "$|x - 3| > 5$",
     "fb": "This gives the two outer pieces.",
     "ok": false,
     "y": "Chose the pattern that gives the two outer pieces."
    },
    {
     "t": "$|x + 3| < 5$",
     "fb": "This is centered at $-3$, so it gives $-8 < x < 2$.",
     "ok": false,
     "y": "Put the center on the wrong side of zero."
    },
    {
     "t": "$|x - 5| < 3$",
     "fb": "The center and the distance are swapped. This gives $2 < x < 8$.",
     "ok": false,
     "y": "Swapped the center and the reach."
    },
    {
     "t": "$|x - 3| < 5$",
     "fb": "The center is 3 and both ends are 5 away.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A single stretch between two ends is a \"less than\" absolute value, so find its middle and its reach."
    },
    {
     "f": "[[nl -4 10 1 | (-2,8)]]",
     "c": "The middle is 3, and the ends are 5 away from it."
    },
    {
     "w": "Center: $\\frac{-2 + 8}{2} = 3$",
     "r": "Find the number halfway between the ends.",
     "rules": [
      [
       "Midpoint on a number line",
       "$\\text{midpoint} = \\dfrac{p + q}{2}$",
       "$p = -2$, $q = 8$"
      ]
     ],
     "y": "The point halfway between two numbers is their average."
    },
    {
     "w": "Distance: $8 - 3 = 5$",
     "r": "Measure from the center to an end."
    },
    {
     "w": "$|x - 3| < 5$",
     "r": "Keep the numbers nearer than that to the center.",
     "rules": [
      [
       "Absolute value inside a bound",
       "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
       "$A = x - 3$, $k = 5$"
      ]
     ],
     "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
    },
    {
     "k": "The center gives $0 < 5$, and the ends $-2$ and $8$ give exactly $5$, so they are left out."
    }
   ],
   "marks": 1,
   "pages": [
    13,
    14
   ],
   "calc": false
  },
  {
   "id": "a-s-m11",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which is $y$ from the equation $4x - 2y = 10$?",
   "opts": [
    {
     "t": "$y = 5 - 2x$",
     "fb": "Both signs change when dividing by a negative.",
     "ok": false,
     "y": "Divided by $2$ instead of $-2$."
    },
    {
     "t": "$y = 2x - 5$",
     "fb": "Subtract $4x$, then divide every term by $-2$.",
     "ok": true
    },
    {
     "t": "$y = 2x + 5$",
     "fb": "Watch the sign of $10$ when dividing by $-2$.",
     "ok": false,
     "y": "Lost the negative sign on one term."
    },
    {
     "t": "$y = 4x - 10$",
     "fb": "The $y$ still has a number in front.",
     "ok": false,
     "y": "Stopped before dividing by the coefficient."
    }
   ],
   "sol": [
    {
     "p": "Get the term with $y$ alone, then divide by everything in front of $y$."
    },
    {
     "w": "$-2y = 10 - 4x$",
     "r": "Subtract $4x$ from both sides.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $4x$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "w": "$y = 2x - 5$",
     "r": "Divide every term by $-2$."
    },
    {
     "k": "The point $(3, 1)$ satisfies both forms: $2(3) - 5 = 1$ and $12 - 2 = 10$."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "a-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has the solution set shown?\n\n[[nl -5 11 1 | (-oo,-1) U (7,oo)]]",
   "opts": [
    {
     "t": "$|x - 3| > 8$",
     "fb": "Measure from the middle to one end.",
     "ok": false,
     "y": "Used the whole width as the distance."
    },
    {
     "t": "$|x - 3| > 4$",
     "fb": "The center is $3$ and the shading is farther than $4$ from it.",
     "ok": true
    },
    {
     "t": "$|x + 3| > 4$",
     "fb": "Find the number halfway between the ends.",
     "ok": false,
     "y": "Gave the center the wrong sign."
    },
    {
     "t": "$|x - 3| < 4$",
     "fb": "Test a number that is shaded.",
     "ok": false,
     "y": "Described the part between the ends."
    }
   ],
   "sol": [
    {
     "p": "Find the middle and the distance, then decide whether the shading is inside or outside."
    },
    {
     "w": "Center $3$, distance $4$",
     "r": "Average the ends.",
     "rules": [
      [
       "Midpoint on a number line",
       "$\\text{midpoint} = \\dfrac{p + q}{2}$",
       "$p = -1$, $q = 7$"
      ]
     ],
     "y": "The point halfway between two numbers is their average."
    },
    {
     "w": "$|x - 3| > 4$",
     "r": "The shading is outside and the dots are open.",
     "rules": [
      [
       "Distance on a number line",
       "$|x - c|$ is the distance from $x$ to $c$",
       "$c = 3$"
      ]
     ],
     "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
    },
    {
     "k": "A shaded number such as $8$ is $5$ from the center, which is more than $4$."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Evaluate $\\dfrac{7}{8} - \\dfrac{2}{3} \\times \\left(\\dfrac{1}{2}\\right)^2$. Give a simplified fraction.",
     "sol": [
      {
       "p": "Three operations compete here. The square goes first, the product second, and the subtraction last."
      },
      {
       "w": "$\\dfrac{7}{8} - \\dfrac{2}{3} \\times \\dfrac{1}{4}$",
       "r": "Work out the square.",
       "m": "M1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "powers first: $\\left(\\frac12\\right)^2 = \\frac14$"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$\\dfrac{7}{8} - \\dfrac{2}{12} = \\dfrac{7}{8} - \\dfrac{1}{6}$",
       "r": "Multiply before you subtract.",
       "m": "A1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac{2 \\times 1}{3 \\times 4}$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "w": "$\\dfrac{21}{24} - \\dfrac{4}{24} = \\dfrac{17}{24}$",
       "r": "Rewrite both over $24$ and subtract.",
       "m": "A1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$k = 3$ for $\\dfrac78$ and $k = 4$ for $\\dfrac16$"
        ],
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$a = 21$, $b = 4$, $c = 24$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole.\nThe denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "Add the part that was removed: $\\dfrac{17}{24} + \\dfrac{4}{24} = \\dfrac{21}{24}$, which is $\\dfrac78$."
      }
     ],
     "ans": "$\\dfrac{17}{24}$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Roots",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\sqrt{27} + 2\\sqrt{48}$.",
     "sol": [
      {
       "p": "The numbers under the roots differ, so look for a square hidden in each. A shared root should appear."
      },
      {
       "w": "$\\sqrt{27} = \\sqrt{9 \\times 3} = 3\\sqrt{3}$",
       "r": "Take the largest square out of $27$.",
       "m": "M1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 9$, $b = 3$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$2\\sqrt{48} = 2\\sqrt{16 \\times 3} = 2 \\times 4\\sqrt{3} = 8\\sqrt{3}$",
       "r": "Do the same with $48$, and keep the $2$ outside.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 16$, $b = 3$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$3\\sqrt{3} + 8\\sqrt{3} = 11\\sqrt{3}$",
       "r": "Combine the two multiples of $\\sqrt3$.",
       "m": "A1",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 3$, $q = 8$, $a = 3$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "In decimals, $5.196 + 2 \\times 6.928 = 19.05$, and $11 \\times 1.732 = 19.05$."
      }
     ],
     "ans": "$11\\sqrt{3}$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Water in a reservoir",
   "stem": "A reservoir holds $4.5 \\times 10^{7}$ m³ of water. A city uses $1.5 \\times 10^{5}$ m³ each day.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For how many days would the full reservoir last? Give an ordinary number.",
     "sol": [
      {
       "p": "Ask how many daily amounts fit into the whole reservoir, which is a division."
      },
      {
       "w": "$\\dfrac{4.5 \\times 10^7}{1.5 \\times 10^5} = \\dfrac{4.5}{1.5} \\times 10^{7 - 5}$",
       "r": "Divide the volume by the amount used each day.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = 10$, $m = 7$, $n = 5$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$3 \\times 10^2 = 300$ days",
       "r": "Write the result as an ordinary number.",
       "m": "A1"
      },
      {
       "k": "Using $150{,}000$ m³ a day for $300$ days takes $45{,}000{,}000$ m³, the whole reservoir."
      }
     ],
     "ans": "$300$ days"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "The city actually uses $148{,}620$ m³ each day. Round this to 3 significant figures.",
     "sol": [
      {
       "p": "Three figures reach as far as the thousands, so the hundreds digit decides."
      },
      {
       "w": "$\\mathbf{148}{,}620 \\to 149{,}000$ m³",
       "r": "Round, then fill the other places with zeros.",
       "m": "A1",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         "the next digit is $6$, so the $8$ goes up to $9$"
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "k": "The daily use is $380$ from $149{,}000$ but $620$ from $148{,}000$."
      }
     ],
     "ans": "$149{,}000$ m³"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Solve",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $7 - 2(3x - 4) = 3 - 2x$.",
     "sol": [
      {
       "p": "Open the bracket before combining anything, since the $-2$ belongs to both terms inside."
      },
      {
       "w": "$7 - 6x + 8 = 3 - 2x$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies both $3x$ and $-4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$15 - 6x = 3 - 2x$",
       "r": "Combine $7 + 8$.",
       "m": "A1"
      },
      {
       "w": "$12 = 4x$, so $x = 3$",
       "r": "Add $6x$ and subtract $3$ on both sides, then divide by $4$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 6 -12 18 | line -6,15 | dash -2,3 | pt 3,-3 ne (3, −3)]]",
       "c": "The graphs of the two sides meet at x = 3."
      },
      {
       "k": "Each side of the original comes to $-3$ when $x = 3$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\dfrac{3x + 1}{4} - \\dfrac{x}{6} = 2$.",
     "sol": [
      {
       "p": "Both fractions go at once if every term is multiplied by a number that $4$ and $6$ divide into."
      },
      {
       "w": "$12 \\cdot \\dfrac{3x + 1}{4} - 12 \\cdot \\dfrac{x}{6} = 12 \\cdot 2$, so $3(3x + 1) - 2x = 24$",
       "r": "Multiply every term by $12$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$12$ for $4$ and $6$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$9x + 3 - 2x = 24$",
       "r": "Expand the bracket.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ multiplies both $3x$ and $1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$7x + 3 = 24$",
       "r": "Combine $9x - 2x$.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$9x$ and $-2x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$7x = 21$, so $x = 3$",
       "r": "Subtract $3$, then divide by $7$.",
       "m": "A1"
      },
      {
       "k": "With $x = 3$ the two fractions are $2.5$ and $0.5$, which differ by $2$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a-s-f6",
   "type": "frq",
   "level": "Basic",
   "title": "One step at a time",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $-\\dfrac{x}{7} \\ge 3$, and state one integer that is a solution.",
     "sol": [
      {
       "p": "$x$ is divided by a negative number, so undoing that reverses the inequality."
      },
      {
       "w": "$x \\le 3 \\times (-7)$, so $x \\le -21$",
       "r": "Multiply both sides by $-7$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -7$, so $\\ge$ becomes $\\le$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$x \\le -21$, for example $x = -30$",
       "r": "Name any integer that is $-21$ or less.",
       "m": "A1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$\\frac{30}{7}$ is about $4.29$, which is at least $3$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "f": "[[nl -35 0 5 | (-oo,-21]]]",
       "c": ""
      },
      {
       "k": "The boundary $-21$ gives exactly $3$, while $0$ gives $0 \\ge 3$, false."
      }
     ],
     "ans": "$x \\le -21$, for example $x = -30$"
    }
   ],
   "marks": 2,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Brackets",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $4(x + 2) < 3x - 2(1 - x)$.",
     "sol": [
      {
       "p": "There are two brackets, one with a minus sign in front. Expand both before gathering terms."
      },
      {
       "w": "$4x + 8 < 3x - 2 + 2x$",
       "r": "Expand both brackets.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies both $1$ and $-x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$4x + 8 < 5x - 2$",
       "r": "Combine $3x + 2x$.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$3x$ and $2x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$10 < x$, so $x > 10$",
       "r": "Subtract $4x$ and add $2$ on both sides, then write $x$ first.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding and subtracting keep the sign"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "f": "[[nl 0 20 2 | (10,oo)]]",
       "c": ""
      },
      {
       "k": "At $x = 11$ the sides are $52$ and $53$, so the left is smaller. At $x = 10$ both are $48$."
      }
     ],
     "ans": "$x > 10$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a-s-f8",
   "type": "frq",
   "level": "Basic",
   "title": "Three forms",
   "stem": "Here is the graph of a set.\n\n[[nl -5 7 | [-3,4)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the set as an inequality and as an interval.",
     "sol": [
      {
       "p": "Read the two circles: one end is kept and the other is not."
      },
      {
       "f": "[[nl -5 7 | [-3,4)]]",
       "c": "Filled means included. Open means not included."
      },
      {
       "w": "$-3 \\le x < 4$",
       "r": "Turn each circle into a sign.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "closed at $-3$, open at $4$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "$[-3, 4)$",
       "r": "Turn each circle into a bracket.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "square at $-3$, round at $4$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The point $-3$ is shaded on the graph and $4$ is not, and both forms say the same."
      }
     ],
     "ans": "$-3 \\le x < 4$, or $[-3, 4)$"
    }
   ],
   "marks": 2,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Solve and graph",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $-5 < 1 - 3x \\le 13$. Show the solution on a number line.",
     "sol": [
      {
       "p": "Work on all three parts at once. The coefficient of $x$ is negative, so both signs will turn."
      },
      {
       "w": "$-6 < -3x \\le 12$",
       "r": "Subtract $1$ from all three parts.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $1$ keeps both signs"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$2 > x \\ge -4$",
       "r": "Divide all three parts by $-3$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -3$, so **both** signs turn"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$-4 \\le x < 2$, or $[-4, 2)$",
       "r": "Rewrite it from smallest to largest.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$-4$ is included and $2$ is not"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "[[nl -7 5 | [-4,2)]]",
       "r": "Draw a closed circle at $-4$ and an open circle at $2$.",
       "m": "A1"
      },
      {
       "k": "In the original, $x = -4$ gives $13$, which is allowed, and $x = 2$ gives $-5$, which is not."
      }
     ],
     "ans": "$[-4, 2)$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Solve and decide",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $2x + 7 < 1$ or $4 - x \\le 9$.",
     "sol": [
      {
       "p": "Solve each side of the OR alone, then ask how much of the line the two cover together."
      },
      {
       "w": "$2x < -6$, so $x < -3$",
       "r": "Solve the first: subtract $7$, then divide by $2$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 2$ keeps $<$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$-x \\le 5$, so $x \\ge -5$",
       "r": "Solve the second: subtract $4$, then multiply by $-1$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -1$, so $\\le$ becomes $\\ge$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "[[nl -9 3 | x < -3: (-oo,-3) | x ≥ -5: [-5,oo) | OR: (-oo,oo)]] All real numbers",
       "r": "OR keeps everything shaded, and the two rows cover the whole line.",
       "m": "A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps whatever either row covers"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "The value $-10$ passes the first test, $0$ passes the second, and $-4$ passes both."
      }
     ],
     "ans": "All real numbers"
    }
   ],
   "marks": 3,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Isolate and split",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\dfrac{|2x - 5|}{3} + 1 = 4$.",
     "sol": [
      {
       "p": "The bars are inside a fraction and a sum. Strip those away before writing two cases."
      },
      {
       "w": "$\\dfrac{|2x - 5|}{3} = 3$",
       "r": "Subtract $1$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$|2x - 5| = 9$",
       "r": "Multiply both sides by $3$.",
       "m": "A1"
      },
      {
       "w": "$2x - 5 = 9$ or $2x - 5 = -9$",
       "r": "Write the two cases.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 2x - 5$, $k = 9$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$2x = 14$ or $2x = -4$, so $x = 7$ or $x = -2$",
       "r": "Add $5$ in each case, then divide by $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 9 -2 12 | grid | fn abs(2x-5) | dash 0,9 | pt -2,9 sw −2 | pt 7,9 se 7]]",
       "c": "After isolating, the equation is |2x − 5| = 9."
      },
      {
       "k": "Both $7$ and $-2$ make the bars equal $9$, and $\\dfrac93 + 1 = 4$."
      }
     ],
     "ans": "$x = 7$ or $x = -2$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "a-s-f12",
   "type": "frq",
   "level": "Advanced",
   "title": "Solve and check",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $|3x - 2| = x - 6$.",
     "sol": [
      {
       "p": "The right side could be negative, so treat whatever the two cases give as candidates only."
      },
      {
       "w": "$3x - 2 = x - 6$, so $2x = -4$ and $x = -2$",
       "r": "First case: subtract $x$ and add $2$, then divide by $2$.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 3x - 2$, $k = x - 6$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$3x - 2 = -x + 6$, so $4x = 8$ and $x = 2$",
       "r": "Second case: use $-(x - 6)$. Add $x$ and $2$, then divide by $4$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the minus sign changes both terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = -2$: $\\; |-8| = 8$ but $-2 - 6 = -8$",
       "r": "Substitute. The sides differ, so reject it.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = -2$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = 2$: $\\; |4| = 4$ but $2 - 6 = -4$, so there is no solution",
       "r": "Substitute. Reject this one too: both are extraneous.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = 2$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "f": "[[plot -4 9 -9 10 | grid | fn abs(3x-2) | dash 1,-6]]",
       "c": "The two graphs never meet."
      },
      {
       "k": "A solution needs $x - 6 \\ge 0$, so $x \\ge 6$. Neither candidate gets that far."
      }
     ],
     "ans": "No solution"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Outside the boundary",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2|x - 3| + 1 \\ge 9$. Give your answer as an interval.",
     "sol": [
      {
       "p": "Get $|x - 3|$ alone first. A \"greater than or equal\" sign then points to two outer pieces."
      },
      {
       "w": "$2|x - 3| \\ge 8$, so $|x - 3| \\ge 4$",
       "r": "Subtract $1$, then divide by $2$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 2$ keeps $\\ge$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$x - 3 \\le -4$ or $x - 3 \\ge 4$",
       "r": "Write the two outer pieces.",
       "m": "M1",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "$A = x - 3$, $k = 4$"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "w": "$x \\le -1$ or $x \\ge 7$",
       "r": "Add $3$ in each piece.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $3$ keeps each sign"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$(-\\infty, -1] \\cup [7, \\infty)$",
       "r": "Write the union.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$-1$ and $7$ are included"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl -4 10 1 | (-oo,-1] U [7,oo)]]",
       "c": ""
      },
      {
       "k": "The middle value $3$ gives $1 \\ge 9$, false, while $8$ gives $11 \\ge 9$, true."
      }
     ],
     "ans": "$(-\\infty, -1] \\cup [7, \\infty)$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Can a distance do that?",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $8 - 2|x + 6| \\ge 8$. Explain your answer.",
     "sol": [
      {
       "p": "The two $8$s cancel, leaving a statement about the bars and zero. Watch the sign when dividing."
      },
      {
       "w": "$-2|x + 6| \\ge 0$",
       "r": "Subtract $8$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $8$ keeps $\\ge$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$|x + 6| \\le 0$",
       "r": "Divide both sides by $-2$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -2$, so $\\ge$ becomes $\\le$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$x + 6 = 0$, so $x = -6$",
       "r": "A distance cannot be below $0$, so it must be exactly $0$.",
       "m": "R1",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x + 6$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "f": "[[nl -10 -2 1 | {-6}]]",
       "c": ""
      },
      {
       "k": "Only $-6$ keeps the left side at $8$. A neighbor such as $-5$ drops it to $6$, which fails."
      }
     ],
     "ans": "$x = -6$"
    }
   ],
   "marks": 3,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "a-s-f19",
   "type": "frq",
   "level": "On-level",
   "title": "A cone",
   "stem": "The volume of the cone shown is $V = \\dfrac{1}{3}\\pi r^2 h$.\n\n[[solid cone 3 5 | r r | h h]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Make $h$ the subject.",
     "sol": [
      {
       "p": "Clear the fraction, then divide by what multiplies the height."
      },
      {
       "w": "$3V = \\pi r^2 h$",
       "r": "Multiply both sides by $3$.",
       "m": "M1"
      },
      {
       "w": "$h = \\dfrac{3V}{\\pi r^2}$",
       "r": "Divide by $\\pi r^2$.",
       "m": "A1"
      },
      {
       "k": "With $r = 3$, $h = 5$ the volume is $15\\pi$, and $\\dfrac{45\\pi}{9\\pi} = 5$."
      }
     ],
     "ans": "$h = \\dfrac{3V}{\\pi r^2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Make $r$ the subject, where $r > 0$.",
     "sol": [
      {
       "p": "The radius is squared, so isolate the square before taking a root."
      },
      {
       "w": "$r^2 = \\dfrac{3V}{\\pi h}$",
       "r": "Multiply by $3$, then divide by $\\pi h$.",
       "m": "M1"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{3V}{\\pi h}}$",
       "r": "Take the positive square root.",
       "m": "A1",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "$r^2 = \\dfrac{3V}{\\pi h}$, and $r > 0$"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "k": "With $V = 15\\pi$ and $h = 5$ this gives $\\sqrt{9} = 3$."
      }
     ],
     "ans": "$r = \\sqrt{\\dfrac{3V}{\\pi h}}$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Find $h$ when $V = 12\\pi$ and $r = 3$.",
     "sol": [
      {
       "p": "Put the numbers into the formula for $h$."
      },
      {
       "w": "$h = \\dfrac{36\\pi}{9\\pi} = 4$",
       "r": "Substitute $V = 12\\pi$ and $r = 3$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$V = 12\\pi$, $r = 3$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "k": "A cone of radius $3$ and height $4$ holds $12\\pi$, which is the volume given."
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "a-s-f20",
   "type": "frq",
   "level": "On-level",
   "title": "A shaded band",
   "stem": "The numbers shown are a set of values of $x$.\n\n[[nl -11 1 1 | [-9,-1]]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an absolute value inequality for the set.",
     "sol": [
      {
       "p": "The shading is one band, so describe it by its middle and half its width."
      },
      {
       "w": "Center $-5$, distance $4$",
       "r": "Average the ends, then measure to one.",
       "m": "M1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = -9$, $q = -1$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "$|x + 5| \\le 4$",
       "r": "Filled dots include the ends.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = -5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Both ends give exactly $4$."
      }
     ],
     "ans": "$|x + 5| \\le 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A water heater switches on if the water temperature differs from $60$ °C by more than $3$ °C. Write an absolute value inequality for the temperatures $T$ at which it switches on.",
     "sol": [
      {
       "p": "A difference from a set value is a distance from that value."
      },
      {
       "w": "The distance from $60$ is $|T - 60|$",
       "r": "Write the difference.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 60$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$|T - 60| > 3$",
       "r": "More than $3$ means greater than.",
       "m": "A1"
      },
      {
       "k": "$T = 64$ gives $4 > 3$, so the heater is on."
      }
     ],
     "ans": "$|T - 60| > 3$"
    }
   ],
   "marks": 4,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "a-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "Printing T-shirts",
   "stem": "Shop A charges 600 baht to set up a design and 120 baht for each T-shirt. Shop B charges no set-up fee and 160 baht for each T-shirt.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the cost of $n$ shirts at each shop.",
     "sol": [
      {
       "p": "Split each cost into a part paid once and a part that grows with every shirt."
      },
      {
       "w": "A: $600 + 120n$",
       "r": "Add the set-up fee to the price of $n$ shirts.",
       "m": "A1"
      },
      {
       "w": "B: $160n$",
       "r": "Count only the price per shirt, as there is no fee.",
       "m": "A1"
      },
      {
       "k": "For a single shirt the expressions give $720$ and $160$ baht, which matches the two price lists."
      }
     ],
     "ans": "A: $600 + 120n$ and B: $160n$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For how many shirts do the two shops charge the same?",
     "sol": [
      {
       "p": "\"Charge the same\" is the signal for an equation between the two costs."
      },
      {
       "w": "$600 + 120n = 160n$",
       "r": "Set the two expressions equal.",
       "m": "M1"
      },
      {
       "w": "$600 = 40n$, so $n = 15$ shirts",
       "r": "Subtract $120n$, then divide by $40$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 32 0 5000 | line 120,600 | dash 160,0 | pt 15,2400 nw (15, 2400) | tag 28,3960 se A | tag 27,4320 nw B | xl number of shirts n | yl cost (baht)]]",
       "c": ""
      },
      {
       "k": "For $15$ shirts, shop A takes $600 + 1800$ and shop B takes $2400$ baht."
      }
     ],
     "ans": "$n = 15$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A club has between 3,000 and 4,200 baht to spend, inclusive, and it chooses shop A. Write and solve a compound inequality for $n$.",
     "sol": [
      {
       "p": "A budget with a lowest and a highest amount traps the cost between them, so write one three-part inequality."
      },
      {
       "w": "$3000 \\le 600 + 120n \\le 4200$",
       "r": "Put the cost at shop A between the two amounts.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"inclusive\" keeps both ends, so use $\\le$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$2400 \\le 120n \\le 3600$",
       "r": "Subtract $600$ from all three parts.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $600$ keeps both signs"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$20 \\le n \\le 30$, so from $20$ to $30$ shirts",
       "r": "Divide all three parts by $120$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$c = 120$, so both signs stay"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl 15 35 5 | [20,30]]]",
       "c": ""
      },
      {
       "k": "The ends cost $600 + 2400 = 3000$ and $600 + 3600 = 4200$ baht, exactly the budget limits."
      }
     ],
     "ans": "From 20 to 30 shirts"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A second club can spend at most 3,000 baht. Which shop lets it buy more shirts, and how many can it buy there?",
     "sol": [
      {
       "p": "Give each shop the same ceiling and compare the largest whole number of shirts that each allows."
      },
      {
       "w": "A: $600 + 120n \\le 3000$ gives $n \\le 20$. $\\;$ B: $160n \\le 3000$ gives $n \\le 18.75$",
       "r": "Solve one inequality for each shop.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most\" means $\\le$"
        ],
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $120$ and by $160$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed.\nA positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "Shop A, with $20$ shirts",
       "r": "Round shop B down to $18$, as shirts come whole.",
       "m": "A1"
      },
      {
       "k": "At shop B, $19$ shirts would cost $3040$ baht, over the limit. Shop A sells $20$ for exactly $3000$."
      }
     ],
     "ans": "Shop A, with 20 shirts"
    }
   ],
   "marks": 9,
   "pages": [
    5,
    7,
    9
   ],
   "calc": false
  },
  {
   "id": "a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Holding a temperature",
   "stem": "A fish tank should be at $26$ °C. The fish are safe when the temperature $T$ is no more than $2.5$ °C away from this.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an absolute value inequality for the safe temperatures.",
     "sol": [
      {
       "p": "\"No more than $2.5$ away from $26$\" is distance language, which is what an absolute value records."
      },
      {
       "w": "Center $26$, greatest distance $2.5$",
       "r": "Pick out the middle value and the allowed gap.",
       "m": "M1"
      },
      {
       "w": "$|T - 26| \\le 2.5$",
       "r": "Say that the gap between $T$ and $26$ is at most $2.5$.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 26$"
        ],
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"no more than\" means $\\le$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction.\nAsk whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "A reading of $28.5$ °C is exactly $2.5$ away and passes. A reading of $29$ °C does not."
      }
     ],
     "ans": "$|T - 26| \\le 2.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve it, and write the safe temperatures as an interval.",
     "sol": [
      {
       "p": "A distance of at most $2.5$ keeps $T$ between two values."
      },
      {
       "w": "$-2.5 \\le T - 26 \\le 2.5$",
       "r": "Trap the inside.",
       "m": "M1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = T - 26$, $k = 2.5$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$23.5 \\le T \\le 28.5$, or $[23.5, 28.5]$",
       "r": "Add $26$ to all three parts.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "adding $26$ keeps both signs"
        ],
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "both ends are safe"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays.\nA square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl 22 30 1 | [23.5,28.5]]]",
       "c": ""
      },
      {
       "k": "The interval has midpoint $26$, and each end is $2.5$ from it."
      }
     ],
     "ans": "$[23.5, 28.5]$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "An alarm sounds when the temperature is **not** safe. Write the temperatures that set it off, using interval notation.",
     "sol": [
      {
       "p": "\"Not safe\" is everything outside the interval of safe temperatures."
      },
      {
       "w": "$T < 23.5$ or $T > 28.5$",
       "r": "Take the two outer pieces.",
       "m": "M1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "two separate pieces, joined by OR"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "$(-\\infty, 23.5) \\cup (28.5, \\infty)$",
       "r": "Write them as intervals.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$23.5$ and $28.5$ are safe, so they are left out"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl 22 30 1 | (-oo,23.5) U (28.5,oo)]]",
       "c": ""
      },
      {
       "k": "No temperature is in both lists: $23.5$ is safe and silent, while $23$ and $29$ set the alarm off."
      }
     ],
     "ans": "$(-\\infty, 23.5) \\cup (28.5, \\infty)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The heater fails when the tank is at $26$ °C, and the temperature falls by $0.4$ °C each hour. After how many hours does the alarm sound?",
     "sol": [
      {
       "p": "Write the temperature after some hours of cooling, then ask when it drops below the safe range."
      },
      {
       "w": "$26 - 0.4h < 23.5$",
       "r": "Let $h$ be the number of hours. Subtract the fall from $26$.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"below $23.5$\" means $< 23.5$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$-0.4h < -2.5$, so $h > \\dfrac{2.5}{0.4} = 6.25$ hours",
       "r": "Subtract $26$, then divide by $-0.4$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -0.4$, so $<$ becomes $>$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "k": "After $6.25$ hours the tank is at $26 - 2.5 = 23.5$ °C, the lowest safe value. Any later is too cold."
      }
     ],
     "ans": "Just after $6.25$ hours"
    }
   ],
   "marks": 8,
   "pages": [
    8,
    9,
    11,
    13
   ],
   "calc": false
  },
  {
   "id": "a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "One equation, three outcomes",
   "stem": "The equation $|2x - 6| = x + k$ contains a constant, $k$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve the equation when $k = 0$, and check your answers.",
     "sol": [
      {
       "p": "With $k = 0$ the right side is just $x$. Split, then test, because that side could be negative."
      },
      {
       "w": "$2x - 6 = x$ or $2x - 6 = -x$",
       "r": "Substitute $k = 0$ and write the two cases.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 2x - 6$, $k$ in the rule is $x$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 6$",
       "r": "First case: subtract $x$ and add $6$.",
       "m": "A1"
      },
      {
       "w": "$3x = 6$, so $x = 2$",
       "r": "Second case: add $x$ and $6$, then divide by $3$.",
       "m": "A1"
      },
      {
       "w": "$x = 6$: $\\; |6| = 6$. $\\quad x = 2$: $\\; |-2| = 2$",
       "r": "Test both in $|2x - 6| = x$. Both work, so $x = 6$ or $x = 2$.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = 6$, then $x = 2$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "f": "[[plot -2 8 -3 9 | grid | fn abs(2x-6) | dash 1,0 | pt 2,2 w (2, 2) | pt 6,6 w (6, 6)]]",
       "c": ""
      },
      {
       "k": "On the graph the line $y = x$ crosses the V twice, at exactly these two values."
      }
     ],
     "ans": "$x = 6$ or $x = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value of $k$ for which $x = 3$ is a solution.",
     "sol": [
      {
       "p": "A solution makes the equation true, so put $x = 3$ in and solve for the constant."
      },
      {
       "w": "$|2(3) - 6| = 3 + k$",
       "r": "Substitute $x = 3$ on both sides.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "the value $3$ must satisfy it"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$0 = 3 + k$, so $k = -3$",
       "r": "Work out $|0| = 0$, then subtract $3$.",
       "m": "A1"
      },
      {
       "k": "With $k = -3$ the right side at $x = 3$ is $0$, and so is the left."
      }
     ],
     "ans": "$k = -3$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Show that the equation has no solution when $k = -5$.",
     "sol": [
      {
       "p": "To show there is no solution, find every candidate from the two cases and show that each one fails."
      },
      {
       "w": "$2x - 6 = x - 5$ gives $x = 1$, and $2x - 6 = -x + 5$ gives $x = \\dfrac{11}{3}$",
       "r": "Solve both cases with $k = -5$.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 2x - 6$, with $x - 5$ on the other side"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 1$: $\\; |-4| = 4$ but $1 - 5 = -4$",
       "r": "Substitute. The sides differ, so reject it.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = 1$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = \\dfrac{11}{3}$: $\\; \\left|\\dfrac{4}{3}\\right| = \\dfrac{4}{3}$ but $\\dfrac{11}{3} - 5 = -\\dfrac{4}{3}$",
       "r": "Substitute. The sides differ again.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "substitute $x = \\dfrac{11}{3}$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "No solution",
       "r": "Conclude: both candidates are extraneous.",
       "m": "AG"
      },
      {
       "f": "[[plot -2 8 -7 9 | grid | fn abs(2x-6) | dash 1,-5]]",
       "c": "The line is always below the graph."
      },
      {
       "k": "A solution would need $x - 5 \\ge 0$, so $x \\ge 5$. Neither $1$ nor $\\dfrac{11}{3}$ is that large."
      }
     ],
     "ans": "Both answers are extraneous, so there is no solution"
    }
   ],
   "marks": 9,
   "pages": [
    4,
    11,
    12
   ],
   "calc": false
  },
  {
   "id": "a-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "A square garden",
   "stem": "The side of a square garden is $s$ meters. Its area must be at least $50$ m² and at most $128$ m².\n\n[[geo auto 170 130 | poly 0,0 5,0 5,5 0,5 | side 5,0 0,0 s | side 5,5 5,0 s]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write this as a compound inequality in terms of $s$.",
     "sol": [
      {
       "p": "The limits are on the area, so write the area using $s$ and place it between them."
      },
      {
       "w": "$50 \\le s^2 \\le 128$",
       "r": "Put the area of the square between the two limits.",
       "m": "A1",
       "rules": [
        [
         "Square",
         "$P = 4s$ and $A = s^2$",
         "the area is $s^2$"
        ],
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at least\" and \"at most\" keep both ends"
        ]
       ],
       "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares.\nAsk whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "A side of $10$ m gives $100$ m², inside the limits. A side of $7$ m gives $49$ m², just outside."
      }
     ],
     "ans": "$50 \\le s^2 \\le 128$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the possible side lengths as an interval, using simplified roots.",
     "sol": [
      {
       "p": "Go from areas to sides by taking square roots, which keeps the order for positive numbers."
      },
      {
       "w": "$\\sqrt{50} \\le s \\le \\sqrt{128}$",
       "r": "Take the positive square root of each part, since a length is positive.",
       "m": "M1",
       "rules": [
        [
         "Roots keep order",
         "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
         "$50 \\le s^2 \\le 128$"
        ]
       ],
       "y": "A square with more area has a longer side."
      },
      {
       "w": "$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$ and $\\sqrt{128} = \\sqrt{64 \\times 2} = 8\\sqrt{2}$",
       "r": "Take out the largest squares.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "the square factors are $25$ and $64$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$[5\\sqrt{2},\\ 8\\sqrt{2}]$",
       "r": "Write the interval.",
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
       "f": "[[nl 6 12 1 | [7.071,11.314]]]",
       "c": "5√2 is about 7.07 and 8√2 is about 11.31."
      },
      {
       "k": "Squaring the ends gives back $25 \\times 2 = 50$ and $64 \\times 2 = 128$."
      }
     ],
     "ans": "$[5\\sqrt{2},\\ 8\\sqrt{2}]$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the exact difference in **perimeter** between the largest and smallest gardens.",
     "sol": [
      {
       "p": "A perimeter is four sides. Take the smallest garden's perimeter away from the largest one's."
      },
      {
       "w": "$\\text{perimeter} = 4s$, so $4(8\\sqrt{2}) - 4(5\\sqrt{2})$",
       "r": "Use the longest side, then the shortest.",
       "m": "M1",
       "rules": [
        [
         "Square",
         "$P = 4s$ and $A = s^2$",
         "the perimeter is $4s$"
        ]
       ],
       "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
      },
      {
       "w": "$32\\sqrt{2} - 20\\sqrt{2} = 12\\sqrt{2}$ m",
       "r": "Multiply, then subtract.",
       "m": "A1",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 32$, $q = -20$, $a = 2$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "The sides differ by $3\\sqrt2$ m, and four such differences make $12\\sqrt2$ m."
      }
     ],
     "ans": "$12\\sqrt{2}$ m"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Which whole-number side lengths are allowed? Show how you know without a calculator.",
     "sol": [
      {
       "p": "No calculator, so test whole numbers by squaring them against the two area limits."
      },
      {
       "w": "$7^2 = 49 < 50$ and $8^2 = 64 > 50$. $\\quad 11^2 = 121 < 128$ and $12^2 = 144 > 128$",
       "r": "Find where the squares enter and leave the range.",
       "m": "M1",
       "rules": [
        [
         "Square",
         "$P = 4s$ and $A = s^2$",
         "a side of $7$ gives area $7^2$"
        ]
       ],
       "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
      },
      {
       "w": "$8$, $9$, $10$ and $11$ meters",
       "r": "List the whole numbers whose squares lie from $50$ to $128$.",
       "m": "A1"
      },
      {
       "k": "The ends of the side lengths are about $7.07$ and $11.31$ m, and these four integers lie between."
      }
     ],
     "ans": "$8$, $9$, $10$ and $11$ meters"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    8,
    9
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "b-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student works out $20 - 12 \\div 4 + (-2)^2$. Which line has the first mistake?\n\nLine 1: $20 - 12 \\div 4 + 4$\n\nLine 2: $20 - 3 + 4$\n\nLine 3: $20 - 7 = 13$",
   "opts": [
    {
     "t": "Line 2",
     "fb": "Which comes first, the subtraction or the division?",
     "ok": false,
     "y": "Expected $20 - 12$ to come first. Division comes before subtraction."
    },
    {
     "t": "There is no mistake",
     "fb": "Work from left to right in line 2.",
     "ok": false,
     "y": "Thought that addition always comes before subtraction. They have the same rank."
    },
    {
     "t": "Line 3",
     "fb": "The student added $3 + 4$ first. From left to right, $20 - 3 + 4 = 21$.",
     "ok": true
    },
    {
     "t": "Line 1",
     "fb": "What is $(-2) \\times (-2)$?",
     "ok": false,
     "y": "Expected $-4$. The bracket is squared, so the result is positive."
    }
   ],
   "sol": [
    {
     "p": "Check one line at a time. In each one, ask whether the student did the right operation next."
    },
    {
     "w": "$(-2)^2 = 4$ and $12 \\div 4 = 3$",
     "r": "Lines 1 and 2 are right: first the power, then the division.",
     "rules": [
      [
       "Order of operations",
       "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
       "power, then division"
      ]
     ],
     "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
    },
    {
     "w": "$20 - 3 + 4 = 17 + 4 = 21$",
     "r": "Adding and subtracting go from left to right. Line 3 did the addition first."
    },
    {
     "k": "$20 - 7$ would be right for $20 - (3 + 4)$, but the question has no such bracket."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "b-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which list goes from the smallest number to the largest?",
   "opts": [
    {
     "t": "$\\sqrt{150}, \\; 1.3 \\times 10^1, \\; \\sqrt[3]{1000}$",
     "fb": "Which number multiplied by itself three times makes $1000$?",
     "ok": false,
     "y": "Took a cube root as a square root, or divided $1000$ by $3$."
    },
    {
     "t": "$\\sqrt[3]{1000}, \\; \\sqrt{150}, \\; 1.3 \\times 10^1$",
     "fb": "The values are $10$, about $12.2$, and $13$.",
     "ok": true
    },
    {
     "t": "$1.3 \\times 10^1, \\; \\sqrt[3]{1000}, \\; \\sqrt{150}$",
     "fb": "Multiply $1.3$ by $10^1$.",
     "ok": false,
     "y": "Compared only the $1.3$ and forgot the power of ten."
    },
    {
     "t": "$\\sqrt[3]{1000}, \\; 1.3 \\times 10^1, \\; \\sqrt{150}$",
     "fb": "Between which whole numbers is $\\sqrt{150}$?",
     "ok": false,
     "y": "Guessed that $\\sqrt{150}$ is about $15$. But $15^2 = 225$."
    }
   ],
   "sol": [
    {
     "p": "Turn each number into an ordinary number, or trap it between two whole numbers."
    },
    {
     "w": "$\\sqrt[3]{1000} = 10$ and $1.3 \\times 10^1 = 13$",
     "r": "$10 \\times 10 \\times 10 = 1000$, and multiplying by $10$ moves the decimal point one place.",
     "rules": [
      [
       "Scientific notation",
       "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
       "$a = 1.3$, $n = 1$"
      ]
     ],
     "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
    },
    {
     "w": "$\\sqrt{150}$ is between $12$ and $13$",
     "r": "$144 < 150 < 169$",
     "rules": [
      [
       "Roots keep order",
       "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
       "$144 < 150 < 169$"
      ]
     ],
     "y": "A square with more area has a longer side."
    },
    {
     "k": "Square all three: $100 < 150 < 169$."
    }
   ],
   "marks": 1,
   "pages": [
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graphs of $y = 2x - 4$ and $y = 5 - x$ are shown. What is the solution of $2x - 4 = 5 - x$?\n\n[[plot -1 7 -5 7 | grid | line 2,-4 | line -1,5 | pt 3,2 e]]",
   "opts": [
    {
     "t": "$x = 2$ and $x = 5$",
     "fb": "What are both sides equal to at $x = 5$?",
     "ok": false,
     "y": "Gave the places where the lines cross the $x$-axis. There each side is $0$ on its own."
    },
    {
     "t": "$x = 2$",
     "fb": "Is $2$ an $x$-value or a $y$-value?",
     "ok": false,
     "y": "Gave the height of the meeting point."
    },
    {
     "t": "$x = -4$",
     "fb": "Where do the two lines have the same height?",
     "ok": false,
     "y": "Gave the $y$-intercept of the first line."
    },
    {
     "t": "$x = 3$",
     "fb": "Both sides are $2$ when $x = 3$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Each side of the equation is one of the lines. The sides are equal where the lines meet."
    },
    {
     "w": "The lines meet at $(3, 2)$",
     "r": "Read the point from the graph.",
     "rules": [
      [
       "Intersections",
       "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
       "$2x - 4 = 5 - x$"
      ]
     ],
     "y": "At a meeting point both graphs have the same height for the same input."
    },
    {
     "f": "[[plot -1 7 -5 7 | grid | line 2,-4 | line -1,5 | guide 3,0 3,2 | pt 3,2 e (3, 2)]]",
     "c": "Go down from the crossing to the $x$-axis."
    },
    {
     "w": "$x = 3$",
     "r": "The solution is the $x$-value. The $2$ is the value of both sides."
    },
    {
     "k": "With algebra: add $x$ and $4$ to get $3x = 9$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "You multiply every term of $0.25x - 1.5 = 0.1x$ by $100$. What do you get?",
   "opts": [
    {
     "t": "$25x - 1.5 = 10x$",
     "fb": "Did every term change?",
     "ok": false,
     "y": "Multiplied only the terms with $x$."
    },
    {
     "t": "$25x - 15 = 10x$",
     "fb": "How many places does the decimal point move?",
     "ok": false,
     "y": "Multiplied $1.5$ by $10$ instead of $100$."
    },
    {
     "t": "$25x - 150 = 10x$",
     "fb": "Every term is $100$ times as large.",
     "ok": true
    },
    {
     "t": "$25x - 150 = x$",
     "fb": "What is $0.1 \\times 100$?",
     "ok": false,
     "y": "Multiplied $0.1$ by $10$ instead of $100$."
    }
   ],
   "sol": [
    {
     "p": "Multiplying by $100$ removes the decimals, but only if each of the three terms is multiplied."
    },
    {
     "w": "$0.25x \\times 100 = 25x$, $1.5 \\times 100 = 150$, $0.1x \\times 100 = 10x$",
     "r": "Move each decimal point two places.",
     "rules": [
      [
       "Scaling an equation",
       "multiplying both sides by the same nonzero number keeps the solutions",
       "$k = 100$"
      ]
     ],
     "y": "A balance stays level when everything on both sides is scaled alike."
    },
    {
     "w": "$25x - 150 = 10x$",
     "r": "Write the new equation."
    },
    {
     "k": "It gives $x = 10$, and in the first equation both sides are then $1$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has the solution $x < -4$?",
   "opts": [
    {
     "t": "$-2x > 8$",
     "fb": "Dividing by $-2$ flips the sign.",
     "ok": true
    },
    {
     "t": "$-2x < 8$",
     "fb": "What happens to the sign when you divide by $-2$?",
     "ok": false,
     "y": "Did not flip the sign. The solution here is $x > -4$."
    },
    {
     "t": "$3x - 1 > -13$",
     "fb": "Which way does the sign point after you add $1$?",
     "ok": false,
     "y": "Found the right boundary, but the direction is $x > -4$."
    },
    {
     "t": "$2x > -8$",
     "fb": "Is $2$ a negative number?",
     "ok": false,
     "y": "Flipped the sign because $-8$ is negative. Only the number you divide by matters."
    }
   ],
   "sol": [
    {
     "p": "All four have the same boundary, $-4$. So only the direction matters."
    },
    {
     "w": "$-2x > 8$ becomes $x < -4$",
     "r": "Divide both sides by $-2$ and flip the sign.",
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
     "f": "[[nl -8 2 1 | (-oo,-4)]]",
     "c": ""
    },
    {
     "k": "Test $x = -5$: $-2 \\times (-5) = 10 > 8$. It fails in each of the other three."
    }
   ],
   "marks": 1,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which number is in $(-3, 1]$ but **not** in $[-1, 5)$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "Is $0$ between $-1$ and $5$?",
     "ok": false,
     "y": "Checked only the first set. The number $0$ is in both."
    },
    {
     "t": "$-2$",
     "fb": "It is between $-3$ and $1$, and it is less than $-1$.",
     "ok": true
    },
    {
     "t": "$-3$",
     "fb": "What does the round bracket next to $-3$ mean?",
     "ok": false,
     "y": "A round bracket leaves out the end, so $-3$ is not in the first set."
    },
    {
     "t": "$-1$",
     "fb": "What does the square bracket next to $-1$ mean?",
     "ok": false,
     "y": "A square bracket includes the end, so $-1$ is in both sets."
    }
   ],
   "sol": [
    {
     "p": "Write both sets as inequalities. The number must pass the first test and fail the second."
    },
    {
     "w": "$-3 < x \\le 1$, and not $-1 \\le x < 5$",
     "r": "Read the brackets: round leaves out, square includes.",
     "rules": [
      [
       "Interval notation",
       "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
       "$(-3, 1]$ and $[-1, 5)$"
      ]
     ],
     "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
    },
    {
     "w": "$-3 < x < -1$, so $-2$ fits",
     "r": "Keep the part of the first set that is to the left of $-1$."
    },
    {
     "f": "[[nl -5 7 | (-3,1]]]",
     "c": "The first set. The second set starts at $-1$."
    },
    {
     "k": "$-3 < -2 \\le 1$ is true, and $-1 \\le -2$ is false."
    }
   ],
   "marks": 1,
   "pages": [
    8,
    9
   ],
   "calc": false
  },
  {
   "id": "b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Every real number except $5$ is a solution of \"$x < k$ or $x > 5$\". What is $k$?",
   "opts": [
    {
     "t": "$5$",
     "fb": "The two parts leave out only the number $5$.",
     "ok": true
    },
    {
     "t": "$4$",
     "fb": "Is $4.5$ a solution then?",
     "ok": false,
     "y": "With $k = 4$ all the numbers from $4$ to $5$ are left out."
    },
    {
     "t": "$-5$",
     "fb": "Which numbers are between $-5$ and $5$?",
     "ok": false,
     "y": "Used the symmetry of an absolute value. All the numbers from $-5$ to $5$ would be left out."
    },
    {
     "t": "$6$",
     "fb": "Is $5$ a solution then?",
     "ok": false,
     "y": "With $k = 6$ the two parts overlap, so nothing is left out."
    }
   ],
   "sol": [
    {
     "p": "OR joins two arrows. Move the end of the first arrow until the gap is a single number."
    },
    {
     "w": "$x > 5$ covers everything to the right of $5$",
     "r": "The number $5$ itself is not included.",
     "rules": [
      [
       "Compound inequality",
       "AND: both statements are true; OR: at least one is true",
       "OR takes both parts"
      ]
     ],
     "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
    },
    {
     "w": "$x < k$ must cover everything to the left of $5$, so $k = 5$",
     "r": "Then only $5$ is missing."
    },
    {
     "f": "[[nl 0 10 | (-oo,5) U (5,oo)]]",
     "c": ""
    },
    {
     "k": "$4.99$ is in the first part, $5.01$ is in the second, and $5$ is in neither."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "b-s-m8",
   "type": "mcq",
   "kind": "Definition",
   "stem": "The graph shows the two solutions of an equation. Which equation is it?\n\n[[nl -9 3 | [-7,-7] U [1,1]]]",
   "opts": [
    {
     "t": "$|x + 4| = 3$",
     "fb": "Which number is the middle and which is the distance?",
     "ok": false,
     "y": "Swapped the middle and the distance."
    },
    {
     "t": "$|x + 3| = 4$",
     "fb": "The points are $4$ units from $-3$.",
     "ok": true
    },
    {
     "t": "$|x + 3| = 8$",
     "fb": "How far is each point from the middle?",
     "ok": false,
     "y": "Used the distance between the two points instead of the distance from the middle."
    },
    {
     "t": "$|x - 3| = 4$",
     "fb": "Which number is in the middle of $-7$ and $1$?",
     "ok": false,
     "y": "Used $+3$ as the middle. $|x - 3|$ is the distance from $3$."
    }
   ],
   "sol": [
    {
     "p": "An absolute value equation gives two points at the same distance from a middle. Find the middle first."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −9 | seg 1,-0.15 1,0.15 | name 1,-0.65 −8 | seg 2,-0.15 2,0.15 | name 2,-0.65 −7 | seg 3,-0.15 3,0.15 | name 3,-0.65 −6 | seg 4,-0.15 4,0.15 | name 4,-0.65 −5 | seg 5,-0.15 5,0.15 | name 5,-0.65 −4 | seg 6,-0.15 6,0.15 | name 6,-0.65 −3 | seg 7,-0.15 7,0.15 | name 7,-0.65 −2 | seg 8,-0.15 8,0.15 | name 8,-0.65 −1 | seg 9,-0.15 9,0.15 | name 9,-0.65 0 | seg 10,-0.15 10,0.15 | name 10,-0.65 1 | seg 11,-0.15 11,0.15 | name 11,-0.65 2 | seg 12,-0.15 12,0.15 | name 12,-0.65 3 | arr 6,0.75 10,0.75 | name 8,1.25 4 | dot 6,0 | dot 10,0 | dot 2,0 | arr 6,0.75 2,0.75 | name 4,1.25 4]]",
     "c": "The middle is the same distance from both solutions."
    },
    {
     "w": "$\\dfrac{-7 + 1}{2} = -3$",
     "r": "Find the middle of the two points.",
     "rules": [
      [
       "Midpoint on a number line",
       "$\\text{midpoint} = \\dfrac{p + q}{2}$",
       "ends $-7$ and $1$"
      ]
     ],
     "y": "The point halfway between two numbers is their average."
    },
    {
     "w": "$1 - (-3) = 4$",
     "r": "Find the distance from the middle to one point."
    },
    {
     "w": "$|x - (-3)| = 4$, which is $|x + 3| = 4$",
     "r": "Write \"the distance from $-3$ is $4$\".",
     "rules": [
      [
       "Distance on a number line",
       "$|x - c|$ is the distance from $x$ to $c$",
       "$a = -3$, $d = 4$"
      ]
     ],
     "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
    },
    {
     "k": "Put in the two points. At $-7$ the inside is $-4$, at $1$ it is $4$, and both have the absolute value $4$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has no solution?",
   "opts": [
    {
     "t": "$|x| - 6 = -2$",
     "fb": "Get the absolute value alone.",
     "ok": false,
     "y": "Judged by the $-2$. Adding $6$ gives $|x| = 4$, which has two solutions."
    },
    {
     "t": "$|x - 4| = 0$",
     "fb": "Which number is at distance $0$ from $4$?",
     "ok": false,
     "y": "A distance can be $0$. The solution is $x = 4$."
    },
    {
     "t": "$|x + 3| + 7 = 5$",
     "fb": "This needs $|x + 3| = -2$.",
     "ok": true
    },
    {
     "t": "$|2x| = 9$",
     "fb": "Must a solution be a whole number?",
     "ok": false,
     "y": "The solutions are $4.5$ and $-4.5$."
    }
   ],
   "sol": [
    {
     "p": "Get each absolute value alone. Then ask whether a distance can have that value."
    },
    {
     "f": "[[plot -9 4 -4 8 | grid | abs 1,-3,0 | ha -2]]",
     "c": "A distance is never negative. The V does not reach the dashed line $y = -2$."
    },
    {
     "w": "$|x + 3| = 5 - 7 = -2$",
     "r": "Subtract $7$ from both sides of the first option."
    },
    {
     "w": "There is no solution",
     "r": "A distance cannot be $-2$.",
     "rules": [
      [
       "Absolute value is never negative",
       "$|A| \\ge 0$",
       "$|x + 3| \\ge 0$"
      ]
     ],
     "y": "It is a distance from $0$, and a distance cannot be less than $0$."
    },
    {
     "k": "The left side, $|x + 3| + 7$, is always at least $7$, so it never reaches $5$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "b-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "For which values of $k$ is every real number a solution of $|x + 1| \\ge k$?",
   "opts": [
    {
     "t": "No value of $k$",
     "fb": "Can a distance be less than $-3$?",
     "ok": false,
     "y": "Forgot that an absolute value is always greater than any negative number."
    },
    {
     "t": "$k \\ge 0$",
     "fb": "Try $k = 5$ with $x = 0$.",
     "ok": false,
     "y": "Reversed the direction. For $k = 5$ the number $0$ fails, because $1 \\ge 5$ is false."
    },
    {
     "t": "$k < 0$",
     "fb": "Try $k = 0$ with $x = -1$.",
     "ok": false,
     "y": "Left out $k = 0$. The inequality allows equality, so $0 \\ge 0$ is true."
    },
    {
     "t": "$k \\le 0$",
     "fb": "A distance is always at least $0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Think about the smallest value the left side can have. The inequality must hold even there."
    },
    {
     "f": "[[plot -7 5 -3 7 | grid | abs 1,-1,0 | pt -1,0 s (−1, 0) | ha -1 | tag 3.4,-1 s y = k]]",
     "c": "The V stays on or above every dashed line $y = k$ with $k \\le 0$."
    },
    {
     "w": "The smallest value of $|x + 1|$ is $0$, at $x = -1$",
     "r": "A distance is never negative.",
     "rules": [
      [
       "Absolute value is never negative",
       "$|A| \\ge 0$",
       "$|x + 1| \\ge 0$"
      ]
     ],
     "y": "It is a distance from $0$, and a distance cannot be less than $0$."
    },
    {
     "w": "$0 \\ge k$, so $k \\le 0$",
     "r": "If the smallest value works, all the others work too."
    },
    {
     "k": "$k = 0$ works for every $x$. For $k = 0.1$ the number $x = -1$ fails."
    }
   ],
   "marks": 1,
   "pages": [
    13,
    14
   ],
   "calc": false
  },
  {
   "id": "b-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The area of a rectangle is $A = lw$. Which of these is **not** a correct rearrangement?",
   "opts": [
    {
     "t": "$l = \\dfrac{A}{w}$",
     "fb": "Test it with $A = 12$ and $w = 3$.",
     "ok": false,
     "y": "Thought only one letter can be made the subject."
    },
    {
     "t": "$w = \\dfrac{l}{A}$",
     "fb": "With $A = 12$ and $l = 4$ this gives $\\dfrac13$, not $3$.",
     "ok": true
    },
    {
     "t": "$w = \\dfrac{A}{l}$",
     "fb": "Test it with $A = 12$ and $l = 4$.",
     "ok": false,
     "y": "Rejected a correct rearrangement."
    },
    {
     "t": "$\\dfrac{A}{lw} = 1$",
     "fb": "Both sides were divided by the same thing.",
     "ok": false,
     "y": "Did not see that dividing both sides keeps an equation true."
    }
   ],
   "sol": [
    {
     "p": "Test each one with one set of numbers that fits the formula."
    },
    {
     "w": "With $l = 4$ and $w = 3$, $A = 12$",
     "r": "Choose numbers."
    },
    {
     "w": "$\\dfrac{4}{12} = \\dfrac13 \\neq 3$",
     "r": "Substitute into the choice that fails.",
     "rules": [
      [
       "Area of a rectangle",
       "$A = lw$",
       "$l = 4$, $w = 3$"
      ]
     ],
     "y": "The unit squares fit in $w$ rows of $l$ squares each."
    },
    {
     "k": "The other three forms are all true for these numbers."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "b-s-m12",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has exactly the two solutions marked?\n\n[[nl -4 10 1 | {-2} U {8}]]",
   "opts": [
    {
     "t": "$|x - 3| = 5$",
     "fb": "Both marked numbers are $5$ from $3$.",
     "ok": true
    },
    {
     "t": "$|x + 3| = 5$",
     "fb": "Substitute $x = 8$.",
     "ok": false,
     "y": "Gave the center the wrong sign."
    },
    {
     "t": "$|x - 3| = 10$",
     "fb": "Measure from the middle to one dot.",
     "ok": false,
     "y": "Used the gap between the dots as the distance."
    },
    {
     "t": "$|x - 5| = 3$",
     "fb": "Check which number is halfway between the dots.",
     "ok": false,
     "y": "Swapped the center and the distance."
    }
   ],
   "sol": [
    {
     "p": "Find the number halfway between the dots and its distance to each."
    },
    {
     "w": "Center $3$, distance $5$",
     "r": "Average the two numbers.",
     "rules": [
      [
       "Midpoint on a number line",
       "$\\text{midpoint} = \\dfrac{p + q}{2}$",
       "$p = -2$, $q = 8$"
      ]
     ],
     "y": "The point halfway between two numbers is their average."
    },
    {
     "k": "Counting from $3$, it is $5$ steps down to $-2$ and $5$ steps up to $8$."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "How full is the tank?",
   "stem": "A water tank is $\\dfrac{5}{6}$ full. A gardener uses $\\dfrac{1}{4}$ of the water in it. Then rain adds $\\dfrac{1}{8}$ of a full tank.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "What fraction of the tank is full now?",
     "sol": [
      {
       "p": "The gardener uses a part of the water, not a part of the tank. So multiply first, then add the rain."
      },
      {
       "f": "[[geo auto 340 90 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 0.5,0 0.5,1.1 0,1.1 | part 0.5,0 1,0 1,1.1 0.5,1.1 | part 1,0 1.5,0 1.5,1.1 1,1.1 | part 1.5,0 2,0 2,1.1 1.5,1.1 | part 2,0 2.5,0 2.5,1.1 2,1.1 | part 2.5,0 3,0 3,1.1 2.5,1.1 | part 3,0 3.5,0 3.5,1.1 3,1.1 | part 3.5,0 4,0 4,1.1 3.5,1.1 | part 4,0 4.5,0 4.5,1.1 4,1.1 | part 4.5,0 5,0 5,1.1 4.5,1.1 | part 5,0 5.5,0 5.5,1.1 5,1.1 | part 5.5,0 6,0 6,1.1 5.5,1.1 | part 6,0 6.5,0 6.5,1.1 6,1.1 | part 6.5,0 7,0 7,1.1 6.5,1.1 | part 7,0 7.5,0 7.5,1.1 7,1.1 | plain 7.5,0 8,0 8,1.1 7.5,1.1 | plain 8,0 8.5,0 8.5,1.1 8,1.1 | plain 8.5,0 9,0 9,1.1 8.5,1.1 | plain 9,0 9.5,0 9.5,1.1 9,1.1 | plain 9.5,0 10,0 10,1.1 9.5,1.1 | plain 10,0 10.5,0 10.5,1.1 10,1.1 | plain 10.5,0 11,0 11,1.1 10.5,1.1 | plain 11,0 11.5,0 11.5,1.1 11,1.1 | plain 11.5,0 12,0 12,1.1 11.5,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0 | seg 7.5,-0.25 7.5,1.35 | name 6.79,1.85 after watering | seg 10,-0.25 10,1.35 | name 10.71,1.85 5/6 | seg 12,-0.25 12,1.35 | name 12,1.85 full]]",
       "c": "The gardener takes one quarter of the $\\dfrac56$."
      },
      {
       "w": "$\\dfrac{5}{6} \\times \\dfrac{3}{4}$",
       "r": "One quarter is used, so three quarters of the water is left.",
       "m": "M1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\tfrac56 \\times \\tfrac34$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "w": "$= \\dfrac{5}{8}$",
       "r": "Cancel the common factor $3$ in $\\tfrac{15}{24}$.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{5}{8} + \\dfrac{1}{8} = \\dfrac{3}{4}$",
       "r": "Add the rain and simplify $\\tfrac68$.",
       "m": "A1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$\\tfrac58 + \\tfrac18$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "Take a tank of $24$ liters: $20$, minus $5$ is $15$, plus $3$ is $18$, and $\\tfrac{18}{24} = \\tfrac34$."
      }
     ],
     "ans": "$\\dfrac{3}{4}$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "An exact perimeter",
   "stem": "A rectangle is $\\sqrt{75}$ cm long and $\\sqrt{12}$ cm wide.\n\n[[geo auto 220 120 | poly 0,0 8.66,0 8.66,3.464 0,3.464 | side 8.66,0 0,0 √75 cm | side 8.66,3.464 8.66,0 √12 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the exact perimeter in simplest form.",
     "sol": [
      {
       "p": "The two roots look different, but both hide a multiple of the same root. Simplify before you add."
      },
      {
       "w": "$\\sqrt{75} = 5\\sqrt{3}$ and $\\sqrt{12} = 2\\sqrt{3}$",
       "r": "Split off the square factors $25$ and $4$.",
       "m": "M1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$75 = 25 \\times 3$ and $12 = 4 \\times 3$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "f": "[[geo auto 230 120 | poly 0,0 8.66,0 8.66,3.464 0,3.464 | side 8.66,0 0,0 5√3 | side 8.66,3.464 8.66,0 2√3 | side 0,3.464 8.66,3.464 5√3 | side 0,0 0,3.464 2√3]]",
       "c": "Now all the sides are multiples of $\\sqrt3$."
      },
      {
       "w": "$5\\sqrt{3} + 2\\sqrt{3} = 7\\sqrt{3}$",
       "r": "Add the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "both have $\\sqrt3$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "w": "$2 \\times 7\\sqrt{3} = 14\\sqrt{3}$ cm",
       "r": "Double the sum of the length and the width.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 5\\sqrt3$, $w = 2\\sqrt3$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "k": "By decimals the sides are about $8.66$ and $3.46$, so the perimeter is about $24.2$, and $14 \\times 1.732 = 24.2$."
      }
     ],
     "ans": "$14\\sqrt{3}$ cm"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Very small things",
   "stem": "A virus is $1.2 \\times 10^{-7}$ m wide.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many of these viruses, side by side, make a line $3 \\times 10^{-2}$ m long? Give your answer in scientific notation.",
     "sol": [
      {
       "p": "Ask how many small lengths fit into the long one. That is a division."
      },
      {
       "w": "$\\dfrac{3 \\times 10^{-2}}{1.2 \\times 10^{-7}} = 2.5 \\times 10^{-2 - (-7)}$",
       "r": "Divide the numbers, and subtract the exponents.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$m = -2$, $n = -7$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$= 2.5 \\times 10^{5}$",
       "r": "$-2 + 7 = 5$",
       "m": "A1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$a = 2.5$, $n = 5$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "$2.5 \\times 10^5$ viruses of width $1.2 \\times 10^{-7}$ m make a line of $3 \\times 10^{-2}$ m."
      }
     ],
     "ans": "$2.5 \\times 10^{5}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "A grain of sand is $0.0070482$ m wide. Round this to 3 significant figures.",
     "sol": [
      {
       "p": "Start counting at the first digit that is not zero."
      },
      {
       "w": "$0.00705$ m",
       "r": "The digits are $7, 0, 4$, and the next digit, $8$, rounds the $4$ up.",
       "m": "A1",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         "the first one is the $7$"
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "k": "$7.0482 \\times 10^{-3}$ rounds to $7.05 \\times 10^{-3}$, which is the same number."
      }
     ],
     "ans": "$0.00705$ m"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Equal perimeters",
   "stem": "The rectangle and the square have the same perimeter. All lengths are in centimeters.\n\n[[geo auto 330 130 | poly 0,0 17,0 17,7 0,7 | poly 22,0 34,0 34,12 22,12 | side 17,0 0,0 2x + 3 | side 0,7 0,0 x | side 34,0 22,0 x + 5]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Write each perimeter with brackets. Setting them equal gives an equation with $x$ on both sides."
      },
      {
       "w": "$2(x + 2x + 3) = 4(x + 5)$",
       "r": "A rectangle has two pairs of sides, and a square has four equal sides.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 2x + 3$, $w = x$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$6x + 6 = 4x + 20$",
       "r": "Combine the like terms and expand.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $3x + 3$, and $4$ multiplies $x + 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2x = 14$, so $x = 7$",
       "r": "Subtract $4x$ and $6$, then divide by $2$.",
       "m": "A1"
      },
      {
       "k": "The rectangle is $17$ by $7$ with perimeter $48$. The square has side $12$ and perimeter $48$."
      }
     ],
     "ans": "$x = 7$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "There and back",
   "stem": "A hiker walks from a village to a lake at $4$ km/h and comes back on the same path at $6$ km/h. The whole walk takes $2\\tfrac12$ hours.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the distance from the village to the lake.",
     "sol": [
      {
       "p": "Time is distance divided by speed. The two times add to the total, so the distance appears in two fractions."
      },
      {
       "f": "[[geo auto 320 110 | dot 0,0 | dot 10,0 | seg 0,0 10,0 | tag 0,0 w village | tag 10,0 e lake | arr 0.5,1.15 9.5,1.15 | name 5,1.75 4 km/h | arr 9.5,-0.9 0.5,-0.9 | name 5,-1.6 6 km/h | name 5,0.45 x km]]",
       "c": "Let $x$ be the distance. It is the same both ways."
      },
      {
       "w": "$\\dfrac{x}{4} + \\dfrac{x}{6} = \\dfrac{5}{2}$",
       "r": "Let $x$ be the distance in km. Add the time there and the time back.",
       "m": "M1",
       "rules": [
        [
         "Speed",
         "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
         "time is distance divided by speed"
        ]
       ],
       "y": "Speed is the distance covered in one unit of time."
      },
      {
       "w": "$3x + 2x = 30$",
       "r": "Multiply every term by $12$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$4$, $6$ and $2$ all divide $12$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$5x = 30$",
       "r": "Combine the like terms.",
       "m": "A1"
      },
      {
       "w": "$x = 6$ km",
       "r": "Divide by $5$.",
       "m": "A1"
      },
      {
       "k": "The way there takes $1.5$ hours and the way back $1$ hour, which is $2.5$ hours in all."
      }
     ],
     "ans": "$6$ km"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "b-s-f6",
   "type": "frq",
   "level": "Basic",
   "title": "A falling temperature",
   "stem": "At midnight the temperature is $0$ °C. After $t$ hours it is $-4t$ °C.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For which values of $t$ is the temperature below $-18$ °C?",
     "sol": [
      {
       "p": "Write \"below\" as an inequality. Then only one step is needed, but look at the sign of the number you divide by."
      },
      {
       "f": "[[plot 0 8 -30 5 | fn -4*x ; 0 7.4 | guide 4.5,0 4.5,-18 | guide 0,-18 4.5,-18 | pt 4.5,-18 ne (?, −18) | xl time t (h) | yl °C]]",
       "c": ""
      },
      {
       "w": "$-4t < -18$",
       "r": "Below means less than.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "below means $<$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$t > 4.5$",
       "r": "Divide both sides by $-4$ and flip the sign.",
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
       "k": "After $5$ hours it is $-20$ °C, which is below $-18$ °C. After $4$ hours it is only $-16$ °C."
      }
     ],
     "ans": "$t > 4.5$"
    }
   ],
   "marks": 2,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Where did x go?",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $2(3x - 1) > 6x - 5$. Explain your answer.",
     "sol": [
      {
       "p": "Expand and collect as usual. If the variable disappears, look at the statement that is left."
      },
      {
       "w": "$6x - 2 > 6x - 5$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $3x$ and $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-2 > -5$",
       "r": "Subtract $6x$ from both sides.",
       "m": "A1"
      },
      {
       "w": "This is always true, so every real number is a solution",
       "r": "No value of $x$ can change it.",
       "m": "R1",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement left is $-2 > -5$"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "f": "[[plot -3 4 -14 14 | grid | fn 6*x-2 | fd 6*x-5 | tag 1.4,6 w 6x − 2 | tag 1.8,5.8 e 6x − 5]]",
       "c": "The solid line is above the dashed line everywhere."
      },
      {
       "k": "Try $x = 0$: $-2 > -5$. Try $x = 100$: $598 > 595$. The left side is always $3$ more."
      }
     ],
     "ans": "All real numbers"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "b-s-f8",
   "type": "frq",
   "level": "Basic",
   "title": "From words to symbols",
   "stem": "A set has all the numbers that are greater than $-2$ and at most $5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the set as an interval, and draw it on a number line.",
     "sol": [
      {
       "p": "Decide for each end whether the number itself belongs to the set."
      },
      {
       "w": "$(-2, 5]$",
       "r": "Greater than leaves out $-2$. At most includes $5$.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$-2 < x \\le 5$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "[[nl -4 7 | (-2,5]]]",
       "r": "Draw an open circle at $-2$ and a closed circle at $5$, and shade between them.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "open at $-2$, closed at $5$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "Test the ends: $5$ is at most $5$, but $-2$ is not greater than $-2$."
      }
     ],
     "ans": "$(-2, 5]$"
    }
   ],
   "marks": 2,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "One or the other",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $3x + 4 < -8$ or $2 - x \\le -3$. Give your answer as an interval and on a number line.",
     "sol": [
      {
       "p": "OR gives two separate problems. Solve each one, then keep every number that works in at least one."
      },
      {
       "w": "$3x < -12$, so $x < -4$",
       "r": "Subtract $4$ and divide by $3$.",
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
       "w": "$-x \\le -5$, so $x \\ge 5$",
       "r": "Subtract $2$, then multiply by $-1$ and flip the sign.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "multiplying by $-1$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$(-\\infty, -4) \\cup [5, \\infty)$",
       "r": "Join the two parts.",
       "m": "A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR takes both parts"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "[[nl -8 9 | (-oo,-4) U [5,oo)]]",
       "r": "Draw an open circle at $-4$, a closed circle at $5$, and shade outward.",
       "m": "A1"
      },
      {
       "k": "$x = 0$ fails both: $4 < -8$ and $2 \\le -3$ are false. $x = 5$ gives $-3 \\le -3$, which is true."
      }
     ],
     "ans": "$(-\\infty, -4) \\cup [5, \\infty)$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Both at once",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $5 - x > 1$ and $3x \\ge 12$. Explain your answer.",
     "sol": [
      {
       "p": "AND needs numbers that pass both tests. Solve each part and look for an overlap."
      },
      {
       "w": "$x < 4$",
       "r": "Subtract $5$, then multiply by $-1$ and flip the sign.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "multiplying by $-1$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$x \\ge 4$",
       "r": "Divide by $3$. The sign stays, because $3$ is positive.",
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
       "f": "[[geo auto 330 110 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.7 0 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.7 1 | seg 3,-0.15 3,0.15 | name 3,-0.7 2 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.7 3 | seg 6,-0.15 6,0.15 | name 6,-0.7 4 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.7 5 | seg 9,-0.15 9,0.15 | name 9,-0.7 6 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.7 7 | seg 12,-0.15 12,0.15 | name 12,-0.7 8 | dot 6,1.6 | arr 6,1.6 11.6,1.6 | tag 11.6,1.6 e x ≥ 4 | arr 5.8,0.8 0.4,0.8 | circ 6,0.8 0.15 | tag 0.4,0.8 w x < 4]]",
       "c": "The two rays share no point. The number $4$ is only in the upper one."
      },
      {
       "w": "There is no solution",
       "r": "No number is less than $4$ and also at least $4$.",
       "m": "R1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND takes only the overlap"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "The only number to worry about is $4$: $5 - 4 = 1$, and $1 > 1$ is false."
      }
     ],
     "ans": "No solution"
    }
   ],
   "marks": 3,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Find the center",
   "stem": "$x = 3$ is a solution of $2|x - a| = 14$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the two possible values of $a$.",
     "sol": [
      {
       "p": "The variable is known here, and the center is not. The number $3$ can be on either side of the center."
      },
      {
       "w": "$2|3 - a| = 14$, so $|3 - a| = 7$",
       "r": "Put in $x = 3$ and divide by $2$.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "the distance between $3$ and $a$ is $7$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$3 - a = 7$ or $3 - a = -7$",
       "r": "Split into two cases.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$d = 7$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$a = -4$ or $a = 10$",
       "r": "Solve each case.",
       "m": "A1A1"
      },
      {
       "f": "[[nl -6 12 2 | [-4,-4] U [3,3] U [10,10]]]",
       "c": "Both values are $7$ units from $3$."
      },
      {
       "k": "The two values of $a$ are $14$ apart, and $3$ is exactly in the middle of them."
      }
     ],
     "ans": "$a = -4$ or $a = 10$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "b-s-f12",
   "type": "frq",
   "level": "Advanced",
   "title": "Which answers survive?",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $|2x + 1| = 4 - x$. Check each answer.",
     "sol": [
      {
       "p": "The right side contains $x$, so it could be negative. Solve both cases, then test both answers."
      },
      {
       "w": "$2x + 1 = 4 - x$ or $2x + 1 = -(4 - x)$",
       "r": "Split into two cases.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$d = 4 - x$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$3x = 3$, so $x = 1$",
       "r": "Solve the first case: add $x$ and subtract $1$.",
       "m": "A1"
      },
      {
       "w": "$2x + 1 = -4 + x$, so $x = -5$",
       "r": "Solve the second case: subtract $x$ and $1$.",
       "m": "A1"
      },
      {
       "w": "At $x = 1$ the right side is $3$, and at $x = -5$ it is $9$. Both answers are solutions",
       "r": "Neither value of the right side is negative.",
       "m": "R1",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$4 - x \\ge 0$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "f": "[[plot -7 4 -1 12 | fn abs(2x+1) | fn 4-x | pt 1,3 ne (1, 3) | pt -5,9 ne (−5, 9)]]",
       "c": ""
      },
      {
       "k": "For $x = 1$ the left side is $|3|$, and for $x = -5$ it is $|-9|$. These match $3$ and $9$ on the right."
      }
     ],
     "ans": "$x = 1$ or $x = -5$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Work back to the numbers",
   "stem": "The solution of $2|x - a| - 3 \\ge b$ is $(-\\infty, -5] \\cup [9, \\infty)$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "The two ends are the same distance from $a$. That distance then has to pass through the $2$ and the $-3$ to give $b$."
      },
      {
       "w": "$a = \\dfrac{-5 + 9}{2} = 2$",
       "r": "Find the middle of the two ends.",
       "m": "M1A1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "ends $-5$ and $9$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "The solution is $|x - 2| \\ge 7$",
       "r": "The distance from $2$ to $9$ is $7$, and the solution lies outside the ends.",
       "m": "M1",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "the distance is $7$ or more"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "w": "$b = 2 \\times 7 - 3 = 11$",
       "r": "At an end the two sides are equal, so put in the distance $7$.",
       "m": "A1"
      },
      {
       "f": "[[nl -9 13 2 | (-oo,-5] U [9,oo)]]",
       "c": ""
      },
      {
       "k": "$x = 10$ gives $2 \\times 8 - 3 = 13 \\ge 11$, true. $x = 0$ gives $2 \\times 2 - 3 = 1 \\ge 11$, false."
      }
     ],
     "ans": "$a = 2$, $b = 11$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Almost everything",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $|5 - x| + 3 > 3$. Explain your answer.",
     "sol": [
      {
       "p": "Get the absolute value alone. Then think about distances instead of splitting into cases."
      },
      {
       "w": "$|5 - x| > 0$",
       "r": "Subtract $3$ from both sides.",
       "m": "M1"
      },
      {
       "w": "A distance is $0$ or more, so only $|5 - x| = 0$ must be left out",
       "r": "Look for the value that fails.",
       "m": "R1",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$|5 - x| \\ge 0$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "All real numbers except $x = 5$",
       "r": "The distance is $0$ only at $5$.",
       "m": "A1"
      },
      {
       "f": "[[nl 0 10 | (-oo,5) U (5,oo)]]",
       "c": ""
      },
      {
       "k": "$x = 5$ gives $3 > 3$, which is false. $x = 5.1$ gives $3.1 > 3$, which is true."
      }
     ],
     "ans": "All real numbers except $5$"
    }
   ],
   "marks": 3,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "b-s-f19",
   "type": "frq",
   "level": "On-level",
   "title": "A taxi fare",
   "stem": "The fare $C$, in baht, for a taxi ride of $d$ km is $C = 35 + 8d$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Make $d$ the subject.",
     "sol": [
      {
       "p": "Undo the adding first and the multiplying second."
      },
      {
       "w": "$C - 35 = 8d$",
       "r": "Subtract $35$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $35$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$d = \\dfrac{C - 35}{8}$",
       "r": "Divide by $8$.",
       "m": "A1"
      },
      {
       "k": "A $2$ km ride costs $51$, and $\\dfrac{51 - 35}{8} = 2$."
      }
     ],
     "ans": "$d = \\dfrac{C - 35}{8}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How far can a passenger travel for $131$ baht?",
     "sol": [
      {
       "p": "Put the fare into the rearranged formula."
      },
      {
       "w": "$d = \\dfrac{131 - 35}{8} = 12$ km",
       "r": "Substitute $C = 131$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$C = 131$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "k": "The fare for $12$ km is $35 + 96 = 131$."
      }
     ],
     "ans": "$12$ km"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A second company charges $C = f + rd$. Make $r$ the subject.",
     "sol": [
      {
       "p": "The rate multiplies the distance and has the fixed charge added to it."
      },
      {
       "w": "$C - f = rd$",
       "r": "Subtract $f$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$r = \\dfrac{C - f}{d}$",
       "r": "Divide by $d$.",
       "m": "A1"
      },
      {
       "k": "With $f = 35$, $d = 12$, $C = 131$ this gives the rate $8$."
      }
     ],
     "ans": "$r = \\dfrac{C - f}{d}$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "b-s-f20",
   "type": "frq",
   "level": "On-level",
   "title": "A baby bath",
   "stem": "A baby bath is comfortable if the water temperature $T$, in °C, is from $36$ to $39$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an absolute value inequality for the comfortable temperatures.",
     "sol": [
      {
       "p": "A comfortable band is all the temperatures close enough to its middle."
      },
      {
       "w": "Center $37.5$, distance $1.5$",
       "r": "Find the middle and half the width.",
       "m": "M1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = 36$, $q = 39$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "$|T - 37.5| \\le 1.5$",
       "r": "Both ends are comfortable.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 37.5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "$T = 36$ gives $1.5$, which is allowed."
      }
     ],
     "ans": "$|T - 37.5| \\le 1.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write an absolute value inequality for the temperatures that are **not** comfortable, and show them on a number line.",
     "sol": [
      {
       "p": "The rest of the number line lies farther from the same center."
      },
      {
       "w": "$|T - 37.5| > 1.5$",
       "r": "Reverse the inequality.",
       "m": "M1"
      },
      {
       "w": "[[nl 34 41 1 | (-oo,36) U (39,oo)]]",
       "r": "Open dots, since $36$ and $39$ are comfortable.",
       "m": "A1",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "$A = T - 37.5$, $k = 1.5$"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "k": "Water at $35$ °C is too cool, and it is $2.5$ degrees from $37.5$."
      }
     ],
     "ans": "$|T - 37.5| > 1.5$"
    }
   ],
   "marks": 4,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A test average",
   "stem": "A student has the scores $72$ and $81$ on the first two tests. The score on the third test is $s$, and the highest possible score is $100$. The grade depends on the mean of the three scores.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the mean, and find it when $s = 90$.",
     "sol": [
      {
       "p": "A mean is a total divided by how many numbers there are. Add the known scores first."
      },
      {
       "w": "$\\dfrac{72 + 81 + s}{3} = \\dfrac{153 + s}{3}$",
       "r": "Add the three scores and divide by $3$.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "three scores"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$\\dfrac{153 + 90}{3} = 81$",
       "r": "Put in $s = 90$.",
       "m": "A1"
      },
      {
       "k": "The differences from $81$ are $-9$, $0$ and $9$, which add to $0$."
      }
     ],
     "ans": "$\\dfrac{153 + s}{3}$; the mean is $81$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What score on the third test gives a mean of exactly $80$?",
     "sol": [
      {
       "p": "Set the mean equal to $80$ and undo the division first."
      },
      {
       "w": "$153 + s = 240$",
       "r": "Multiply both sides of $\\tfrac{153 + s}{3} = 80$ by $3$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "$k = 3$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$s = 87$",
       "r": "Subtract $153$.",
       "m": "A1"
      },
      {
       "k": "The mean of $72$, $81$ and $87$ is a third of $240$, which is $80$."
      }
     ],
     "ans": "$87$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A grade of B needs a mean of at least $76$ and less than $84$. Write and solve a compound inequality for $s$.",
     "sol": [
      {
       "p": "The mean is trapped between two numbers. Do the same step to all three parts."
      },
      {
       "w": "$76 \\le \\dfrac{153 + s}{3} < 84$",
       "r": "At least includes $76$. Less than leaves out $84$.",
       "m": "M1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND, written in one line"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "$228 \\le 153 + s < 252$",
       "r": "Multiply all three parts by $3$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$3$, so the signs stay"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$75 \\le s < 99$",
       "r": "Subtract $153$ from all three parts.",
       "m": "A1"
      },
      {
       "k": "$s = 75$ gives the mean $76$, and $s = 99$ gives $84$, which is just too high for a B."
      }
     ],
     "ans": "$75 \\le s < 99$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A grade of A needs a mean of at least $85$. Can this student still get an A?",
     "sol": [
      {
       "p": "Try the best possible third score and see what happens to the mean."
      },
      {
       "w": "$\\dfrac{153 + 100}{3} = 84.3$",
       "r": "Use the highest score, $100$.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "total $253$, three scores"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$84.3 < 85$, so an A is not possible",
       "r": "Even the best score is not enough.",
       "m": "R1"
      },
      {
       "k": "A mean of $85$ needs the total $255$, so $s = 102$, which is more than $100$."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 9,
   "pages": [
    5,
    7,
    9
   ],
   "calc": false
  },
  {
   "id": "b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Cutting metal rods",
   "stem": "A machine cuts metal rods. A rod is accepted when its length $L$, in centimeters, is in the interval $[14.7, 15.3]$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length in the middle of this interval, and the greatest allowed error.",
     "sol": [
      {
       "p": "The middle is the target of the machine. The error is the distance from the target to an end."
      },
      {
       "w": "$\\dfrac{14.7 + 15.3}{2} = 15$ cm",
       "r": "Find the middle of the two ends.",
       "m": "A1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "ends $14.7$ and $15.3$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "$15.3 - 15 = 0.3$ cm",
       "r": "Subtract the middle from the upper end.",
       "m": "A1"
      },
      {
       "k": "The other end gives the same distance: $15 - 14.7 = 0.3$."
      }
     ],
     "ans": "$15$ cm and $0.3$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the accepted lengths as an absolute value inequality.",
     "sol": [
      {
       "p": "Say it in words first: the distance from $15$ is no more than $0.3$."
      },
      {
       "w": "$|L - 15|$ is the distance from $15$",
       "r": "The middle of $14.7$ and $15.3$ is $15$.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$a = 15$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$|L - 15| \\le 0.3$",
       "r": "No more than includes the ends.",
       "m": "A1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$0.3$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "k": "$L = 14.7$ gives $|-0.3| = 0.3$, so the end is accepted, as the square bracket says."
      }
     ],
     "ans": "$|L - 15| \\le 0.3$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write the lengths that are **rejected**, using interval notation, and draw them on a number line.",
     "sol": [
      {
       "p": "Rejected means everything outside. The ends are accepted, so they do not belong here."
      },
      {
       "w": "$(-\\infty, 14.7) \\cup (15.3, \\infty)$",
       "r": "Use round brackets, because $14.7$ and $15.3$ are accepted.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "open ends at $14.7$ and $15.3$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "[[nl 14 16 0.5 | (-oo,14.7) U (15.3,oo)]]",
       "r": "Draw open circles and shade outward.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "open at both ends"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "$14.6$ cm is rejected: its error is $0.4$ cm. In real life a length is also greater than $0$."
      }
     ],
     "ans": "$(-\\infty, 14.7) \\cup (15.3, \\infty)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Two accepted rods are joined end to end. Write the possible total lengths, $T$, as a compound inequality.",
     "sol": [
      {
       "p": "The shortest total comes from the two shortest rods, and the longest total from the two longest."
      },
      {
       "w": "$2 \\times 14.7 = 29.4$ and $2 \\times 15.3 = 30.6$",
       "r": "Double both ends.",
       "m": "M1"
      },
      {
       "w": "$29.4 \\le T \\le 30.6$",
       "r": "Both ends are possible, so include them.",
       "m": "A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND, written in one line"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "The target is now $30$, and the error can be $0.6$, twice as large as for one rod."
      }
     ],
     "ans": "$29.4 \\le T \\le 30.6$"
    }
   ],
   "marks": 8,
   "pages": [
    8,
    9,
    11,
    13
   ],
   "calc": false
  },
  {
   "id": "b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "One constant, three questions",
   "stem": "The equation $|x - 5| = 2x + k$ contains a constant, $k$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve the equation when $k = -4$, and check your answers.",
     "sol": [
      {
       "p": "The right side has $x$ in it, so false answers are possible. Solve both cases and test."
      },
      {
       "w": "$x - 5 = 2x - 4$ or $x - 5 = -(2x - 4)$",
       "r": "Split into two cases.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$d = 2x - 4$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = -1$ or $x = 3$",
       "r": "First case: $-1 = x$. Second case: $3x = 9$.",
       "m": "A1"
      },
      {
       "w": "At $x = -1$ the right side is $-6$, so reject it",
       "r": "A distance cannot be negative.",
       "m": "R1",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$2x - 4 \\ge 0$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "$x = 3$",
       "r": "Here both sides are $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 8 -7 9 | fn abs(x-5) | fn 2x-4 | pt 3,2 w (3, 2)]]",
       "c": ""
      },
      {
       "k": "The number $3$ is $2$ units from $5$, and the right side is $6 - 4$, also $2$."
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value of $k$ for which $x = 1$ is a solution.",
     "sol": [
      {
       "p": "The value of $x$ is known, so put it in. What is left is an equation for $k$."
      },
      {
       "w": "$|1 - 5| = 2(1) + k$",
       "r": "Put in $x = 1$.",
       "m": "M1"
      },
      {
       "w": "$4 = 2 + k$, so $k = 2$",
       "r": "The distance from $1$ to $5$ is $4$. Subtract $2$.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "between $1$ and $5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "With $k = 2$ the right side at $x = 1$ is $4$, the same as the left side."
      }
     ],
     "ans": "$k = 2$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Show that when $k = -10$ the two cases give the same answer, and state the solution.",
     "sol": [
      {
       "p": "Solve the two cases one at a time and compare. Then make sure the answer passes the test."
      },
      {
       "w": "$x - 5 = 2x - 10$ gives $x = 5$",
       "r": "First case: subtract $x$ and add $10$.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$d = 2x - 10$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x - 5 = -2x + 10$ gives $3x = 15$, so $x = 5$",
       "r": "Second case: add $2x$ and $5$, then divide by $3$.",
       "m": "M1"
      },
      {
       "w": "The only solution is $x = 5$",
       "r": "Both sides are $0$ there, so the answer is not false.",
       "m": "A1"
      },
      {
       "k": "$|5 - 5| = 0$ and $2(5) - 10 = 0$. The line $y = 2x - 10$ goes through the corner of the graph of $y = |x - 5|$."
      }
     ],
     "ans": "$x = 5$ in both cases, so it is the only solution"
    }
   ],
   "marks": 9,
   "pages": [
    4,
    11,
    12
   ],
   "calc": false
  },
  {
   "id": "b-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "A flower bed",
   "stem": "A flower bed is a rectangle that is twice as long as it is wide. Its width is $w$ meters. Its area must be at least $36$ m² and at most $150$ m².\n\n[[geo auto 220 130 | poly 0,0 10,0 10,5 0,5 | side 10,0 0,0 2w | side 10,5 10,0 w]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write this as a compound inequality in terms of $w$.",
     "sol": [
      {
       "p": "Write the area in terms of the width, then put it between the two limits."
      },
      {
       "w": "$36 \\le 2w^2 \\le 150$",
       "r": "The area is $2w \\times w$. Both limits are included.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "length $2w$, width $w$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "A width of $6$ m gives the area $72$ m², which is between the limits."
      }
     ],
     "ans": "$36 \\le 2w^2 \\le 150$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the possible widths as an interval, using simplified roots.",
     "sol": [
      {
       "p": "Get $w^2$ alone first. A width is positive, so taking roots keeps the order."
      },
      {
       "w": "$18 \\le w^2 \\le 75$",
       "r": "Start from $36 \\le 2w^2 \\le 150$ and divide all three parts by $2$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $2$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$\\sqrt{18} \\le w \\le \\sqrt{75}$",
       "r": "Take the square root of each part.",
       "m": "M1",
       "rules": [
        [
         "Roots keep order",
         "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
         "$w > 0$"
        ]
       ],
       "y": "A square with more area has a longer side."
      },
      {
       "w": "$\\left[3\\sqrt{2}, \\; 5\\sqrt{3}\\right]$",
       "r": "Split off the square factors: $18 = 9 \\times 2$ and $75 = 25 \\times 3$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt9 = 3$ and $\\sqrt{25} = 5$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "Square the ends and double them: $2 \\times 18$ is $36$, and $2 \\times 75$ is $150$, the two limits."
      }
     ],
     "ans": "$\\left[3\\sqrt{2}, \\; 5\\sqrt{3}\\right]$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the exact difference in **perimeter** between the largest and the smallest flower bed.",
     "sol": [
      {
       "p": "Write the perimeter in terms of $w$ first. Then use the largest and the smallest width."
      },
      {
       "w": "The perimeter is $2(2w + w) = 6w$",
       "r": "Add the length and the width, then double.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 2w$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$6 \\times 5\\sqrt{3} - 6 \\times 3\\sqrt{2} = 30\\sqrt{3} - 18\\sqrt{2}$ m",
       "r": "Use $w = \\sqrt{75} = 5\\sqrt3$ and $w = \\sqrt{18} = 3\\sqrt2$. The roots are different, so they do not combine.",
       "m": "A1",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$\\sqrt3$ and $\\sqrt2$ are not alike"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "It is about $52.0 - 25.5 = 26.5$ m, which is positive, as it should be."
      }
     ],
     "ans": "$30\\sqrt{3} - 18\\sqrt{2}$ m"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Which whole-number widths are allowed? Show how you know without a calculator.",
     "sol": [
      {
       "p": "There is no need to work out the roots. Test the squares of whole numbers."
      },
      {
       "w": "$18 \\le w^2 \\le 75$",
       "r": "The area condition divided by $2$.",
       "m": "M1"
      },
      {
       "w": "$16$ is too small, $25, 36, 49, 64$ fit, and $81$ is too large, so $w = 5, 6, 7, 8$",
       "r": "Compare the perfect squares with $18$ and $75$.",
       "m": "A1",
       "rules": [
        [
         "Roots keep order",
         "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
         "$16 < 18$ and $75 < 81$"
        ]
       ],
       "y": "A square with more area has a longer side."
      },
      {
       "k": "The areas are $50$, $72$, $98$ and $128$ m², and all of them are between $36$ and $150$."
      }
     ],
     "ans": "$5$, $6$, $7$ and $8$ meters"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    8,
    9
   ],
   "calc": false
  }
 ]
};
