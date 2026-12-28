window.UNITS=window.UNITS||{};
window.UNITS.t6={
 "id": "t6",
 "no": 6,
 "title": "Non-Right Triangle Trigonometry",
 "pages": [
  {
   "n": 1,
   "title": "Area of any triangle",
   "skills": "6.01",
   "topic": "Area",
   "uses": [],
   "goal": "Find the area of a triangle from two sides and the angle between them, and work back from an area.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t6-p1-m1",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the area of a triangle with sides $10$ and $12$ and an included angle of $150^\\circ$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$-30\\sqrt3$",
       "fb": "Area uses the sine, not the cosine.",
       "ok": false,
       "y": "Used cosine."
      },
      {
       "t": "$120$",
       "fb": "The half and the sine are both missing.",
       "ok": false,
       "y": "Multiplied the sides."
      },
      {
       "t": "$30$",
       "fb": "$\\dfrac12(10)(12)\\sin 150^\\circ$.",
       "ok": true
      },
      {
       "t": "$60$",
       "fb": "That forgets the sine.",
       "ok": false,
       "y": "Left out the angle."
      }
     ],
     "sol": [
      {
       "p": "Area needs two sides and the angle between them."
      },
      {
       "f": "[[geo auto 270 150 | poly 0,0 12,0 -8.66,5 | side 12,0 0,0 12 | side 0,0 -8.66,5 10 | arc 0,0 12,0 -8.66,5 | tag 0,0 s 150°]]",
       "c": "The angle is between the two known sides, so no height is needed."
      },
      {
       "w": "$\\dfrac12(10)(12)\\sin 150^\\circ = 30$",
       "r": "Substitute the values.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         ""
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "k": "The sine of $150^\\circ$ equals the sine of $30^\\circ$, one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p1-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A triangle has sides $7$ cm, $10$ cm and $12$ cm. Which angle do you need to find its area with $\\dfrac12 (7)(10)\\sin\\theta$?\n\n[[geo auto | poly 0,0 10,0 0.24,7 | side 10,0 0,0 10 cm | side 0.24,7 10,0 12 cm | side 0,0 0.24,7 7 cm]]",
     "opts": [
      {
       "t": "The angle opposite the $12$ cm side",
       "fb": "The formula needs the angle between the two sides that you multiply.",
       "ok": true
      },
      {
       "t": "The angle opposite the $10$ cm side",
       "fb": "That angle is between the $7$ cm and $12$ cm sides.",
       "ok": false,
       "y": "Chose an angle opposite one of the two sides in the formula."
      },
      {
       "t": "Any of the three angles",
       "fb": "The angle has to match the two sides.",
       "ok": false,
       "y": "Thought that any angle works with any two sides."
      },
      {
       "t": "The angle opposite the $7$ cm side",
       "fb": "That angle is between the $10$ cm and $12$ cm sides.",
       "ok": false,
       "y": "Chose an angle opposite one of the two sides in the formula."
      }
     ],
     "sol": [
      {
       "p": "Mark the two sides in the formula. The angle has to sit where they meet."
      },
      {
       "f": "[[geo auto | poly 0,0 10,0 0.24,7 | side 10,0 0,0 10 cm | side 0,0 0.24,7 7 cm | side 0.24,7 10,0 12 cm | ang 0,0 10,0 0.24,7 θ]]",
       "c": "The $7$ cm and $10$ cm sides meet at $\\theta$, which faces the third side."
      },
      {
       "w": "$\\theta$ is opposite the $12$ cm side",
       "r": "Name the side across from the corner where the two sides meet.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 7$, $b = 10$, $C = \\theta$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "k": "The third side is the only one that does not appear in the formula, so it is the one that faces the angle."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A triangle has area $24$ cm$^2$. Two of its sides are $8$ cm and $12$ cm. Which could be the angle between them?",
     "opts": [
      {
       "t": "$14.5^\\circ$ or $165.5^\\circ$",
       "fb": "The formula has a factor of $\\dfrac12$.",
       "ok": false,
       "y": "Used $ab\\sin C$ and left out the half."
      },
      {
       "t": "$60^\\circ$ or $120^\\circ$",
       "fb": "These have cosine $\\pm 0.5$, not sine $0.5$.",
       "ok": false,
       "y": "Used the cosine in place of the sine."
      },
      {
       "t": "$30^\\circ$ only",
       "fb": "The obtuse angle $150^\\circ$ has the same sine.",
       "ok": false,
       "y": "Kept only the angle that the calculator shows."
      },
      {
       "t": "$30^\\circ$ or $150^\\circ$",
       "fb": "$\\sin\\theta = 0.5$ has an acute and an obtuse answer.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Put the area and both sides in the formula. Only the sine of the angle is left."
      },
      {
       "w": "$24 = \\dfrac12 (8)(12)\\sin\\theta$",
       "r": "Write the area formula with $\\theta$ for the angle between the sides.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 8$, $b = 12$, $C = \\theta$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{24}{48} = 0.5$",
       "r": "Divide both sides by $48$."
      },
      {
       "w": "$\\theta = 30^\\circ$ or $\\theta = 180^\\circ - 30^\\circ = 150^\\circ$",
       "r": "Find the acute angle, then the obtuse angle with the same sine.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$k = 0.5$"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "$48\\sin 150^\\circ = 48 \\times 0.5$, which gives the area again."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Triangle and parallelogram",
     "stem": "Two sides of a triangle are $8$ cm and $11$ cm. The angle between them is $40^\\circ$.\n\n[[geo auto | poly 0,0 11,0 6.13,5.14 | side 11,0 0,0 11 cm | side 0,0 6.13,5.14 8 cm | ang 0,0 11,0 6.13,5.14 40°]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the area of the triangle.",
       "sol": [
        {
         "p": "You know two sides and the angle between them, which is all that the area formula with sine needs."
        },
        {
         "w": "$\\text{Area} = \\dfrac12 (8)(11)\\sin 40^\\circ$",
         "r": "Substitute the two sides and the angle.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 8$, $b = 11$, $C = 40^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$\\text{Area} = 28.3$ $(28.282\\ldots)$ cm$^2$",
         "r": "Work out the product in degree mode.",
         "m": "A1"
        },
        {
         "k": "With a right angle the area would be $44$. A smaller angle must give less."
        }
       ],
       "ans": "$28.3$ cm$^2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A parallelogram has the same two sides and the same angle. Find its area.",
       "sol": [
        {
         "p": "A diagonal cuts a parallelogram into two equal triangles."
        },
        {
         "f": "[[geo auto | poly 0,0 11,0 17.13,5.14 6.13,5.14 | dash 11,0 6.13,5.14 | side 11,0 0,0 11 cm | side 0,0 6.13,5.14 8 cm | ang 0,0 11,0 6.13,5.14 40°]]",
         "c": "The dashed diagonal makes two triangles like the one in part (a)."
        },
        {
         "w": "$2 \\times 28.282\\ldots$",
         "r": "Double the area of the triangle.",
         "m": "M1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "two equal triangles"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "w": "$56.6$ $(56.565\\ldots)$ cm$^2$",
         "r": "Use the unrounded value from part (a), then round.",
         "m": "A1"
        },
        {
         "k": "The height is $8\\sin 40^\\circ = 5.14$ cm, and $11 \\times 5.14 = 56.6$."
        }
       ],
       "ans": "$56.6$ cm$^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Working back from the area",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A triangle has area $45$ m$^2$. One side is $12$ m, another is $x$ m, and the angle between them is $50^\\circ$. Find $x$.\n\n[[geo auto | poly 0,0 12,0 6.29,7.5 | side 12,0 0,0 12 m | side 0,0 6.29,7.5 x | ang 0,0 12,0 6.29,7.5 50°]]",
       "sol": [
        {
         "p": "The area is known and a side is not. Write the same formula, then solve it for $x$."
        },
        {
         "w": "$45 = \\dfrac12 (12)(x)\\sin 50^\\circ$",
         "r": "Substitute everything that is known.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 12$, $b = x$, $C = 50^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$x = \\dfrac{45}{6\\sin 50^\\circ}$",
         "r": "Divide both sides by $6\\sin 50^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$x = 9.79$ $(9.7905\\ldots)$ m",
         "r": "Work out the bottom first, then divide.",
         "m": "A1"
        },
        {
         "k": "Put $9.79$ back in the formula: the area comes to $45.0$ m$^2$."
        }
       ],
       "ans": "$x = 9.79$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A triangle has area $52$ cm$^2$ and sides of $10$ cm and $13$ cm. Find the two possible sizes of the angle between these sides.",
       "sol": [
        {
         "p": "This time the angle is unknown. \"Two possible sizes\" is a sign that one is acute and one is obtuse."
        },
        {
         "w": "$52 = \\dfrac12 (10)(13)\\sin\\theta$, so $\\sin\\theta = 0.8$",
         "r": "Let $\\theta$ be the angle, and solve for its sine.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 10$, $b = 13$, $C = \\theta$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$\\theta = 53.1^\\circ$ $(53.130\\ldots)$",
         "r": "Use the inverse sine.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.8$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$\\theta = 180^\\circ - 53.130\\ldots^\\circ = 126.9^\\circ$",
         "r": "Subtract from $180^\\circ$ to get the obtuse angle.",
         "m": "A1",
         "rules": [
          [
           "Ambiguous case",
           "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
           "$k = 0.8$"
          ]
         ],
         "y": "Supplementary angles have the same sine."
        },
        {
         "f": "[[geo auto | poly 0,0 13,0 6,8 | poly 24,0 37,0 18,8 | side 13,0 0,0 13 cm | side 0,0 6,8 10 cm | side 37,0 24,0 13 cm | name 25.4,5.9 10 cm | ang 0,0 13,0 6,8 53.1° | arc 24,0 37,0 18,8 | name 26.6,1.7 126.9° | dash 18,8 18,0 24,0]]",
         "c": "Both triangles have the base $13$ cm and the height $8$ cm."
        },
        {
         "k": "Each triangle has height $10 \\times 0.8 = 8$ cm, and half of $13 \\times 8$ is $52$."
        }
       ],
       "ans": "$53.1^\\circ$ and $126.9^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An octagon",
     "stem": "A regular octagon is drawn inside a circle with radius $6$ cm and center $O$.\n\n[[geo auto | circ 0,0 6 | poly 6,0 4.243,4.243 0,6 -4.243,4.243 -6,0 -4.243,-4.243 0,-6 4.243,-4.243 | seg 0,0 6,0 | seg 0,0 4.243,4.243 | side 6,0 0,0 6 cm | tag 0,0 sw O]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the angle at $O$ in one of the eight equal triangles.",
       "sol": [
        {
         "p": "The eight angles at $O$ are equal and make a full turn."
        },
        {
         "w": "$\\dfrac{360^\\circ}{8} = 45^\\circ$",
         "r": "Divide the full turn by the number of triangles.",
         "m": "A1",
         "rules": [
          [
           "Central angle of a regular polygon",
           "central angle $= \\dfrac{360^\\circ}{n}$",
           "$n = 8$"
          ]
         ],
         "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
        },
        {
         "k": "Eight angles of $45^\\circ$ add to $360^\\circ$."
        }
       ],
       "ans": "$45^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the exact area of the octagon.",
       "sol": [
        {
         "p": "Two sides of each triangle are radii, and you now have the angle between them. \"Exact\" means keep the root."
        },
        {
         "w": "One triangle: $\\dfrac12 (6)(6)\\sin 45^\\circ$",
         "r": "Substitute the two radii and the angle.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = b = 6$, $C = 45^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$18 \\times \\dfrac{\\sqrt2}{2} = 9\\sqrt2$",
         "r": "Use the exact value of $\\sin 45^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "45-45-90 triangle",
           "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
           "$\\sin 45^\\circ = \\dfrac{\\sqrt2}{2}$"
          ]
         ],
         "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
        },
        {
         "w": "$8 \\times 9\\sqrt2 = 72\\sqrt2$ cm$^2$",
         "r": "Multiply by the number of triangles.",
         "m": "A1"
        },
        {
         "k": "$72\\sqrt2 \\approx 102$, a little less than the area of the circle, $36\\pi \\approx 113$."
        }
       ],
       "ans": "$72\\sqrt2$ cm$^2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What percent of the circle does the octagon cover, to 1 decimal place?",
       "sol": [
        {
         "p": "Compare the two areas as part over whole."
        },
        {
         "w": "$\\dfrac{72\\sqrt2}{\\pi (6)^2} \\times 100$",
         "r": "Divide the area of the octagon by the area of the circle.",
         "m": "M1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$r = 6$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "w": "$90.0\\%$ $(90.031\\ldots)$",
         "r": "Work out the percent and round.",
         "m": "A1"
        },
        {
         "k": "The thin gaps outside the octagon look like about one tenth of the circle."
        }
       ],
       "ans": "$90.0\\%$"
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
   "title": "The law of cosines",
   "skills": "6.02",
   "topic": "Cosine rule",
   "uses": [],
   "goal": "Find the third side from two sides and the angle between them, or an angle from three sides.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t6-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two sides of a triangle are $5$ and $8$, and the angle between them is $60^\\circ$. What is the third side?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\sqrt{129}$",
       "fb": "The cosine term is subtracted, not added.",
       "ok": false,
       "y": "Added the cosine term."
      },
      {
       "t": "$7$",
       "fb": "$c^2 = 25 + 64 - 40 = 49$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{89}$",
       "fb": "The cosine term must be subtracted.",
       "ok": false,
       "y": "Used the right triangle relation."
      },
      {
       "t": "$3$",
       "fb": "Sides do not subtract like this.",
       "ok": false,
       "y": "Subtracted the two sides."
      }
     ],
     "sol": [
      {
       "p": "Two sides and the angle between them call for the cosine relation."
      },
      {
       "f": "[[geo auto 230 180 | poly 0,0 8,0 2.5,4.33 | side 8,0 0,0 8 | side 0,0 2.5,4.33 5 | side 2.5,4.33 8,0 c | ang 0,0 8,0 2.5,4.33 60°]]",
       "c": "The known angle is between the two known sides, so use the law of cosines."
      },
      {
       "w": "$c^2 = 5^2 + 8^2 - 2(5)(8)\\cos 60^\\circ = 49$, so $c = 7$",
       "r": "Put the three values in.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "The answer lies between $8 - 5$ and $8 + 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The three sides of a triangle are $7$, $8$ and $9$. What should you do first to find the largest angle?",
     "hint": "sketch",
     "opts": [
      {
       "t": "Assume the angle is $90^\\circ$",
       "fb": "$7^2 + 8^2 \\ne 9^2$.",
       "ok": false,
       "y": "Treated it as a right triangle."
      },
      {
       "t": "Use the sine relation",
       "fb": "It needs one angle and its opposite side.",
       "ok": false,
       "y": "Had no angle to start from."
      },
      {
       "t": "Use the cosine relation with $9$ opposite the angle",
       "fb": "No angle is known yet.",
       "ok": true
      },
      {
       "t": "Divide $180^\\circ$ by three",
       "fb": "The sides differ.",
       "ok": false,
       "y": "Assumed an equilateral triangle."
      }
     ],
     "sol": [
      {
       "p": "With three sides, only the cosine relation has one unknown."
      },
      {
       "f": "[[geo auto 230 180 | poly 0,0 8,0 2,6.708 | side 8,0 0,0 8 | side 0,0 2,6.708 7 | side 2,6.708 8,0 9 | ang 0,0 8,0 2,6.708 C]]",
       "c": "The largest angle is across from the longest side."
      },
      {
       "w": "$\\cos C = \\dfrac{7^2 + 8^2 - 9^2}{2(7)(8)} = \\dfrac27$, where $C$ is the angle that faces the side $9$",
       "r": "Solve for the angle.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "A positive cosine means the largest angle is acute."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a triangle, $c^2 = 6^2 + 9^2 - 2(6)(9)\\cos 130^\\circ$. How does $c$ compare with $\\sqrt{6^2 + 9^2}$?",
     "opts": [
      {
       "t": "They are equal, because the last term is $0$",
       "fb": "The last term is $0$ only when the angle is $90^\\circ$.",
       "ok": false,
       "y": "Treated the triangle as a right triangle."
      },
      {
       "t": "$c$ is shorter, because $130^\\circ$ is an obtuse angle",
       "fb": "An obtuse angle opens the sides wider, so the third side is longer.",
       "ok": false,
       "y": "Linked a wide angle with a short side."
      },
      {
       "t": "$c$ is shorter, because a number is subtracted",
       "fb": "Look at the sign of $\\cos 130^\\circ$.",
       "ok": false,
       "y": "Did not notice that the cosine of an obtuse angle is negative."
      },
      {
       "t": "$c$ is longer, because $\\cos 130^\\circ$ is negative",
       "fb": "Subtracting a negative number adds to $c^2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$\\sqrt{6^2 + 9^2}$ is the third side when the angle is $90^\\circ$. Here the angle is wider than that."
      },
      {
       "w": "$\\cos 130^\\circ = -0.642\\ldots$",
       "r": "Find the sign of the cosine.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "$130^\\circ$ is in quadrant II"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "$c^2 = 36 + 81 + 69.4\\ldots$",
       "r": "Subtracting the negative term makes the total larger than $117$.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 6$, $b = 9$, $C = 130^\\circ$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "The two lengths are $13.7$ and $10.8$, so the wide angle does give the longer side."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "The third side",
     "stem": "In triangle $PQR$, $PQ = 14$ cm, $PR = 9$ cm and angle $P = 52^\\circ$.\n\n[[geo auto | poly 0,0 14,0 5.54,7.09 | side 14,0 0,0 14 cm | side 0,0 5.54,7.09 9 cm | ang 0,0 14,0 5.54,7.09 52° | tag 0,0 w P | tag 14,0 e Q | tag 5.54,7.09 n R]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $QR$.",
       "sol": [
        {
         "p": "Two sides and the angle between them are known, so the law of cosines gives the side opposite that angle."
        },
        {
         "w": "$QR^2 = 14^2 + 9^2 - 2(14)(9)\\cos 52^\\circ$",
         "r": "Substitute the two sides and the angle between them.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 14$, $b = 9$, $C = 52^\\circ$, $c = QR$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$QR^2 = 121.85\\ldots$",
         "r": "Work out the right side in one calculator entry.",
         "m": "A1"
        },
        {
         "w": "$QR = 11.0$ $(11.038\\ldots)$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "n": "A common slip is to work out $14^2 + 9^2 - 2(14)(9)$ first and then multiply by the cosine."
        },
        {
         "k": "$QR$ is between $14 - 9 = 5$ and $14 + 9 = 23$, as the third side must be."
        }
       ],
       "ans": "$11.0$ cm"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the perimeter of the triangle.",
       "sol": [
        {
         "p": "Add the three sides, using the unrounded value for $QR$."
        },
        {
         "w": "$14 + 9 + 11.038\\ldots = 34.0$ cm",
         "r": "Add all three sides.",
         "m": "A1"
        },
        {
         "k": "The new side is about $11$, and $14 + 9 + 11 = 34$."
        }
       ],
       "ans": "$34.0$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "t6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three sides",
     "stem": "A triangle has sides $AC = 11$, $BC = 13$ and $AB = 20$.\n\n[[geo auto | poly 0,0 20,0 8.8,6.6 | side 20,0 0,0 20 | side 0,0 8.8,6.6 11 | side 8.8,6.6 20,0 13 | tag 0,0 sw A | tag 20,0 se B | tag 8.8,6.6 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the largest angle.",
       "sol": [
        {
         "p": "The largest angle faces the longest side, $AB$."
        },
        {
         "w": "$\\cos C = \\dfrac{11^2 + 13^2 - 20^2}{2(11)(13)}$",
         "r": "Solve the cosine relation for the angle.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           ""
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$\\cos C = -\\dfrac{5}{13}$",
         "r": "Reduce the fraction.",
         "m": "A1"
        },
        {
         "w": "$C \\approx 112.6^\\circ$",
         "r": "Use inverse cosine.",
         "m": "A1"
        },
        {
         "k": "A negative cosine means the angle is obtuse."
        }
       ],
       "ans": "$112.6^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the exact area.",
       "sol": [
        {
         "p": "Get the sine from the cosine, then use two sides."
        },
        {
         "w": "$\\sin C = \\sqrt{1 - \\tfrac{25}{169}} = \\dfrac{12}{13}$",
         "r": "An angle in a triangle has positive sine.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           ""
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\dfrac12(11)(13)\\cdot\\dfrac{12}{13}$",
         "r": "Set up the area.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           ""
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$= 66$",
         "r": "Collect the like terms.",
         "m": "A1"
        },
        {
         "k": "The height from $C$ is $6.6$ and half of $20 \\times 6.6$ is $66$."
        }
       ],
       "ans": "$66$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t6-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sides with a letter",
     "stem": "Two sides of a triangle are $x$ cm and $(x + 2)$ cm long. The angle between them is $60^\\circ$ and the third side is $2\\sqrt{13}$ cm.\n\n[[geo auto | poly 0,0 8,0 3,5.2 | side 8,0 0,0 x + 2 | side 3,5.2 8,0 2√13 | side 0,0 3,5.2 x | ang 0,0 8,0 3,5.2 60°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $x^2 + 2x - 48 = 0$.",
       "sol": [
        {
         "p": "All three sides and one angle appear, so the law of cosines links them in one equation."
        },
        {
         "w": "$\\left(2\\sqrt{13}\\right)^2 = x^2 + (x + 2)^2 - 2x(x + 2)\\cos 60^\\circ$",
         "r": "Substitute the sides and the angle.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = x$, $b = x + 2$, $C = 60^\\circ$, $c = 2\\sqrt{13}$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$52 = x^2 + x^2 + 4x + 4 - x^2 - 2x$",
         "r": "Use $\\cos 60^\\circ = \\dfrac12$ and expand the brackets.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 + 2x - 48 = 0$",
         "r": "Collect like terms and subtract $52$ from both sides.",
         "m": "A1"
        },
        {
         "k": "$\\left(2\\sqrt{13}\\right)^2 = 4 \\times 13 = 52$, and $4 - 52 = -48$."
        }
       ],
       "ans": "$x^2 + 2x - 48 = 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the two sides.",
       "sol": [
        {
         "p": "Solve the quadratic, and remember that $x$ is a length."
        },
        {
         "w": "$(x + 8)(x - 6) = 0$",
         "r": "Find two numbers with product $-48$ and sum $2$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 8$, $q = -6$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 6$, so the sides are $6$ cm and $8$ cm",
         "r": "Reject $x = -8$, because a length is positive.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x + 8$ and $x - 6$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "$36 + 64 - 48 = 52$, which is the square of the third side."
        }
       ],
       "ans": "$6$ cm and $8$ cm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the exact area of the triangle.",
       "sol": [
        {
         "p": "The $60^\\circ$ angle is between the two sides from part (b)."
        },
        {
         "w": "$\\dfrac12 (6)(8)\\sin 60^\\circ$",
         "r": "Substitute the sides and the angle between them.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 6$, $b = 8$, $C = 60^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$24 \\times \\dfrac{\\sqrt3}{2} = 12\\sqrt3$ cm$^2$",
         "r": "Use the exact value of $\\sin 60^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "$\\sin 60^\\circ = \\dfrac{\\sqrt3}{2}$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "k": "$12\\sqrt3 \\approx 20.8$, less than the $24$ that a right angle would give."
        }
       ],
       "ans": "$12\\sqrt3$ cm$^2$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "The law of sines",
   "skills": "6.03",
   "topic": "Sine rule",
   "uses": [],
   "goal": "Use a side and its opposite angle to find other sides and angles.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t6-p3-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In triangle $ABC$, $A = 30^\\circ$, $B = 45^\\circ$ and the side opposite $A$ is $6$. What is the side opposite $B$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$3\\sqrt2$",
       "fb": "The sine of $30^\\circ$ goes underneath.",
       "ok": false,
       "y": "Multiplied by both sines."
      },
      {
       "t": "$9$",
       "fb": "Sides are not proportional to the angles.",
       "ok": false,
       "y": "Scaled by the angle sizes."
      },
      {
       "t": "$6\\sqrt2$",
       "fb": "$\\dfrac{6\\sin 45^\\circ}{\\sin 30^\\circ}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{6}{\\sqrt2}$",
       "fb": "The ratio is upside down.",
       "ok": false,
       "y": "Swapped the two sines."
      }
     ],
     "sol": [
      {
       "p": "Each side is matched with the angle across from it."
      },
      {
       "f": "[[geo auto 260 170 | poly 0,0 11.59,0 7.35,4.243 | side 0,0 7.35,4.243 b | side 7.35,4.243 11.59,0 6 | ang 0,0 11.59,0 7.35,4.243 30° | ang 11.59,0 7.35,4.243 0,0 45° | tag 0,0 w A | tag 11.59,0 e B | tag 7.35,4.243 n C]]",
       "c": "Match each side with the angle across from it: $6$ with $30^\\circ$ and $b$ with $45^\\circ$."
      },
      {
       "w": "$\\dfrac{b}{\\sin 45^\\circ} = \\dfrac{6}{\\sin 30^\\circ}$, so $b = 6\\sqrt2$, where $b$ is the side opposite $B$",
       "r": "Set up the two ratios.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         ""
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "The larger angle faces the longer side."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "In the triangle, you want the side $x$. What should you find first?\n\n[[geo auto | poly 0,0 13,0 4.36,8.55 | side 13,0 0,0 13 cm | side 0,0 4.36,8.55 x | ang 0,0 13,0 4.36,8.55 63° | ang 13,0 4.36,8.55 0,0 46°]]",
     "opts": [
      {
       "t": "$x$, from $\\dfrac{x}{\\sin 46^\\circ} = \\dfrac{13}{\\sin 63^\\circ}$",
       "fb": "The $13$ cm side is not opposite the $63^\\circ$ angle.",
       "ok": false,
       "y": "Matched the side with an angle at its end instead of the angle opposite it."
      },
      {
       "t": "The area of the triangle",
       "fb": "The area does not give $x$ directly.",
       "ok": false,
       "y": "Started with a formula that has too many unknowns."
      },
      {
       "t": "The third angle, $71^\\circ$",
       "fb": "It is opposite the $13$ cm side, which gives a complete pair.",
       "ok": true
      },
      {
       "t": "$x$, from the law of cosines",
       "fb": "That needs two sides, and only one is known.",
       "ok": false,
       "y": "Used the law of cosines with one known side."
      }
     ],
     "sol": [
      {
       "p": "The law of sines needs one complete pair: a side and the angle opposite it. Check whether there is one yet."
      },
      {
       "w": "$180^\\circ - 63^\\circ - 46^\\circ = 71^\\circ$",
       "r": "Find the angle opposite the $13$ cm side.",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$A = 63^\\circ$, $B = 46^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$\\dfrac{x}{\\sin 46^\\circ} = \\dfrac{13}{\\sin 71^\\circ}$",
       "r": "Now the pair is complete, and $x$ faces $46^\\circ$.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = x$, $A = 46^\\circ$, $b = 13$, $B = 71^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "This gives $x \\approx 9.9$, shorter than $13$, and $46^\\circ$ is smaller than $71^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In an acute triangle, $\\dfrac{\\sin\\theta}{8} = \\dfrac{\\sin 70^\\circ}{11}$. Which is the value of $\\theta$?",
     "opts": [
      {
       "t": "$43.1^\\circ$",
       "fb": "Multiply by $8$, then use the inverse sine.",
       "ok": true
      },
      {
       "t": "$0.683^\\circ$",
       "fb": "This is $\\sin\\theta$, not $\\theta$.",
       "ok": false,
       "y": "Stopped before using the inverse sine."
      },
      {
       "t": "$46.9^\\circ$",
       "fb": "$\\theta$ comes from the inverse sine, not the inverse cosine.",
       "ok": false,
       "y": "Used the inverse cosine."
      },
      {
       "t": "$50.9^\\circ$",
       "fb": "$\\dfrac{8 \\times 70}{11}$ uses the angles instead of their sines.",
       "ok": false,
       "y": "Treated the sine as a factor that cancels."
      }
     ],
     "sol": [
      {
       "p": "The unknown is inside a sine. Get $\\sin\\theta$ alone first, then undo the sine."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{8\\sin 70^\\circ}{11} = 0.6834\\ldots$",
       "r": "Multiply both sides by $8$.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 8$, $A = \\theta$, $b = 11$, $B = 70^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\theta = 43.1^\\circ$",
       "r": "Use the inverse sine.",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.6834\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "$8$ is shorter than $11$, so $\\theta$ has to be smaller than $70^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two sides from two angles",
     "stem": "In triangle $ABC$, $A = 48^\\circ$, $B = 71^\\circ$ and $BC = 10$ cm.\n\n[[geo auto | poly 0,0 11.77,0 8.51,9.45 | side 8.51,9.45 11.77,0 10 cm | ang 0,0 11.77,0 8.51,9.45 48° | ang 11.77,0 8.51,9.45 0,0 71° | tag 0,0 sw A | tag 11.77,0 se B | tag 8.51,9.45 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $AC$.",
       "sol": [
        {
         "p": "$BC$ is opposite angle $A$, so there is a complete pair. $AC$ is opposite angle $B$."
        },
        {
         "w": "$\\dfrac{AC}{\\sin 71^\\circ} = \\dfrac{10}{\\sin 48^\\circ}$",
         "r": "Match each side with the angle opposite it.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = 10$, $A = 48^\\circ$, $b = AC$, $B = 71^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AC = \\dfrac{10\\sin 71^\\circ}{\\sin 48^\\circ} = 12.7$ $(12.723\\ldots)$ cm",
         "r": "Multiply both sides by $\\sin 71^\\circ$.",
         "m": "A1"
        },
        {
         "k": "The larger angle, $71^\\circ$, is opposite the longer of these two sides."
        }
       ],
       "ans": "$12.7$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $AB$.",
       "sol": [
        {
         "p": "$AB$ is opposite angle $C$, which is not given yet."
        },
        {
         "w": "$C = 180^\\circ - 48^\\circ - 71^\\circ = 61^\\circ$",
         "r": "Subtract the two known angles from $180^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$A = 48^\\circ$, $B = 71^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$AB = \\dfrac{10\\sin 61^\\circ}{\\sin 48^\\circ}$",
         "r": "Use the same known pair again.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$c = AB$, $C = 61^\\circ$, $a = 10$, $A = 48^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AB = 11.8$ $(11.769\\ldots)$ cm",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "In order of size, the angles $48^\\circ$, $61^\\circ$, $71^\\circ$ face $10$, $11.8$, $12.7$."
        }
       ],
       "ans": "$11.8$ cm"
      }
     ],
     "marks": 5
    },
    {
     "id": "t6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two sightings",
     "stem": "Points $A$ and $B$ are $200$ m apart on a straight bank. The angles to a tree $C$ across the river are $52^\\circ$ at $A$ and $68^\\circ$ at $B$.\n\n[[geo auto | poly 0,0 200,0 131.8,168.7 | side 200,0 0,0 200 m | ang 0,0 200,0 131.8,168.7 52° | ang 200,0 131.8,168.7 0,0 68° | tag 0,0 sw A | tag 200,0 se B | tag 131.8,168.7 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance from $A$ to the tree.",
       "sol": [
        {
         "p": "Find the third angle, then use the sine relation."
        },
        {
         "w": "$C = 180^\\circ - 52^\\circ - 68^\\circ = 60^\\circ$",
         "r": "The angles of a triangle add to a straight angle.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{AC}{\\sin 68^\\circ} = \\dfrac{200}{\\sin 60^\\circ}$",
         "r": "Match each side with its opposite angle.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           ""
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AC \\approx 214$ m",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "The largest angle, $68^\\circ$, faces the longest side."
        }
       ],
       "ans": "$214$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the width of the river, the distance from $C$ to the line $AB$.",
       "sol": [
        {
         "p": "Drop a height from the tree to the bank."
        },
        {
         "f": "[[geo auto 230 210 | poly 0,0 200,0 131.8,168.7 | dash 131.8,0 131.8,168.7 | rt 131.8,0 200,0 131.8,168.7 | side 0,0 131.8,168.7 214 m | ang 0,0 200,0 131.8,168.7 52° | tag 131.8,75 e ? | tag 0,0 sw A | tag 200,0 se B | tag 131.8,168.7 n C]]",
         "c": "The width is the side opposite $52^\\circ$ in the left right triangle."
        },
        {
         "w": "Width $= AC\\sin 52^\\circ$",
         "r": "Use the right triangle below $C$.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           ""
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$\\approx 169$ m",
         "r": "Evaluate with the unrounded length.",
         "m": "A1"
        },
        {
         "k": "The width is shorter than the slanted distance."
        }
       ],
       "ans": "$169$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "t6-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A tower from two places",
     "stem": "From a point $A$ on level ground, the angle of elevation of the top $T$ of a tower is $28^\\circ$. From $B$, which is $60$ m closer to the tower, it is $41^\\circ$. The foot of the tower is $F$.\n\n[[geo auto | poly 0,0 154.5,0 154.5,82.15 | seg 60,0 154.5,82.15 | rt 154.5,0 0,0 154.5,82.15 | side 60,0 0,0 60 m | ang 0,0 154.5,0 154.5,82.15 28° | ang 60,0 154.5,0 154.5,82.15 41° | tag 0,0 sw A | tag 60,0 s B | tag 154.5,0 se F | tag 154.5,82.15 ne T]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that angle $ATB = 13^\\circ$.",
       "sol": [
        {
         "p": "Look at triangle $ABT$. Its angle at $B$ is on a straight line with $41^\\circ$."
        },
        {
         "w": "$\\angle ABT = 180^\\circ - 41^\\circ = 139^\\circ$",
         "r": "Subtract from a straight angle.",
         "m": "M1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "one angle is $41^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "w": "$\\angle ATB = 180^\\circ - 28^\\circ - 139^\\circ = 13^\\circ$",
         "r": "Use the angles of triangle $ABT$.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$A = 28^\\circ$, $B = 139^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "The exterior angle at $B$ equals the two far angles together: $28^\\circ + 13^\\circ = 41^\\circ$."
        }
       ],
       "ans": "$\\angle ATB = 13^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the distance $BT$.",
       "sol": [
        {
         "p": "In triangle $ABT$, the $60$ m side is opposite $13^\\circ$. That is the complete pair."
        },
        {
         "w": "$\\dfrac{BT}{\\sin 28^\\circ} = \\dfrac{60}{\\sin 13^\\circ}$",
         "r": "$BT$ is opposite the $28^\\circ$ angle at $A$.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = BT$, $A = 28^\\circ$, $b = 60$, $B = 13^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$BT = \\dfrac{60\\sin 28^\\circ}{\\sin 13^\\circ}$",
         "r": "Multiply both sides by $\\sin 28^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$BT = 125$ $(125.21\\ldots)$ m",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "$28^\\circ$ is a little more than twice $13^\\circ$, and $125$ is a little more than twice $60$."
        }
       ],
       "ans": "$125$ m"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the height of the tower.",
       "sol": [
        {
         "p": "Triangle $BFT$ has a right angle, and you now know its hypotenuse."
        },
        {
         "w": "$FT = 125.21\\ldots \\times \\sin 41^\\circ$",
         "r": "The height is opposite the $41^\\circ$ angle.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "$\\theta = 41^\\circ$, hypotenuse $BT$, opposite $FT$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$FT = 82.2$ $(82.151\\ldots)$ m",
         "r": "Use the unrounded length.",
         "m": "A1"
        },
        {
         "k": "$BF = \\dfrac{82.15}{\\tan 41^\\circ} = 94.5$ m, and $\\dfrac{82.15}{60 + 94.5}$ is $\\tan 28^\\circ$."
        }
       ],
       "ans": "$82.2$ m"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "The ambiguous case",
   "skills": "6.06",
   "topic": "Sine rule",
   "uses": [
    3
   ],
   "goal": "Decide when two different triangles fit the same information, and find both.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t6-p4-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In triangle $ABC$, $A = 30^\\circ$, $a = 5$ and $b = 8$. How many triangles fit?",
     "opts": [
      {
       "t": "$0$",
       "fb": "A sine of $0.8$ is possible.",
       "ok": false,
       "y": "Thought no angle exists."
      },
      {
       "t": "$1$",
       "fb": "The obtuse angle also fits.",
       "ok": false,
       "y": "Took only the calculator angle."
      },
      {
       "t": "$3$",
       "fb": "A sine has at most two angles in a triangle.",
       "ok": false,
       "y": "Counted an extra angle."
      },
      {
       "t": "$2$",
       "fb": "$\\sin B = 0.8$ gives two angles that work.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find $\\sin B$ and test both angles with that sine."
      },
      {
       "f": "[[geo auto 300 150 | poly 0,0 9.93,0 6.93,4 | seg 6.93,4 3.93,0 | ang 0,0 9.93,0 6.93,4 30° | side 0,0 6.93,4 8 | side 6.93,4 9.93,0 5 | tag 5.5,2 e 5 | tag 0,0 sw A | tag 3.93,0 s B | tag 9.93,0 se B | tag 6.93,4 n C]]",
       "c": "The side of $5$ can swing to two places on the base."
      },
      {
       "w": "$\\sin B = \\dfrac{8\\sin 30^\\circ}{5} = 0.8$, so $B \\approx 53^\\circ$ or $127^\\circ$",
       "r": "Both leave room for angle $C$.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         ""
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "Adding $30^\\circ$ to $127^\\circ$ stays under $180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p4-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which information about a triangle can lead to two different triangles?",
     "opts": [
      {
       "t": "Three sides",
       "fb": "Three sides fix the shape.",
       "ok": false,
       "y": "Thought that sides alone leave the angles free."
      },
      {
       "t": "Two sides and the angle between them",
       "fb": "The third side is then fixed.",
       "ok": false,
       "y": "Mixed up the two ways of knowing two sides and an angle."
      },
      {
       "t": "Two sides and an angle that is not between them",
       "fb": "The free side can swing to two positions.",
       "ok": true
      },
      {
       "t": "Two angles and the side between them",
       "fb": "The two other sides can meet at one point only.",
       "ok": false,
       "y": "Thought that knowing one side is never enough."
      }
     ],
     "sol": [
      {
       "p": "Imagine building the triangle. Look for a side that can swing and hit the base in two places."
      },
      {
       "f": "[[geo auto | poly 0,0 9.2,0 5.52,4.31 | side 5.52,4.31 9.2,0 5 | side 0,0 5.52,4.31 7 | ang 0,0 9.2,0 5.52,4.31 38° | seg 5.52,4.31 2.98,0 | side 5.52,4.31 2.98,0 5]]",
       "c": "The side of length $5$ is not next to the $38^\\circ$ angle, so it reaches the base in two places."
      },
      {
       "w": "Two sides and an angle that is not between them",
       "r": "Name the information in the picture.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$A = 38^\\circ$, the known angle"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "The law of cosines has a single positive answer when the angle is between the sides, so that case is never double."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In triangle $ABC$, $A = 110^\\circ$, $a = 15$ and $b = 9$. Your calculator gives $B = 34.3^\\circ$. How many triangles are there?",
     "opts": [
      {
       "t": "One",
       "fb": "The other angle, $145.7^\\circ$, does not fit beside $110^\\circ$.",
       "ok": true
      },
      {
       "t": "None",
       "fb": "$\\sin B = 0.56$ is less than $1$, so an angle exists.",
       "ok": false,
       "y": "Thought that an obtuse angle makes the triangle impossible."
      },
      {
       "t": "Two",
       "fb": "$110^\\circ + 145.7^\\circ$ is already more than $180^\\circ$.",
       "ok": false,
       "y": "Always counted the obtuse angle without testing it."
      },
      {
       "t": "It cannot be decided",
       "fb": "The angle sum decides it.",
       "ok": false,
       "y": "Did not test the second angle."
      }
     ],
     "sol": [
      {
       "p": "The sine rule always suggests a second angle. Test it with the angle sum of the triangle."
      },
      {
       "w": "$180^\\circ - 34.3^\\circ = 145.7^\\circ$",
       "r": "Find the other angle with the same sine.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$B = 34.3^\\circ$, $A = 110^\\circ$"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "w": "$110^\\circ + 145.7^\\circ = 255.7^\\circ > 180^\\circ$",
       "r": "Add it to the known angle.",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "only $180^\\circ$ is available"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "A triangle can have at most one obtuse angle, and $A$ is already obtuse."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A second angle",
     "stem": "In triangle $ABC$, $\\sin B = 0.6$ and $A = 50^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the two possible values of $B$, to 1 decimal place.",
       "sol": [
        {
         "p": "The calculator gives the acute angle. The obtuse one has the same sine."
        },
        {
         "w": "$B = \\sin^{-1}(0.6) = 36.9^\\circ$ $(36.869\\ldots)$",
         "r": "Use the inverse sine.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.6$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$B = 180^\\circ - 36.869\\ldots^\\circ = 143.1^\\circ$",
         "r": "Subtract from $180^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Ambiguous case",
           "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
           "$k = 0.6$"
          ]
         ],
         "y": "Supplementary angles have the same sine."
        },
        {
         "k": "$\\sin 143.1^\\circ = 0.600$ on the calculator."
        }
       ],
       "ans": "$36.9^\\circ$ or $143.1^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which of these values fit in the triangle? Give a reason.",
       "sol": [
        {
         "p": "The angles of the triangle must leave something for $C$."
        },
        {
         "w": "$50^\\circ + 36.9^\\circ < 180^\\circ$, so $B = 36.9^\\circ$ fits",
         "r": "Add the known angle to the first value.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$A = 50^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$50^\\circ + 143.1^\\circ > 180^\\circ$, so $B = 143.1^\\circ$ does not",
         "r": "Do the same for the second value.",
         "m": "R1"
        },
        {
         "k": "The first value leaves $C = 93.1^\\circ$. The second would make $C$ negative."
        }
       ],
       "ans": "Only $36.9^\\circ$, because $50^\\circ + 143.1^\\circ$ is more than $180^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t6-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two triangles",
     "stem": "In triangle $ABC$, $A = 40^\\circ$, $BC = 9$ cm and $AC = 12$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that there are two possible values of angle $B$, and find them.",
       "sol": [
        {
         "p": "$BC$ and angle $A$ are a complete pair. The known angle is not between the known sides, so look out for a second answer."
        },
        {
         "w": "$\\sin B = \\dfrac{12\\sin 40^\\circ}{9} = 0.857\\ldots$",
         "r": "Use the pair $BC$ and $A$ to find $\\sin B$.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = 9$, $A = 40^\\circ$, $b = 12$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$B = 59.0^\\circ$ $(58.987\\ldots)$ or $B = 121.0^\\circ$ $(121.01\\ldots)$",
         "r": "Find the acute angle, then subtract it from $180^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Ambiguous case",
           "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
           "$k = 0.857\\ldots$"
          ]
         ],
         "y": "Supplementary angles have the same sine."
        },
        {
         "w": "$40^\\circ + 121.0^\\circ = 161.0^\\circ < 180^\\circ$, so both fit",
         "r": "Test the larger angle with the angle sum.",
         "m": "R1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$A = 40^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "The height from $C$ is $12\\sin 40^\\circ = 7.71$ cm. Since $9$ is between $7.71$ and $12$, the side reaches the base twice."
        }
       ],
       "ans": "$59.0^\\circ$ or $121.0^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw both triangles in one sketch.",
       "sol": [
        {
         "p": "Draw $A$ and $AC$ first. Then swing the $9$ cm side from $C$ down to the base."
        },
        {
         "w": "Fix angle $A$ and the side $AC = 12$ cm",
         "r": "These are the same in both triangles.",
         "m": "M1"
        },
        {
         "w": "[[geo auto | poly 0,0 13.83,0 9.19,7.71 | side 9.19,7.71 13.83,0 9 cm | side 0,0 9.19,7.71 12 cm | ang 0,0 13.83,0 9.19,7.71 40° | tag 0,0 w A | tag 13.83,0 se B | tag 9.19,7.71 n C | seg 9.19,7.71 4.56,0 | side 9.19,7.71 4.56,0 9 cm | tag 4.56,0 s B′]]",
         "r": "Mark the two places where the $9$ cm side meets the base.",
         "m": "A1",
         "rules": [
          [
           "Ambiguous case",
           "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
           "the two positions are $B$ and $B'$"
          ]
         ],
         "y": "Supplementary angles have the same sine."
        },
        {
         "k": "The two $9$ cm sides and the base between them make an isosceles triangle, so its base angles are equal."
        }
       ],
       "ans": "Two triangles that share $A$ and $C$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the shorter possible length of $AB$.",
       "sol": [
        {
         "p": "The shorter base belongs to the triangle with the obtuse angle at $B$. Find its angle $C$ first."
        },
        {
         "w": "$C = 180^\\circ - 40^\\circ - 121.01\\ldots^\\circ = 18.98\\ldots^\\circ$",
         "r": "Use the obtuse value of $B$.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$A = 40^\\circ$, $B = 121.01\\ldots^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$AB = \\dfrac{9\\sin 18.98\\ldots^\\circ}{\\sin 40^\\circ}$",
         "r": "$AB$ is opposite $C$.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$c = AB$, $a = 9$, $A = 40^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AB = 4.56$ $(4.5554\\ldots)$ cm",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "$12\\cos 40^\\circ - 9\\cos 58.99^\\circ = 9.19 - 4.64$, which is $4.55$."
        }
       ],
       "ans": "$4.56$ cm"
      }
     ],
     "marks": 8
    },
    {
     "id": "t6-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two possible triangles",
     "stem": "In triangle $ABC$, $A = 35^\\circ$, $b = AC = 10$ and $a = BC = 7$.\n\n[[geo auto | poly 0,0 12.2,0 8.19,5.74 | seg 8.19,5.74 4.18,0 | ang 0,0 12.2,0 8.19,5.74 35° | side 0,0 8.19,5.74 10 | side 8.19,5.74 12.2,0 7 | tag 0,0 sw A | tag 4.18,0 s B | tag 12.2,0 se B′ | tag 8.19,5.74 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the two possible sizes of angle $B$.",
       "sol": [
        {
         "p": "One side does not fix the angle, so test both sines."
        },
        {
         "w": "$\\sin B = \\dfrac{10\\sin 35^\\circ}{7} \\approx 0.8194$",
         "r": "Use the sine relation.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           ""
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$B \\approx 55.0^\\circ$",
         "r": "The calculator angle.",
         "m": "A1"
        },
        {
         "w": "$B \\approx 125.0^\\circ$",
         "r": "Its supplement also works, since $35 + 125 < 180$.",
         "m": "A1",
         "rules": [
          [
           "Ambiguous case",
           "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
           ""
          ]
         ],
         "y": "Supplementary angles have the same sine."
        },
        {
         "k": "The two angles add to $180^\\circ$."
        }
       ],
       "ans": "$55.0^\\circ$ or $125.0^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the two possible lengths of side $AB$.",
       "sol": [
        {
         "p": "Find angle $C$ in each case, then use the sine relation."
        },
        {
         "w": "$C \\approx 90.0^\\circ$ or $20.0^\\circ$",
         "r": "Subtract the other two angles from $180^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$AB = \\dfrac{7\\sin C}{\\sin 35^\\circ}$",
         "r": "Sine relation for the third side.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           ""
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AB \\approx 12.2$ or $4.18$",
         "r": "Evaluate both.",
         "m": "A1"
        },
        {
         "k": "The longer side goes with the larger angle at $C$."
        }
       ],
       "ans": "$12.2$ or $4.18$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which length $a = BC$ would there be exactly one right triangle?",
       "sol": [
        {
         "p": "The single case is when $BC$ just reaches the line $AB$."
        },
        {
         "f": "[[geo auto 250 170 | poly 0,0 8.19,0 8.19,5.74 | rt 8.19,0 0,0 8.19,5.74 | side 0,0 8.19,5.74 10 | side 8.19,5.74 8.19,0 a | ang 0,0 8.19,0 8.19,5.74 35° | tag 0,0 sw A | tag 8.19,0 se B | tag 8.19,5.74 n C]]",
         "c": "The shortest side that reaches the base meets it at a right angle."
        },
        {
         "w": "$a = 10\\sin 35^\\circ$",
         "r": "The height from $C$ to the line.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           ""
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$\\approx 5.74$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "Any shorter side would not reach the line."
        }
       ],
       "ans": "$5.74$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Problems that need both laws",
   "skills": "6.04",
   "topic": "Applications",
   "uses": [
    1,
    2,
    3
   ],
   "goal": "Choose the right rule at each step, and link two triangles that share a side.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t6-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know the three sides of a triangle and want all of its angles. Which rule must come first?",
     "opts": [
      {
       "t": "The law of sines",
       "fb": "It needs one angle and the side opposite it.",
       "ok": false,
       "y": "Started with a rule that has no complete pair."
      },
      {
       "t": "The area formula with sine",
       "fb": "The area is not known.",
       "ok": false,
       "y": "Used a formula with two unknowns."
      },
      {
       "t": "The angle sum of a triangle",
       "fb": "No angle is known yet.",
       "ok": false,
       "y": "Used the angle sum before finding any angle."
      },
      {
       "t": "The law of cosines",
       "fb": "It is the only one that works with no angle known.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Check what each rule needs before it can start."
      },
      {
       "w": "Three sides and no angle: $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$",
       "r": "Use the rule that links three sides with one angle, solved for the angle.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$c$ is the side opposite the angle you want"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "After one angle is found there is a complete pair, and then the law of sines can be used too."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In the diagram, $BD$ is a side of both triangles. You want $CD$. What should you find first?\n\n[[geo auto | poly 0,0 10,0 6,5.2 | poly 10,0 6,5.2 13,7 | side 10,0 0,0 10 | side 0,0 6,5.2 8 | tag 0,0 sw A | tag 10,0 se B | tag 6,5.2 nw D | tag 13,7 ne C | ang 0,0 10,0 6,5.2 41° | ang 10,0 13,7 6,5.2 61° | ang 13,7 6,5.2 10,0 52°]]",
     "opts": [
      {
       "t": "$CD$, with the law of cosines in triangle $BCD$",
       "fb": "That needs two sides of triangle $BCD$.",
       "ok": false,
       "y": "Used a rule before its values were known."
      },
      {
       "t": "$BD$, with the law of sines in triangle $ABD$",
       "fb": "Triangle $ABD$ has no complete pair.",
       "ok": false,
       "y": "Used the law of sines when the angle is between the known sides."
      },
      {
       "t": "$CD$, with the law of sines in triangle $BCD$",
       "fb": "No side of triangle $BCD$ is known yet.",
       "ok": false,
       "y": "Started in the triangle with no known side."
      },
      {
       "t": "$BD$, with the law of cosines in triangle $ABD$",
       "fb": "Then $BD$ and the $52^\\circ$ angle are a complete pair in triangle $BCD$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start in the triangle where you know more, and look for the side that the triangles share."
      },
      {
       "w": "In triangle $ABD$: two sides and the angle between them",
       "r": "List what is known in the first triangle.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 10$, $b = 8$, $C = 41^\\circ$, $c = BD$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "In triangle $BCD$: $BD$ is opposite $52^\\circ$, and $CD$ is opposite $61^\\circ$",
       "r": "Use the shared side as the known side of the second triangle.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = BD$, $A = 52^\\circ$, $b = CD$, $B = 61^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "Triangle $BCD$ has two angles but no side at the start, so nothing can be found there before $BD$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a triangle, $a = 5$, $b = 7$ and $c = 11$. A student finds $A$ correctly with the law of cosines, then uses the law of sines and gets $C = 47.8^\\circ$. What is wrong?",
     "opts": [
      {
       "t": "$C$ should be $42.2^\\circ$",
       "fb": "$C$ is opposite the longest side, so it is the largest angle.",
       "ok": false,
       "y": "Subtracted from $90^\\circ$ instead of $180^\\circ$."
      },
      {
       "t": "The law of sines cannot be used after the law of cosines",
       "fb": "It can, but the inverse sine shows only acute angles.",
       "ok": false,
       "y": "Blamed the rule instead of the inverse sine."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test the largest angle: $25 + 49$ is less than $121$.",
       "ok": false,
       "y": "Accepted the acute angle that the calculator shows."
      },
      {
       "t": "$C$ is obtuse, so it is $132.2^\\circ$",
       "fb": "$5^2 + 7^2 < 11^2$, so the largest angle is more than $90^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The inverse sine never shows an obtuse angle. Test whether the largest angle should be one."
      },
      {
       "w": "$5^2 + 7^2 = 74$ and $11^2 = 121$",
       "r": "Compare the squares of the sides.",
       "rules": [
        [
         "Acute and obtuse test",
         "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
         "the longest side is $11$"
        ]
       ],
       "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
      },
      {
       "w": "$C = 180^\\circ - 47.8^\\circ = 132.2^\\circ$",
       "r": "The angle is obtuse, so take the other angle with the same sine.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$k = \\sin 47.8^\\circ$"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "The law of cosines gives $\\cos C = \\dfrac{25 + 49 - 121}{70} = -0.671$, so $C = 132.2^\\circ$ at once."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A side, then an angle",
     "stem": "In triangle $ABC$, $AB = 10$ cm, $AC = 7$ cm and $A = 65^\\circ$.\n\n[[geo auto | poly 0,0 10,0 2.96,6.34 | side 10,0 0,0 10 cm | side 0,0 2.96,6.34 7 cm | ang 0,0 10,0 2.96,6.34 65° | tag 0,0 sw A | tag 10,0 e B | tag 2.96,6.34 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $BC$.",
       "sol": [
        {
         "p": "The known angle is between the known sides, so one rule fits."
        },
        {
         "w": "$BC^2 = 10^2 + 7^2 - 2(10)(7)\\cos 65^\\circ = 89.83\\ldots$",
         "r": "Substitute the two sides and the angle.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 10$, $b = 7$, $C = 65^\\circ$, $c = BC$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$BC = 9.48$ $(9.4780\\ldots)$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "With a right angle at $A$ the side would be $12.2$, so an acute angle should give less."
        }
       ],
       "ans": "$9.48$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find angle $B$.",
       "sol": [
        {
         "p": "Now $BC$ and angle $A$ are a complete pair. Angle $B$ is opposite the $7$ cm side."
        },
        {
         "w": "$\\dfrac{\\sin B}{7} = \\dfrac{\\sin 65^\\circ}{9.4780\\ldots}$",
         "r": "Write the law of sines with the sines on top.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = 9.4780\\ldots$, $A = 65^\\circ$, $b = 7$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$\\sin B = 0.6693\\ldots$",
         "r": "Multiply both sides by $7$.",
         "m": "M1"
        },
        {
         "w": "$B = 42.0^\\circ$ $(42.017\\ldots)$",
         "r": "Use the inverse sine. $B$ is acute, because $7$ cm is the shortest side.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.6693\\ldots$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "That leaves $73.0^\\circ$ for $C$, opposite the longest side, $10$ cm."
        }
       ],
       "ans": "$42.0^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two legs of a hike",
     "stem": "A hiker walks $12$ km from $A$ to $B$ on a bearing of $050^\\circ$. The hiker then walks $9$ km from $B$ to $C$ on a bearing of $130^\\circ$.\n\n[[geo auto | seg 0,0 9.193,7.713 16.087,1.928 | dash 0,0 16.087,1.928 | north 0,0 7 | north 9.193,7.713 5 | side 0,0 9.193,7.713 12 km | side 9.193,7.713 16.087,1.928 9 km | bear 0,0 50 050° | bear 9.193,7.713 130 130° | tag 0,0 sw A | tag 9.193,7.713 w B | tag 16.087,1.928 se C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that angle $ABC = 100^\\circ$.",
       "sol": [
        {
         "p": "The two north lines are parallel. Move the $50^\\circ$ angle to $B$, then look at the angles around $B$."
        },
        {
         "w": "The angle between $BA$ and the line due south of $B$ is $50^\\circ$",
         "r": "The north line at $A$ and the south line at $B$ are parallel.",
         "m": "M1",
         "rules": [
          [
           "Alternate angles",
           "a line crossing two parallel lines makes equal alternate angles",
           "both angles are $50^\\circ$"
          ]
         ],
         "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
        },
        {
         "w": "$\\angle ABC = 50^\\circ + (180^\\circ - 130^\\circ) = 100^\\circ$",
         "r": "Add the angle from south to $BC$.",
         "m": "A1"
        },
        {
         "k": "Turning from a bearing of $050^\\circ$ to $130^\\circ$ is a turn of $80^\\circ$, and $180^\\circ - 80^\\circ = 100^\\circ$."
        }
       ],
       "ans": "$\\angle ABC = 100^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the distance $AC$.",
       "sol": [
        {
         "p": "Two sides and the angle between them are known in triangle $ABC$."
        },
        {
         "w": "$AC^2 = 12^2 + 9^2 - 2(12)(9)\\cos 100^\\circ$",
         "r": "Substitute into the law of cosines.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 12$, $b = 9$, $C = 100^\\circ$, $c = AC$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$AC^2 = 262.5\\ldots$",
         "r": "The cosine is negative, so the last term is added.",
         "m": "A1"
        },
        {
         "w": "$AC = 16.2$ $(16.202\\ldots)$ km",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The straight path is shorter than the $21$ km that the hiker walked."
        }
       ],
       "ans": "$16.2$ km"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the bearing of $C$ from $A$.",
       "sol": [
        {
         "p": "The bearing is $50^\\circ$ plus angle $BAC$, so find that angle."
        },
        {
         "w": "$\\sin BAC = \\dfrac{9\\sin 100^\\circ}{16.202\\ldots}$",
         "r": "$BC$ is opposite the angle at $A$.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = 9$, $b = 16.202\\ldots$, $B = 100^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$\\angle BAC = 33.2^\\circ$ $(33.164\\ldots)$",
         "r": "Use the inverse sine.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.5470\\ldots$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$50^\\circ + 33.2^\\circ = 83.2^\\circ$, so the bearing is $083^\\circ$",
         "r": "Add the first bearing and write three figures.",
         "m": "A1"
        },
        {
         "k": "$C$ is $16.1$ km east and only $1.9$ km north of $A$, so a bearing just under $090^\\circ$ makes sense."
        }
       ],
       "ans": "$083^\\circ$"
      }
     ],
     "marks": 8
    },
    {
     "id": "t6-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A four-sided field",
     "stem": "A field $ABCD$ has $AB = 80$ m, $BC = 110$ m, $CD = 100$ m and $DA = 90$ m. Angle $B = 95^\\circ$.\n\n[[geo auto | poly 0,0 110,0 72.1,92.5 -6.97,79.7 | dash 110,0 -6.97,79.7 | side 110,0 0,0 110 m | side 72.1,92.5 110,0 100 m | side -6.97,79.7 72.1,92.5 90 m | side 0,0 -6.97,79.7 80 m | ang 0,0 110,0 -6.97,79.7 95° | tag 0,0 sw B | tag 110,0 se C | tag 72.1,92.5 ne D | tag -6.97,79.7 nw A]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the length of the diagonal $AC$.",
       "sol": [
        {
         "p": "$AC$ is the third side of triangle $ABC$, and the angle at $B$ is between the known sides."
        },
        {
         "w": "$AC^2 = 80^2 + 110^2 - 2(80)(110)\\cos 95^\\circ$",
         "r": "Substitute into the law of cosines.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 80$, $b = 110$, $C = 95^\\circ$, $c = AC$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$AC^2 = 20\\,033.9\\ldots$",
         "r": "Work out the right side.",
         "m": "A1"
        },
        {
         "w": "$AC = 142$ $(141.54\\ldots)$ m",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "A right angle at $B$ would give $136$ m, and $95^\\circ$ is a little wider."
        }
       ],
       "ans": "$142$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find angle $D$.",
       "sol": [
        {
         "p": "Triangle $ACD$ now has three known sides."
        },
        {
         "w": "$\\cos D = \\dfrac{90^2 + 100^2 - 20\\,033.9\\ldots}{2(90)(100)}$",
         "r": "Solve the law of cosines for the angle. $AC$ is opposite $D$.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 90$, $b = 100$, $c = AC$, $C = D$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$\\cos D = -0.1074\\ldots$",
         "r": "A negative cosine means that $D$ is obtuse.",
         "m": "A1"
        },
        {
         "w": "$D = 96.2^\\circ$ $(96.167\\ldots)$",
         "r": "Use the inverse cosine.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = -0.1074\\ldots$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "$90^2 + 100^2 = 18\\,100$ is less than $AC^2$, so an angle over $90^\\circ$ is right."
        }
       ],
       "ans": "$96.2^\\circ$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of the field, to the nearest $10$ m$^2$.",
       "sol": [
        {
         "p": "The diagonal cuts the field into two triangles. Each has two known sides and the angle between them."
        },
        {
         "w": "$\\dfrac12 (80)(110)\\sin 95^\\circ = 4383.2\\ldots$",
         "r": "Find the area of triangle $ABC$.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 80$, $b = 110$, $C = 95^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$\\dfrac12 (90)(100)\\sin 96.167\\ldots^\\circ = 4473.9\\ldots$",
         "r": "Find the area of triangle $ACD$.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 90$, $b = 100$, $C = D$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$8857.2\\ldots$, so about $8860$ m$^2$",
         "r": "Add the two areas and round.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "two triangles"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "The field is close to a rectangle of about $85$ m by $105$ m, which has an area of $8925$ m$^2$."
        }
       ],
       "ans": "$8860$ m$^2$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Sine and cosine of related angles",
   "skills": "N6.5",
   "topic": "Related angles",
   "uses": [],
   "goal": "Use one known value to write the sine or cosine of a supplementary, complementary or negative angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t6-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\sin 155^\\circ$?",
     "opts": [
      {
       "t": "$\\sin 65^\\circ$",
       "fb": "$155^\\circ$ and $65^\\circ$ do not add to $180^\\circ$.",
       "ok": false,
       "y": "Subtracted $90^\\circ$ instead of subtracting from $180^\\circ$."
      },
      {
       "t": "$-\\sin 25^\\circ$",
       "fb": "The sine is positive for every angle between $0^\\circ$ and $180^\\circ$.",
       "ok": false,
       "y": "Gave the sine the sign change that the cosine has."
      },
      {
       "t": "$\\cos 25^\\circ$",
       "fb": "That is $\\sin 65^\\circ$, or $\\sin 115^\\circ$.",
       "ok": false,
       "y": "Mixed up supplementary and complementary angles."
      },
      {
       "t": "$\\sin 25^\\circ$",
       "fb": "$155^\\circ$ and $25^\\circ$ add to $180^\\circ$, and supplementary angles have equal sines.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$155^\\circ$ is obtuse. Look for the acute angle at the same height on the unit circle."
      },
      {
       "f": "[[geo auto | circ 0,0 5 | seg -5.6,0 5.6,0 | seg 0,0 4.53,2.11 | seg 0,0 -4.53,2.11 | dash -4.53,2.11 4.53,2.11 | ang 0,0 5,0 4.53,2.11 25° | dot 4.53,2.11 | dot -4.53,2.11 | tag -4.53,2.11 w 155° | tag 4.53,2.11 e 25°]]",
       "c": "The two points are mirror images, so they have the same height."
      },
      {
       "w": "$\\sin 155^\\circ = \\sin(180^\\circ - 155^\\circ) = \\sin 25^\\circ$",
       "r": "Subtract from $180^\\circ$ and keep the sign.",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 25^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "An easy pair works the same way: $\\sin 150^\\circ$ and $\\sin 30^\\circ$ are both $\\dfrac12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "It is given that $\\cos 40^\\circ = k$. What is $\\cos 140^\\circ$?",
     "opts": [
      {
       "t": "$180 - k$",
       "fb": "The $180$ belongs to the angles, not to their cosines.",
       "ok": false,
       "y": "Subtracted the value from $180$."
      },
      {
       "t": "$k$",
       "fb": "The point at $140^\\circ$ is on the left side, where the cosine is negative.",
       "ok": false,
       "y": "Used the rule for the sine."
      },
      {
       "t": "$1 - k$",
       "fb": "$\\cos 140^\\circ$ is negative, and $1 - k$ is positive.",
       "ok": false,
       "y": "Mixed this up with an identity that contains $1$."
      },
      {
       "t": "$-k$",
       "fb": "Supplementary angles have opposite cosines.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$40^\\circ$ and $140^\\circ$ add to $180^\\circ$. Decide whether the sign changes."
      },
      {
       "w": "$\\cos 140^\\circ = \\cos(180^\\circ - 40^\\circ) = -\\cos 40^\\circ$",
       "r": "Use the rule for supplementary angles.",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 40^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "$-k$",
       "r": "Replace $\\cos 40^\\circ$ by $k$."
      },
      {
       "k": "$k$ is positive because $40^\\circ$ is acute, and an obtuse angle needs a negative cosine."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which statement is true for every angle $\\theta$?",
     "opts": [
      {
       "t": "$\\cos(-\\theta) = \\cos\\theta$ and $\\sin(-\\theta) = -\\sin\\theta$",
       "fb": "Turning the other way changes the height but not the distance across.",
       "ok": true
      },
      {
       "t": "$\\cos(-\\theta) = -\\cos\\theta$ and $\\sin(-\\theta) = \\sin\\theta$",
       "fb": "Test $\\theta = 60^\\circ$: $\\cos(-60^\\circ) = \\dfrac12$.",
       "ok": false,
       "y": "Swapped the two rules."
      },
      {
       "t": "$\\cos(-\\theta) = -\\cos\\theta$ and $\\sin(-\\theta) = -\\sin\\theta$",
       "fb": "The points at $\\theta$ and $-\\theta$ have the same $x$-coordinate.",
       "ok": false,
       "y": "Took the minus sign out of both."
      },
      {
       "t": "$\\cos(-\\theta) = \\cos\\theta$ and $\\sin(-\\theta) = \\sin\\theta$",
       "fb": "The points are on opposite sides of the $x$-axis.",
       "ok": false,
       "y": "Ignored the minus sign in both."
      }
     ],
     "sol": [
      {
       "p": "On the unit circle, a negative angle turns clockwise. Compare the two points."
      },
      {
       "f": "[[geo auto | circ 0,0 5 | seg -5.6,0 5.6,0 | seg 0,0 4.1,2.87 | seg 0,0 4.1,-2.87 | dash 4.1,2.87 4.1,-2.87 | dot 4.1,2.87 | dot 4.1,-2.87 | tag 4.1,2.87 ne θ | tag 4.1,-2.87 se −θ]]",
       "c": "The points at $\\theta$ and $-\\theta$ are mirror images in the $x$-axis."
      },
      {
       "w": "The $x$-coordinates match, and the $y$-coordinates have opposite signs",
       "r": "The cosine is $x$ and the sine is $y$.",
       "rules": [
        [
         "Negative angles",
         "$\\sin(-\\theta) = -\\sin\\theta$ and $\\cos(-\\theta) = \\cos\\theta$",
         "the points at $\\theta$ and $-\\theta$"
        ]
       ],
       "y": "A negative angle turns clockwise, so it ends at the mirror image in the $x$-axis. The height changes sign and the distance across stays the same."
      },
      {
       "k": "With $\\theta = 90^\\circ$: $\\cos(-90^\\circ) = 0 = \\cos 90^\\circ$, and $\\sin(-90^\\circ) = -1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t6-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the matching angle",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the obtuse angle $\\theta$ for which $\\sin\\theta = \\sin 37^\\circ$.",
       "sol": [
        {
         "p": "Two angles below $180^\\circ$ share the same sine when they are supplementary."
        },
        {
         "w": "$\\theta = 180^\\circ - 37^\\circ$",
         "r": "Subtract from $180^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Supplementary sine and cosine",
           "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
           "the acute angle is $37^\\circ$"
          ]
         ],
         "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
        },
        {
         "w": "$\\theta = 143^\\circ$",
         "r": "Check that the answer is obtuse.",
         "m": "A1"
        },
        {
         "k": "The two angles add to $180^\\circ$, and $143^\\circ$ lies between $90^\\circ$ and $180^\\circ$."
        }
       ],
       "ans": "$143^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the acute angle $\\alpha$ for which $\\cos\\alpha = \\sin 37^\\circ$.",
       "sol": [
        {
         "p": "The sine of one acute angle in a right triangle is the cosine of the other."
        },
        {
         "w": "$\\alpha = 90^\\circ - 37^\\circ$",
         "r": "Subtract from $90^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Complementary sine and cosine",
           "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
           "$\\theta = 37^\\circ$"
          ]
         ],
         "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
        },
        {
         "w": "$\\alpha = 53^\\circ$",
         "r": "Work out the difference.",
         "m": "A1"
        },
        {
         "k": "A right triangle with angles $37^\\circ$ and $53^\\circ$ has its sides close to $3$, $4$, $5$, and both ratios are about $0.6$."
        }
       ],
       "ans": "$53^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t6-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Writing values with letters",
     "stem": "Let $\\sin 20^\\circ = p$ and $\\cos 20^\\circ = q$. Write each value in terms of $p$ or $q$.\n\n[[geo auto | circ 0,0 5 | seg -5.6,0 5.6,0 | seg 0,0 4.7,1.71 | dash 4.7,1.71 4.7,0 | ang 0,0 5,0 4.7,1.71 20° | dot 4.7,1.71 | tag 4.7,1.71 e (q, p)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$\\sin 160^\\circ$",
       "sol": [
        {
         "p": "$160^\\circ$ and $20^\\circ$ are supplementary."
        },
        {
         "w": "$\\sin 160^\\circ = \\sin 20^\\circ = p$",
         "r": "The sine stays the same.",
         "m": "A1",
         "rules": [
          [
           "Supplementary sine and cosine",
           "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
           "$\\theta = 20^\\circ$"
          ]
         ],
         "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
        },
        {
         "k": "The point at $160^\\circ$ is at the same height as the point at $20^\\circ$."
        }
       ],
       "ans": "$p$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\cos 160^\\circ$",
       "sol": [
        {
         "p": "The point at $160^\\circ$ is the mirror image of $(q, p)$ in the $y$-axis."
        },
        {
         "w": "$\\cos 160^\\circ = -\\cos 20^\\circ = -q$",
         "r": "The cosine changes sign.",
         "m": "A1",
         "rules": [
          [
           "Supplementary sine and cosine",
           "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
           "$\\theta = 20^\\circ$"
          ]
         ],
         "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
        },
        {
         "k": "The point is on the left of the $y$-axis, so a negative answer fits."
        }
       ],
       "ans": "$-q$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$\\cos(-20^\\circ)$",
       "sol": [
        {
         "p": "A clockwise turn of $20^\\circ$ ends the same distance to the right."
        },
        {
         "w": "$\\cos(-20^\\circ) = \\cos 20^\\circ = q$",
         "r": "The cosine does not change.",
         "m": "A1",
         "rules": [
          [
           "Negative angles",
           "$\\sin(-\\theta) = -\\sin\\theta$ and $\\cos(-\\theta) = \\cos\\theta$",
           "$\\theta = 20^\\circ$"
          ]
         ],
         "y": "A negative angle turns clockwise, so it ends at the mirror image in the $x$-axis. The height changes sign and the distance across stays the same."
        },
        {
         "k": "$-20^\\circ$ is in quadrant IV, where the cosine is positive."
        }
       ],
       "ans": "$q$"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "$\\sin 110^\\circ$",
       "sol": [
        {
         "p": "$110^\\circ$ is not $20^\\circ$ away from $180^\\circ$. Make it acute first, then use a right triangle."
        },
        {
         "w": "$\\sin 110^\\circ = \\sin 70^\\circ$",
         "r": "Subtract from $180^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Supplementary sine and cosine",
           "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
           "the angles are $110^\\circ$ and $70^\\circ$"
          ]
         ],
         "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
        },
        {
         "w": "$\\sin 70^\\circ = \\cos 20^\\circ = q$",
         "r": "$70^\\circ$ and $20^\\circ$ add to $90^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Complementary sine and cosine",
           "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
           "$\\theta = 20^\\circ$"
          ]
         ],
         "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
        },
        {
         "k": "$110^\\circ$ is close to $90^\\circ$, so its sine is close to $1$. So is $\\cos 20^\\circ$."
        }
       ],
       "ans": "$q$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t6-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An obtuse angle without a calculator",
     "stem": "In triangle $ABC$, $B$ is obtuse and $\\sin B = \\dfrac35$. The sides are $AB = 10$ cm and $BC = 5$ cm.\n\n[[geo auto | poly 0,0 10,0 -4,3 | side 10,0 0,0 10 cm | side 0,0 -4,3 5 cm | ang 0,0 10,0 -4,3 B | tag 0,0 sw B | tag 10,0 e A | tag -4,3 w C]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the exact area of the triangle.",
       "sol": [
        {
         "p": "The two known sides meet at $B$, so the sine of $B$ is all you need."
        },
        {
         "w": "$\\dfrac12 (10)(5)\\left(\\dfrac35\\right) = 15$ cm$^2$",
         "r": "Substitute the sides and $\\sin B$.",
         "m": "A1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 10$, $b = 5$, $\\sin C = \\dfrac35$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "k": "The height from $C$ to the line $AB$ is $5 \\times \\dfrac35 = 3$, and half of $10 \\times 3$ is $15$."
        }
       ],
       "ans": "$15$ cm$^2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the exact value of $\\cos B$.",
       "sol": [
        {
         "p": "An acute angle with sine $\\dfrac35$ comes from a $3$-$4$-$5$ triangle. $B$ is its supplement."
        },
        {
         "w": "For the acute angle, $\\cos = \\dfrac{\\sqrt{5^2 - 3^2}}{5} = \\dfrac45$",
         "r": "Find the third side of the right triangle.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "hypotenuse $5$, one leg $3$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\cos B = -\\dfrac45$",
         "r": "$B$ is obtuse, so its cosine is negative.",
         "m": "A1",
         "rules": [
          [
           "Supplementary sine and cosine",
           "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
           "$B$ is $180^\\circ$ minus the acute angle"
          ]
         ],
         "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
        },
        {
         "k": "$\\left(\\dfrac35\\right)^2 + \\left(-\\dfrac45\\right)^2 = \\dfrac{9 + 16}{25} = 1$."
        }
       ],
       "ans": "$-\\dfrac45$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the exact length of $AC$.",
       "sol": [
        {
         "p": "Two sides are known, and so is the cosine of the angle between them."
        },
        {
         "w": "$AC^2 = 10^2 + 5^2 - 2(10)(5)\\left(-\\dfrac45\\right)$",
         "r": "Substitute into the law of cosines.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 10$, $b = 5$, $\\cos C = -\\dfrac45$, $c = AC$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$AC^2 = 125 + 80 = 205$",
         "r": "Subtracting a negative number adds it.",
         "m": "A1"
        },
        {
         "w": "$AC = \\sqrt{205}$ cm",
         "r": "Take the square root. $205 = 5 \\times 41$ has no square factor.",
         "m": "A1"
        },
        {
         "k": "$\\sqrt{205} \\approx 14.3$, just less than $10 + 5$, as a wide angle should give."
        }
       ],
       "ans": "$\\sqrt{205}$ cm"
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
   "id": "t6-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression gives the area of the triangle?\n\n[[geo auto | poly 0,0 14,0 -4.23,7.95 | side 14,0 0,0 14 m | side 0,0 -4.23,7.95 9 m | ang 0,0 14,0 -4.23,7.95 118°]]",
   "opts": [
    {
     "t": "$\\dfrac12 (9)(14)$",
     "fb": "That is the area only when the sides are perpendicular.",
     "ok": false,
     "y": "Treated the triangle as a right triangle."
    },
    {
     "t": "$\\dfrac12 (9)(14)\\cos 118^\\circ$",
     "fb": "The cosine is negative here, so this would give a negative area.",
     "ok": false,
     "y": "Used the cosine in the area formula."
    },
    {
     "t": "$(9)(14)\\sin 118^\\circ$",
     "fb": "That is the area of a parallelogram.",
     "ok": false,
     "y": "Left out the $\\dfrac12$."
    },
    {
     "t": "$\\dfrac12 (9)(14)\\sin 118^\\circ$",
     "fb": "The angle is between the two sides, so the formula applies directly.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Two sides are labeled, and the labeled angle is where they meet."
    },
    {
     "w": "$\\text{Area} = \\dfrac12 (9)(14)\\sin 118^\\circ$",
     "r": "Substitute into the area formula.",
     "rules": [
      [
       "Area from two sides and an angle",
       "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
       "$a = 9$, $b = 14$, $C = 118^\\circ$"
      ]
     ],
     "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
    },
    {
     "k": "The value is $55.6$ m$^2$, less than the $63$ m$^2$ that perpendicular sides would give."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A triangle has sides $3$ and $5$ with an angle of $120^\\circ$ between them. What is the third side?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$8$",
     "fb": "Sides do not add directly.",
     "ok": false,
     "y": "Added the two sides."
    },
    {
     "t": "$7$",
     "fb": "$9 + 25 + 15 = 49$.",
     "ok": true
    },
    {
     "t": "$\\sqrt{34}$",
     "fb": "The angle is not $90^\\circ$.",
     "ok": false,
     "y": "Ignored the cosine term."
    },
    {
     "t": "$\\sqrt{19}$",
     "fb": "The cosine of $120^\\circ$ is negative, so the term is added.",
     "ok": false,
     "y": "Lost the sign of the cosine."
    }
   ],
   "sol": [
    {
     "p": "Use the cosine relation and watch the sign."
    },
    {
     "f": "[[geo auto 250 150 | poly 0,0 5,0 -1.5,2.598 | side 5,0 0,0 5 | side 0,0 -1.5,2.598 3 | side -1.5,2.598 5,0 ? | ang 0,0 5,0 -1.5,2.598 120°]]",
     "c": "The angle is more than $90^\\circ$, so its cosine is negative and the third side is long."
    },
    {
     "w": "$9 + 25 - 2(3)(5)\\left(-\\dfrac12\\right) = 49$",
     "r": "Put the values in.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       ""
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "k": "An obtuse angle gives a side longer than for a right angle."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "In triangle $PQR$, $P = 36^\\circ$, $Q = 104^\\circ$ and $PQ = 15$ cm. Which equation gives $QR$ in one step?\n\n[[geo auto | poly 0,0 15,0 18.32,13.31 | side 15,0 0,0 15 cm | ang 0,0 15,0 18.32,13.31 36° | ang 15,0 18.32,13.31 0,0 104° | tag 0,0 w P | tag 15,0 se Q | tag 18.32,13.31 ne R]]",
   "opts": [
    {
     "t": "$\\dfrac{QR}{\\sin 40^\\circ} = \\dfrac{15}{\\sin 36^\\circ}$",
     "fb": "$QR$ faces $P$, not $R$.",
     "ok": false,
     "y": "Swapped the two angles."
    },
    {
     "t": "$\\dfrac{QR}{\\sin 36^\\circ} = \\dfrac{15}{\\sin 40^\\circ}$",
     "fb": "$QR$ faces $P$, and the $15$ cm side faces $R = 40^\\circ$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{QR}{36} = \\dfrac{15}{40}$",
     "fb": "Sides are in proportion to the sines of the angles, not the angles.",
     "ok": false,
     "y": "Left out the sines."
    },
    {
     "t": "$\\dfrac{QR}{\\sin 36^\\circ} = \\dfrac{15}{\\sin 104^\\circ}$",
     "fb": "The $15$ cm side does not face $Q$.",
     "ok": false,
     "y": "Matched the side with an angle at its end."
    }
   ],
   "sol": [
    {
     "p": "Write down the angle that faces each side. One of the angles is not given."
    },
    {
     "w": "$R = 180^\\circ - 36^\\circ - 104^\\circ = 40^\\circ$",
     "r": "Find the third angle, which faces $PQ$.",
     "rules": [
      [
       "Angle sum of a triangle",
       "$A + B + C = 180^\\circ$",
       "$A = 36^\\circ$, $B = 104^\\circ$"
      ]
     ],
     "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
    },
    {
     "w": "$\\dfrac{QR}{\\sin 36^\\circ} = \\dfrac{15}{\\sin 40^\\circ}$",
     "r": "Match each side with the angle it faces.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       "$a = QR$, $A = 36^\\circ$, $b = 15$, $B = 40^\\circ$"
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "$36^\\circ$ is a little smaller than $40^\\circ$, and the equation gives $QR = 13.7$, a little less than $15$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "In triangle $ABC$, $A = 60^\\circ$, $AC = 10$ and $BC = 7$. How many triangles fit?",
   "opts": [
    {
     "t": "One",
     "fb": "Compare $7$ with the height from $C$.",
     "ok": false,
     "y": "Did not test whether the side reaches the base."
    },
    {
     "t": "Two",
     "fb": "The side must be longer than the height to meet the base twice.",
     "ok": false,
     "y": "Assumed that two sides and an angle not between them always give two triangles."
    },
    {
     "t": "None",
     "fb": "The height from $C$ is $8.66$, so a side of $7$ is too short to reach the base.",
     "ok": true
    },
    {
     "t": "Infinitely many",
     "fb": "The angle and two sides leave at most two choices.",
     "ok": false,
     "y": "Thought that the third side was free."
    }
   ],
   "sol": [
    {
     "p": "Find the shortest distance from $C$ to the base line and compare it with $BC$."
    },
    {
     "f": "[[geo auto | seg 0,0 9,0 | seg 0,0 5,8.66 | dash 5,8.66 5,0 | rt 5,0 9,0 5,8.66 | seg 5,8.66 7.4,2.08 | side 0,0 5,8.66 10 | side 5,8.66 7.4,2.08 7 | ang 0,0 9,0 5,8.66 60° | tag 0,0 sw A | tag 5,8.66 n C]]",
     "c": "The side of length $7$ hangs above the base."
    },
    {
     "w": "$10\\sin 60^\\circ = 8.66$",
     "r": "Work out the height from $C$.",
     "rules": [
      [
       "Sine ratio",
       "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "$\\theta = 60^\\circ$, hypotenuse $10$"
      ]
     ],
     "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
    },
    {
     "w": "$7 < 8.66$, so there is no triangle",
     "r": "Compare the side with the height."
    },
    {
     "k": "The law of sines agrees: $\\sin B = \\dfrac{10\\sin 60^\\circ}{7} = 1.24$, which is impossible."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "You know $AB = 6$, $AC = 9$ and $A = 48^\\circ$, and you want angle $B$. Which plan works?",
   "opts": [
    {
     "t": "Find $B$ with $\\tan B = \\dfrac96$",
     "fb": "The triangle has no right angle.",
     "ok": false,
     "y": "Used a right triangle ratio."
    },
    {
     "t": "Find $B$ with the law of sines straight away",
     "fb": "The side opposite $A$ is not known.",
     "ok": false,
     "y": "Used the law of sines without a complete pair."
    },
    {
     "t": "Find $BC$ with the law of cosines, then $B$ with the law of cosines or the law of sines",
     "fb": "The angle is between the known sides, so the third side comes first.",
     "ok": true
    },
    {
     "t": "Find $B$ as $\\dfrac{180^\\circ - 48^\\circ}{2}$",
     "fb": "That needs $AB = AC$.",
     "ok": false,
     "y": "Treated the triangle as isosceles."
    }
   ],
   "sol": [
    {
     "p": "Check for a complete pair. $A$ is known, but the side facing it is not."
    },
    {
     "w": "$BC^2 = 6^2 + 9^2 - 2(6)(9)\\cos 48^\\circ$",
     "r": "Find the missing side first.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       "$a = 6$, $b = 9$, $C = 48^\\circ$, $c = BC$"
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "w": "Then $\\dfrac{\\sin B}{9} = \\dfrac{\\sin 48^\\circ}{BC}$",
     "r": "Now $A$ and $BC$ are a complete pair, and $B$ faces $AC$.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       "$a = 9$, $A = B$, $b = BC$, $B = 48^\\circ$"
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "$AC$ is the longest side, so $B$ is the largest angle. Test if it is obtuse before you accept an answer."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Given that $\\sin 72^\\circ = k$, which is equal to $\\cos 162^\\circ$?",
   "opts": [
    {
     "t": "$k$",
     "fb": "$162^\\circ$ is obtuse, so its cosine is negative.",
     "ok": false,
     "y": "Forgot to change the sign."
    },
    {
     "t": "$1 - k$",
     "fb": "The two values are opposites, not parts of $1$.",
     "ok": false,
     "y": "Mixed this up with an identity that contains $1$."
    },
    {
     "t": "$-\\dfrac1k$",
     "fb": "No division is needed.",
     "ok": false,
     "y": "Used the rule for perpendicular slopes."
    },
    {
     "t": "$-k$",
     "fb": "$\\cos 162^\\circ = -\\cos 18^\\circ = -\\sin 72^\\circ$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Change the obtuse angle to an acute one first. Then compare it with $72^\\circ$."
    },
    {
     "w": "$\\cos 162^\\circ = -\\cos 18^\\circ$",
     "r": "Subtract from $180^\\circ$ and change the sign.",
     "rules": [
      [
       "Supplementary sine and cosine",
       "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
       "$\\theta = 18^\\circ$"
      ]
     ],
     "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
    },
    {
     "w": "$-\\cos 18^\\circ = -\\sin 72^\\circ = -k$",
     "r": "$18^\\circ$ and $72^\\circ$ add to $90^\\circ$.",
     "rules": [
      [
       "Complementary sine and cosine",
       "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
       "$\\theta = 72^\\circ$"
      ]
     ],
     "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
    },
    {
     "k": "On the calculator, $\\cos 162^\\circ = -0.951$ and $\\sin 72^\\circ = 0.951$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A garden bed",
   "stem": "A triangular garden bed has sides of $4.5$ m and $6$ m that meet at an angle of $72^\\circ$.\n\n[[geo auto | poly 0,0 6,0 1.39,4.28 | side 6,0 0,0 6 m | side 0,0 1.39,4.28 4.5 m | ang 0,0 6,0 1.39,4.28 72°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the area of the bed.",
     "sol": [
      {
       "p": "The angle is where the two known sides meet, so the area formula with sine fits."
      },
      {
       "w": "$\\text{Area} = \\dfrac12 (4.5)(6)\\sin 72^\\circ$",
       "r": "Substitute the sides and the angle.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 4.5$, $b = 6$, $C = 72^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\text{Area} = 12.8$ $(12.839\\ldots)$ m$^2$",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The largest possible area with these sides is $13.5$ m$^2$, and $72^\\circ$ is not far from $90^\\circ$."
      }
     ],
     "ans": "$12.8$ m$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The gardener keeps the two sides but changes the angle so that the area is $10$ m$^2$. Find the two possible angles.",
     "sol": [
      {
       "p": "Now the area is known and the angle is not. Solve for the sine, and remember that it has two angles."
      },
      {
       "w": "$10 = \\dfrac12 (4.5)(6)\\sin\\theta$, so $\\sin\\theta = 0.7407\\ldots$",
       "r": "Let $\\theta$ be the new angle, and divide by $13.5$.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 4.5$, $b = 6$, $C = \\theta$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\theta = 47.8^\\circ$ $(47.794\\ldots)$",
       "r": "Use the inverse sine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.7407\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$\\theta = 180^\\circ - 47.794\\ldots^\\circ = 132.2^\\circ$",
       "r": "Subtract from $180^\\circ$ for the obtuse angle.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "the acute angle is $47.8^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "Both angles have the sine $0.741$, and $13.5 \\times 0.741 = 10.0$."
      }
     ],
     "ans": "$47.8^\\circ$ and $132.2^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A shortcut",
   "stem": "Mina walks $450$ m from her home $H$ to a shop $S$, turns, and walks $700$ m to the station $T$. The angle at $S$ is $115^\\circ$.\n\n[[geo auto | poly 0,0 700,0 -190.18,407.84 | side 700,0 0,0 700 m | side 0,0 -190.18,407.84 450 m | ang 0,0 700,0 -190.18,407.84 115° | tag 0,0 sw S | tag 700,0 e T | tag -190.18,407.84 nw H]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the straight distance $HT$.",
     "sol": [
      {
       "p": "$HT$ faces the known angle, and the other two sides are known."
      },
      {
       "w": "$HT^2 = 450^2 + 700^2 - 2(450)(700)\\cos 115^\\circ$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 450$, $b = 700$, $C = 115^\\circ$, $c = HT$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$HT^2 = 958\\,749.5\\ldots$",
       "r": "Work out the right side in one entry. The cosine is negative.",
       "m": "A1"
      },
      {
       "w": "$HT = 979$ $(979.15\\ldots)$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "With a right angle at $S$ the distance would be $832$ m. The wider angle gives more."
      }
     ],
     "ans": "$979$ m"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much shorter is the straight path?",
     "sol": [
      {
       "p": "Compare the straight path with the two legs added together."
      },
      {
       "w": "$450 + 700 - 979.15\\ldots = 171$ m",
       "r": "Subtract, using the unrounded distance.",
       "m": "A1"
      },
      {
       "k": "The direct path has to be the shorter one, so the difference is positive."
      }
     ],
     "ans": "$171$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find angle $H$.",
     "sol": [
      {
       "p": "You now know all three sides, and $H$ faces $ST$."
      },
      {
       "w": "$\\dfrac{\\sin H}{700} = \\dfrac{\\sin 115^\\circ}{979.15\\ldots}$",
       "r": "Use $HT$ and the $115^\\circ$ angle as the known pair.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 700$, $A = H$, $b = 979.15\\ldots$, $B = 115^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\sin H = 0.6479\\ldots$",
       "r": "Multiply both sides by $700$.",
       "m": "M1"
      },
      {
       "w": "$H = 40.4^\\circ$ $(40.384\\ldots)$",
       "r": "Use the inverse sine. $H$ is acute, because $S$ is already obtuse.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.6479\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "Then $T = 24.6^\\circ$, the smallest angle, and it faces the shortest side."
      }
     ],
     "ans": "$40.4^\\circ$"
    }
   ],
   "marks": 7,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A cable to a mast",
   "stem": "A mast $MN$ leans on a slope. A cable runs from the top $M$ to a point $K$ on the ground. In triangle $KMN$, angle $K = 34^\\circ$, angle $N = 101^\\circ$ and $MN = 8.5$ m.\n\n[[geo auto | poly 0,0 10.75,0 12.37,8.34 | side 12.37,8.34 10.75,0 8.5 m | ang 0,0 10.75,0 12.37,8.34 34° | ang 10.75,0 12.37,8.34 0,0 101° | tag 0,0 w K | tag 10.75,0 se N | tag 12.37,8.34 ne M]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of the cable, $KM$.",
     "sol": [
      {
       "p": "$MN$ faces $K$, which gives a complete pair, and the cable faces $N$."
      },
      {
       "w": "$\\dfrac{KM}{\\sin 101^\\circ} = \\dfrac{8.5}{\\sin 34^\\circ}$",
       "r": "Match each side with the angle that it faces.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = KM$, $A = 101^\\circ$, $b = 8.5$, $B = 34^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$KM = 14.9$ $(14.921\\ldots)$ m",
       "r": "Multiply both sides by $\\sin 101^\\circ$.",
       "m": "A1"
      },
      {
       "k": "The cable faces the largest angle, so it should be the longest side."
      }
     ],
     "ans": "$14.9$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the distance $KN$.",
     "sol": [
      {
       "p": "$KN$ faces angle $M$, so find that angle first."
      },
      {
       "w": "$M = 180^\\circ - 34^\\circ - 101^\\circ = 45^\\circ$",
       "r": "Subtract the known angles from $180^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$A = 34^\\circ$, $B = 101^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$\\dfrac{KN}{\\sin 45^\\circ} = \\dfrac{8.5}{\\sin 34^\\circ}$",
       "r": "Use the same known pair.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = KN$, $A = 45^\\circ$, $b = 8.5$, $B = 34^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$KN = 10.7$ $(10.748\\ldots)$ m",
       "r": "Multiply both sides by $\\sin 45^\\circ$.",
       "m": "A1"
      },
      {
       "k": "The sides $8.5$, $10.7$, $14.9$ go up in the same order as $34^\\circ$, $45^\\circ$, $101^\\circ$."
      }
     ],
     "ans": "$10.7$ m"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A swinging gate",
   "stem": "In triangle $ABC$, $A = 32^\\circ$, $BC = 8$ m and $AC = 13$ m.\n\n[[geo auto | poly 0,0 15.09,0 11.02,6.89 | side 11.02,6.89 15.09,0 8 m | side 0,0 11.02,6.89 13 m | ang 0,0 15.09,0 11.02,6.89 32° | tag 0,0 w A | tag 15.09,0 e B | tag 11.02,6.89 ne C | dash 11.02,6.89 6.96,0 | tag 6.96,0 s B′]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the two possible sizes of angle $ABC$.",
     "sol": [
      {
       "p": "The $8$ m side faces the known angle, and the two positions in the diagram show that there are two answers."
      },
      {
       "w": "$\\sin B = \\dfrac{13\\sin 32^\\circ}{8} = 0.861\\ldots$",
       "r": "Use the complete pair $BC$ and $A$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 8$, $A = 32^\\circ$, $b = 13$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$B = 59.4^\\circ$ $(59.442\\ldots)$",
       "r": "Find the acute angle.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.861\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$B = 180^\\circ - 59.442\\ldots^\\circ = 120.6^\\circ$",
       "r": "Find the obtuse angle. It fits, because $32^\\circ + 120.6^\\circ < 180^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$A = 32^\\circ$"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "$CB$ and $CB'$ are equal, so triangle $CB'B$ is isosceles. The angle at $B'$ inside it is also $59.4^\\circ$."
      }
     ],
     "ans": "$59.4^\\circ$ or $120.6^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the longer possible length of $AB$.",
     "sol": [
      {
       "p": "The longer base goes with the acute angle at $B$."
      },
      {
       "w": "$C = 180^\\circ - 32^\\circ - 59.442\\ldots^\\circ = 88.55\\ldots^\\circ$",
       "r": "Find the angle that faces $AB$.",
       "m": "M1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$A = 32^\\circ$, $B = 59.442\\ldots^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$AB = \\dfrac{8\\sin 88.55\\ldots^\\circ}{\\sin 32^\\circ}$",
       "r": "Use the known pair again.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$c = AB$, $a = 8$, $A = 32^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$AB = 15.1$ $(15.091\\ldots)$ m",
       "r": "Work out the quotient.",
       "m": "A1"
      },
      {
       "k": "$C$ is almost $90^\\circ$, and $\\sqrt{13^2 + 8^2} = 15.3$ is close to the answer."
      }
     ],
     "ans": "$15.1$ m"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two ships",
   "stem": "Two ships leave a port $P$ at the same time. Ship $A$ travels $13$ km and ship $B$ travels $20$ km. The angle between their paths is $38^\\circ$.\n\n[[geo auto | poly 0,0 20,0 10.24,8 | side 20,0 0,0 20 km | side 0,0 10.24,8 13 km | ang 0,0 20,0 10.24,8 38° | tag 0,0 w P | tag 20,0 e B | tag 10.24,8 n A]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the distance between the ships.",
     "sol": [
      {
       "p": "Two sides and the angle between them point to one rule."
      },
      {
       "w": "$AB^2 = 13^2 + 20^2 - 2(13)(20)\\cos 38^\\circ$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 13$, $b = 20$, $C = 38^\\circ$, $c = AB$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$AB^2 = 159.2\\ldots$",
       "r": "Work out the right side.",
       "m": "A1"
      },
      {
       "w": "$AB = 12.6$ $(12.618\\ldots)$ km",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The distance must be more than $20 - 13 = 7$ km and less than $33$ km."
      }
     ],
     "ans": "$12.6$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find angle $PAB$.",
     "sol": [
      {
       "p": "$PAB$ faces the $20$ km side, the longest one, so it could be obtuse. The law of cosines shows this without a second step."
      },
      {
       "w": "$\\cos A = \\dfrac{13^2 + 159.2\\ldots - 20^2}{2(13)(12.618\\ldots)}$",
       "r": "Solve the law of cosines for the angle that faces $PB$.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 13$, $b = AB$, $c = 20$, $C = A$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\cos A = -0.2187\\ldots$",
       "r": "The negative sign means that the angle is obtuse.",
       "m": "A1"
      },
      {
       "w": "$A = 102.6^\\circ$ $(102.63\\ldots)$",
       "r": "Use the inverse cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = -0.2187\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "n": "With the law of sines the calculator shows $77.4^\\circ$, and you would have to subtract it from $180^\\circ$."
      },
      {
       "k": "$B$ is then $39.4^\\circ$, and all three angles add to $180^\\circ$."
      }
     ],
     "ans": "$102.6^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Reading a table of values",
   "stem": "The table gives some sines and cosines as letters.\n\n$\\begin{array}{c|ccc} \\theta & 15^\\circ & 40^\\circ & 50^\\circ \\\\ \\hline \\sin\\theta & a & b & c \\\\ \\cos\\theta & d & c & b \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Explain why the letter $c$ appears twice.",
     "sol": [
      {
       "p": "Look at the two angles that go with $c$."
      },
      {
       "w": "$\\sin 50^\\circ = \\cos 40^\\circ$, because $50^\\circ + 40^\\circ = 90^\\circ$",
       "r": "The two angles are complementary.",
       "m": "R1",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "$\\theta = 40^\\circ$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "k": "In a right triangle with a $40^\\circ$ angle, the other acute angle is $50^\\circ$, and the same two sides make both ratios."
      }
     ],
     "ans": "$50^\\circ$ and $40^\\circ$ add to $90^\\circ$, so $\\sin 50^\\circ = \\cos 40^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $\\sin 165^\\circ$, $\\cos 140^\\circ$ and $\\sin(-15^\\circ)$ in terms of the letters.",
     "sol": [
      {
       "p": "Connect each angle with $15^\\circ$ or $40^\\circ$, then decide on the sign."
      },
      {
       "w": "$\\sin 165^\\circ = \\sin 15^\\circ = a$",
       "r": "Subtract from $180^\\circ$. The sine keeps its sign.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 15^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "$\\cos 140^\\circ = -\\cos 40^\\circ = -c$",
       "r": "Subtract from $180^\\circ$. The cosine changes sign.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 40^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "$\\sin(-15^\\circ) = -\\sin 15^\\circ = -a$",
       "r": "A clockwise turn puts the point below the $x$-axis.",
       "m": "A1",
       "rules": [
        [
         "Negative angles",
         "$\\sin(-\\theta) = -\\sin\\theta$ and $\\cos(-\\theta) = \\cos\\theta$",
         "$\\theta = 15^\\circ$"
        ]
       ],
       "y": "A negative angle turns clockwise, so it ends at the mirror image in the $x$-axis. The height changes sign and the distance across stays the same."
      },
      {
       "k": "All of $a$, $b$, $c$, $d$ are positive, so the signs of the answers match the signs of the three values: $+$, $-$, $-$."
      }
     ],
     "ans": "$a$, $-c$, $-a$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t6-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangular park",
   "stem": "A park has the shape of a triangle with sides $AB = 70$ m, $BC = 50$ m and $AC = 90$ m.\n\n[[geo auto | poly 0,0 90,0 58.33,38.69 | side 90,0 0,0 90 m | side 0,0 58.33,38.69 70 m | side 58.33,38.69 90,0 50 m | tag 0,0 sw A | tag 90,0 se C | tag 58.33,38.69 n B]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find angle $B$.",
     "sol": [
      {
       "p": "Three sides are known and no angle. $B$ faces the longest side."
      },
      {
       "w": "$\\cos B = \\dfrac{70^2 + 50^2 - 90^2}{2(70)(50)}$",
       "r": "Solve the law of cosines for the angle.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 70$, $b = 50$, $c = 90$, $C = B$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\cos B = -0.1$",
       "r": "Work out the fraction.",
       "m": "A1"
      },
      {
       "w": "$B = 95.7^\\circ$ $(95.739\\ldots)$",
       "r": "Use the inverse cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = -0.1$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "$70^2 + 50^2 = 7400$ is less than $90^2 = 8100$, so the angle is a little over $90^\\circ$."
      }
     ],
     "ans": "$95.7^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the park, to the nearest $10$ m$^2$.",
     "sol": [
      {
       "p": "$B$ is between the $70$ m and $50$ m sides."
      },
      {
       "w": "$\\dfrac12 (70)(50)\\sin 95.739\\ldots^\\circ$",
       "r": "Substitute the two sides that meet at $B$.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 70$, $b = 50$, $C = B$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$1741.2\\ldots$, so $1740$ m$^2$",
       "r": "Work out the product and round.",
       "m": "A1"
      },
      {
       "k": "A right angle at $B$ would give $1750$ m$^2$, only a little more."
      }
     ],
     "ans": "$1740$ m$^2$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A path goes from $B$ to a gate $G$ on $AC$. Angle $ABG = 40^\\circ$. Find the length $BG$.",
     "sol": [
      {
       "p": "In triangle $ABG$ you know $AB$ and one angle. Find angle $A$ from the whole park, then the angle at $G$."
      },
      {
       "w": "$\\cos A = \\dfrac{70^2 + 90^2 - 50^2}{2(70)(90)}$, so $A = 33.55\\ldots^\\circ$",
       "r": "Use the three sides of the park again.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 70$, $b = 90$, $c = 50$, $C = A$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\angle AGB = 180^\\circ - 40^\\circ - 33.55\\ldots^\\circ = 106.4\\ldots^\\circ$",
       "r": "Use the angles of triangle $ABG$.",
       "m": "M1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "the angles at $B$ and $A$ are $40^\\circ$ and $33.55\\ldots^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "f": "[[geo auto | poly 0,0 90,0 58.33,38.69 | seg 58.33,38.69 46.9,0 | side 0,0 58.33,38.69 70 m | tag 0,0 sw A | tag 90,0 se C | tag 58.33,38.69 n B | tag 46.9,0 s G | ang 0,0 90,0 58.33,38.69 33.6°]]",
       "c": "$G$ is on $AC$, and $BG$ faces the angle at $A$."
      },
      {
       "w": "$BG = \\dfrac{70\\sin 33.55\\ldots^\\circ}{\\sin 106.4\\ldots^\\circ} = 40.3$ m",
       "r": "$BG$ faces $A$, and the $70$ m side faces $G$.",
       "m": "A1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = BG$, $A = 33.55\\ldots^\\circ$, $b = 70$, $B = 106.4\\ldots^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "The height of the park above $AC$ is $38.7$ m, so no path to $AC$ can be shorter than that."
      }
     ],
     "ans": "$40.3$ m"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Across a valley",
   "stem": "From a point $A$, the top $T$ of a hill has an angle of elevation of $24^\\circ$. After walking $150$ m straight up a path that slopes at $10^\\circ$ to $B$, the angle of elevation of $T$ is $38^\\circ$.\n\n[[geo auto | poly 0,0 147.72,26.05 265.92,118.4 | dash 0,0 265.92,0 265.92,118.4 | dash 147.72,26.05 265.92,26.05 | side 0,0 147.72,26.05 150 m | tag 0,0 sw A | tag 147.72,26.05 s B | tag 265.92,118.4 n T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that angle $TAB = 14^\\circ$ and angle $ATB = 14^\\circ$.",
     "sol": [
      {
       "p": "All the angles are measured from the horizontal, so subtract the directions of the lines."
      },
      {
       "w": "$\\angle TAB = 24^\\circ - 10^\\circ = 14^\\circ$",
       "r": "At $A$, subtract the slope of the path from the line to $T$.",
       "m": "A1",
       "rules": [
        [
         "Adjacent angles",
         "two angles that share a vertex and a side and do not overlap",
         "$10^\\circ$ and $14^\\circ$ make $24^\\circ$"
        ]
       ],
       "y": "They sit side by side."
      },
      {
       "w": "$\\angle ATB = 38^\\circ - 24^\\circ = 14^\\circ$",
       "r": "The lines $AT$ and $BT$ make angles of $24^\\circ$ and $38^\\circ$ with the horizontal at $T$.",
       "m": "A1",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "the horizontal at $T$ is parallel to the horizontals at $A$ and $B$"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "k": "Then angle $ABT = 152^\\circ$. At $B$, the turn from the path to $BT$ is $38^\\circ - 10^\\circ = 28^\\circ$, and $180^\\circ - 28^\\circ = 152^\\circ$."
      }
     ],
     "ans": "Both angles are $14^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write down the length of $BT$. Give a reason.",
     "sol": [
      {
       "p": "Two angles of triangle $ABT$ are equal."
      },
      {
       "w": "$BT = AB = 150$ m, because the triangle is isosceles",
       "r": "Sides that face equal angles are equal.",
       "m": "A1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$A = B = 14^\\circ$, so $a = b$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "The law of sines gives $\\dfrac{150\\sin 14^\\circ}{\\sin 14^\\circ} = 150$."
      }
     ],
     "ans": "$150$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the height of $T$ above $A$.",
     "sol": [
      {
       "p": "Climb in two parts: from $A$ to $B$, then from $B$ to $T$."
      },
      {
       "w": "$150\\sin 10^\\circ = 26.0\\ldots$ m",
       "r": "Find the height of $B$ above $A$.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "$\\theta = 10^\\circ$, hypotenuse $150$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$150\\sin 38^\\circ = 92.3\\ldots$ m",
       "r": "Find the height of $T$ above $B$.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "$\\theta = 38^\\circ$, hypotenuse $150$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$118$ $(118.39\\ldots)$ m",
       "r": "Add the two heights.",
       "m": "A1"
      },
      {
       "k": "The distance $AT$ is $2(150)\\cos 14^\\circ = 291$ m, and $291\\sin 24^\\circ = 118$."
      }
     ],
     "ans": "$118$ m"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    5
   ],
   "calc": true
  },
  {
   "id": "t6-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A letter for the angle",
   "stem": "In triangle $ABC$, $AB = 6$ cm, $BC = 5$ cm and angle $B = \\theta$, where $\\cos\\theta = -\\dfrac{3}{5}$.\n\n[[geo auto | poly 0,0 6,0 -3,4 | side 6,0 0,0 6 cm | side 0,0 -3,4 5 cm | ang 0,0 6,0 -3,4 θ | tag 0,0 sw B | tag 6,0 e A | tag -3,4 nw C]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the exact length of $AC$.",
     "sol": [
      {
       "p": "Two sides and the cosine of the angle between them are known. You do not need the angle itself."
      },
      {
       "w": "$AC^2 = 6^2 + 5^2 - 2(6)(5)\\left(-\\dfrac35\\right) = 97$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 6$, $b = 5$, $\\cos C = -\\dfrac35$, $c = AC$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$AC = \\sqrt{97}$ cm",
       "r": "Take the square root. $97$ is prime.",
       "m": "A1"
      },
      {
       "k": "$\\sqrt{97} \\approx 9.85$ is less than $6 + 5 = 11$, so the triangle exists."
      }
     ],
     "ans": "$\\sqrt{97}$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that $\\sin\\theta = \\dfrac45$.",
     "sol": [
      {
       "p": "Find the acute angle with cosine $\\dfrac35$, then use supplementary angles."
      },
      {
       "w": "$\\sin = \\dfrac{\\sqrt{5^2 - 3^2}}{5} = \\dfrac45$ for the acute angle",
       "r": "Use a right triangle with hypotenuse $5$ and adjacent side $3$.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $5$, one leg $3$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\sin\\theta = \\dfrac45$",
       "r": "$\\theta$ is the supplement of the acute angle, so the sine is the same.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta$ is obtuse, because $\\cos\\theta < 0$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "The squares of $\\dfrac45$ and $\\dfrac35$ add to $1$, as they must."
      }
     ],
     "ans": "$\\sin\\theta = \\dfrac45$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "$D$ is a point on the same side of $AB$ as $C$, with $BD = 5$ cm and angle $ABD = 180^\\circ - \\theta$. Show that triangles $ABC$ and $ABD$ have equal areas, and find that area.",
     "sol": [
      {
       "p": "Both triangles have sides of $6$ cm and $5$ cm that meet at $B$. Only the angle differs."
      },
      {
       "w": "Area of $ABD = \\dfrac12 (6)(5)\\sin(180^\\circ - \\theta)$",
       "r": "Write the area with the new angle.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 6$, $b = 5$, $C = 180^\\circ - \\theta$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\sin(180^\\circ - \\theta) = \\sin\\theta$, so the areas are equal",
       "r": "Supplementary angles have equal sines.",
       "m": "R1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta$ is angle $ABC$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "$15 \\times \\dfrac45 = 12$ cm$^2$",
       "r": "Substitute $\\sin\\theta$.",
       "m": "A1"
      },
      {
       "k": "Both triangles have base $6$ and height $5 \\times \\dfrac45 = 4$."
      }
     ],
     "ans": "Equal areas of $12$ cm$^2$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    6
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "t6-b-s-m1",
   "type": "mcq",
   "kind": "First step",
   "stem": "A triangle has area $35$ cm$^2$. One side is $10$ cm and the angle between it and the side $x$ is $30^\\circ$. Which equation gives $x$?",
   "opts": [
    {
     "t": "$35 = 4.33x$",
     "fb": "That uses $\\cos 30^\\circ$.",
     "ok": false,
     "y": "Used the cosine in place of the sine."
    },
    {
     "t": "$35 = 2.5x$",
     "fb": "$\\dfrac12 (10)(x)\\sin 30^\\circ$ is $\\dfrac12 \\times 10 \\times \\dfrac12 \\times x$.",
     "ok": true
    },
    {
     "t": "$35 = 10x$",
     "fb": "Neither the half nor the sine has been used.",
     "ok": false,
     "y": "Multiplied the two sides only."
    },
    {
     "t": "$35 = 5x$",
     "fb": "The factor $\\sin 30^\\circ = \\dfrac12$ is missing.",
     "ok": false,
     "y": "Used half of base times side, as in a right triangle."
    }
   ],
   "sol": [
    {
     "p": "Put the known values in the area formula and tidy up the numbers in front of $x$."
    },
    {
     "w": "$35 = \\dfrac12 (10)(x)\\sin 30^\\circ$",
     "r": "Substitute the area, the side and the angle.",
     "rules": [
      [
       "Area from two sides and an angle",
       "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
       "$a = 10$, $b = x$, $C = 30^\\circ$"
      ]
     ],
     "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
    },
    {
     "w": "$35 = 2.5x$",
     "r": "Use $\\sin 30^\\circ = \\dfrac12$ and multiply.",
     "rules": [
      [
       "30-60-90 triangle",
       "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
       "$\\sin 30^\\circ = \\dfrac12$"
      ]
     ],
     "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
    },
    {
     "k": "This gives $x = 14$, and half of $10 \\times 14 \\times \\dfrac12$ is $35$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the correct first line to find the angle $\\theta$?\n\n[[geo auto | poly 0,0 9,0 3.6,4.8 | side 9,0 0,0 9 | side 3.6,4.8 9,0 7.2 | side 0,0 3.6,4.8 6 | ang 0,0 9,0 3.6,4.8 θ]]",
   "opts": [
    {
     "t": "$\\cos\\theta = \\dfrac69$",
     "fb": "The triangle has no right angle.",
     "ok": false,
     "y": "Used the cosine ratio of a right triangle."
    },
    {
     "t": "$\\cos\\theta = \\dfrac{6^2 + 7.2^2 - 9^2}{2(6)(7.2)}$",
     "fb": "That is the cosine of the angle that faces the side of $9$.",
     "ok": false,
     "y": "Subtracted the longest side instead of the side that faces $\\theta$."
    },
    {
     "t": "$\\cos\\theta = \\dfrac{6^2 + 9^2 - 7.2^2}{2(6)(9)}$",
     "fb": "The side that faces $\\theta$ is the one that is subtracted.",
     "ok": true
    },
    {
     "t": "$\\cos\\theta = \\dfrac{7.2^2 - 6^2 - 9^2}{2(6)(9)}$",
     "fb": "The signs are all reversed.",
     "ok": false,
     "y": "Lost a minus sign when solving for the cosine."
    }
   ],
   "sol": [
    {
     "p": "Find the side that faces $\\theta$. It plays a different part from the other two."
    },
    {
     "w": "$7.2^2 = 6^2 + 9^2 - 2(6)(9)\\cos\\theta$",
     "r": "Put the side that faces $\\theta$ alone on the left.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       "$a = 6$, $b = 9$, $c = 7.2$, $C = \\theta$"
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "w": "$\\cos\\theta = \\dfrac{6^2 + 9^2 - 7.2^2}{2(6)(9)}$",
     "r": "Solve for the cosine."
    },
    {
     "k": "The value is about $0.60$. It is positive, so $\\theta$ is acute, as drawn."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "In triangle $PQR$, $P = 40^\\circ$, $Q = 75^\\circ$ and side $PQ = 12$. What should you find first to get side $QR$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "The area",
     "fb": "The area needs two sides.",
     "ok": false,
     "y": "Chose an unrelated quantity."
    },
    {
     "t": "Angle $R$",
     "fb": "It is the angle opposite the known side.",
     "ok": true
    },
    {
     "t": "$\\cos P$ with the cosine relation",
     "fb": "Only one side is known.",
     "ok": false,
     "y": "Used two sides that are not known."
    },
    {
     "t": "Side $PR$",
     "fb": "That needs angle $R$ too.",
     "ok": false,
     "y": "Skipped a step."
    }
   ],
   "sol": [
    {
     "p": "The sine relation needs a side with its opposite angle."
    },
    {
     "f": "[[geo auto 240 190 | poly 0,0 12,0 9.797,8.221 | side 12,0 0,0 12 | ang 0,0 12,0 9.797,8.221 40° | ang 12,0 9.797,8.221 0,0 75° | tag 0,0 w P | tag 12,0 e Q | tag 9.797,8.221 n R]]",
     "c": "The known side $PQ$ is across from $R$, so $R$ makes the first matched pair."
    },
    {
     "w": "$R = 180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ$",
     "r": "Complete the angles first.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       ""
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "The three angles then add to a straight angle."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In triangle $ABC$, $A = 35^\\circ$ and $AC = 20$. For which length of $BC$ are there two possible triangles?",
   "opts": [
    {
     "t": "$BC = 25$",
     "fb": "A side longer than $AC$ meets the base on one side of $A$ only.",
     "ok": false,
     "y": "Forgot that the side must also be shorter than $AC$."
    },
    {
     "t": "$BC = 14$",
     "fb": "It is longer than the height, $11.5$, and shorter than $20$.",
     "ok": true
    },
    {
     "t": "$BC = 9$",
     "fb": "This is shorter than the height, so it does not reach the base.",
     "ok": false,
     "y": "Did not compare the side with the height."
    },
    {
     "t": "$BC = 20\\sin 35^\\circ$",
     "fb": "This just touches the base, which makes one right triangle.",
     "ok": false,
     "y": "Took the limiting case for two triangles."
    }
   ],
   "sol": [
    {
     "p": "Swing $BC$ from $C$. It must be long enough to reach the base, but not so long that it passes $A$."
    },
    {
     "f": "[[geo auto | seg 0,0 28,0 | seg 0,0 16.38,11.47 | dash 16.38,11.47 16.38,0 | rt 16.38,0 28,0 16.38,11.47 | seg 16.38,11.47 24.41,0 | seg 16.38,11.47 8.35,0 | side 0,0 16.38,11.47 20 | side 16.38,11.47 24.41,0 14 | ang 0,0 28,0 16.38,11.47 35° | tag 0,0 sw A | tag 16.38,11.47 n C]]",
     "c": "A side of $14$ reaches the base on both sides of the height."
    },
    {
     "w": "$20\\sin 35^\\circ = 11.5$",
     "r": "Work out the height from $C$ to the base.",
     "rules": [
      [
       "Sine ratio",
       "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "$\\theta = 35^\\circ$, hypotenuse $20$"
      ]
     ],
     "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
    },
    {
     "w": "$11.5 < 14 < 20$",
     "r": "Two triangles need $BC$ between the height and $AC$.",
     "rules": [
      [
       "Ambiguous case",
       "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
       "$A = 35^\\circ$"
      ]
     ],
     "y": "Supplementary angles have the same sine."
    },
    {
     "k": "With $BC = 14$, $\\sin B = 0.819$, so $B$ is $55^\\circ$ or $125^\\circ$. Both leave room beside $35^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two triangles share the side $BD$. In triangle $ABD$ you know $AB$, $AD$ and angle $A$. In triangle $BCD$ you know angles $B$ and $C$. Which order of rules gives $CD$?",
   "opts": [
    {
     "t": "Law of cosines twice",
     "fb": "Triangle $BCD$ would have only one known side.",
     "ok": false,
     "y": "Did not see that two angles call for the law of sines."
    },
    {
     "t": "Law of sines, then law of cosines",
     "fb": "The first triangle has no side that faces a known angle.",
     "ok": false,
     "y": "Reversed the order."
    },
    {
     "t": "Law of sines twice",
     "fb": "The angle $A$ is between the two known sides.",
     "ok": false,
     "y": "Used the law of sines without a complete pair."
    },
    {
     "t": "Law of cosines, then law of sines",
     "fb": "The first gives $BD$, and $BD$ then faces angle $C$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The shared side links the triangles. Look at what is known about each one."
    },
    {
     "w": "Triangle $ABD$: two sides and the angle between them",
     "r": "Find $BD$ here first.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       "$c = BD$, $C = A$"
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "w": "Triangle $BCD$: $BD$ faces $C$, and $CD$ faces angle $B$",
     "r": "Use the pair $BD$ and $C$.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       "$a = BD$, $A = C$, $b = CD$"
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "Two sides and the angle between them never give a complete pair, so the law of sines could not come first."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-m6",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which value is the same as $\\sin 48^\\circ$?",
   "opts": [
    {
     "t": "$\\cos 48^\\circ$",
     "fb": "The matching cosine is at $42^\\circ$.",
     "ok": false,
     "y": "Thought that the sine and cosine of the same angle are equal."
    },
    {
     "t": "$\\sin(-48^\\circ)$",
     "fb": "A negative angle changes the sign of the sine.",
     "ok": false,
     "y": "Used the rule for the cosine of a negative angle."
    },
    {
     "t": "$\\cos 132^\\circ$",
     "fb": "The cosine of an obtuse angle is negative.",
     "ok": false,
     "y": "Changed the ratio and used the supplement."
    },
    {
     "t": "$\\sin 132^\\circ$",
     "fb": "$48^\\circ + 132^\\circ = 180^\\circ$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "$\\sin 48^\\circ$ is positive. Look for a positive value from a supplementary or complementary angle."
    },
    {
     "w": "$\\sin 132^\\circ = \\sin(180^\\circ - 132^\\circ) = \\sin 48^\\circ$",
     "r": "Supplementary angles have equal sines.",
     "rules": [
      [
       "Supplementary sine and cosine",
       "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
       "$\\theta = 48^\\circ$"
      ]
     ],
     "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
    },
    {
     "k": "The calculator gives $0.743$ for both."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A pentagon window",
   "stem": "A window is a regular pentagon. The distance from its center $O$ to each corner is $80$ cm.\n\n[[geo auto | poly 0,8 -7.608,2.472 -4.702,-6.472 4.702,-6.472 7.608,2.472 | seg 0,0 0,8 | seg 0,0 7.608,2.472 | side 0,0 7.608,2.472 80 cm | tag 0,0 sw O]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Show that the angle at $O$ in each triangle is $72^\\circ$.",
     "sol": [
      {
       "p": "Lines from $O$ to the corners make five equal angles."
      },
      {
       "w": "$\\dfrac{360^\\circ}{5} = 72^\\circ$",
       "r": "Share the full turn between five triangles.",
       "m": "A1",
       "rules": [
        [
         "Central angle of a regular polygon",
         "central angle $= \\dfrac{360^\\circ}{n}$",
         "$n = 5$"
        ]
       ],
       "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
      },
      {
       "k": "$5 \\times 72^\\circ = 360^\\circ$."
      }
     ],
     "ans": "$72^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the area of the glass, to the nearest $100$ cm$^2$.",
     "sol": [
      {
       "p": "Find one triangle from two sides and the angle between them, then use all five."
      },
      {
       "w": "$\\dfrac12 (80)(80)\\sin 72^\\circ = 3043.3\\ldots$",
       "r": "Find the area of one triangle.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = b = 80$, $C = 72^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$5 \\times 3043.3\\ldots = 15\\,216.9\\ldots$",
       "r": "Multiply by the number of triangles.",
       "m": "M1"
      },
      {
       "w": "$15\\,200$ cm$^2$",
       "r": "Round to the nearest hundred.",
       "m": "A1"
      },
      {
       "k": "A circle of radius $80$ cm has area about $20\\,100$ cm$^2$, and the pentagon covers most of it."
      }
     ],
     "ans": "$15\\,200$ cm$^2$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A sail",
   "stem": "A triangular sail has sides $6$ m, $9$ m and $11$ m.\n\n[[geo auto | poly 0,0 9,0 -0.22,6 | side 9,0 0,0 9 m | side 0,0 -0.22,6 6 m | side -0.22,6 9,0 11 m | tag 0,0 sw C]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the angle opposite the $11$ m side.",
     "sol": [
      {
       "p": "The cosine relation gives an angle from three sides."
      },
      {
       "w": "$\\cos C = \\dfrac{6^2 + 9^2 - 11^2}{2(6)(9)}$, where $C$ faces the $11$ m side",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\cos C = -\\dfrac{1}{27}$",
       "r": "Reduce.",
       "m": "A1"
      },
      {
       "w": "$C \\approx 92.1^\\circ$",
       "r": "Inverse cosine.",
       "m": "A1"
      },
      {
       "k": "A slightly negative cosine is just past a right angle."
      }
     ],
     "ans": "$92.1^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the sail.",
     "sol": [
      {
       "p": "Use two sides and the angle found."
      },
      {
       "w": "$\\dfrac12(6)(9)\\sin 92.1^\\circ$",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         ""
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\approx 27.0$ m$^2$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "It is close to half of six times nine."
      }
     ],
     "ans": "$27.0$ m$^2$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A roof frame",
   "stem": "A roof frame is a triangle $DEF$ with angle $D = 47^\\circ$, angle $E = 52^\\circ$ and $DE = 18$ m.\n\n[[geo auto | poly 0,0 18,0 9.79,10.5 | side 18,0 0,0 18 m | ang 0,0 18,0 9.79,10.5 47° | ang 18,0 9.79,10.5 0,0 52° | tag 0,0 w D | tag 18,0 e E | tag 9.79,10.5 n F]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the length of $EF$.",
     "sol": [
      {
       "p": "The known side faces $F$, which is not given. Find it to complete the pair."
      },
      {
       "w": "$F = 180^\\circ - 47^\\circ - 52^\\circ = 81^\\circ$",
       "r": "Use the angle sum.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$A = 47^\\circ$, $B = 52^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$\\dfrac{EF}{\\sin 47^\\circ} = \\dfrac{18}{\\sin 81^\\circ}$",
       "r": "$EF$ faces $D$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = EF$, $A = 47^\\circ$, $b = 18$, $B = 81^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$EF = 13.3$ $(13.328\\ldots)$ m",
       "r": "Multiply both sides by $\\sin 47^\\circ$.",
       "m": "A1"
      },
      {
       "k": "$47^\\circ$ is the smallest angle, so $EF$ must be the shortest side."
      }
     ],
     "ans": "$13.3$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A straight beam runs from $F$ at a right angle to $DE$. Find its length.",
     "sol": [
      {
       "p": "The beam makes a right triangle with $EF$ as its hypotenuse."
      },
      {
       "w": "$13.328\\ldots \\times \\sin 52^\\circ$",
       "r": "The beam faces the $52^\\circ$ angle.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "$\\theta = 52^\\circ$, hypotenuse $EF$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$10.5$ $(10.503\\ldots)$ m",
       "r": "Use the unrounded length, then round.",
       "m": "A1"
      },
      {
       "k": "From the other end: $DF = 14.36$ m, and $14.36\\sin 47^\\circ = 10.5$."
      }
     ],
     "ans": "$10.5$ m"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two places to stand",
   "stem": "A drone hovers at $D$. A cable of length $11$ m runs from $D$ to a hook at $H$ on level ground, and makes an angle of $25^\\circ$ with the ground. A second cable of length $6$ m runs from $D$ to a point $P$ on the same straight line along the ground.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Explain why there are two possible positions for $P$ on the side of $H$ below the drone.",
     "sol": [
      {
       "p": "Compare the shorter cable with the height of the drone and with the longer cable."
      },
      {
       "w": "Height $= 11\\sin 25^\\circ = 4.65$ m",
       "r": "Find the shortest distance from $D$ to the ground.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "$\\theta = 25^\\circ$, hypotenuse $11$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$4.65 < 6 < 11$, so the cable reaches the ground on both sides of the point below $D$",
       "r": "Compare the three lengths.",
       "m": "R1",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$A = 25^\\circ$"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "A cable of exactly $4.65$ m would reach the ground at one point only."
      }
     ],
     "ans": "$6$ m is more than the height, $4.65$ m, and less than $11$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the two possible sizes of angle $HPD$.",
     "sol": [
      {
       "p": "$PD$ faces the $25^\\circ$ angle at $H$. The angle you want faces $HD$."
      },
      {
       "f": "[[geo auto | poly 0,0 13.76,0 9.97,4.65 | seg 9.97,4.65 6.18,0 | side 0,0 9.97,4.65 11 m | side 9.97,4.65 13.76,0 6 m | ang 0,0 13.76,0 9.97,4.65 25° | tag 0,0 sw H | tag 9.97,4.65 n D | tag 13.76,0 se P | tag 6.18,0 s P′]]",
       "c": "Draw both positions of the second cable."
      },
      {
       "w": "$\\sin P = \\dfrac{11\\sin 25^\\circ}{6} = 0.774\\ldots$",
       "r": "Use the pair $PD$ and the angle at $H$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 6$, $A = 25^\\circ$, $b = 11$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$P = 50.8^\\circ$ $(50.786\\ldots)$",
       "r": "Find the acute angle.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.774\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$P = 180^\\circ - 50.786\\ldots^\\circ = 129.2^\\circ$",
       "r": "Find the obtuse angle.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "the acute angle is $50.8^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "$25^\\circ + 129.2^\\circ = 154.2^\\circ$ still leaves room for the third angle."
      }
     ],
     "ans": "$50.8^\\circ$ or $129.2^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A flight in two stages",
   "stem": "A plane flies $30$ km from $P$ to $Q$ on a bearing of $070^\\circ$. It then flies $45$ km from $Q$ to $R$ on a bearing of $145^\\circ$.\n\n[[geo auto | seg 0,0 28.19,10.26 54,-26.6 | dash 0,0 54,-26.6 | north 0,0 18 | north 28.19,10.26 14 | side 28.19,10.26 0,0 30 km | side 28.19,10.26 54,-26.6 45 km | bear 0,0 70 070° | bear 28.19,10.26 145 145° | tag 0,0 sw P | tag 28.19,10.26 w Q | tag 54,-26.6 se R]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Show that angle $PQR = 105^\\circ$.",
     "sol": [
      {
       "p": "Add the two parts of the angle on each side of the line due south of $Q$."
      },
      {
       "w": "$70^\\circ + (180^\\circ - 145^\\circ) = 105^\\circ$",
       "r": "The part next to $QP$ equals the bearing at $P$, because the north lines are parallel.",
       "m": "A1",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "both angles are $70^\\circ$"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "k": "The plane turns through $145^\\circ - 70^\\circ = 75^\\circ$ at $Q$, and $180^\\circ - 75^\\circ = 105^\\circ$."
      }
     ],
     "ans": "$105^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the distance $PR$.",
     "sol": [
      {
       "p": "You have two sides and the angle between them."
      },
      {
       "w": "$PR^2 = 30^2 + 45^2 - 2(30)(45)\\cos 105^\\circ = 3623.8\\ldots$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 30$, $b = 45$, $C = 105^\\circ$, $c = PR$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$PR = 60.2$ $(60.198\\ldots)$ km",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The two stages add to $75$ km, so the direct distance has to be less."
      }
     ],
     "ans": "$60.2$ km"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the bearing of $R$ from $P$.",
     "sol": [
      {
       "p": "The bearing is $70^\\circ$ plus the angle at $P$ inside the triangle."
      },
      {
       "w": "$\\sin P = \\dfrac{45\\sin 105^\\circ}{60.198\\ldots} = 0.722\\ldots$",
       "r": "$QR$ faces the angle at $P$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 45$, $b = 60.198\\ldots$, $B = 105^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$P = 46.2^\\circ$ $(46.224\\ldots)$",
       "r": "Use the inverse sine. The obtuse angle does not fit beside $105^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.722\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$70^\\circ + 46.2^\\circ = 116.2^\\circ$, so the bearing is $116^\\circ$",
       "r": "Add and round to the nearest degree.",
       "m": "A1"
      },
      {
       "k": "$R$ is $54$ km east and $26.6$ km south of $P$, so a bearing between $090^\\circ$ and $135^\\circ$ is right."
      }
     ],
     "ans": "$116^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "One value, four angles",
   "stem": "It is given that $\\sin 28^\\circ = s$ and $\\cos 28^\\circ = t$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $\\cos 152^\\circ$, $\\sin 62^\\circ$ and $\\sin(-28^\\circ)$ in terms of $s$ or $t$.",
     "sol": [
      {
       "p": "Compare each angle with $28^\\circ$: supplementary, complementary or negative."
      },
      {
       "w": "$\\cos 152^\\circ = -\\cos 28^\\circ = -t$",
       "r": "$152^\\circ + 28^\\circ = 180^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 28^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "$\\sin 62^\\circ = \\cos 28^\\circ = t$",
       "r": "$62^\\circ + 28^\\circ = 90^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "$\\theta = 28^\\circ$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "w": "$\\sin(-28^\\circ) = -\\sin 28^\\circ = -s$",
       "r": "Turn the other way from the positive $x$-axis.",
       "m": "A1",
       "rules": [
        [
         "Negative angles",
         "$\\sin(-\\theta) = -\\sin\\theta$ and $\\cos(-\\theta) = \\cos\\theta$",
         "$\\theta = 28^\\circ$"
        ]
       ],
       "y": "A negative angle turns clockwise, so it ends at the mirror image in the $x$-axis. The height changes sign and the distance across stays the same."
      },
      {
       "k": "With $s \\approx 0.47$ and $t \\approx 0.88$ the values are $-0.88$, $0.88$ and $-0.47$."
      }
     ],
     "ans": "$-t$, $t$, $-s$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A student writes $\\sin 152^\\circ = -s$. Correct the student's answer and explain it with the unit circle.",
     "sol": [
      {
       "p": "Think about the height of the point at $152^\\circ$."
      },
      {
       "w": "$\\sin 152^\\circ = s$",
       "r": "Supplementary angles have the same sine.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 28^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "The point at $152^\\circ$ is above the $x$-axis, at the same height as the point at $28^\\circ$",
       "r": "The sine is the $y$-coordinate.",
       "m": "R1",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "$\\theta = 152^\\circ$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "Every angle between $0^\\circ$ and $180^\\circ$ has a positive sine."
      }
     ],
     "ans": "$s$, because the points at $28^\\circ$ and $152^\\circ$ have the same height"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t6-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Two triangles in one kite frame",
   "stem": "In the diagram, $AB = 12$ cm, $AD = 9$ cm, angle $A = 70^\\circ$, angle $CBD = 55^\\circ$ and angle $C = 48^\\circ$.\n\n[[geo auto | poly 0,0 12,0 3.08,8.46 | poly 12,0 14.38,15.94 3.08,8.46 | side 12,0 0,0 12 cm | side 0,0 3.08,8.46 9 cm | ang 0,0 12,0 3.08,8.46 70° | ang 12,0 14.38,15.94 3.08,8.46 55° | ang 14.38,15.94 3.08,8.46 12,0 48° | tag 0,0 sw A | tag 12,0 se B | tag 14.38,15.94 ne C | tag 3.08,8.46 nw D]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $BD$.",
     "sol": [
      {
       "p": "Triangle $ABD$ has two known sides and the angle between them."
      },
      {
       "w": "$BD^2 = 12^2 + 9^2 - 2(12)(9)\\cos 70^\\circ = 151.1\\ldots$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 12$, $b = 9$, $C = 70^\\circ$, $c = BD$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$BD = 12.3$ $(12.293\\ldots)$ cm",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "With a right angle at $A$ the length would be $15$ cm, so an acute angle gives less."
      }
     ],
     "ans": "$12.3$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $CD$.",
     "sol": [
      {
       "p": "In triangle $BCD$ the side $BD$ faces angle $C$, so the pair is complete."
      },
      {
       "w": "$\\dfrac{CD}{\\sin 55^\\circ} = \\dfrac{12.293\\ldots}{\\sin 48^\\circ}$",
       "r": "$CD$ faces angle $CBD$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = CD$, $A = 55^\\circ$, $b = BD$, $B = 48^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$CD = 13.6$ $(13.550\\ldots)$ cm",
       "r": "Multiply both sides by $\\sin 55^\\circ$.",
       "m": "A1"
      },
      {
       "k": "$55^\\circ$ is larger than $48^\\circ$, so $CD$ is longer than $BD$."
      }
     ],
     "ans": "$13.6$ cm"
    },
    {
     "label": "c",
     "marks": 4,
     "text": "Find the area of the whole shape.",
     "sol": [
      {
       "p": "Add two triangles. For the second one you still need the angle between $BD$ and $CD$."
      },
      {
       "w": "Triangle $ABD$: $\\dfrac12 (12)(9)\\sin 70^\\circ = 50.74\\ldots$",
       "r": "Use the two given sides.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 12$, $b = 9$, $C = 70^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\angle BDC = 180^\\circ - 55^\\circ - 48^\\circ = 77^\\circ$",
       "r": "Find the angle between $BD$ and $CD$.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "the known angles are $55^\\circ$ and $48^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "Triangle $BCD$: $\\dfrac12 (12.293\\ldots)(13.550\\ldots)\\sin 77^\\circ = 81.15\\ldots$",
       "r": "Use the unrounded lengths.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = BD$, $b = CD$, $C = 77^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$132$ $(131.89\\ldots)$ cm$^2$",
       "r": "Add the two areas.",
       "m": "A1"
      },
      {
       "k": "The shape fits in a rectangle of about $14$ cm by $16$ cm, which has area $224$ cm$^2$."
      }
     ],
     "ans": "$132$ cm$^2$"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Sides in a pattern",
   "stem": "The sides of a triangle are $x$ cm, $(x + 2)$ cm and $(x + 4)$ cm. The angle that faces the longest side is $120^\\circ$.\n\n[[geo auto | poly 0,0 5,0 -1.5,2.6 | side 5,0 0,0 x + 2 | side -1.5,2.6 5,0 x + 4 | side 0,0 -1.5,2.6 x | ang 0,0 5,0 -1.5,2.6 120°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $x^2 - x - 6 = 0$.",
     "sol": [
      {
       "p": "Three sides and one angle belong in one rule. The longest side faces the known angle."
      },
      {
       "w": "$(x + 4)^2 = x^2 + (x + 2)^2 - 2x(x + 2)\\cos 120^\\circ$",
       "r": "Substitute the sides and the angle.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = x$, $b = x + 2$, $c = x + 4$, $C = 120^\\circ$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$x^2 + 8x + 16 = x^2 + x^2 + 4x + 4 + x^2 + 2x$",
       "r": "Use $\\cos 120^\\circ = -\\dfrac12$ and expand every bracket.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$(x + 4)^2$ and $(x + 2)^2$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$2x^2 - 2x - 12 = 0$, so $x^2 - x - 6 = 0$",
       "r": "Collect the terms on one side and divide by $2$.",
       "m": "A1"
      },
      {
       "k": "Try the equation with $x = 3$: $49 = 9 + 25 + 15$, and $9 - 3 - 6 = 0$."
      }
     ],
     "ans": "$x^2 - x - 6 = 0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the three sides.",
     "sol": [
      {
       "p": "Factor the quadratic. Lengths must be positive."
      },
      {
       "w": "$(x - 3)(x + 2) = 0$",
       "r": "Find two numbers with product $-6$ and sum $-1$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -3$, $q = 2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 3$, so the sides are $3$ cm, $5$ cm and $7$ cm",
       "r": "Reject $x = -2$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $x - 3$ and $x + 2$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "$3 + 5 > 7$, so the three sides do make a triangle."
      }
     ],
     "ans": "$3$ cm, $5$ cm, $7$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the exact area.",
     "sol": [
      {
       "p": "The $120^\\circ$ angle is between the two shorter sides."
      },
      {
       "w": "$\\dfrac12 (3)(5)\\sin 120^\\circ$",
       "r": "Substitute the sides that meet at the angle.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 3$, $b = 5$, $C = 120^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\dfrac{15}{2} \\times \\dfrac{\\sqrt3}{2} = \\dfrac{15\\sqrt3}{4}$ cm$^2$",
       "r": "Use $\\sin 120^\\circ = \\sin 60^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 60^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "The value is about $6.50$, less than the $7.5$ that a right angle would give."
      }
     ],
     "ans": "$\\dfrac{15\\sqrt3}{4}$ cm$^2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the smallest angle, to 1 decimal place.",
     "sol": [
      {
       "p": "The smallest angle faces the $3$ cm side, and the $7$ cm side with $120^\\circ$ is a complete pair."
      },
      {
       "w": "$\\sin\\alpha = \\dfrac{3\\sin 120^\\circ}{7} = 0.371\\ldots$",
       "r": "Let $\\alpha$ be the smallest angle.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 3$, $A = \\alpha$, $b = 7$, $B = 120^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\alpha = 21.8^\\circ$ $(21.786\\ldots)$",
       "r": "Use the inverse sine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.371\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The other angle is then $38.2^\\circ$, which faces the $5$ cm side."
      }
     ],
     "ans": "$21.8^\\circ$"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2,
    5
   ],
   "calc": true
  },
  {
   "id": "t6-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Two exact triangles",
   "stem": "In triangle $ABC$, $A = 60^\\circ$, $BC = 7$ cm and $AC = 8$ cm.\n\n[[geo auto | poly 0,0 5,0 4,6.93 | side 4,6.93 5,0 7 cm | side 0,0 4,6.93 8 cm | ang 0,0 5,0 4,6.93 60° | tag 0,0 sw A | tag 5,0 se B | tag 4,6.93 n C | dash 4,6.93 3,0 | tag 3,0 s B′]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the exact value of $\\sin B$.",
     "sol": [
      {
       "p": "$BC$ faces the known angle, so there is a complete pair."
      },
      {
       "w": "$\\dfrac{\\sin B}{8} = \\dfrac{\\sin 60^\\circ}{7}$",
       "r": "Put the sines on top.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 7$, $A = 60^\\circ$, $b = 8$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\sin B = \\dfrac87 \\times \\dfrac{\\sqrt3}{2} = \\dfrac{4\\sqrt3}{7}$",
       "r": "Use the exact value of $\\sin 60^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "30-60-90 triangle",
         "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
         "$\\sin 60^\\circ = \\dfrac{\\sqrt3}{2}$"
        ]
       ],
       "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
      },
      {
       "k": "As a decimal this is $0.990$, less than $1$, so the angle exists."
      }
     ],
     "ans": "$\\sin B = \\dfrac{4\\sqrt3}{7}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Let $AB = c$. Use the law of cosines to find the two possible values of $c$.",
     "sol": [
      {
       "p": "Put $BC$ alone on the left, because it faces the known angle. This gives a quadratic in $c$."
      },
      {
       "w": "$7^2 = 8^2 + c^2 - 2(8)(c)\\cos 60^\\circ$",
       "r": "Substitute the sides and the angle at $A$.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "the sides that meet at $A$ are $8$ and $c$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$c^2 - 8c + 15 = 0$",
       "r": "Use $\\cos 60^\\circ = \\dfrac12$ and collect the terms.",
       "m": "A1"
      },
      {
       "w": "$(c - 3)(c - 5) = 0$, so $c = 3$ or $c = 5$",
       "r": "Factor and solve.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $c - 3$ and $c - 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "For $c = 5$: $64 + 25 - 40 = 49$. For $c = 3$: $64 + 9 - 24 = 49$."
      }
     ],
     "ans": "$c = 3$ or $c = 5$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find $\\cos B$ for each value of $c$. Hence show that the two possible angles at $B$ add to $180^\\circ$.",
     "sol": [
      {
       "p": "Use the three sides of each triangle, then compare the two cosines."
      },
      {
       "w": "$c = 5$: $\\cos B = \\dfrac{7^2 + 5^2 - 8^2}{2(7)(5)} = \\dfrac17$",
       "r": "$AC$ faces $B$, so its square is subtracted.",
       "m": "A1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "the sides that meet at $B$ are $7$ and $c$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$c = 3$: $\\cos B = \\dfrac{7^2 + 3^2 - 8^2}{2(7)(3)} = -\\dfrac17$",
       "r": "Do the same with $c = 3$.",
       "m": "A1"
      },
      {
       "w": "The cosines are opposites and the sines are equal, so the angles are supplementary",
       "r": "Both angles are between $0^\\circ$ and $180^\\circ$.",
       "m": "R1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "one angle is $\\theta$ and the other is $180^\\circ - \\theta$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "The angles are $81.8^\\circ$ and $98.2^\\circ$."
      }
     ],
     "ans": "$\\dfrac17$ and $-\\dfrac17$; opposite cosines with equal sines mean that the angles add to $180^\\circ$"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    3,
    4,
    6
   ],
   "calc": true
  }
 ]
};
