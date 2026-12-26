window.UNITS=window.UNITS||{};
window.UNITS.d2={
 "id": "d2",
 "no": 2,
 "title": "Fractions and Decimals",
 "pages": [
  {
   "n": 1,
   "title": "Adding and subtracting fractions",
   "skills": "Fractions and mixed numbers",
   "topic": "Fractions and decimals",
   "uses": [],
   "goal": "Only pieces of the same size can be added or taken away.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d2-p1-m1",
     "type": "mcq",
     "kind": "Unlike denominators",
     "stem": "What is $\\dfrac34 + \\dfrac16$?",
     "opts": [
      {
       "t": "$\\dfrac{4}{6}$",
       "fb": "Quarters and sixths are different sizes.",
       "ok": false,
       "y": "Added the tops over one bottom."
      },
      {
       "t": "$\\dfrac{11}{12}$",
       "fb": "$\\dfrac{9}{12} + \\dfrac{2}{12} = \\dfrac{11}{12}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{4}{10}$",
       "fb": "Denominators are not added.",
       "ok": false,
       "y": "Added tops and bottoms."
      },
      {
       "t": "$\\dfrac{4}{12}$",
       "fb": "Change the numerators when the denominator changes.",
       "ok": false,
       "y": "Kept the old numerators."
      }
     ],
     "sol": [
      {
       "p": "Write both fractions in twelfths."
      },
      {
       "f": "[[geo auto | poly 0,-0 3,-0 3,1.4 0,1.4 | poly 3,-0 6,-0 6,1.4 3,1.4 | poly 6,-0 9,-0 9,1.4 6,1.4 | plain 9,-0 12,-0 12,1.4 9,1.4 | name 13.6,0.7 3/4 | poly 0,-2.2 2,-2.2 2,-0.8 0,-0.8 | plain 2,-2.2 4,-2.2 4,-0.8 2,-0.8 | plain 4,-2.2 6,-2.2 6,-0.8 4,-0.8 | plain 6,-2.2 8,-2.2 8,-0.8 6,-0.8 | plain 8,-2.2 10,-2.2 10,-0.8 8,-0.8 | plain 10,-2.2 12,-2.2 12,-0.8 10,-0.8 | name 13.6,-1.5 1/6 | poly 0,-4.4 1,-4.4 1,-3 0,-3 | poly 1,-4.4 2,-4.4 2,-3 1,-3 | poly 2,-4.4 3,-4.4 3,-3 2,-3 | poly 3,-4.4 4,-4.4 4,-3 3,-3 | poly 4,-4.4 5,-4.4 5,-3 4,-3 | poly 5,-4.4 6,-4.4 6,-3 5,-3 | poly 6,-4.4 7,-4.4 7,-3 6,-3 | poly 7,-4.4 8,-4.4 8,-3 7,-3 | poly 8,-4.4 9,-4.4 9,-3 8,-3 | poly 9,-4.4 10,-4.4 10,-3 9,-3 | poly 10,-4.4 11,-4.4 11,-3 10,-3 | plain 11,-4.4 12,-4.4 12,-3 11,-3 | name 13.6,-3.7 11/12]]",
       "c": "The same bar cut into twelfths shows three quarters as $9$ pieces and one sixth as $2$ pieces."
      },
      {
       "w": "$\\dfrac{9}{12} + \\dfrac{2}{12} = \\dfrac{11}{12}$",
       "r": "Both pieces are now twelfths.",
       "rules": [
        [
         "Common denominator",
         "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
         "the least common multiple of $4$ and $6$ is $12$"
        ]
       ],
       "y": "Only pieces of the same size can be counted together."
      },
      {
       "k": "The total is just under $1$, as three quarters and a little more should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p1-m2",
     "type": "mcq",
     "kind": "Subtracting mixed numbers",
     "stem": "What is $5\\dfrac13 - 2\\dfrac34$?",
     "opts": [
      {
       "t": "$3\\dfrac{7}{12}$",
       "fb": "A whole was borrowed.",
       "ok": false,
       "y": "Forgot to reduce the whole number."
      },
      {
       "t": "$3\\dfrac{5}{12}$",
       "fb": "The bigger fraction part is being taken away.",
       "ok": false,
       "y": "Subtracted the smaller part from the larger."
      },
      {
       "t": "$7\\dfrac{13}{12}$",
       "fb": "The sign is a minus.",
       "ok": false,
       "y": "Added instead."
      },
      {
       "t": "$2\\dfrac{7}{12}$",
       "fb": "$\\dfrac{64}{12} - \\dfrac{33}{12} = \\dfrac{31}{12}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Change both to improper fractions, then use twelfths."
      },
      {
       "w": "$\\dfrac{16}{3} - \\dfrac{11}{4} = \\dfrac{64}{12} - \\dfrac{33}{12}$",
       "r": "Rewrite each with denominator $12$."
      },
      {
       "w": "$\\dfrac{31}{12} = 2\\dfrac{7}{12}$",
       "r": "Take the tops and turn back into a mixed number.",
       "rules": [
        [
         "Mixed number",
         "$a\\dfrac{b}{c} = \\dfrac{ac + b}{c}$",
         "$5\\dfrac13 = \\dfrac{16}{3}$ and $2\\dfrac34 = \\dfrac{11}{4}$"
        ]
       ],
       "y": "Each whole is $c$ parts of size $\\dfrac1c$, so $a$ wholes are $ac$ parts."
      },
      {
       "k": "Putting $2\\dfrac34$ back onto the result gives $5\\dfrac13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p1-m3",
     "type": "mcq",
     "kind": "Estimate",
     "stem": "Which is the best estimate of $4\\dfrac78 + 2\\dfrac{1}{10}$?",
     "opts": [
      {
       "t": "$7$",
       "fb": "About $5 + 2$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "$2\\dfrac1{10}$ is nearly $2$.",
       "ok": false,
       "y": "Rounded both up."
      },
      {
       "t": "$6\\dfrac{8}{18}$",
       "fb": "That is not an estimate.",
       "ok": false,
       "y": "Added tops and bottoms."
      },
      {
       "t": "$6$",
       "fb": "$4\\dfrac78$ is nearly $5$.",
       "ok": false,
       "y": "Ignored the fraction parts."
      }
     ],
     "sol": [
      {
       "p": "Round each number to the nearest whole."
      },
      {
       "w": "$5 + 2 = 7$",
       "r": "Seven eighths is nearly one and one tenth is nearly zero.",
       "rules": [
        [
         "Mixed number",
         "$a\\dfrac{b}{c} = \\dfrac{ac + b}{c}$",
         "$4\\dfrac78$ is close to $5$"
        ]
       ],
       "y": "Each whole is $c$ parts of size $\\dfrac1c$, so $a$ wholes are $ac$ parts."
      },
      {
       "k": "The exact sum is $6\\dfrac{39}{40}$, a hair below this estimate."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sum and difference",
     "stem": "Work out each answer.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac58 + \\dfrac14$",
       "sol": [
        {
         "p": "Change quarters into eighths."
        },
        {
         "w": "$\\dfrac58 + \\dfrac28$",
         "r": "Write both in eighths.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac78$",
         "r": "Add the tops.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac14 = \\dfrac28$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "Seven eighths leaves one eighth short of a whole."
        }
       ],
       "ans": "$\\dfrac78$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{9}{10} - \\dfrac25$",
       "sol": [
        {
         "p": "Use tenths."
        },
        {
         "w": "$\\dfrac{9}{10} - \\dfrac{4}{10}$",
         "r": "Write both in tenths.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12$",
         "r": "Subtract and simplify five tenths.",
         "m": "A1",
         "rules": [
          [
           "Common denominator",
           "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
           "tenths"
          ]
         ],
         "y": "Only pieces of the same size can be counted together."
        },
        {
         "k": "Half added to two fifths returns nine tenths."
        }
       ],
       "ans": "$\\dfrac12$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Baking",
     "stem": "A cook has $2\\dfrac12$ cups of flour and uses $1\\dfrac23$ cups for bread.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How much flour is left?",
       "sol": [
        {
         "p": "Subtract the amount used."
        },
        {
         "w": "$\\dfrac52 - \\dfrac53 = \\dfrac{15}{6} - \\dfrac{10}{6}$",
         "r": "Use sixths.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac56$ cup",
         "r": "Subtract the numerators.",
         "m": "A1",
         "rules": [
          [
           "Mixed number",
           "$a\\dfrac{b}{c} = \\dfrac{ac + b}{c}$",
           "$2\\dfrac12 = \\dfrac52$ and $1\\dfrac23 = \\dfrac53$"
          ]
         ],
         "y": "Each whole is $c$ parts of size $\\dfrac1c$, so $a$ wholes are $ac$ parts."
        },
        {
         "k": "Adding the bread flour back restores two and a half cups."
        }
       ],
       "ans": "$\\dfrac56$ cup"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Cookies need $1\\dfrac14$ cups. How much more flour is needed?",
       "sol": [
        {
         "p": "Compare what is needed with what is left."
        },
        {
         "w": "$\\dfrac{15}{12} - \\dfrac{10}{12}$",
         "r": "Use twelfths.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5}{12}$ cup",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Common denominator",
           "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
           "twelfths"
          ]
         ],
         "y": "Only pieces of the same size can be counted together."
        },
        {
         "k": "Five sixths plus five twelfths makes fifteen twelfths."
        }
       ],
       "ans": "$\\dfrac5{12}$ cup"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two stretches",
     "stem": "A walker covers $1\\dfrac25$ km before lunch and $2\\dfrac{3}{10}$ km after lunch. The goal is $5$ km.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How far is still left to walk?",
       "sol": [
        {
         "p": "Add the two stretches, then take the total from the goal."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 1 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 2 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 3 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 4 | seg 12,-0.15 12,0.15 | name 12,-0.65 5 | arr 0,0.75 3.36,0.75 | name 1.68,1.25 1 2/5 | arr 3.36,1.9 8.88,1.9 | name 6.12,2.4 2 3/10 | dash 3.36,0.75 3.36,1.9 | arr 8.88,3.05 12,3.05 | name 10.44,3.55 ? | dash 8.88,1.9 8.88,3.05]]",
         "c": "Put the two walks end to end from $0$. The last arrow is the distance left."
        },
        {
         "w": "$1\\dfrac{4}{10} + 2\\dfrac{3}{10}$",
         "r": "Write both in tenths.",
         "m": "M1"
        },
        {
         "w": "$3\\dfrac{7}{10}$ km walked",
         "r": "Add the wholes and the tenths.",
         "m": "M1"
        },
        {
         "w": "$1\\dfrac{3}{10}$ km",
         "r": "Take it from $5$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac25 = \\dfrac4{10}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "The three lengths rebuild the five kilometer goal."
        }
       ],
       "ans": "$1\\dfrac3{10}$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which stretch was longer, and by how much?",
       "sol": [
        {
         "p": "Subtract the smaller from the larger."
        },
        {
         "w": "$2\\dfrac{3}{10} - 1\\dfrac{4}{10}$",
         "r": "Set up in tenths.",
         "m": "M1"
        },
        {
         "w": "After lunch, by $\\dfrac{9}{10}$ km",
         "r": "Borrow one whole as ten tenths.",
         "m": "A1",
         "rules": [
          [
           "Mixed number",
           "$a\\dfrac{b}{c} = \\dfrac{ac + b}{c}$",
           "$2\\dfrac{3}{10} = \\dfrac{23}{10}$"
          ]
         ],
         "y": "Each whole is $c$ parts of size $\\dfrac1c$, so $a$ wholes are $ac$ parts."
        },
        {
         "k": "Nine tenths short of two and three tenths is one and four tenths."
        }
       ],
       "ans": "After lunch, $\\dfrac9{10}$ km"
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
   "title": "Multiplying fractions",
   "skills": "Fractions and mixed numbers",
   "topic": "Fractions and decimals",
   "uses": [
    1
   ],
   "goal": "Multiplying by a fraction takes part of an amount.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d2-p2-m1",
     "type": "mcq",
     "kind": "Two fractions",
     "stem": "What is $\\dfrac23 \\times \\dfrac35$?",
     "opts": [
      {
       "t": "$\\dfrac{6}{8}$",
       "fb": "Multiply the bottoms too.",
       "ok": false,
       "y": "Added the denominators."
      },
      {
       "t": "$\\dfrac58$",
       "fb": "Tops and bottoms are multiplied, not added.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$\\dfrac25$",
       "fb": "$\\dfrac{6}{15} = \\dfrac25$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{10}{9}$",
       "fb": "That is division.",
       "ok": false,
       "y": "Cross multiplied."
      }
     ],
     "sol": [
      {
       "p": "Multiply the tops and the bottoms."
      },
      {
       "f": "[[geo auto 150 150 | part 0,4.8 2,4.8 2,6 0,6 | part 0,3.6 2,3.6 2,4.8 0,4.8 | part 0,2.4 2,2.4 2,3.6 0,3.6 | poly 0,1.2 2,1.2 2,2.4 0,2.4 | poly 0,0 2,0 2,1.2 0,1.2 | part 2,4.8 4,4.8 4,6 2,6 | part 2,3.6 4,3.6 4,4.8 2,4.8 | part 2,2.4 4,2.4 4,3.6 2,3.6 | poly 2,1.2 4,1.2 4,2.4 2,2.4 | poly 2,0 4,0 4,1.2 2,1.2 | poly 4,4.8 6,4.8 6,6 4,6 | poly 4,3.6 6,3.6 6,4.8 4,4.8 | poly 4,2.4 6,2.4 6,3.6 4,3.6 | plain 4,1.2 6,1.2 6,2.4 4,2.4 | plain 4,0 6,0 6,1.2 4,1.2 | dim 0,6 4,6 2/3 | dim 0,2.4 0,6 3/5 | seg 2,7.813 2,7.813 | seg -1.813,4.2 -1.813,4.2]]",
       "c": "Cut a square into $3$ columns and $5$ rows. The part shaded both ways is $6$ of the $15$ pieces."
      },
      {
       "w": "$\\dfrac{2 \\times 3}{3 \\times 5} = \\dfrac{6}{15} = \\dfrac25$",
       "r": "Then divide top and bottom by $3$.",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac23 \\cdot \\dfrac35$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Two thirds of three fifths is two of the three fifth-pieces."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p2-m2",
     "type": "mcq",
     "kind": "Area model",
     "stem": "The picture shows a unit square. Which product does the doubly shaded part show?\n\n[[geo auto | poly 0,0 1.6,0 1.6,1.6 0,1.6 | part 0,0 1.6,0 1.6,1.6 0,1.6 | poly 0,1.6 1.6,1.6 1.6,3.2 0,3.2 | part 0,1.6 1.6,1.6 1.6,3.2 0,3.2 | poly 0,3.2 1.6,3.2 1.6,4.8 0,4.8 | part 0,3.2 1.6,3.2 1.6,4.8 0,4.8 | poly 0,4.8 1.6,4.8 1.6,6.4 0,6.4 | poly 1.6,0 3.2,0 3.2,1.6 1.6,1.6 | part 1.6,0 3.2,0 3.2,1.6 1.6,1.6 | poly 1.6,1.6 3.2,1.6 3.2,3.2 1.6,3.2 | part 1.6,1.6 3.2,1.6 3.2,3.2 1.6,3.2 | poly 1.6,3.2 3.2,3.2 3.2,4.8 1.6,4.8 | part 1.6,3.2 3.2,3.2 3.2,4.8 1.6,4.8 | poly 1.6,4.8 3.2,4.8 3.2,6.4 1.6,6.4 | plain 3.2,0 4.8,0 4.8,1.6 3.2,1.6 | plain 3.2,1.6 4.8,1.6 4.8,3.2 3.2,3.2 | plain 3.2,3.2 4.8,3.2 4.8,4.8 3.2,4.8 | plain 3.2,4.8 4.8,4.8 4.8,6.4 3.2,6.4]]",
     "opts": [
      {
       "t": "$\\dfrac23 + \\dfrac34$",
       "fb": "Overlapping shading shows a product.",
       "ok": false,
       "y": "Read it as a sum."
      },
      {
       "t": "$\\dfrac13 \\times \\dfrac14$",
       "fb": "Count the shaded parts, not the unshaded.",
       "ok": false,
       "y": "Used the unshaded parts."
      },
      {
       "t": "$\\dfrac23 \\times \\dfrac34$",
       "fb": "Two of the three columns and three of the four rows.",
       "ok": true
      },
      {
       "t": "$\\dfrac24 \\times \\dfrac33$",
       "fb": "The columns give the first fraction.",
       "ok": false,
       "y": "Swapped the counts."
      }
     ],
     "sol": [
      {
       "p": "Count the columns and rows that are shaded."
      },
      {
       "w": "$2$ of $3$ columns and $3$ of $4$ rows",
       "r": "The overlap is the product.",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac23 \\cdot \\dfrac34$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Six of the twelve small cells are in the overlap, which is one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p2-m3",
     "type": "mcq",
     "kind": "Mixed numbers",
     "stem": "What is $2\\dfrac12 \\times 1\\dfrac15$?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$2\\dfrac1{10}$",
       "fb": "Multiply the whole numbers and fractions together as one number.",
       "ok": false,
       "y": "Multiplied parts separately."
      },
      {
       "t": "$2\\dfrac15$",
       "fb": "Every part must be multiplied.",
       "ok": false,
       "y": "Missed part of the product."
      },
      {
       "t": "$3$",
       "fb": "$\\dfrac52 \\times \\dfrac65 = 3$.",
       "ok": true
      },
      {
       "t": "$3\\dfrac{7}{10}$",
       "fb": "This is a product.",
       "ok": false,
       "y": "Added."
      }
     ],
     "sol": [
      {
       "p": "Change both to improper fractions first."
      },
      {
       "f": "[[geo auto 230 130 | poly 0,0 8,0 8,4 0,4 | part 8,0 10,0 10,4 8,4 | part 0,-1 8,-1 8,0 0,0 | poly 8,-1 10,-1 10,0 8,0 | side 8,4 10,4 1/2 | side 0,4 8,4 2 | side 0,0 0,4 1 | side 0,-1 0,0 1/5]]",
       "c": "A rectangle $2\\frac12$ by $1\\frac15$. Its area is a little more than $2\\frac12$, so expect an answer near $3$."
      },
      {
       "w": "$\\dfrac52 \\times \\dfrac65 = \\dfrac{30}{10} = 3$",
       "r": "Multiply and simplify.",
       "rules": [
        [
         "Mixed number",
         "$a\\dfrac{b}{c} = \\dfrac{ac + b}{c}$",
         "$2\\dfrac12 = \\dfrac52$ and $1\\dfrac15 = \\dfrac65$"
        ]
       ],
       "y": "Each whole is $c$ parts of size $\\dfrac1c$, so $a$ wholes are $ac$ parts."
      },
      {
       "k": "Two and a half lots of $1.2$ is also $3$ in decimals."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Products",
     "stem": "Work out each product.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac37 \\times 14$",
       "sol": [
        {
         "p": "Divide $14$ by $7$ first."
        },
        {
         "w": "$\\dfrac{3 \\times 14}{7}$",
         "r": "Put the whole number on top.",
         "m": "M1"
        },
        {
         "w": "$6$",
         "r": "Reduce to lowest terms.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$14 = \\dfrac{14}{1}$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "One seventh of fourteen is two, and three of them make six."
        }
       ],
       "ans": "$6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac56 \\times \\dfrac{3}{10}$",
       "sol": [
        {
         "p": "Cancel common factors before multiplying."
        },
        {
         "w": "$\\dfrac{5 \\times 3}{6 \\times 10}$",
         "r": "Multiply across.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac14$",
         "r": "Divide top and bottom by $15$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac56 \\cdot \\dfrac3{10}$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "Fifteen out of sixty is a quarter."
        }
       ],
       "ans": "$\\dfrac14$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A garden",
     "stem": "A rectangular garden is $4\\dfrac12$ m long and $2\\dfrac23$ m wide.\n\n[[geo auto | poly 0,0 9,0 9,5 0,5 | side 0,0 9,0 4 1/2 m | side 9,0 9,5 2 2/3 m]]",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is its area?",
       "sol": [
        {
         "p": "Multiply length by width."
        },
        {
         "w": "$\\dfrac92 \\times \\dfrac83$",
         "r": "Change both to improper fractions.",
         "m": "M1"
        },
        {
         "w": "$12$ m²",
         "r": "Multiply and simplify.",
         "m": "A1",
         "rules": [
          [
           "Mixed number",
           "$a\\dfrac{b}{c} = \\dfrac{ac + b}{c}$",
           "$4\\dfrac12 = \\dfrac92$ and $2\\dfrac23 = \\dfrac83$"
          ]
         ],
         "y": "Each whole is $c$ parts of size $\\dfrac1c$, so $a$ wholes are $ac$ parts."
        },
        {
         "k": "Four and a half times two is $9$, and four and a half times two thirds is $3$."
        }
       ],
       "ans": "$12$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Herbs fill $\\dfrac34$ of the garden. What area is that?",
       "sol": [
        {
         "p": "Take three quarters of the area."
        },
        {
         "f": "[[geo auto 240 150 | part 0,0 2.25,0 2.25,5 0,5 | part 2.25,0 4.5,0 4.5,5 2.25,5 | part 4.5,0 6.75,0 6.75,5 4.5,5 | plain 6.75,0 9,0 9,5 6.75,5 | side 9,5 9,0 2 2/3 m | dim 0,5 6.75,5 herbs | seg 3.375,6.587 3.375,6.587]]",
         "c": "Cut the garden into $4$ equal strips. Herbs fill $3$ of them."
        },
        {
         "w": "$\\dfrac34 \\times 12$",
         "r": "Multiply by the fraction.",
         "m": "M1"
        },
        {
         "w": "$9$ m²",
         "r": "Reduce to lowest terms.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac34$ of $12$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "A quarter of the garden is $3$ m², and three quarters is three of those."
        }
       ],
       "ans": "$9$ m²"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Readers",
     "stem": "In a class of $32$ students, $\\dfrac34$ like reading. Of those, $\\dfrac23$ like fiction best.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What fraction of the class likes fiction best?",
       "sol": [
        {
         "p": "Take two thirds of three quarters."
        },
        {
         "f": "[[geo auto 190 150 | part 0,4 1.5,4 1.5,6 0,6 | part 0,2 1.5,2 1.5,4 0,4 | poly 0,0 1.5,0 1.5,2 0,2 | part 1.5,4 3,4 3,6 1.5,6 | part 1.5,2 3,2 3,4 1.5,4 | poly 1.5,0 3,0 3,2 1.5,2 | part 3,4 4.5,4 4.5,6 3,6 | part 3,2 4.5,2 4.5,4 3,4 | poly 3,0 4.5,0 4.5,2 3,2 | poly 4.5,4 6,4 6,6 4.5,6 | poly 4.5,2 6,2 6,4 4.5,4 | plain 4.5,0 6,0 6,2 4.5,2 | dim 0,6 4.5,6 like reading 3/4 | dim 0,2 0,6 fiction 2/3 | seg 2.25,7.813 2.25,7.813 | seg -1.813,4 -1.813,4]]",
         "c": "The square is the whole class. The part shaded both ways is $6$ of the $12$ pieces."
        },
        {
         "w": "$\\dfrac23 \\times \\dfrac34$",
         "r": "Set up the product.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12$",
         "r": "Simplify $\\dfrac6{12}$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac23 \\cdot \\dfrac34$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "Sixteen of the twenty four readers would be fiction fans, out of thirty two."
        }
       ],
       "ans": "$\\dfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many students like reading but do not like fiction best?",
       "sol": [
        {
         "p": "Find the readers, then remove the fiction fans."
        },
        {
         "f": "[[geo auto 340 150 | part 0,0 3,0 3,1.2 0,1.2 | name 1.5,0.6 8 | part 3,0 6,0 6,1.2 3,1.2 | name 4.5,0.6 8 | poly 6,0 9,0 9,1.2 6,1.2 | name 7.5,0.6 8 | poly 9,0 12,0 12,1.2 9,1.2 | name 10.5,0.6 8 | dim 0,1.2 9,1.2 like reading | dim 6,0 0,0 fiction best | seg 4.5,2.4 4.5,2.4 | seg 3,-1.2 3,-1.2]]",
         "c": "Each quarter of the class is $8$ students. Fiction fans fill $\\frac23$ of the reading part."
        },
        {
         "w": "$24$ readers and $16$ fiction fans",
         "r": "Take $\\dfrac34$ and $\\dfrac12$ of $32$.",
         "m": "M1"
        },
        {
         "w": "$8$ students",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac34 \\times 32$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "The leftover third of the readers is one third of twenty four."
        }
       ],
       "ans": "$8$"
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
   "title": "Dividing fractions",
   "skills": "Fractions and mixed numbers",
   "topic": "Fractions and decimals",
   "uses": [
    2
   ],
   "goal": "Division asks how many of one amount fit into another.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d2-p3-m1",
     "type": "mcq",
     "kind": "Unit fraction",
     "stem": "What is $\\dfrac34 \\div \\dfrac18$?",
     "opts": [
      {
       "t": "$\\dfrac16$",
       "fb": "The first fraction stays as it is.",
       "ok": false,
       "y": "Flipped the first."
      },
      {
       "t": "$\\dfrac{3}{32}$",
       "fb": "Flip the second fraction before multiplying.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$\\dfrac{4}{32}$",
       "fb": "Use the reciprocal.",
       "ok": false,
       "y": "Added and multiplied."
      },
      {
       "t": "$6$",
       "fb": "Six eighths make three quarters.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Multiply by the reciprocal of the divisor."
      },
      {
       "f": "[[geo auto | poly 0,-0 3,-0 3,1.4 0,1.4 | poly 3,-0 6,-0 6,1.4 3,1.4 | poly 6,-0 9,-0 9,1.4 6,1.4 | plain 9,-0 12,-0 12,1.4 9,1.4 | name 13.6,0.7 3/4 | poly 0,-2.2 1.5,-2.2 1.5,-0.8 0,-0.8 | poly 1.5,-2.2 3,-2.2 3,-0.8 1.5,-0.8 | poly 3,-2.2 4.5,-2.2 4.5,-0.8 3,-0.8 | poly 4.5,-2.2 6,-2.2 6,-0.8 4.5,-0.8 | poly 6,-2.2 7.5,-2.2 7.5,-0.8 6,-0.8 | poly 7.5,-2.2 9,-2.2 9,-0.8 7.5,-0.8 | plain 9,-2.2 10.5,-2.2 10.5,-0.8 9,-0.8 | plain 10.5,-2.2 12,-2.2 12,-0.8 10.5,-0.8 | name 13.6,-1.5 6/8]]",
       "c": "Cut the bar into eighths, then count how many fill three quarters."
      },
      {
       "w": "$\\dfrac34 \\times 8 = 6$",
       "r": "Turn the divisor over.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac34 \\div \\dfrac18 = \\dfrac34 \\cdot \\dfrac81$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Six pieces of an eighth give back three quarters."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p3-m2",
     "type": "mcq",
     "kind": "Servings",
     "stem": "A carton holds $4$ cups. A serving is $\\dfrac23$ cup. How many servings are there?",
     "opts": [
      {
       "t": "$\\dfrac16$",
       "fb": "Check the order.",
       "ok": false,
       "y": "Divided the serving by the cups."
      },
      {
       "t": "$5$",
       "fb": "Count the thirds.",
       "ok": false,
       "y": "Guessed a near value."
      },
      {
       "t": "$6$",
       "fb": "$4 \\div \\dfrac23 = 4 \\times \\dfrac32$.",
       "ok": true
      },
      {
       "t": "$\\dfrac83$",
       "fb": "Divide by the serving size.",
       "ok": false,
       "y": "Multiplied."
      }
     ],
     "sol": [
      {
       "p": "Ask how many two thirds fit into four."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | seg 3,-0.15 3,0.15 | name 3,-0.65 1 | seg 4,-0.15 4,0.15 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 2 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | seg 9,-0.15 9,0.15 | name 9,-0.65 3 | seg 10,-0.15 10,0.15 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 4 | arr 0,0.75 2,0.75 | name 1,1.25 1 | arr 2,0.75 4,0.75 | name 3,1.25 2 | dash 2,0 2,0.75 | arr 4,0.75 6,0.75 | name 5,1.25 3 | dash 4,0 4,0.75 | arr 6,0.75 8,0.75 | name 7,1.25 4 | dash 6,0 6,0.75 | arr 8,0.75 10,0.75 | name 9,1.25 5 | dash 8,0 8,0.75 | arr 10,0.75 12,0.75 | name 11,1.25 6 | dash 10,0 10,0.75]]",
       "c": "Each jump is one serving of $\\frac23$ cup. Count the jumps that fit in $4$ cups."
      },
      {
       "w": "$4 \\times \\dfrac32 = 6$",
       "r": "Multiply by the reciprocal.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$4 \\div \\dfrac23$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Six servings of two thirds use twelve thirds, which is four cups."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p3-m3",
     "type": "mcq",
     "kind": "Reciprocal",
     "stem": "What is the reciprocal of $2\\dfrac14$?",
     "opts": [
      {
       "t": "$2\\dfrac41$",
       "fb": "Turn the whole mixed number over.",
       "ok": false,
       "y": "Flipped only the fraction part."
      },
      {
       "t": "$\\dfrac94$",
       "fb": "This is the number itself.",
       "ok": false,
       "y": "Forgot to flip."
      },
      {
       "t": "$\\dfrac14$",
       "fb": "The wholes count too.",
       "ok": false,
       "y": "Dropped the whole."
      },
      {
       "t": "$\\dfrac49$",
       "fb": "$2\\dfrac14 = \\dfrac94$, then turn it over.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write it as one fraction first."
      },
      {
       "w": "$2\\dfrac14 = \\dfrac94$, so the reciprocal is $\\dfrac49$",
       "r": "Swap top and bottom.",
       "rules": [
        [
         "Reciprocal",
         "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
         "$\\dfrac94$ and $\\dfrac49$"
        ]
       ],
       "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
      },
      {
       "k": "The two multiply to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Quotients",
     "stem": "Work out each quotient.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac59 \\div \\dfrac{10}{3}$",
       "sol": [
        {
         "p": "Multiply by the reciprocal and cancel."
        },
        {
         "w": "$\\dfrac59 \\times \\dfrac{3}{10}$",
         "r": "Flip the divisor.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac16$",
         "r": "Cancel and multiply.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac59 \\div \\dfrac{10}3$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "One sixth of ten thirds is five ninths."
        }
       ],
       "ans": "$\\dfrac16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$6 \\div \\dfrac34$",
       "sol": [
        {
         "p": "Ask how many three quarters fit into six."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | seg 3,-0.15 3,0.15 | seg 4.5,-0.15 4.5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 3 | seg 7.5,-0.15 7.5,0.15 | seg 9,-0.15 9,0.15 | seg 10.5,-0.15 10.5,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 6 | arr 0,0.75 1.5,0.75 | name 0.75,1.25 1 | arr 1.5,0.75 3,0.75 | name 2.25,1.25 2 | dash 1.5,0 1.5,0.75 | arr 3,0.75 4.5,0.75 | name 3.75,1.25 3 | dash 3,0 3,0.75 | arr 4.5,0.75 6,0.75 | name 5.25,1.25 4 | dash 4.5,0 4.5,0.75 | arr 6,0.75 7.5,0.75 | name 6.75,1.25 5 | dash 6,0 6,0.75 | arr 7.5,0.75 9,0.75 | name 8.25,1.25 6 | dash 7.5,0 7.5,0.75 | arr 9,0.75 10.5,0.75 | name 9.75,1.25 7 | dash 9,0 9,0.75 | arr 10.5,0.75 12,0.75 | name 11.25,1.25 8 | dash 10.5,0 10.5,0.75]]",
         "c": "Dividing by $\\frac34$ asks how many lengths of $\\frac34$ fit in $6$."
        },
        {
         "w": "$6 \\times \\dfrac43$",
         "r": "Flip the divisor.",
         "m": "M1"
        },
        {
         "w": "$8$",
         "r": "Reduce to lowest terms.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$6 \\cdot \\dfrac43$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "Eight pieces of three quarters total six wholes."
        }
       ],
       "ans": "$8$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Cutting rope",
     "stem": "A rope is $7\\dfrac12$ m long.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many pieces of length $\\dfrac56$ m can be cut from it?",
       "sol": [
        {
         "p": "Divide the length by the piece size."
        },
        {
         "w": "$\\dfrac{15}{2} \\times \\dfrac65$",
         "r": "Flip the piece size.",
         "m": "M1"
        },
        {
         "w": "$9$ pieces",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac{15}2 \\div \\dfrac56$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "Nine pieces of five sixths come to forty five sixths, the rope length."
        }
       ],
       "ans": "$9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A second rope of the same length is cut into $4$ equal pieces. How long is each?",
       "sol": [
        {
         "p": "Divide the length by four."
        },
        {
         "f": "[[geo auto 300 80 | part 0,0 3,0 3,1.2 0,1.2 | name 1.5,0.6 ? | poly 3,0 6,0 6,1.2 3,1.2 | name 4.5,0.6 ? | poly 6,0 9,0 9,1.2 6,1.2 | name 7.5,0.6 ? | poly 9,0 12,0 12,1.2 9,1.2 | name 10.5,0.6 ? | dim 0,1.2 12,1.2 7 1/2 m | seg 6,2.56 6,2.56]]",
         "c": "Four equal pieces make the whole rope."
        },
        {
         "w": "$\\dfrac{15}{2} \\times \\dfrac14$",
         "r": "Dividing by $4$ is taking a quarter.",
         "m": "M1"
        },
        {
         "w": "$1\\dfrac78$ m",
         "r": "Simplify $\\dfrac{15}{8}$.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac{15}{2} \\div 4$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "Four pieces of $1\\dfrac78$ add to $7\\dfrac12$."
        }
       ],
       "ans": "$1\\dfrac78$ m"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Painting",
     "stem": "$\\dfrac25$ of a tin of paint covers $\\dfrac34$ of a wall.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many tins does one whole wall need?",
       "sol": [
        {
         "p": "Divide the paint by the amount of wall it covers."
        },
        {
         "f": "[[geo auto 300 90 | part 0,0 2.4,0 2.4,1.2 0,1.2 | name 1.2,0.6 1/4 | part 2.4,0 4.8,0 4.8,1.2 2.4,1.2 | name 3.6,0.6 1/4 | part 4.8,0 7.2,0 7.2,1.2 4.8,1.2 | name 6,0.6 1/4 | poly 7.2,0 9.6,0 9.6,1.2 7.2,1.2 | name 8.4,0.6 1/4 | name -0.99,0.6 wall | dim 0,1.2 7.2,1.2 2/5 tin | dim 9.6,0 0,0 ? | seg 3.6,2.409 3.6,2.409 | seg 4.8,-1.209 4.8,-1.209]]",
         "c": "Three quarters of the wall takes $\\frac25$ of a tin. The question asks for all four quarters."
        },
        {
         "w": "$\\dfrac25 \\div \\dfrac34$",
         "r": "Paint for each whole wall.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{8}{15}$ tin",
         "r": "Multiply by $\\dfrac43$.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac25 \\cdot \\dfrac43$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "Three quarters of eight fifteenths is two fifths."
        }
       ],
       "ans": "$\\dfrac8{15}$ tin"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many whole walls can $4$ tins paint?",
       "sol": [
        {
         "p": "Divide the paint available by the paint per wall."
        },
        {
         "w": "$4 \\div \\dfrac{8}{15} = \\dfrac{15}{2}$",
         "r": "Flip and multiply.",
         "m": "M1"
        },
        {
         "w": "$7$ whole walls",
         "r": "Only complete walls count.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "$7\\dfrac12$ walls rounds down"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "Seven walls use $\\dfrac{56}{15}$ tins, under four, while eight would need more."
        }
       ],
       "ans": "$7$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Adding and multiplying decimals",
   "skills": "Decimal operations",
   "topic": "Fractions and decimals",
   "uses": [
    1
   ],
   "goal": "Keep track of the place value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d2-p4-m1",
     "type": "mcq",
     "kind": "Subtraction",
     "stem": "What is $12.6 - 4.75$?",
     "opts": [
      {
       "t": "$3.49$",
       "fb": "Line up the decimal points.",
       "ok": false,
       "y": "Lined up the last digits."
      },
      {
       "t": "$7.85$",
       "fb": "Write $12.6$ as $12.60$ first.",
       "ok": true
      },
      {
       "t": "$8.15$",
       "fb": "Borrow in the hundredths.",
       "ok": false,
       "y": "Subtracted the smaller digit from the larger."
      },
      {
       "t": "$8.85$",
       "fb": "Check the ones column.",
       "ok": false,
       "y": "Missed a borrow."
      }
     ],
     "sol": [
      {
       "p": "Line up the decimal points."
      },
      {
       "w": "$12.60 - 4.75 = 7.85$",
       "r": "Subtract column by column.",
       "rules": [
        [
         "Adding decimals",
         "line up the decimal points, then add or subtract column by column",
         "$12.60$ and $4.75$"
        ]
       ],
       "y": "Digits with the same place value must be combined together."
      },
      {
       "k": "Adding $4.75$ to $7.85$ returns $12.6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p4-m2",
     "type": "mcq",
     "kind": "Product",
     "stem": "What is $0.4 \\times 0.06$?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$0.24$",
       "fb": "Count all the decimal places.",
       "ok": false,
       "y": "Lost a place."
      },
      {
       "t": "$0.024$",
       "fb": "$4 \\times 6 = 24$ with three decimal places.",
       "ok": true
      },
      {
       "t": "$0.46$",
       "fb": "Multiply, do not join the digits.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$2.4$",
       "fb": "The answer is much smaller than either factor.",
       "ok": false,
       "y": "Placed the point wrong."
      }
     ],
     "sol": [
      {
       "p": "Multiply the digits, then place the point."
      },
      {
       "w": "$4 \\times 6 = 24$, with $1 + 2$ decimal places",
       "r": "Count the places in both factors."
      },
      {
       "w": "$0.024$",
       "r": "Place the point.",
       "rules": [
        [
         "Multiplying decimals",
         "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
         "one place and two places"
        ]
       ],
       "y": "Each decimal place is one division by $10$."
      },
      {
       "k": "Four tenths of six hundredths is smaller than six hundredths."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p4-m3",
     "type": "mcq",
     "kind": "Price",
     "stem": "A ribbon costs $3.20$ dollars per meter. What does $1.5$ meters cost?",
     "opts": [
      {
       "t": "$4.70$ dollars",
       "fb": "This is a product.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$0.48$ dollars",
       "fb": "One and a half meters costs more than one.",
       "ok": false,
       "y": "Placed the point wrong."
      },
      {
       "t": "$4.80$ dollars",
       "fb": "$32 \\times 15 = 480$ with two decimal places.",
       "ok": true
      },
      {
       "t": "$48$ dollars",
       "fb": "Check the size of the answer.",
       "ok": false,
       "y": "Lost a decimal place."
      }
     ],
     "sol": [
      {
       "p": "Multiply the price by the length."
      },
      {
       "w": "$3.2 \\times 1.5 = 4.8$",
       "r": "Price times meters.",
       "rules": [
        [
         "Multiplying decimals",
         "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
         "$3.2 \\times 1.5$"
        ]
       ],
       "y": "Each decimal place is one division by $10$."
      },
      {
       "k": "One meter is $3.20$ and half a meter is $1.60$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sum and difference",
     "stem": "Work out each answer.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$6.08 + 17.9$",
       "sol": [
        {
         "p": "Line up the points."
        },
        {
         "w": "$6.08 + 17.90$",
         "r": "Fill the empty place with a zero.",
         "m": "M1"
        },
        {
         "w": "$23.98$",
         "r": "Add the columns.",
         "m": "A1",
         "rules": [
          [
           "Adding decimals",
           "line up the decimal points, then add or subtract column by column",
           "hundredths under hundredths"
          ]
         ],
         "y": "Digits with the same place value must be combined together."
        },
        {
         "k": "An estimate $6 + 18$ gives $24$."
        }
       ],
       "ans": "$23.98$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$25 - 8.36$",
       "sol": [
        {
         "p": "Write $25$ with two decimal places."
        },
        {
         "w": "$25.00 - 8.36$",
         "r": "Add zeros after the point.",
         "m": "M1"
        },
        {
         "w": "$16.64$",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Adding decimals",
           "line up the decimal points, then add or subtract column by column",
           "$25 = 25.00$"
          ]
         ],
         "y": "Digits with the same place value must be combined together."
        },
        {
         "k": "The difference plus $8.36$ makes exactly twenty five."
        }
       ],
       "ans": "$16.64$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "At the market",
     "stem": "Apples cost $3.50$ dollars per kilogram. A shopper buys $2.4$ kg and a loaf for $4.25$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the total cost?",
       "sol": [
        {
         "p": "Cost the apples, then add the loaf."
        },
        {
         "w": "$3.50 \\times 2.4 = 8.40$",
         "r": "Price times mass.",
         "m": "M1"
        },
        {
         "w": "$12.65$ dollars",
         "r": "Add the loaf.",
         "m": "A1",
         "rules": [
          [
           "Multiplying decimals",
           "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
           "$3.5 \\times 2.4$"
          ]
         ],
         "y": "Each decimal place is one division by $10$."
        },
        {
         "k": "Two kilos cost seven dollars and the rest adds a little under half that again."
        }
       ],
       "ans": "$12.65$ dollars"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much change comes from $15$ dollars?",
       "sol": [
        {
         "p": "Take the total from $15$."
        },
        {
         "w": "$15.00 - 12.65$",
         "r": "Line up the points.",
         "m": "M1"
        },
        {
         "w": "$2.35$ dollars",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Adding decimals",
           "line up the decimal points, then add or subtract column by column",
           "$15 = 15.00$"
          ]
         ],
         "y": "Digits with the same place value must be combined together."
        },
        {
         "k": "Counting up from $12.65$ to $15$ takes $35$ cents and then $2$ dollars."
        }
       ],
       "ans": "$2.35$ dollars"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Tiling a floor",
     "stem": "A rectangular floor is $6.5$ m by $4.2$ m.\n\n[[geo auto | poly 0,0 9,0 9,6 0,6 | side 0,0 9,0 6.5 m | side 9,0 9,6 4.2 m]]",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is its area?",
       "sol": [
        {
         "p": "Multiply the sides."
        },
        {
         "w": "$65 \\times 42 = 2730$",
         "r": "Multiply as whole numbers.",
         "m": "M1"
        },
        {
         "w": "$27.3$ m²",
         "r": "Two decimal places in all.",
         "m": "A1",
         "rules": [
          [
           "Multiplying decimals",
           "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
           "$6.5 \\times 4.2$"
          ]
         ],
         "y": "Each decimal place is one division by $10$."
        },
        {
         "k": "Six times four is twenty four and the parts push it past twenty seven."
        }
       ],
       "ans": "$27.3$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Tiles cost $12.40$ dollars per m². What does tiling the floor cost?",
       "sol": [
        {
         "p": "Multiply area by price."
        },
        {
         "w": "$27.3 \\times 12.4$",
         "r": "Set up the product.",
         "m": "M1"
        },
        {
         "w": "$338.52$ dollars",
         "r": "Multiply and place two decimal places.",
         "m": "A1",
         "rules": [
          [
           "Multiplying decimals",
           "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
           "$273 \\times 124$"
          ]
         ],
         "y": "Each decimal place is one division by $10$."
        },
        {
         "k": "About $27 \\times 12 = 324$, a little low as expected."
        }
       ],
       "ans": "$338.52$ dollars"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Dividing decimals",
   "skills": "Decimal operations",
   "topic": "Fractions and decimals",
   "uses": [
    4
   ],
   "goal": "Make the divisor a whole number first.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d2-p5-m1",
     "type": "mcq",
     "kind": "By a decimal",
     "stem": "What is $8.4 \\div 0.6$?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$140$",
       "fb": "Check the size.",
       "ok": false,
       "y": "Moved the point twice."
      },
      {
       "t": "$14$",
       "fb": "$84 \\div 6 = 14$.",
       "ok": true
      },
      {
       "t": "$1.4$",
       "fb": "Scale both numbers together.",
       "ok": false,
       "y": "Moved the point in one number only."
      },
      {
       "t": "$5.04$",
       "fb": "This is a quotient.",
       "ok": false,
       "y": "Multiplied."
      }
     ],
     "sol": [
      {
       "p": "Multiply both numbers by $10$."
      },
      {
       "w": "$84 \\div 6 = 14$",
       "r": "The quotient does not change.",
       "rules": [
        [
         "Dividing decimals",
         "multiply both numbers by the same power of $10$ until the divisor is whole",
         "$8.4 \\div 0.6 = 84 \\div 6$"
        ]
       ],
       "y": "Scaling both numbers together leaves the quotient unchanged."
      },
      {
       "k": "Fourteen lots of $0.6$ rebuild $8.4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p5-m2",
     "type": "mcq",
     "kind": "By a whole number",
     "stem": "What is $7.2 \\div 4$?",
     "opts": [
      {
       "t": "$0.18$",
       "fb": "Seven divided by four is more than one.",
       "ok": false,
       "y": "Moved the point too far."
      },
      {
       "t": "$1.8$",
       "fb": "$72 \\div 4 = 18$ tenths.",
       "ok": true
      },
      {
       "t": "$3.2$",
       "fb": "Divide the whole number.",
       "ok": false,
       "y": "Subtracted."
      },
      {
       "t": "$18$",
       "fb": "Keep the decimal point.",
       "ok": false,
       "y": "Lost the point."
      }
     ],
     "sol": [
      {
       "p": "Keep the point in line."
      },
      {
       "w": "$7.2 \\div 4 = 1.8$",
       "r": "Divide ones then tenths.",
       "rules": [
        [
         "Long division",
         "divide, multiply, subtract and bring down the next digit",
         "$4$ into $7.2$"
        ]
       ],
       "y": "Each round shares out the biggest place value that is left."
      },
      {
       "k": "Half of $7.2$ is $3.6$, and half again gives the answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p5-m3",
     "type": "mcq",
     "kind": "Same quotient",
     "stem": "Which has the same value as $5.6 \\div 0.08$?",
     "opts": [
      {
       "t": "$5600 \\div 8$",
       "fb": "Only two places are needed.",
       "ok": false,
       "y": "Over-scaled the top."
      },
      {
       "t": "$560 \\div 8$",
       "fb": "Both numbers were multiplied by $100$.",
       "ok": true
      },
      {
       "t": "$56 \\div 8$",
       "fb": "Both must be multiplied by the same number.",
       "ok": false,
       "y": "Multiplied by different powers."
      },
      {
       "t": "$56 \\div 80$",
       "fb": "The divisor got bigger.",
       "ok": false,
       "y": "Scaled the wrong way."
      }
     ],
     "sol": [
      {
       "p": "Make $0.08$ whole."
      },
      {
       "w": "Multiply both by $100$ to get $560 \\div 8$",
       "r": "Scale together.",
       "rules": [
        [
         "Dividing decimals",
         "multiply both numbers by the same power of $10$ until the divisor is whole",
         "$5.6 \\div 0.08$"
        ]
       ],
       "y": "Scaling both numbers together leaves the quotient unchanged."
      },
      {
       "k": "Both give $70$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Divide",
     "stem": "Work out each quotient.",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$9.45 \\div 7$",
       "sol": [
        {
         "p": "Divide digit by digit."
        },
        {
         "w": "$945 \\div 7 = 135$",
         "r": "Divide as whole numbers.",
         "m": "M1"
        },
        {
         "w": "$1.35$",
         "r": "Put the point back.",
         "m": "A1",
         "rules": [
          [
           "Long division",
           "divide, multiply, subtract and bring down the next digit",
           "$7$ into $9.45$"
          ]
         ],
         "y": "Each round shares out the biggest place value that is left."
        },
        {
         "k": "Seven lots of $1.35$ make $9.45$."
        }
       ],
       "ans": "$1.35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$2.88 \\div 0.12$",
       "sol": [
        {
         "p": "Make the divisor whole."
        },
        {
         "w": "$288 \\div 12$",
         "r": "Multiply both by $100$.",
         "m": "M1"
        },
        {
         "w": "$24$",
         "r": "Carry out the whole-number division.",
         "m": "A1",
         "rules": [
          [
           "Dividing decimals",
           "multiply both numbers by the same power of $10$ until the divisor is whole",
           "$0.12$ becomes $12$"
          ]
         ],
         "y": "Scaling both numbers together leaves the quotient unchanged."
        },
        {
         "k": "Twenty four twelves are two hundred and eighty eight."
        }
       ],
       "ans": "$24$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Juice",
     "stem": "A jug holds $3.5$ liters of juice. It cost $8.75$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many glasses of $0.25$ liters can it fill?",
       "sol": [
        {
         "p": "Divide the volume by the glass size."
        },
        {
         "w": "$350 \\div 25$",
         "r": "Multiply both by $100$.",
         "m": "M1"
        },
        {
         "w": "$14$ glasses",
         "r": "Carry out the whole-number division.",
         "m": "A1",
         "rules": [
          [
           "Dividing decimals",
           "multiply both numbers by the same power of $10$ until the divisor is whole",
           "$3.5 \\div 0.25$"
          ]
         ],
         "y": "Scaling both numbers together leaves the quotient unchanged."
        },
        {
         "k": "Four glasses make a liter, so three and a half liters make fourteen."
        }
       ],
       "ans": "$14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What was the price per liter?",
       "sol": [
        {
         "p": "Divide the cost by the liters."
        },
        {
         "w": "$87.5 \\div 35$",
         "r": "Scale both by $10$.",
         "m": "M1"
        },
        {
         "w": "$2.50$ dollars",
         "r": "Carry out the whole-number division.",
         "m": "A1",
         "rules": [
          [
           "Dividing decimals",
           "multiply both numbers by the same power of $10$ until the divisor is whole",
           "$8.75 \\div 3.5$"
          ]
         ],
         "y": "Scaling both numbers together leaves the quotient unchanged."
        },
        {
         "k": "At $2.50$ a liter, three liters and a half cost $8.75$."
        }
       ],
       "ans": "$2.50$ dollars"
      }
     ],
     "marks": 4
    },
    {
     "id": "d2-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A road trip",
     "stem": "A car travels $217.5$ km on $14.5$ liters of fuel.",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How far does it go on one liter?",
       "sol": [
        {
         "p": "Divide distance by fuel."
        },
        {
         "w": "$2175 \\div 145$",
         "r": "Scale both by $10$.",
         "m": "M1"
        },
        {
         "w": "$15$ km",
         "r": "Carry out the whole-number division.",
         "m": "A1",
         "rules": [
          [
           "Dividing decimals",
           "multiply both numbers by the same power of $10$ until the divisor is whole",
           "$217.5 \\div 14.5$"
          ]
         ],
         "y": "Scaling both numbers together leaves the quotient unchanged."
        },
        {
         "k": "Fifteen times fourteen and a half is $217.5$."
        }
       ],
       "ans": "$15$ km"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Fuel costs $1.35$ dollars per liter. What does the fuel for a $330$ km trip cost?",
       "sol": [
        {
         "p": "Find the liters needed, then multiply by the price."
        },
        {
         "w": "$330 \\div 15 = 22$ liters",
         "r": "Liters for the trip.",
         "m": "M1"
        },
        {
         "w": "$22 \\times 1.35$",
         "r": "Cost of the liters.",
         "m": "M1"
        },
        {
         "w": "$29.70$ dollars",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Multiplying decimals",
           "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
           "$22 \\times 1.35$"
          ]
         ],
         "y": "Each decimal place is one division by $10$."
        },
        {
         "k": "Twenty liters would cost $27$ and two more add $2.70$."
        }
       ],
       "ans": "$29.70$ dollars"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "d2-a-s-m1",
   "type": "mcq",
   "kind": "Difference",
   "stem": "What is $\\dfrac56 - \\dfrac38$?",
   "opts": [
    {
     "t": "$\\dfrac{29}{24}$",
     "fb": "The sign is minus.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$\\dfrac{11}{24}$",
     "fb": "$\\dfrac{20}{24} - \\dfrac{9}{24}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{2}{24}$",
     "fb": "Change the numerators too.",
     "ok": false,
     "y": "Kept the old numerators."
    },
    {
     "t": "$1$",
     "fb": "Denominators are not subtracted.",
     "ok": false,
     "y": "Subtracted tops and bottoms."
    }
   ],
   "sol": [
    {
     "p": "Use twenty-fourths."
    },
    {
     "w": "$\\dfrac{20}{24} - \\dfrac{9}{24} = \\dfrac{11}{24}$",
     "r": "Rewrite, then subtract.",
     "rules": [
      [
       "Common denominator",
       "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
       "twenty-fourths"
      ]
     ],
     "y": "Only pieces of the same size can be counted together."
    },
    {
     "k": "Adding three eighths back gives twenty of the twenty four parts."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-m2",
   "type": "mcq",
   "kind": "Product",
   "stem": "What is $\\dfrac49 \\times \\dfrac38$?",
   "opts": [
    {
     "t": "$\\dfrac{12}{17}$",
     "fb": "Multiply the bottoms.",
     "ok": false,
     "y": "Added the denominators."
    },
    {
     "t": "$\\dfrac16$",
     "fb": "$\\dfrac{12}{72}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{32}{27}$",
     "fb": "That is division.",
     "ok": false,
     "y": "Flipped one fraction."
    },
    {
     "t": "$\\dfrac{7}{17}$",
     "fb": "Multiply across.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "Multiply and simplify."
    },
    {
     "w": "$\\dfrac{4 \\times 3}{9 \\times 8} = \\dfrac16$",
     "r": "Cancel the common factors.",
     "rules": [
      [
       "Multiplying fractions",
       "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
       "$\\dfrac49 \\cdot \\dfrac38$"
      ]
     ],
     "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
    },
    {
     "k": "Cancelling four with eight and three with nine leaves one over six."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-m3",
   "type": "mcq",
   "kind": "Quotient",
   "stem": "What is $2\\dfrac13 \\div 1\\dfrac16$?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$\\dfrac12$",
     "fb": "Keep the order.",
     "ok": false,
     "y": "Divided the other way."
    },
    {
     "t": "$2$",
     "fb": "$\\dfrac73 \\times \\dfrac67$.",
     "ok": true
    },
    {
     "t": "$1\\dfrac16$",
     "fb": "Change to improper fractions.",
     "ok": false,
     "y": "Divided parts separately."
    },
    {
     "t": "$\\dfrac{49}{18}$",
     "fb": "Flip the second number.",
     "ok": false,
     "y": "Multiplied."
    }
   ],
   "sol": [
    {
     "p": "Improper fractions, then the reciprocal."
    },
    {
     "w": "$\\dfrac73 \\times \\dfrac67 = 2$",
     "r": "Multiply by the reciprocal.",
     "rules": [
      [
       "Dividing fractions",
       "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
       "$\\dfrac73 \\div \\dfrac76$"
      ]
     ],
     "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
    },
    {
     "k": "Two lots of one and a sixth give two and a third."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-m4",
   "type": "mcq",
   "kind": "Difference of decimals",
   "stem": "What is $7.04 - 3.6$?",
   "opts": [
    {
     "t": "$3.44$",
     "fb": "$7.04 - 3.60$.",
     "ok": true
    },
    {
     "t": "$4.44$",
     "fb": "Borrow from the ones.",
     "ok": false,
     "y": "Forgot to borrow."
    },
    {
     "t": "$3.98$",
     "fb": "Subtract in each column.",
     "ok": false,
     "y": "Mixed up columns."
    },
    {
     "t": "$6.68$",
     "fb": "Line up the points.",
     "ok": false,
     "y": "Lined up the last digits."
    }
   ],
   "sol": [
    {
     "p": "Write $3.6$ as $3.60$."
    },
    {
     "w": "$7.04 - 3.60 = 3.44$",
     "r": "Subtract by place.",
     "rules": [
      [
       "Adding decimals",
       "line up the decimal points, then add or subtract column by column",
       "$3.6 = 3.60$"
      ]
     ],
     "y": "Digits with the same place value must be combined together."
    },
    {
     "k": "Adding $3.44$ to $3.6$ returns $7.04$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-m5",
   "type": "mcq",
   "kind": "Divide decimals",
   "stem": "What is $6.3 \\div 0.09$?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$700$",
     "fb": "Count the places.",
     "ok": false,
     "y": "Scaled too far."
    },
    {
     "t": "$7$",
     "fb": "Scale by $100$.",
     "ok": false,
     "y": "Scaled by $10$ only."
    },
    {
     "t": "$70$",
     "fb": "$630 \\div 9$.",
     "ok": true
    },
    {
     "t": "$0.7$",
     "fb": "A small divisor gives a large answer.",
     "ok": false,
     "y": "Placed the point wrong."
    }
   ],
   "sol": [
    {
     "p": "Multiply both by $100$."
    },
    {
     "w": "$630 \\div 9 = 70$",
     "r": "Divide the whole numbers.",
     "rules": [
      [
       "Dividing decimals",
       "multiply both numbers by the same power of $10$ until the divisor is whole",
       "$6.3 \\div 0.09$"
      ]
     ],
     "y": "Scaling both numbers together leaves the quotient unchanged."
    },
    {
     "k": "Seventy lots of $0.09$ are $6.3$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Lemonade",
   "stem": "A jug holds $3\\dfrac14$ liters. A group drinks $1\\dfrac25$ liters.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much is left?",
     "sol": [
      {
       "p": "Subtract using twentieths."
      },
      {
       "w": "$\\dfrac{65}{20} - \\dfrac{28}{20}$",
       "r": "Write both in twentieths.",
       "m": "M1"
      },
      {
       "w": "$1\\dfrac{17}{20}$ liters",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Common denominator",
         "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
         "twentieths"
        ]
       ],
       "y": "Only pieces of the same size can be counted together."
      },
      {
       "k": "The drink plus the remainder fills the jug again."
      }
     ],
     "ans": "$1\\dfrac{17}{20}$ L"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Someone pours in $\\dfrac3{10}$ liter. How much is there now?",
     "sol": [
      {
       "p": "Add the new amount."
      },
      {
       "w": "$2\\dfrac3{20}$ liters",
       "r": "$\\dfrac{17}{20} + \\dfrac{6}{20} = \\dfrac{23}{20}$.",
       "m": "A1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$\\dfrac3{10} = \\dfrac6{20}$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "In decimals this is $1.85 + 0.3$."
      }
     ],
     "ans": "$2\\dfrac3{20}$ L"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Posters",
   "stem": "A poster is $\\dfrac23$ m by $\\dfrac35$ m.\n\n[[geo auto | poly 0,0 8,0 8,7 0,7 | side 0,0 8,0 2/3 m | side 8,0 8,7 3/5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its area?",
     "sol": [
      {
       "p": "The area of a rectangle is one side times the other."
      },
      {
       "w": "$\\dfrac23 \\times \\dfrac35$",
       "r": "Set up the product.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac25$ m²",
       "r": "Simplify $\\dfrac6{15}$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac23 \\cdot \\dfrac35$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Six fifteenths reduces by three."
      }
     ],
     "ans": "$\\dfrac25$ m²"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What area do $5$ posters cover?",
     "sol": [
      {
       "p": "Multiply by five."
      },
      {
       "w": "$2$ m²",
       "r": "$5 \\times \\dfrac25 = 2$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$5 = \\dfrac51$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Five lots of two fifths are ten fifths."
      }
     ],
     "ans": "$2$ m²"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Sharing pizza",
   "stem": "$\\dfrac34$ of a pizza is shared equally among $6$ friends.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What fraction of a whole pizza does each get?",
     "sol": [
      {
       "p": "Divide by six."
      },
      {
       "f": "[[geo auto 170 170 | circ 0,0 1 | part 0,0 0,1 -0.105,0.995 -0.208,0.978 -0.309,0.951 -0.407,0.914 -0.5,0.866 -0.588,0.809 -0.669,0.743 -0.743,0.669 -0.809,0.588 -0.866,0.5 -0.914,0.407 -0.951,0.309 -0.978,0.208 -0.995,0.105 -1,0 -0.995,-0.105 -0.978,-0.208 -0.951,-0.309 -0.914,-0.407 -0.866,-0.5 -0.809,-0.588 -0.743,-0.669 -0.669,-0.743 -0.588,-0.809 -0.5,-0.866 -0.407,-0.914 -0.309,-0.951 -0.208,-0.978 -0.105,-0.995 0,-1 0.105,-0.995 0.208,-0.978 0.309,-0.951 0.407,-0.914 0.5,-0.866 0.588,-0.809 0.669,-0.743 0.743,-0.669 0.809,-0.588 0.866,-0.5 0.914,-0.407 0.951,-0.309 0.978,-0.208 0.995,-0.105 1,0 | seg 0,0 1,0 | seg 0,0 0.707,0.707 | seg 0,0 0,1 | seg 0,0 -0.707,0.707 | seg 0,0 -1,0 | seg 0,0 -0.707,-0.707 | seg 0,0 0,-1 | seg 0,0 0.707,-0.707]]",
       "c": "The shaded part is $\\frac34$ of a pizza. Cut it into $6$ equal slices."
      },
      {
       "w": "$\\dfrac34 \\times \\dfrac16$",
       "r": "Dividing by $6$ is taking a sixth.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac18$",
       "r": "Simplify $\\dfrac3{24}$.",
       "m": "A1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac34 \\div 6$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Six eighths are three quarters."
      }
     ],
     "ans": "$\\dfrac18$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many pieces of size $\\dfrac1{16}$ are in $\\dfrac34$ of a pizza?",
     "sol": [
      {
       "p": "Ask how many sixteenths fit."
      },
      {
       "w": "$12$ pieces",
       "r": "$\\dfrac34 \\times 16 = 12$.",
       "m": "A1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac34 \\div \\dfrac1{16}$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Each quarter holds four sixteenths."
      }
     ],
     "ans": "$12$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Stationery",
   "stem": "Notebooks cost $1.85$ dollars each and a pen costs $2.70$ dollars.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What do $3$ notebooks and a pen cost?",
     "sol": [
      {
       "p": "Multiply, then add."
      },
      {
       "w": "$3 \\times 1.85 = 5.55$",
       "r": "Cost of the notebooks.",
       "m": "M1"
      },
      {
       "w": "$8.25$ dollars",
       "r": "Add the pen.",
       "m": "A1",
       "rules": [
        [
         "Multiplying decimals",
         "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
         "$3 \\times 1.85$"
        ]
       ],
       "y": "Each decimal place is one division by $10$."
      },
      {
       "k": "Three at about two dollars plus the pen is near eight and a half."
      }
     ],
     "ans": "$8.25$ dollars"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the change from $20$ dollars?",
     "sol": [
      {
       "p": "Subtract from twenty."
      },
      {
       "w": "$11.75$ dollars",
       "r": "$20.00 - 8.25$.",
       "m": "A1",
       "rules": [
        [
         "Adding decimals",
         "line up the decimal points, then add or subtract column by column",
         "$20 = 20.00$"
        ]
       ],
       "y": "Digits with the same place value must be combined together."
      },
      {
       "k": "The change and the spending total twenty."
      }
     ],
     "ans": "$11.75$ dollars"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Wire",
   "stem": "A wire is $12.6$ m long.",
   "hint": "estimate",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many pieces of $0.45$ m can be cut from it?",
     "sol": [
      {
       "p": "Divide length by piece length."
      },
      {
       "w": "$1260 \\div 45$",
       "r": "Scale both by $100$.",
       "m": "M1"
      },
      {
       "w": "$28$ pieces",
       "r": "Carry out the whole-number division.",
       "m": "A1",
       "rules": [
        [
         "Dividing decimals",
         "multiply both numbers by the same power of $10$ until the divisor is whole",
         "$12.6 \\div 0.45$"
        ]
       ],
       "y": "Scaling both numbers together leaves the quotient unchanged."
      },
      {
       "k": "Twenty eight lengths of $0.45$ make $12.6$."
      }
     ],
     "ans": "$28$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The same wire is instead cut into $8$ equal pieces. How long is each?",
     "sol": [
      {
       "p": "Divide by eight."
      },
      {
       "w": "$12.6 \\div 8$",
       "r": "Set up.",
       "m": "M1"
      },
      {
       "w": "$1.575$ m",
       "r": "Add zeros and divide.",
       "m": "A1",
       "rules": [
        [
         "Long division",
         "divide, multiply, subtract and bring down the next digit",
         "$8$ into $12.6$"
        ]
       ],
       "y": "Each round shares out the biggest place value that is left."
      },
      {
       "k": "Eight pieces of $1.575$ return the full wire."
      }
     ],
     "ans": "$1.575$ m"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A field",
   "stem": "A farmer plants $\\dfrac58$ of a field. Corn fills $\\dfrac25$ of the planted part.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What fraction of the whole field is corn?",
     "sol": [
      {
       "p": "Take two fifths of five eighths."
      },
      {
       "f": "[[geo auto 220 160 | part 0,4.8 0.75,4.8 0.75,6 0,6 | part 0,3.6 0.75,3.6 0.75,4.8 0,4.8 | poly 0,2.4 0.75,2.4 0.75,3.6 0,3.6 | poly 0,1.2 0.75,1.2 0.75,2.4 0,2.4 | poly 0,0 0.75,0 0.75,1.2 0,1.2 | part 0.75,4.8 1.5,4.8 1.5,6 0.75,6 | part 0.75,3.6 1.5,3.6 1.5,4.8 0.75,4.8 | poly 0.75,2.4 1.5,2.4 1.5,3.6 0.75,3.6 | poly 0.75,1.2 1.5,1.2 1.5,2.4 0.75,2.4 | poly 0.75,0 1.5,0 1.5,1.2 0.75,1.2 | part 1.5,4.8 2.25,4.8 2.25,6 1.5,6 | part 1.5,3.6 2.25,3.6 2.25,4.8 1.5,4.8 | poly 1.5,2.4 2.25,2.4 2.25,3.6 1.5,3.6 | poly 1.5,1.2 2.25,1.2 2.25,2.4 1.5,2.4 | poly 1.5,0 2.25,0 2.25,1.2 1.5,1.2 | part 2.25,4.8 3,4.8 3,6 2.25,6 | part 2.25,3.6 3,3.6 3,4.8 2.25,4.8 | poly 2.25,2.4 3,2.4 3,3.6 2.25,3.6 | poly 2.25,1.2 3,1.2 3,2.4 2.25,2.4 | poly 2.25,0 3,0 3,1.2 2.25,1.2 | part 3,4.8 3.75,4.8 3.75,6 3,6 | part 3,3.6 3.75,3.6 3.75,4.8 3,4.8 | poly 3,2.4 3.75,2.4 3.75,3.6 3,3.6 | poly 3,1.2 3.75,1.2 3.75,2.4 3,2.4 | poly 3,0 3.75,0 3.75,1.2 3,1.2 | poly 3.75,4.8 4.5,4.8 4.5,6 3.75,6 | poly 3.75,3.6 4.5,3.6 4.5,4.8 3.75,4.8 | plain 3.75,2.4 4.5,2.4 4.5,3.6 3.75,3.6 | plain 3.75,1.2 4.5,1.2 4.5,2.4 3.75,2.4 | plain 3.75,0 4.5,0 4.5,1.2 3.75,1.2 | poly 4.5,4.8 5.25,4.8 5.25,6 4.5,6 | poly 4.5,3.6 5.25,3.6 5.25,4.8 4.5,4.8 | plain 4.5,2.4 5.25,2.4 5.25,3.6 4.5,3.6 | plain 4.5,1.2 5.25,1.2 5.25,2.4 4.5,2.4 | plain 4.5,0 5.25,0 5.25,1.2 4.5,1.2 | poly 5.25,4.8 6,4.8 6,6 5.25,6 | poly 5.25,3.6 6,3.6 6,4.8 5.25,4.8 | plain 5.25,2.4 6,2.4 6,3.6 5.25,3.6 | plain 5.25,1.2 6,1.2 6,2.4 5.25,2.4 | plain 5.25,0 6,0 6,1.2 5.25,1.2 | dim 0,6 3.75,6 planted 5/8 | dim 0,3.6 0,6 corn 2/5 | seg 1.875,7.7 1.875,7.7 | seg -1.7,4.8 -1.7,4.8]]",
       "c": "The square is the whole field. The part shaded both ways is $10$ of the $40$ pieces."
      },
      {
       "w": "$\\dfrac25 \\times \\dfrac58$",
       "r": "Set up the product.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac14$",
       "r": "Simplify $\\dfrac{10}{40}$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac25 \\cdot \\dfrac58$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Two of the five planted eighths are corn, and two eighths is a quarter."
      }
     ],
     "ans": "$\\dfrac14$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "What fraction of the field is planted with other crops, and what fraction is not planted?",
     "sol": [
      {
       "p": "Subtract the corn from the planted part, and the planted part from one."
      },
      {
       "w": "$\\dfrac58 - \\dfrac14 = \\dfrac58 - \\dfrac28$",
       "r": "Use eighths.",
       "m": "M1"
      },
      {
       "w": "Other crops $\\dfrac38$",
       "r": "Subtract the corn.",
       "m": "A1"
      },
      {
       "w": "Not planted $\\dfrac38$",
       "r": "Subtract the planted part from one.",
       "m": "A1",
       "rules": [
        [
         "Common denominator",
         "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
         "eighths"
        ]
       ],
       "y": "Only pieces of the same size can be counted together."
      },
      {
       "k": "A quarter and two lots of three eighths make one whole field."
      }
     ],
     "ans": "$\\dfrac38$ and $\\dfrac38$"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "d2-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Rice",
   "stem": "A $2.5$ kg bag of rice costs $6.80$ dollars.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the price per kilogram?",
     "sol": [
      {
       "p": "Divide cost by mass."
      },
      {
       "w": "$68 \\div 25$",
       "r": "Scale both by $10$.",
       "m": "M1"
      },
      {
       "w": "$2.72$ dollars",
       "r": "Carry out the whole-number division.",
       "m": "A1",
       "rules": [
        [
         "Dividing decimals",
         "multiply both numbers by the same power of $10$ until the divisor is whole",
         "$6.8 \\div 2.5$"
        ]
       ],
       "y": "Scaling both numbers together leaves the quotient unchanged."
      },
      {
       "k": "Two and a half kilos at $2.72$ give $6.80$."
      }
     ],
     "ans": "$2.72$ dollars"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What would $4.5$ kg cost at the same price?",
     "sol": [
      {
       "p": "Multiply price by mass."
      },
      {
       "w": "$2.72 \\times 4.5$",
       "r": "Set up the product.",
       "m": "M1"
      },
      {
       "w": "$12.24$ dollars",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Multiplying decimals",
         "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
         "$2.72 \\times 4.5$"
        ]
       ],
       "y": "Each decimal place is one division by $10$."
      },
      {
       "k": "Four kilos would be $10.88$ and half a kilo adds $1.36$."
      }
     ],
     "ans": "$12.24$ dollars"
    }
   ],
   "marks": 4,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "d2-b-s-m1",
   "type": "mcq",
   "kind": "Mixed sum",
   "stem": "What is $1\\dfrac34 + 2\\dfrac56$?",
   "opts": [
    {
     "t": "$4\\dfrac{7}{12}$",
     "fb": "$\\dfrac{21}{12} + \\dfrac{34}{12}$.",
     "ok": true
    },
    {
     "t": "$3\\dfrac{7}{12}$",
     "fb": "A whole was carried.",
     "ok": false,
     "y": "Forgot to add the carried whole."
    },
    {
     "t": "$4\\dfrac{2}{12}$",
     "fb": "Change both numerators.",
     "ok": false,
     "y": "Kept one numerator."
    },
    {
     "t": "$3\\dfrac{8}{10}$",
     "fb": "Denominators are not added.",
     "ok": false,
     "y": "Added tops and bottoms."
    }
   ],
   "sol": [
    {
     "p": "Add the wholes, then the fractions in twelfths."
    },
    {
     "w": "$1 + 2 = 3$ and $\\dfrac{9}{12} + \\dfrac{10}{12} = \\dfrac{19}{12}$",
     "r": "Add each part."
    },
    {
     "w": "$3 + 1\\dfrac7{12} = 4\\dfrac7{12}$",
     "r": "Carry the extra whole.",
     "rules": [
      [
       "Common denominator",
       "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
       "twelfths"
      ]
     ],
     "y": "Only pieces of the same size can be counted together."
    },
    {
     "k": "Both numbers are near $2$ and $3$, so about $4.5$ is sensible."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-m2",
   "type": "mcq",
   "kind": "Part of an amount",
   "stem": "What is $\\dfrac35$ of $45$?",
   "opts": [
    {
     "t": "$27$",
     "fb": "$45 \\div 5 = 9$, then $9 \\times 3$.",
     "ok": true
    },
    {
     "t": "$135$",
     "fb": "A fraction of an amount is smaller.",
     "ok": false,
     "y": "Forgot to divide."
    },
    {
     "t": "$75$",
     "fb": "Divide by the bottom number.",
     "ok": false,
     "y": "Divided by the top number."
    },
    {
     "t": "$9$",
     "fb": "That is one fifth.",
     "ok": false,
     "y": "Stopped early."
    }
   ],
   "sol": [
    {
     "p": "Find one fifth, then three."
    },
    {
     "f": "[[geo auto 300 90 | part 0,0 2.4,0 2.4,1.2 0,1.2 | name 1.2,0.6 9 | part 2.4,0 4.8,0 4.8,1.2 2.4,1.2 | name 3.6,0.6 9 | part 4.8,0 7.2,0 7.2,1.2 4.8,1.2 | name 6,0.6 9 | poly 7.2,0 9.6,0 9.6,1.2 7.2,1.2 | name 8.4,0.6 9 | poly 9.6,0 12,0 12,1.2 9.6,1.2 | name 10.8,0.6 9 | dim 0,1.2 12,1.2 45 | dim 7.2,0 0,0 ? | seg 6,2.56 6,2.56 | seg 3.6,-1.36 3.6,-1.36]]",
     "c": "Cut $45$ into $5$ equal parts and take $3$ of them."
    },
    {
     "w": "$\\dfrac35 \\times 45 = 27$",
     "r": "Multiply.",
     "rules": [
      [
       "Multiplying fractions",
       "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
       "$\\dfrac35 \\cdot 45$"
      ]
     ],
     "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
    },
    {
     "k": "Twenty seven is a bit more than half of forty five."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-m3",
   "type": "mcq",
   "kind": "How many fit",
   "stem": "How many lengths of $\\dfrac38$ m can be cut from $3$ m?",
   "opts": [
    {
     "t": "$8$",
     "fb": "$3 \\div \\dfrac38 = 3 \\times \\dfrac83$.",
     "ok": true
    },
    {
     "t": "$9$",
     "fb": "Use the reciprocal carefully.",
     "ok": false,
     "y": "Multiplied by the top only."
    },
    {
     "t": "$\\dfrac98$",
     "fb": "Divide, do not multiply.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$\\dfrac18$",
     "fb": "Check the order.",
     "ok": false,
     "y": "Divided the other way."
    }
   ],
   "sol": [
    {
     "p": "Divide the total by one length."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | seg 3,-0.15 3,0.15 | seg 4.5,-0.15 4.5,0.15 | seg 6,-0.15 6,0.15 | seg 7.5,-0.15 7.5,0.15 | seg 9,-0.15 9,0.15 | seg 10.5,-0.15 10.5,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 3 | arr 0,0.75 1.5,0.75 | name 0.75,1.25 1 | arr 1.5,0.75 3,0.75 | name 2.25,1.25 2 | dash 1.5,0 1.5,0.75 | arr 3,0.75 4.5,0.75 | name 3.75,1.25 3 | dash 3,0 3,0.75 | arr 4.5,0.75 6,0.75 | name 5.25,1.25 4 | dash 4.5,0 4.5,0.75 | arr 6,0.75 7.5,0.75 | name 6.75,1.25 5 | dash 6,0 6,0.75 | arr 7.5,0.75 9,0.75 | name 8.25,1.25 6 | dash 7.5,0 7.5,0.75 | arr 9,0.75 10.5,0.75 | name 9.75,1.25 7 | dash 9,0 9,0.75 | arr 10.5,0.75 12,0.75 | name 11.25,1.25 8 | dash 10.5,0 10.5,0.75]]",
     "c": "Each jump is $\\frac38$ m. Count the jumps that fit in $3$ m."
    },
    {
     "w": "$3 \\times \\dfrac83 = 8$",
     "r": "Multiply by the reciprocal.",
     "rules": [
      [
       "Dividing fractions",
       "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
       "$3 \\div \\dfrac38$"
      ]
     ],
     "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
    },
    {
     "k": "Eight lengths of three eighths make three meters."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-m4",
   "type": "mcq",
   "kind": "Product of decimals",
   "stem": "What is $0.7 \\times 0.09$?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$0.063$",
     "fb": "$7 \\times 9 = 63$ with three places.",
     "ok": true
    },
    {
     "t": "$0.63$",
     "fb": "Count every place.",
     "ok": false,
     "y": "Lost a place."
    },
    {
     "t": "$0.79$",
     "fb": "This is a product.",
     "ok": false,
     "y": "Joined the digits."
    },
    {
     "t": "$6.3$",
     "fb": "The answer is small.",
     "ok": false,
     "y": "Lost two places."
    }
   ],
   "sol": [
    {
     "p": "Multiply, then count places."
    },
    {
     "w": "$63$ with three decimal places gives $0.063$",
     "r": "Place the point.",
     "rules": [
      [
       "Multiplying decimals",
       "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
       "$0.7 \\times 0.09$"
      ]
     ],
     "y": "Each decimal place is one division by $10$."
    },
    {
     "k": "Seven tenths of nine hundredths is just under nine hundredths."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-m5",
   "type": "mcq",
   "kind": "Divide to check",
   "stem": "A quotient is $4.56 \\div 1.2$. What is it?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$3.8$",
     "fb": "$45.6 \\div 12$.",
     "ok": true
    },
    {
     "t": "$5.47$",
     "fb": "This is a quotient.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$38$",
     "fb": "Scale both numbers.",
     "ok": false,
     "y": "Scaled one number."
    },
    {
     "t": "$0.38$",
     "fb": "Four divided by one is more than one.",
     "ok": false,
     "y": "Placed the point wrong."
    }
   ],
   "sol": [
    {
     "p": "Make the divisor whole."
    },
    {
     "w": "$45.6 \\div 12 = 3.8$",
     "r": "Do the whole-number division.",
     "rules": [
      [
       "Dividing decimals",
       "multiply both numbers by the same power of $10$ until the divisor is whole",
       "$4.56 \\div 1.2$"
      ]
     ],
     "y": "Scaling both numbers together leaves the quotient unchanged."
    },
    {
     "k": "$3.8 \\times 1.2$ returns $4.56$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two hikes",
   "stem": "One hike is $3\\dfrac23$ km and another is $2\\dfrac14$ km.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the total distance?",
     "sol": [
      {
       "p": "Add in twelfths."
      },
      {
       "w": "$3\\dfrac{8}{12} + 2\\dfrac{3}{12}$",
       "r": "Write both in twelfths.",
       "m": "M1"
      },
      {
       "w": "$5\\dfrac{11}{12}$ km",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Common denominator",
         "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
         "twelfths"
        ]
       ],
       "y": "Only pieces of the same size can be counted together."
      },
      {
       "k": "The total is just below six kilometers."
      }
     ],
     "ans": "$5\\dfrac{11}{12}$ km"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much longer is the first?",
     "sol": [
      {
       "p": "Subtract the shorter from the longer."
      },
      {
       "w": "$3\\dfrac{8}{12} - 2\\dfrac{3}{12}$",
       "r": "Use twelfths again.",
       "m": "M1"
      },
      {
       "w": "$1\\dfrac{5}{12}$ km",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Common denominator",
         "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
         "both fractions in twelfths"
        ]
       ],
       "y": "Only pieces of the same size can be counted together."
      },
      {
       "k": "Adding the difference to the shorter hike gives the longer one."
      }
     ],
     "ans": "$1\\dfrac5{12}$ km"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A film",
   "stem": "A film lasts $2\\dfrac25$ hours. Sam has watched $\\dfrac34$ of it.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long has Sam watched?",
     "sol": [
      {
       "p": "Take three quarters of the length."
      },
      {
       "w": "$\\dfrac34 \\times \\dfrac{12}{5}$",
       "r": "Set up the product.",
       "m": "M1"
      },
      {
       "w": "$1\\dfrac45$ hours",
       "r": "Simplify $\\dfrac{9}{5}$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac34 \\cdot \\dfrac{12}5$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "One quarter is three fifths of an hour, and three of them give nine fifths."
      }
     ],
     "ans": "$1\\dfrac45$ h"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many minutes remain?",
     "sol": [
      {
       "p": "Find the part left, then change hours to minutes."
      },
      {
       "f": "[[geo auto 300 90 | part 0,0 2.4,0 2.4,1.2 0,1.2 | part 2.4,0 4.8,0 4.8,1.2 2.4,1.2 | part 4.8,0 7.2,0 7.2,1.2 4.8,1.2 | poly 7.2,0 9.6,0 9.6,1.2 7.2,1.2 | name -0.99,0.6 film | dim 0,1.2 7.2,1.2 watched | dim 7.2,1.2 9.6,1.2 ? | dim 9.6,0 0,0 2 2/5 hours | seg 3.6,2.409 3.6,2.409 | seg 8.4,2.409 8.4,2.409 | seg 4.8,-1.209 4.8,-1.209]]",
       "c": "One quarter of the film is left."
      },
      {
       "w": "$\\dfrac35$ hour",
       "r": "The rest is one quarter of the film.",
       "m": "M1"
      },
      {
       "w": "$36$ minutes",
       "r": "Multiply by $60$.",
       "m": "A1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac35 \\times 60$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "A quarter of $144$ minutes is $36$."
      }
     ],
     "ans": "$36$ min"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Potting",
   "stem": "A $5\\dfrac14$ kg bag of soil fills pots that each hold $\\dfrac34$ kg.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many pots does it fill?",
     "sol": [
      {
       "p": "Divide the bag by one pot."
      },
      {
       "w": "$\\dfrac{21}{4} \\times \\dfrac43$",
       "r": "Flip the pot size.",
       "m": "M1"
      },
      {
       "w": "$7$ pots",
       "r": "Cancel and multiply.",
       "m": "A1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac{21}4 \\div \\dfrac34$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Seven pots of three quarters hold five and a quarter."
      }
     ],
     "ans": "$7$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "The bag is instead shared equally among $14$ pots. How much soil goes in each?",
     "sol": [
      {
       "p": "Divide by fourteen."
      },
      {
       "w": "$\\dfrac38$ kg",
       "r": "$\\dfrac{21}{4} \\div 14 = \\dfrac{3}{8}$.",
       "m": "A1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac{21}4 \\div 14$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Twice as many pots means half as much in each."
      }
     ],
     "ans": "$\\dfrac38$ kg"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Race times",
   "stem": "Two runners finish in $58.42$ seconds and $61.7$ seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much faster was the first?",
     "sol": [
      {
       "p": "Subtract the times."
      },
      {
       "w": "$61.70 - 58.42$",
       "r": "Line up the points.",
       "m": "M1"
      },
      {
       "w": "$3.28$ s",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Adding decimals",
         "line up the decimal points, then add or subtract column by column",
         "$61.7 = 61.70$"
        ]
       ],
       "y": "Digits with the same place value must be combined together."
      },
      {
       "k": "The quicker time plus the gap is $61.70$."
      }
     ],
     "ans": "$3.28$ s"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the total of the two times?",
     "sol": [
      {
       "p": "Add the times."
      },
      {
       "w": "$120.12$ s",
       "r": "$58.42 + 61.70$.",
       "m": "A1",
       "rules": [
        [
         "Adding decimals",
         "line up the decimal points, then add or subtract column by column",
         "hundredths with hundredths"
        ]
       ],
       "y": "Digits with the same place value must be combined together."
      },
      {
       "k": "About sixty each gives one hundred and twenty."
      }
     ],
     "ans": "$120.12$ s"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Tickets",
   "stem": "$5$ tickets cost $43.75$ dollars.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What does one ticket cost?",
     "sol": [
      {
       "p": "Divide by five."
      },
      {
       "w": "$43.75 \\div 5$",
       "r": "Share the cost.",
       "m": "M1"
      },
      {
       "w": "$8.75$ dollars",
       "r": "Carry out the whole-number division.",
       "m": "A1",
       "rules": [
        [
         "Long division",
         "divide, multiply, subtract and bring down the next digit",
         "$5$ into $43.75$"
        ]
       ],
       "y": "Each round shares out the biggest place value that is left."
      },
      {
       "k": "Five times $8.75$ is $43.75$."
      }
     ],
     "ans": "$8.75$ dollars"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many tickets can be bought with $70$ dollars?",
     "sol": [
      {
       "p": "Divide the money by the price."
      },
      {
       "w": "$8$ tickets",
       "r": "$70 \\div 8.75 = 8$.",
       "m": "A1",
       "rules": [
        [
         "Dividing decimals",
         "multiply both numbers by the same power of $10$ until the divisor is whole",
         "$70 \\div 8.75$"
        ]
       ],
       "y": "Scaling both numbers together leaves the quotient unchanged."
      },
      {
       "k": "Eight tickets cost exactly seventy."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Soup",
   "stem": "A cook has $4\\dfrac12$ cups of stock and adds $1\\dfrac34$ cups.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much stock is there now?",
     "sol": [
      {
       "p": "Add in quarters."
      },
      {
       "w": "$4\\dfrac{2}{4} + 1\\dfrac34$",
       "r": "Use quarters.",
       "m": "M1"
      },
      {
       "w": "$6\\dfrac14$ cups",
       "r": "Add and carry.",
       "m": "A1",
       "rules": [
        [
         "Common denominator",
         "$\\dfrac{a}{b} \\pm \\dfrac{c}{d}$: first write both with the least common multiple of $b$ and $d$",
         "quarters"
        ]
       ],
       "y": "Only pieces of the same size can be counted together."
      },
      {
       "k": "In decimals the sum is $4.5 + 1.75$."
      }
     ],
     "ans": "$6\\dfrac14$ cups"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Each bowl uses $\\dfrac58$ cup. How many bowls can be filled?",
     "sol": [
      {
       "p": "Divide the stock by the bowl size."
      },
      {
       "w": "$\\dfrac{25}{4} \\div \\dfrac58$",
       "r": "Set up the division.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{25}{4} \\times \\dfrac85$",
       "r": "Multiply by the reciprocal.",
       "m": "M1"
      },
      {
       "w": "$10$ bowls",
       "r": "Cancel and multiply.",
       "m": "A1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac{25}4 \\cdot \\dfrac85$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Ten bowls of five eighths use fifty eighths, which is six and a quarter."
      }
     ],
     "ans": "$10$"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    3
   ],
   "calc": false
  },
  {
   "id": "d2-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Fertilizer",
   "stem": "A plot is $8.4$ m by $2.5$ m.\n\n[[geo auto | poly 0,0 10,0 10,3 0,3 | side 0,0 10,0 8.4 m | side 10,0 10,3 2.5 m]]",
   "hint": "estimate",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its area?",
     "sol": [
      {
       "p": "Length times width gives the plot's area."
      },
      {
       "w": "$8.4 \\times 2.5$",
       "r": "Set up the product.",
       "m": "M1"
      },
      {
       "w": "$21$ m²",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Multiplying decimals",
         "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
         "$8.4 \\times 2.5$"
        ]
       ],
       "y": "Each decimal place is one division by $10$."
      },
      {
       "k": "Eight times two and a half is twenty, and $0.4$ more adds one."
      }
     ],
     "ans": "$21$ m²"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Fertilizer is used at $0.15$ kg per m² and sold in bags of $0.45$ kg. How many bags are needed?",
     "sol": [
      {
       "p": "Find the mass needed, then divide by the bag size."
      },
      {
       "w": "$21 \\times 0.15 = 3.15$ kg",
       "r": "Mass needed.",
       "m": "M1"
      },
      {
       "w": "$3.15 \\div 0.45$",
       "r": "Divide by the bag size.",
       "m": "M1"
      },
      {
       "w": "$7$ bags",
       "r": "Carry out the whole-number division.",
       "m": "A1",
       "rules": [
        [
         "Dividing decimals",
         "multiply both numbers by the same power of $10$ until the divisor is whole",
         "$3.15 \\div 0.45$"
        ]
       ],
       "y": "Scaling both numbers together leaves the quotient unchanged."
      },
      {
       "k": "Seven bags hold $3.15$ kg, matching the need."
      }
     ],
     "ans": "$7$"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ]
};
