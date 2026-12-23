window.UNITS=window.UNITS||{};
window.UNITS.t4={
 "id": "t4",
 "no": 4,
 "title": "Right Angle Trigonometry",
 "pages": [
  {
   "n": 1,
   "title": "Sine, cosine and tangent",
   "skills": "4.01",
   "topic": "Ratios",
   "uses": [],
   "goal": "Label the sides of a right triangle and write the three ratios.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which side is always the hypotenuse?",
     "opts": [
      {
       "t": "The side opposite the right angle",
       "fb": "It is the longest side.",
       "ok": true
      },
      {
       "t": "The side opposite angle $\\theta$",
       "fb": "That is the opposite side.",
       "ok": false
      },
      {
       "t": "The side next to angle $\\theta$",
       "fb": "That is the adjacent leg or the hypotenuse.",
       "ok": false
      },
      {
       "t": "The shortest side",
       "fb": "The hypotenuse is the longest.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 adjacent | side 8,6 8,0 opposite | side 0,0 8,6 hypotenuse | ang 0,0 8,6 8,0 θ]]",
       "c": ""
      },
      {
       "w": "Right angle $\\to$ opposite side is the hypotenuse",
       "r": "Identify it first."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which ratio is $\\tan\\theta$?\n\n[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | ang 0,0 8,6 8,0 θ]]",
     "opts": [
      {
       "t": "$\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "fb": "That is sine.",
       "ok": false
      },
      {
       "t": "$\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
       "fb": "That is cosine.",
       "ok": false
      },
      {
       "t": "$\\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "fb": "TOA.",
       "ok": true
      },
      {
       "t": "$\\dfrac{\\text{adjacent}}{\\text{opposite}}$",
       "fb": "This is upside down.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 adjacent | side 8,6 8,0 opposite | side 0,0 8,6 hypotenuse | ang 0,0 8,6 8,0 θ]]",
       "c": ""
      },
      {
       "w": "SOH CAH TOA",
       "r": "Tangent uses the two legs."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a right triangle $\\sin\\theta = \\dfrac35$. What is $\\cos\\theta$?",
     "opts": [
      {
       "t": "$\\dfrac53$",
       "fb": "A cosine is at most $1$.",
       "ok": false
      },
      {
       "t": "$\\dfrac25$",
       "fb": "$1 - \\tfrac35$ is not the cosine.",
       "ok": false
      },
      {
       "t": "$\\dfrac45$",
       "fb": "The third side is $4$.",
       "ok": true
      },
      {
       "t": "$\\dfrac34$",
       "fb": "That is the tangent.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 4 | side 8,6 8,0 3 | side 0,0 8,6 5 | ang 0,0 8,6 8,0 θ]]",
       "c": "sin θ = 3/5 fits a 3, 4, 5 triangle."
      },
      {
       "w": "$\\sqrt{5^2 - 3^2} = 4$",
       "r": "Pythagoras for the adjacent side."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Write the ratios",
     "stem": "The triangle has a right angle at $C$, with $BC = 7$, $AC = 24$ and $AB = 25$.\n\n[[geo auto 320 150 | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 24 | side 24,7 24,0 7 | side 0,0 24,7 25 | tag 0,0 w A | tag 24,7 ne B | tag 24,0 se C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $\\sin A$ and $\\cos A$.",
       "sol": [
        {
         "w": "$\\sin A = \\dfrac{7}{25}$",
         "r": "Opposite over hypotenuse.",
         "m": "A1"
        },
        {
         "w": "$\\cos A = \\dfrac{24}{25}$",
         "r": "Adjacent over hypotenuse.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{7}{25}$, $\\dfrac{24}{25}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\tan A$ and $\\tan B$.",
       "sol": [
        {
         "w": "$\\tan A = \\dfrac{7}{24}$",
         "r": "For $A$ the opposite side is $7$.",
         "m": "A1"
        },
        {
         "w": "$\\tan B = \\dfrac{24}{7}$",
         "r": "For $B$ the opposite side is $24$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{7}{24}$, $\\dfrac{24}{7}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A missing side first",
     "stem": "A right triangle has legs $8$ and $15$. Angle $\\theta$ is opposite the leg of length $8$.\n\n[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 15 | side 15,8 15,0 8 | ang 0,0 15,8 15,0 θ]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the three ratios of $\\theta$.",
       "sol": [
        {
         "w": "$h = \\sqrt{8^2 + 15^2} = 17$",
         "r": "Use Pythagoras.",
         "m": "M1"
        },
        {
         "w": "$\\sin\\theta = \\dfrac{8}{17}$, $\\cos\\theta = \\dfrac{15}{17}$",
         "r": "Use the hypotenuse.",
         "m": "A1"
        },
        {
         "w": "$\\tan\\theta = \\dfrac{8}{15}$",
         "r": "Use the two legs.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 15 | side 15,8 15,0 8 | side 0,0 15,8 17 | ang 0,0 15,8 15,0 θ]]",
         "c": ""
        }
       ],
       "ans": "$\\dfrac{8}{17}$, $\\dfrac{15}{17}$, $\\dfrac{8}{15}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From one ratio",
     "stem": "$\\theta$ is acute and $\\cos\\theta = \\dfrac{2}{3}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $\\sin\\theta$ and $\\tan\\theta$ exactly.",
       "sol": [
        {
         "f": "[[geo auto | poly 0,0 4,0 4,4.472 | rt 4,0 0,0 4,4.472 | side 4,0 0,0 2 | side 4,4.472 4,0 √5 | side 0,0 4,4.472 3 | ang 0,0 4,4.472 4,0 θ]]",
         "c": "Draw a right triangle with adjacent side 2 and hypotenuse 3. The opposite side is √(3² − 2²) = √5."
        },
        {
         "w": "Adjacent $2$, hypotenuse $3$, opposite $\\sqrt{9 - 4} = \\sqrt5$",
         "r": "Draw a triangle and use Pythagoras.",
         "m": "M1A1"
        },
        {
         "w": "$\\sin\\theta = \\dfrac{\\sqrt5}{3}$, $\\tan\\theta = \\dfrac{\\sqrt5}{2}$",
         "r": "Read the ratios.",
         "m": "A1"
        }
       ],
       "ans": "$\\sin\\theta = \\dfrac{\\sqrt5}{3}$, $\\tan\\theta = \\dfrac{\\sqrt5}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $\\sin^2\\theta + \\cos^2\\theta = 1$ for this angle.",
       "sol": [
        {
         "w": "$\\left(\\dfrac{\\sqrt5}{3}\\right)^2 + \\left(\\dfrac23\\right)^2 = \\dfrac59 + \\dfrac49$",
         "r": "Square each ratio.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5 + 4}{9} = 1$",
         "r": "Add the fractions.",
         "m": "A1"
        },
        {
         "w": "$\\sin^2\\theta + \\cos^2\\theta = 1$",
         "r": "This is the result to be shown.",
         "m": "AG"
        }
       ],
       "ans": "Shown"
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
   "title": "Finding side lengths",
   "skills": "4.02",
   "topic": "Sides",
   "uses": [
    1
   ],
   "goal": "Choose a ratio that links the known side, the angle and the wanted side.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know an angle and the hypotenuse and want the opposite side. Which ratio?\n\n[[geo auto | poly 0,0 8,0 8,5.6 | rt 8,0 0,0 8,5.6 | side 8,5.6 8,0 ? | side 0,0 8,5.6 known | ang 0,0 8,5.6 8,0 known]]",
     "opts": [
      {
       "t": "Sine",
       "fb": "It links opposite and hypotenuse.",
       "ok": true
      },
      {
       "t": "Cosine",
       "fb": "It uses adjacent.",
       "ok": false
      },
      {
       "t": "Tangent",
       "fb": "It does not use the hypotenuse.",
       "ok": false
      },
      {
       "t": "Pythagoras",
       "fb": "It needs two sides.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\sin\\theta = \\dfrac{O}{H}$",
       "r": "Match the sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$\\tan 40^\\circ = \\dfrac{7}{x}$. What is $x$?\n\n[[geo auto | poly 0,0 8.34,0 8.34,7 | rt 8.34,0 0,0 8.34,7 | side 8.34,0 0,0 x | side 8.34,7 8.34,0 7 | ang 0,0 8.34,7 8.34,0 40°]]",
     "opts": [
      {
       "t": "$7 - \\tan 40^\\circ$",
       "fb": "Division is needed.",
       "ok": false
      },
      {
       "t": "$\\dfrac{\\tan 40^\\circ}{7}$",
       "fb": "This is the reciprocal.",
       "ok": false
      },
      {
       "t": "$7\\tan 40^\\circ$",
       "fb": "That is for $\\tan 40^\\circ = \\tfrac x7$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{7}{\\tan 40^\\circ}$",
       "fb": "Multiply by $x$, then divide by $\\tan 40^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x\\tan 40^\\circ = 7$",
       "r": "Then divide."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which calculator mode must you check?",
     "opts": [
      {
       "t": "Fix 2",
       "fb": "This only affects rounding.",
       "ok": false
      },
      {
       "t": "Radians",
       "fb": "The given angles would be read wrongly.",
       "ok": false
      },
      {
       "t": "Grads",
       "fb": "These are not used here.",
       "ok": false
      },
      {
       "t": "Degrees",
       "fb": "The angles are in degrees.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Set the angle unit to Deg",
       "r": "In SET UP."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sine",
     "stem": "In a right triangle the hypotenuse is $14$ cm and one acute angle is $32^\\circ$.\n\n[[geo auto | poly 0,0 11.873,0 11.873,7.419 | rt 11.873,0 0,0 11.873,7.419 | side 11.873,7.419 11.873,0 x | side 0,0 11.873,7.419 14 cm | ang 0,0 11.873,7.419 11.873,0 32°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the side opposite the $32^\\circ$ angle.",
       "sol": [
        {
         "w": "$\\sin 32^\\circ = \\dfrac{x}{14}$",
         "r": "Set up with the hypotenuse.",
         "m": "M1"
        },
        {
         "w": "$x = 14\\sin 32^\\circ$",
         "r": "Multiply by $14$.",
         "m": "M1"
        },
        {
         "w": "$x = 7.42$ cm $\\; (7.4188\\ldots)$",
         "r": "Round to $3$ significant figures.",
         "m": "A1"
        }
       ],
       "ans": "$7.42$ cm"
      }
     ],
     "marks": 3
    },
    {
     "id": "t4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unknown at the bottom",
     "stem": "In the triangle, the side opposite the $38^\\circ$ angle is $9$ m.\n\n[[geo auto | poly 0,0 11.519,0 11.519,9 | rt 11.519,0 0,0 11.519,9 | side 11.519,9 11.519,0 9 m | ang 0,0 11.519,9 11.519,0 38°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the hypotenuse.",
       "sol": [
        {
         "w": "$\\sin 38^\\circ = \\dfrac{9}{h}$",
         "r": "Opposite and hypotenuse.",
         "m": "M1"
        },
        {
         "w": "$h = \\dfrac{9}{\\sin 38^\\circ}$",
         "r": "Swap the unknown length and the trig ratio.",
         "m": "M1"
        },
        {
         "w": "$h = 14.6$ m",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        }
       ],
       "ans": "$14.6$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the other leg.",
       "sol": [
        {
         "w": "$\\tan 38^\\circ = \\dfrac{9}{a}$",
         "r": "Opposite and adjacent.",
         "m": "M1"
        },
        {
         "w": "$a = \\dfrac{9}{\\tan 38^\\circ}$",
         "r": "Swap the unknown length and the trig ratio.",
         "m": "M1"
        },
        {
         "w": "$a = 11.5$ m",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 11.519,0 11.519,9 | rt 11.519,0 0,0 11.519,9 | side 11.519,0 0,0 11.5 m | side 11.519,9 11.519,0 9 m | side 0,0 11.519,9 14.6 m | ang 0,0 11.519,9 11.519,0 38°]]",
         "c": ""
        }
       ],
       "ans": "$11.5$ m"
      }
     ],
     "marks": 6
    },
    {
     "id": "t4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A shared height",
     "stem": "A right triangle $ABC$ has the right angle at $B$, $AB = 12$ cm and $\\angle A = 55^\\circ$. $D$ is on $BC$ with $\\angle BAD = 30^\\circ$.\n\n[[geo auto 260 260 | poly 0,0 12,0 12,17.14 | seg 0,0 12,6.93 | rt 12,0 0,0 12,17.14 | ang 0,0 12,0 12,6.93 30° | side 12,0 0,0 12 cm | tag 0,0 w A | tag 12,0 se B | tag 12,17.14 ne C | tag 12,6.93 e D]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $CD$.",
       "sol": [
        {
         "w": "$BC = 12\\tan 55^\\circ = 17.14$ cm",
         "r": "Use triangle $ABC$.",
         "m": "M1A1"
        },
        {
         "w": "$BD = 12\\tan 30^\\circ = 6.93$ cm",
         "r": "Use triangle $ABD$.",
         "m": "A1"
        },
        {
         "w": "$CD = BC - BD = 10.2$ cm",
         "r": "Subtract the lengths.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 240 260 | poly 0,0 12,0 12,17.138 | seg 0,0 12,6.928 | part 0,0 12,6.928 12,17.138 | rt 12,0 0,0 12,17 | ang 0,0 12,0 12,6.928 30° | side 12,0 0,0 12 cm | side 12,6.928 12,0 6.93 | side 12,17.138 12,6.928 10.2 | tag 0,0 w A | tag 12,0 se B | tag 12,17.14 ne C | tag 12,6.93 e D]]",
         "c": "CD is the difference BC − BD."
        }
       ],
       "ans": "$10.2$ cm"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Finding angles",
   "skills": "4.03",
   "topic": "Angles",
   "uses": [
    2
   ],
   "goal": "Use the inverse trigonometric functions to find an acute angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $\\tan\\theta = 2$, how do you find $\\theta$?",
     "opts": [
      {
       "t": "$\\theta = \\dfrac{1}{\\tan 2}$",
       "fb": "This is a reciprocal.",
       "ok": false
      },
      {
       "t": "$\\theta = 2\\tan$",
       "fb": "This has no meaning.",
       "ok": false
      },
      {
       "t": "$\\theta = \\tan^{-1}(2)$",
       "fb": "The inverse tangent gives the angle.",
       "ok": true
      },
      {
       "t": "$\\theta = \\tan(2)$",
       "fb": "This treats $2$ as an angle.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Press SHIFT tan on the calculator",
       "r": "That is $\\tan^{-1}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a right triangle, adjacent $= 5$, hypotenuse $= 8$. Which finds $\\theta$?\n\n[[geo auto | poly 0,0 5,0 5,6.245 | rt 5,0 0,0 5,6.245 | side 5,0 0,0 5 | side 0,0 5,6.245 8 | ang 0,0 5,6.245 5,0 θ]]",
     "opts": [
      {
       "t": "$\\sin^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Sine needs the opposite.",
       "ok": false
      },
      {
       "t": "$\\cos^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Cosine uses adjacent over hypotenuse.",
       "ok": true
      },
      {
       "t": "$\\tan^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Tangent needs both legs.",
       "ok": false
      },
      {
       "t": "$\\cos^{-1}\\left(\\dfrac85\\right)$",
       "fb": "A cosine cannot exceed $1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\cos\\theta = \\dfrac58$",
       "r": "Match sides to ratio."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The two acute angles of a right triangle add to",
     "opts": [
      {
       "t": "$45^\\circ$",
       "fb": "Only in no case for two angles together.",
       "ok": false
      },
      {
       "t": "$180^\\circ$",
       "fb": "That is the whole triangle.",
       "ok": false
      },
      {
       "t": "$90^\\circ$",
       "fb": "All three angles sum to $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$60^\\circ$",
       "fb": "This is one angle of a special triangle.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$180 - 90 = 90$",
       "r": "The rest."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One angle",
     "stem": "A right triangle has a hypotenuse of $17$ and one leg of $7$.\n\n[[geo auto | poly 0,0 7,0 7,15.492 | rt 7,0 0,0 7,15.492 | side 7,0 0,0 7 | side 0,0 7,15.492 17 | ang 0,0 7,15.492 7,0 B]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the angle $B$ between them.",
       "sol": [
        {
         "w": "$\\cos B = \\dfrac{7}{17}$",
         "r": "Adjacent over hypotenuse.",
         "m": "M1"
        },
        {
         "w": "$B = \\cos^{-1}\\left(\\dfrac{7}{17}\\right)$",
         "r": "Apply the inverse.",
         "m": "M1"
        },
        {
         "w": "$B = 65.7^\\circ$",
         "r": "Give one decimal place.",
         "m": "A1"
        }
       ],
       "ans": "$65.7^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve the triangle",
     "stem": "A right triangle has legs $9$ and $16$.\n\n[[geo auto | poly 0,0 16,0 16,9 | rt 16,0 0,0 16,9 | side 16,0 0,0 16 | side 16,9 16,0 9]]",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Find the hypotenuse and both acute angles.",
       "sol": [
        {
         "w": "$h = \\sqrt{9^2 + 16^2} = \\sqrt{337} = 18.4$",
         "r": "Use Pythagoras.",
         "m": "M1A1"
        },
        {
         "w": "$\\theta = \\tan^{-1}\\left(\\dfrac{9}{16}\\right) = 29.4^\\circ$",
         "r": "The angle opposite $9$.",
         "m": "M1A1"
        },
        {
         "w": "The other angle is $90 - 29.4 = 60.6^\\circ$",
         "r": "Angles in a triangle.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 16,0 16,9 | rt 16,0 0,0 16,9 | side 16,0 0,0 16 | side 16,9 16,0 9 | side 0,0 16,9 18.4 | ang 0,0 16,9 16,0 29.4° | ang 16,9 16,0 0,0 60.6°]]",
         "c": ""
        }
       ],
       "ans": "$18.4$, $29.4^\\circ$, $60.6^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A ladder",
     "stem": "A ladder $5.2$ m long leans on a vertical wall. Its top is $4.6$ m above the ground.\n\n[[geo auto | poly 0,0 2.425,0 2.425,4.6 | rt 2.425,0 0,0 2.425,4.6 | side 2.425,4.6 2.425,0 4.6 m | side 0,0 2.425,4.6 5.2 m | seg 2.43,0 2.43,5.2 | seg -1,0 3.4,0]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the distance of its foot from the wall and the angle it makes with the ground.",
       "sol": [
        {
         "w": "$d = \\sqrt{5.2^2 - 4.6^2} = 2.42$ m",
         "r": "Use Pythagoras.",
         "m": "M1A1"
        },
        {
         "w": "$\\sin\\theta = \\dfrac{4.6}{5.2}$, so $\\theta = 62.2^\\circ$",
         "r": "Use the given sides.",
         "m": "M1A1"
        }
       ],
       "ans": "$2.42$ m and $62.2^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the angle between the ladder and the wall.",
       "sol": [
        {
         "w": "$90 - 62.2$",
         "r": "The wall is perpendicular to the ground.",
         "m": "M1"
        },
        {
         "w": "$27.8^\\circ$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 2.425,0 2.425,4.6 | rt 2.425,0 0,0 2.425,4.6 | side 2.425,0 0,0 2.42 m | side 2.425,4.6 2.425,0 4.6 m | side 0,0 2.425,4.6 5.2 m | ang 0,0 2.425,4.6 2.425,0 62.2° | ang 2.425,4.6 2.425,0 0,0 27.8° | seg 2.43,0 2.43,5.2 | seg -1,0 3.4,0]]",
         "c": ""
        }
       ],
       "ans": "$27.8^\\circ$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Triangles inside shapes",
   "skills": "4.04",
   "topic": "Shapes",
   "uses": [
    3
   ],
   "goal": "Split isosceles triangles, rhombi, polygons and circles into right triangles.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you find a missing side in an isosceles triangle?",
     "opts": [
      {
       "t": "Draw the altitude to the base",
       "fb": "It makes two congruent right triangles.",
       "ok": true
      },
      {
       "t": "Double a side",
       "fb": "This gives a different length.",
       "ok": false
      },
      {
       "t": "Use SOH CAH TOA directly",
       "fb": "The triangle has no right angle yet.",
       "ok": false
      },
      {
       "t": "Add the three angles",
       "fb": "That gives angles only.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 8,0 4,7 | dash 4,7 4,0 | rt 4,0 4,7 8,0 | tick 0,0 4,7 | tick 8,0 4,7 | tick 0,0 4,0 2 | tick 4,0 8,0 2]]",
       "c": "The altitude gives two congruent right triangles."
      },
      {
       "w": "The altitude bisects the base and the top angle",
       "r": "Two right triangles."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The diagonals of a rhombus",
     "opts": [
      {
       "t": "have no special property",
       "fb": "They are perpendicular.",
       "ok": false
      },
      {
       "t": "are parallel",
       "fb": "They cross.",
       "ok": false
      },
      {
       "t": "are always equal",
       "fb": "That is a rectangle or square.",
       "ok": false
      },
      {
       "t": "bisect each other at right angles",
       "fb": "This gives four right triangles.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,-6 8,0 0,6 -8,0 | seg -8,0 8,0 | seg 0,-6 0,6 | rt 0,0 8,0 0,6 | tick -8,0 0,0 2 | tick 0,0 8,0 2 | tick 0,0 0,6 | tick 0,-6 0,0]]",
       "c": "Equal marks show equal halves."
      },
      {
       "w": "Perpendicular bisectors",
       "r": "Use half diagonals."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the central angle of each triangle in a regular hexagon?\n\n[[geo auto | poly -2.5,-4.33 2.5,-4.33 5,0 2.5,4.33 -2.5,4.33 -5,0 | dash 0,0 -2.5,-4.33 | dash 0,0 2.5,-4.33 | dash 0,0 5,0 | dash 0,0 2.5,4.33 | dash 0,0 -2.5,4.33 | dash 0,0 -5,0 | ang 0,0 -2.5,-4.33 2.5,-4.33 ?]]",
     "opts": [
      {
       "t": "$45^\\circ$",
       "fb": "This is for $8$ sides.",
       "ok": false
      },
      {
       "t": "$60^\\circ$",
       "fb": "$360 \\div 6$.",
       "ok": true
      },
      {
       "t": "$30^\\circ$",
       "fb": "This is half of the central angle.",
       "ok": false
      },
      {
       "t": "$120^\\circ$",
       "fb": "This is the interior angle.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{360^\\circ}{6} = 60^\\circ$",
       "r": "Six equal angles."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Isosceles area",
     "stem": "An isosceles triangle has equal sides $10$ cm and base $12$ cm.\n\n[[geo auto | poly 0,0 12,0 6,8 | side 12,0 0,0 12 cm | side 6,8 12,0 10 cm | side 0,0 6,8 10 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find its height, area and base angle.",
       "sol": [
        {
         "f": "[[geo auto | poly 0,0 12,0 6,8 | side 6,8 12,0 10 cm | side 0,0 6,8 10 cm | dash 6,8 6,0 | rt 6,0 6,8 12,0 | side 6,0 0,0 6 cm | side 12,0 6,0 6 cm | side 6,0 6,8 h]]",
         "c": "The height cuts the base into two equal parts of 6 cm."
        },
        {
         "w": "Half base $6$, height $\\sqrt{10^2 - 6^2} = 8$ cm",
         "r": "Draw the altitude.",
         "m": "M1A1"
        },
        {
         "w": "Area $= \\dfrac12(12)(8) = 48$ cm$^2$",
         "r": "Use half base times height.",
         "m": "A1"
        },
        {
         "w": "Base angle $\\cos^{-1}(0.6) = 53.1^\\circ$",
         "r": "Adjacent over hypotenuse.",
         "m": "A1"
        }
       ],
       "ans": "$8$ cm, $48$ cm$^2$, $53.1^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A regular pentagon",
     "stem": "A regular pentagon has sides of length $8$ cm.\n\n[[geo auto | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | side 2.939,-4.045 -2.939,-4.045 8 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Find the area.",
       "sol": [
        {
         "f": "[[geo auto 260 260 | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | part 0,0 -2.939,-4.045 2.939,-4.045 | dash 0,0 -2.939,-4.045 | dash 0,0 2.939,-4.045 | dash 0,0 4.755,1.545 | dash 0,0 0,5 | dash 0,0 -4.755,1.545 | seg 0,0 0,-4.045 | rt 0,-4.045 0,0 2.939,-4.045 | side 2.939,-4.045 0,-4.045 4 cm | ang 0,0 0,-4.045 2.939,-4.045 36°]]",
         "c": "Five equal triangles meet at the center. Half of each central angle is 72° ÷ 2 = 36°."
        },
        {
         "w": "Central angle $360 \\div 5 = 72^\\circ$, half is $36^\\circ$",
         "r": "Split into triangles.",
         "m": "M1"
        },
        {
         "w": "Apothem $a = \\dfrac{4}{\\tan 36^\\circ} = 5.506$ cm",
         "r": "Opposite is half a side.",
         "m": "M1A1"
        },
        {
         "w": "Area $= 5 \\times \\dfrac12 \\times 8 \\times 5.506$",
         "r": "Five triangles.",
         "m": "M1"
        },
        {
         "w": "$110$ cm$^2$",
         "r": "Round to $3$ significant figures.",
         "m": "A1"
        }
       ],
       "ans": "$110$ cm$^2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A chord",
     "stem": "A circle has radius $9$ cm. A chord subtends an angle of $104^\\circ$ at the centre.\n\n[[geo auto | circ 0,0 9 | seg 0,0 -7.092,-5.541 | seg 0,0 7.092,-5.541 | seg -7.092,-5.541 7.092,-5.541 | ang 0,0 -7.092,-5.541 7.092,-5.541 104° | side -7.092,-5.541 0,0 9 cm | dot 0,0]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the chord length.",
       "sol": [
        {
         "f": "[[geo auto | circ 0,0 9 | seg 0,0 -7.092,-5.541 | seg 0,0 7.092,-5.541 | seg -7.092,-5.541 7.092,-5.541 | dash 0,0 0,-5.541 | rt 0,-5.541 0,0 7.092,-5.541 | ang 0,0 0,-5.541 7.092,-5.541 52° | side -7.092,-5.541 0,0 9 cm | dot 0,0]]",
         "c": "The perpendicular from the center halves the angle and the chord."
        },
        {
         "w": "Half angle $52^\\circ$, half chord $9\\sin 52^\\circ$",
         "r": "Bisect the angle.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 9\\sin 52^\\circ$",
         "r": "Double the half chord.",
         "m": "M1"
        },
        {
         "w": "$14.2$ cm",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        }
       ],
       "ans": "$14.2$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the distance from the center to the chord.",
       "sol": [
        {
         "w": "$d = 9\\cos 52^\\circ$",
         "r": "The adjacent side.",
         "m": "M1"
        },
        {
         "w": "$5.54$ cm",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        }
       ],
       "ans": "$5.54$ cm"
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
   "title": "Elevation and depression",
   "skills": "4.05",
   "topic": "Applications",
   "uses": [
    3
   ],
   "goal": "Draw the horizontal line first, then measure the angle from it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An angle of depression is measured",
     "opts": [
      {
       "t": "down from the vertical",
       "fb": "The reference is horizontal.",
       "ok": false
      },
      {
       "t": "down from the horizontal",
       "fb": "From the observer's level line.",
       "ok": true
      },
      {
       "t": "up from the ground at the object",
       "fb": "That is the elevation.",
       "ok": false
      },
      {
       "t": "between two objects",
       "fb": "It is from one observer.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 300 170 | dash 0,5 10,5 | seg 0,5 10,0 | seg 0,0 0,5 | seg 0,0 11,0 | ang 0,5 10,5 10,0 depression | dot 10,0 | tag 5,5 n horizontal]]",
       "c": ""
      },
      {
       "w": "Start from a horizontal line at the observer",
       "r": "Then turn downward."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "From a cliff, the depression to a boat is $20^\\circ$. What is the angle of elevation from the boat to the cliff top?\n\n[[geo auto 300 150 | seg 0,0 0,5 | seg 0,0 14,0 | seg 0,5 13.74,0 | dash 0,5 9,5 | ang 0,5 9,5 13.74,0 20° | dot 13.74,0 | tag 13.74,0 s boat | tag 0,5 nw cliff top]]",
     "opts": [
      {
       "t": "$20^\\circ$",
       "fb": "Alternate angles with parallel horizontals are equal.",
       "ok": true
      },
      {
       "t": "$160^\\circ$",
       "fb": "That is supplementary.",
       "ok": false
      },
      {
       "t": "$40^\\circ$",
       "fb": "It is not doubled.",
       "ok": false
      },
      {
       "t": "$70^\\circ$",
       "fb": "That is the angle with the cliff face.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 300 150 | seg 0,0 0,5 | seg 0,0 14,0 | seg 0,5 13.74,0 | dash 0,5 9,5 | ang 0,5 9,5 13.74,0 20° | ang 13.74,0 0,5 0,0 20°]]",
       "c": "The horizontal lines are parallel, so the two angles are alternate angles."
      },
      {
       "w": "Alternate angles are equal",
       "r": "The horizontals are parallel."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A tree casts a $15$ m shadow and the sun's elevation is $50^\\circ$. Which gives the height?\n\n[[geo auto | poly 0,0 15,0 15,17.876 | rt 15,0 0,0 15,17.876 | side 15,0 0,0 15 m | ang 0,0 15,17.876 15,0 50° | bold 15,0 15,17.88]]",
     "opts": [
      {
       "t": "$15\\tan 50^\\circ$",
       "fb": "Height is opposite and shadow adjacent.",
       "ok": true
      },
      {
       "t": "$15\\sin 50^\\circ$",
       "fb": "The shadow is not the hypotenuse.",
       "ok": false
      },
      {
       "t": "$\\dfrac{15}{\\tan 50^\\circ}$",
       "fb": "The division is inverted.",
       "ok": false
      },
      {
       "t": "$15\\cos 50^\\circ$",
       "fb": "That gives an adjacent side.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\tan 50^\\circ = \\dfrac{h}{15}$",
       "r": "Opposite over adjacent."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A tower",
     "stem": "From a point $40$ m from the base of a tower, the angle of elevation of the top is $52^\\circ$.\n\n[[geo auto | poly 0,0 40,0 40,51.198 | rt 40,0 0,0 40,51.198 | side 40,0 0,0 40 m | side 40,51.198 40,0 h | ang 0,0 40,51.198 40,0 52° | bold 40,0 40,51.2]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the height of the tower.",
       "sol": [
        {
         "w": "$\\tan 52^\\circ = \\dfrac{h}{40}$",
         "r": "Opposite over adjacent.",
         "m": "M1"
        },
        {
         "w": "$h = 40\\tan 52^\\circ$",
         "r": "Multiply by $40$.",
         "m": "M1"
        },
        {
         "w": "$h = 51.2$ m",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        }
       ],
       "ans": "$51.2$ m"
      }
     ],
     "marks": 3
    },
    {
     "id": "t4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a lighthouse",
     "stem": "A lighthouse top is $60$ m above sea level. The angle of depression of a boat is $8^\\circ$.\n\n[[geo auto 320 170 | seg 0,0 22,0 | bold 0,0 0,7 | seg 0,7 20,0 | dash 0,7 14,7 | ang 0,7 14,7 20,0 8° | dot 20,0 | side 0,7 0,0 60 m | tag 20,0 s boat | tag 11,-2.4 s Not to scale]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the horizontal distance to the boat.",
       "sol": [
        {
         "w": "The angle at the boat is $8^\\circ$",
         "r": "Alternate angles.",
         "m": "M1"
        },
        {
         "w": "$d = \\dfrac{60}{\\tan 8^\\circ}$",
         "r": "Opposite is $60$.",
         "m": "M1"
        },
        {
         "w": "$d = 427$ m",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        }
       ],
       "ans": "$427$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A second boat is at depression $15^\\circ$ on the same side. Find the distance between the boats.",
       "sol": [
        {
         "f": "[[geo auto 340 190 | seg 0,0 22,0 | bold 0,0 0,8 | seg 0,8 20,0 | seg 0,8 10,0 | dash 0,8 16,8 | ang 20,0 0,8 0,0 8° | ang 10,0 0,8 0,0 15° | dot 20,0 10,0 | side 0,8 0,0 60 m | tag 11,-1.6 s Not to scale]]",
         "c": "Each angle of depression equals the angle of elevation at the boat."
        },
        {
         "w": "$d_2 = \\dfrac{60}{\\tan 15^\\circ} = 223.9$ m",
         "r": "Use the same method.",
         "m": "M1A1"
        },
        {
         "w": "$427 - 223.9 = 203$ m",
         "r": "Subtract.",
         "m": "A1"
        }
       ],
       "ans": "$203$ m"
      }
     ],
     "marks": 6
    },
    {
     "id": "t4-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two sides of a tower",
     "stem": "From the top of an $85$ m building, the angles of depression of two parked cars on opposite sides are $52^\\circ$ and $28^\\circ$.\n\n[[geo auto 360 200 | seg 0,0 226,0 | seg 66.4,0 66.4,85 | seg 66.4,85 0,0 | seg 66.4,85 226,0 | dash 0,85 226,85 | rt 66.4,0 226,0 66.4,85 | ang 66.4,85 0,85 0,0 52° | ang 66.4,85 226,0 226,85 28° | side 66.4,85 66.4,0 85 m | tag 66.4,85 n T | tag 0,0 w A | tag 226,0 e B]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the distance between the cars.",
       "sol": [
        {
         "w": "$a = \\dfrac{85}{\\tan 52^\\circ} = 66.41$ m",
         "r": "Distance to the first car.",
         "m": "M1A1"
        },
        {
         "w": "$b = \\dfrac{85}{\\tan 28^\\circ} = 159.86$ m",
         "r": "Distance to the second.",
         "m": "A1"
        },
        {
         "w": "$a + b = 226$ m",
         "r": "The cars are on opposite sides.",
         "m": "A1"
        }
       ],
       "ans": "$226$ m"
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
   "title": "Problems with several triangles",
   "skills": "4.06",
   "topic": "Applications",
   "uses": [
    4,
    5
   ],
   "goal": "Find a shared side in one triangle and use it in the next.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a two-triangle problem, what is usually found first?\n\n[[geo auto 240 170 | poly 0,0 9,0 3,6 | seg 3,0 3,6 | rt 3,0 0,0 3,6 | tag 3,3 e shared]]",
     "opts": [
      {
       "t": "The largest angle in the figure",
       "fb": "It may not help.",
       "ok": false
      },
      {
       "t": "The total perimeter",
       "fb": "It needs the sides first.",
       "ok": false
      },
      {
       "t": "An answer in one step",
       "fb": "The data is split between triangles.",
       "ok": false
      },
      {
       "t": "A side shared by both triangles",
       "fb": "It connects the two calculations.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Solve one triangle, then use the common side",
       "r": "Work in order."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Why keep unrounded values until the end?",
     "opts": [
      {
       "t": "The calculator cannot round",
       "fb": "It can.",
       "ok": false
      },
      {
       "t": "It is required by the triangle",
       "fb": "It is a numerical issue.",
       "ok": false
      },
      {
       "t": "Rounding changes the angle unit",
       "fb": "It does not.",
       "ok": false
      },
      {
       "t": "To avoid accumulated rounding error",
       "fb": "Errors grow when rounded early.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Use ANS or memory",
       "r": "Round only the final answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p6-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The altitude from the right angle splits a right triangle into",
     "opts": [
      {
       "t": "a triangle and a square",
       "fb": "No square is formed.",
       "ok": false
      },
      {
       "t": "two obtuse triangles",
       "fb": "Both are right triangles.",
       "ok": false
      },
      {
       "t": "two triangles similar to the original",
       "fb": "All have the same angles.",
       "ok": true
      },
      {
       "t": "two congruent triangles",
       "fb": "Only when it is isosceles.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 280 160 | poly 0,0 10,0 3.6,4.8 | seg 3.6,0 3.6,4.8 | rt 3.6,4.8 0,0 10,0 | rt 3.6,0 3.6,4.8 10,0]]",
       "c": "All three triangles have the same angles."
      },
      {
       "w": "Angle sums match",
       "r": "Similar triangles."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two heights",
     "stem": "From a point on level ground $50$ m from a building, the angle of elevation of the roof is $40^\\circ$, and of the top of a flagpole on the roof is $46^\\circ$.\n\n[[geo auto 270 260 | poly 0,0 50,0 50,41.955 | seg 0,0 50,51.777 | bold 50,41.955 50,51.777 | rt 50,0 0,0 50,40 | side 50,0 0,0 50 m | ang 0,0 50,0 50,41.955 40° | tag 50,46.626 e flagpole | tag 50,21 e building]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the height of the flagpole.",
       "sol": [
        {
         "w": "Roof height $50\\tan 40^\\circ = 41.95$ m",
         "r": "First triangle.",
         "m": "M1"
        },
        {
         "w": "Top height $50\\tan 46^\\circ = 51.78$ m",
         "r": "Second triangle.",
         "m": "M1"
        },
        {
         "w": "$51.78 - 41.95$",
         "r": "Subtract the heights.",
         "m": "A1"
        },
        {
         "w": "$9.82$ m",
         "r": "Round at the end.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 260 250 | poly 0,0 50,0 50,41.955 | seg 0,0 50,51.777 | bold 50,41.955 50,51.777 | rt 50,0 0,0 50,40 | ang 0,0 50,0 50,41.955 40° | side 50,0 0,0 50 m | side 50,51.777 50,41.955 9.82 m | side 50,41.955 50,0 41.95 m]]",
         "c": "The angle of elevation of the top of the flagpole is 46°."
        }
       ],
       "ans": "$9.82$ m"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Altitude in a right triangle",
     "stem": "A right triangle has its right angle at $C$, legs $CA = 6$ and $CB = 8$. $CD$ is perpendicular to $AB$.\n\n[[geo auto 290 180 | poly 0,0 10,0 3.6,4.8 | seg 3.6,0 3.6,4.8 | rt 3.6,4.8 0,0 10,0 | rt 3.6,0 3.6,4.8 10,0 | side 0,0 3.6,4.8 6 | side 3.6,4.8 10,0 8 | tag 0,0 w A | tag 10,0 e B | tag 3.6,4.8 n C | tag 3.6,0 s D]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $CD$ and $AD$.",
       "sol": [
        {
         "w": "$AB = 10$ and $\\tan A = \\dfrac86$, so $A = 53.13^\\circ$",
         "r": "Solve the large triangle.",
         "m": "M1A1"
        },
        {
         "w": "$CD = 6\\sin A = 4.8$",
         "r": "Small triangle $ACD$.",
         "m": "A1"
        },
        {
         "w": "$AD = 6\\cos A = 3.6$",
         "r": "Adjacent side.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 290 180 | poly 0,0 10,0 3.6,4.8 | seg 3.6,0 3.6,4.8 | rt 3.6,4.8 0,0 10,0 | rt 3.6,0 3.6,4.8 10,0 | side 0,0 3.6,4.8 6 | side 3.6,4.8 10,0 8 | tag 0,0 w A | tag 10,0 e B | tag 3.6,4.8 n C | tag 3.6,0 s D | name 4.3,1.9 4.8 | side 3.6,0 0,0 3.6]]",
         "c": ""
        }
       ],
       "ans": "$CD = 4.8$, $AD = 3.6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two observers",
     "stem": "The top of a hill is seen at an elevation of $31^\\circ$ from point $P$, and at $47^\\circ$ from point $Q$, $200$ m closer to the foot of the hill on level ground.\n\n[[geo auto 330 210 | seg 0,0 454.868,0 | seg 0,0 454.868,273.312 | seg 200,0 454.868,273.312 | bold 454.868,0 454.868,273.312 | rt 454.868,0 200,0 454.868,273.312 | ang 0,0 200,0 454.868,273.312 31° | ang 200,0 454.868,0 454.868,273.312 47° | side 200,0 0,0 200 m | side 454.868,273.312 454.868,0 h | tag 0,0 w P | tag 200,0 s Q]]",
     "parts": [
      {
       "label": "a",
       "marks": 6,
       "text": "Find the height of the hill.",
       "sol": [
        {
         "f": "[[geo auto 330 210 | seg 0,0 454.868,0 | seg 0,0 454.868,273.312 | seg 200,0 454.868,273.312 | bold 454.868,0 454.868,273.312 | rt 454.868,0 200,0 454.868,273.312 | ang 0,0 200,0 454.868,273.312 31° | ang 200,0 454.868,0 454.868,273.312 47° | side 200,0 0,0 200 m | side 454.868,273.312 454.868,0 h | side 454.868,0 200,0 x | tag 0,0 w P | tag 200,0 s Q]]",
         "c": "Call the distance from Q to the foot of the hill x."
        },
        {
         "w": "Let $h$ be the height and $x$ the distance from $Q$",
         "r": "Define the unknowns.",
         "m": "M1"
        },
        {
         "w": "$h = x\\tan 47^\\circ$ and $h = (x + 200)\\tan 31^\\circ$",
         "r": "Write one equation at each point.",
         "m": "M1A1"
        },
        {
         "w": "$x = \\dfrac{200\\tan 31^\\circ}{\\tan 47^\\circ - \\tan 31^\\circ} = 255$ m",
         "r": "Set equal and solve.",
         "m": "M1A1"
        },
        {
         "w": "$h = 254.9\\tan 47^\\circ = 273$ m",
         "r": "Substitute back.",
         "m": "A1"
        }
       ],
       "ans": "$273$ m"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "True bearings",
   "skills": "4.07",
   "topic": "Bearings",
   "uses": [
    3
   ],
   "goal": "Measure clockwise from north and write three figures.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How is a true bearing measured?",
     "opts": [
      {
       "t": "Clockwise from north",
       "fb": "Written with three figures.",
       "ok": true
      },
      {
       "t": "Clockwise from south",
       "fb": "North is the reference.",
       "ok": false
      },
      {
       "t": "Anticlockwise from east",
       "fb": "That is the mathematics convention.",
       "ok": false
      },
      {
       "t": "From the nearest axis",
       "fb": "Compass-style bearings differ.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | north 0,0 5 | seg 0,0 7.25,-3.381 | bear 0,0 115 115° | tag 0,0 w A | tag 7.25,-3.381 e B]]",
       "c": "An example: the bearing of B from A is 115°."
      },
      {
       "w": "North is $000^\\circ$, east $090^\\circ$",
       "r": "Turning clockwise."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The bearing of $B$ from $A$ is $070^\\circ$. What is the bearing of $A$ from $B$?\n\n[[geo auto | north 0,0 5 | north 8.457,3.078 5 | seg 0,0 8.457,3.078 | bear 0,0 70 070° | tag 0,0 sw A | tag 8.457,3.078 se B]]",
     "opts": [
      {
       "t": "$250^\\circ$",
       "fb": "Add $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$290^\\circ$",
       "fb": "That is $360 - 70$.",
       "ok": false
      },
      {
       "t": "$110^\\circ$",
       "fb": "That is $180 - 70$.",
       "ok": false
      },
      {
       "t": "$070^\\circ$",
       "fb": "The direction reverses.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | north 0,0 5 | north 8.457,3.078 5 | seg 0,0 8.457,3.078 | bear 0,0 70 070° | bear 8.457,3.078 250 250° | tag 0,0 sw A | tag 8.457,3.078 nw B]]",
       "c": "Turning back adds 180°."
      },
      {
       "w": "$070 + 180 = 250$",
       "r": "The back bearing."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A bearing of $225^\\circ$ points",
     "opts": [
      {
       "t": "northeast",
       "fb": "That is $045^\\circ$.",
       "ok": false
      },
      {
       "t": "northwest",
       "fb": "That is $315^\\circ$.",
       "ok": false
      },
      {
       "t": "southeast",
       "fb": "That is $135^\\circ$.",
       "ok": false
      },
      {
       "t": "southwest",
       "fb": "It is $45^\\circ$ past south.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 200 220 | north 0,0 5 | arr 0,0 -4.243,-4.243 | bear 0,0 225 225° | dash 0,0 0,-5 | dash -5,0 5,0 | tag 0,-5 s S | tag -5,0 w W | tag 5,0 e E]]",
       "c": ""
      },
      {
       "w": "$225 = 180 + 45$",
       "r": "Between south and west."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "North and east parts",
     "stem": "A boat sails $12$ km on a bearing of $062^\\circ$.\n\n[[geo auto | north 0,0 9 | seg 0,0 10.595,5.634 | side 0,0 10.595,5.634 12 km | bear 0,0 62 062°]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find how far north and how far east it has travelled.",
       "sol": [
        {
         "f": "[[geo auto | north 0,0 9 | seg 0,0 10.595,5.634 | side 0,0 10.595,5.634 12 km | bear 0,0 62 062° | dash 0,5.634 10.595,5.634 | rt 0,5.634 0,0 10.595,5.634]]",
         "c": "The north part is next to the 62° angle, and the east part is opposite it."
        },
        {
         "w": "North $= 12\\cos 62^\\circ$",
         "r": "The angle from north gives the adjacent side.",
         "m": "M1"
        },
        {
         "w": "$5.63$ km north",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        },
        {
         "w": "East $= 12\\sin 62^\\circ$",
         "r": "The opposite side.",
         "m": "M1"
        },
        {
         "w": "$10.6$ km east",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        }
       ],
       "ans": "$5.63$ km north, $10.6$ km east"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two legs",
     "stem": "A ship sails $15$ km due north, then $20$ km due east.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find its distance and bearing from the start.",
       "sol": [
        {
         "w": "$d = \\sqrt{15^2 + 20^2} = 25$ km",
         "r": "Use Pythagoras.",
         "m": "M1A1"
        },
        {
         "w": "$\\theta = \\tan^{-1}\\left(\\dfrac{20}{15}\\right) = 53.1^\\circ$",
         "r": "Angle from north.",
         "m": "M1"
        },
        {
         "w": "Bearing $053^\\circ$",
         "r": "Three figures.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | north 0,0 20 | seg 0,0 0,15 | seg 0,15 20,15 | seg 0,0 20,15 | rt 0,15 0,0 20,15 | bear 0,0 53.13 053° | side 0,0 0,15 15 km | side 0,15 20,15 20 km | side 20,15 0,0 25 km]]",
         "c": ""
        }
       ],
       "ans": "$25$ km on a bearing of $053^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the bearing of the start from the ship.",
       "sol": [
        {
         "w": "$053 + 180$",
         "r": "Reverse the direction.",
         "m": "M1"
        },
        {
         "w": "$233^\\circ$",
         "r": "Add $180^\\circ$.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | north 0,0 20 | north 20,15 6 | seg 0,0 20,15 | bear 0,0 53.13 053° | bear 20,15 233.13 233° | tag 0,0 s start | tag 20,15 nw ship]]",
         "c": ""
        }
       ],
       "ans": "$233^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t4-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two directions",
     "stem": "A walker goes $4$ km on bearing $040^\\circ$, then $3$ km on bearing $130^\\circ$.\n\n[[geo auto | north 0,0 3 | north 2.571,3.064 2 | seg 0,0 2.571,3.064 | side 0,0 2.571,3.064 4 km | seg 2.571,3.064 4.869,1.136 | side 2.571,3.064 4.869,1.136 3 km | bear 0,0 40 040° | bear 2.571,3.064 130 130°]]",
     "parts": [
      {
       "label": "a",
       "marks": 6,
       "text": "Find the distance and bearing from the start.",
       "sol": [
        {
         "w": "The angle between the two legs is $90^\\circ$",
         "r": "$130 - 40 = 90$.",
         "m": "R1"
        },
        {
         "w": "$d = \\sqrt{4^2 + 3^2} = 5$ km",
         "r": "Use Pythagoras.",
         "m": "M1A1"
        },
        {
         "w": "$\\tan\\alpha = \\dfrac34$, so $\\alpha = 36.9^\\circ$",
         "r": "Angle between the first leg and the line from start.",
         "m": "M1A1"
        },
        {
         "w": "Bearing $040 + 37 = 077^\\circ$",
         "r": "The second leg turns right of the first.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | north 0,0 3 | seg 0,0 2.571,3.064 | side 0,0 2.571,3.064 4 km | seg 2.571,3.064 4.869,1.136 | side 2.571,3.064 4.869,1.136 3 km | seg 0,0 4.869,1.136 | side 4.869,1.136 0,0 5 km | rt 2.571,3.064 0,0 4.869,1.136 | ang 0,0 2.571,3.064 4.869,1.136 36.9°]]",
         "c": "130° − 40° = 90°, so the two legs meet at a right angle."
        }
       ],
       "ans": "$5$ km on bearing $077^\\circ$"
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
   "title": "Angles in three dimensions",
   "skills": "4.08",
   "topic": "3D",
   "uses": [
    6
   ],
   "goal": "Find the right triangle that joins a line to its shadow on a plane.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The angle between a line and a plane is the angle between the line and",
     "opts": [
      {
       "t": "the normal to the plane",
       "fb": "That is the complement.",
       "ok": false
      },
      {
       "t": "any line in the plane",
       "fb": "Different lines give different angles.",
       "ok": false
      },
      {
       "t": "the longest edge",
       "fb": "It depends on the line.",
       "ok": false
      },
      {
       "t": "its projection on the plane",
       "fb": "The shadow straight below it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 280 190 | plain 0,0 9,0 12,3 3,3 | seg 3,1.5 9,6 | dash 9,6 9,1.5 | dash 3,1.5 9,1.5 | rt 9,1.5 9,6 3,1.5 | ang 3,1.5 9,1.5 9,6 θ | tag 6,6 w line | tag 6,1.5 s projection | dot 3,1.5]]",
       "c": ""
      },
      {
       "w": "Drop a perpendicular to the plane",
       "r": "Then join to the point where the line meets it."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p8-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a cuboid $a \\times b \\times c$, what is the diagonal of the base?\n\n[[solid box 7 4 4 | w a | d b | h c | bd ?]]",
     "opts": [
      {
       "t": "$\\sqrt{a^2 + c^2}$",
       "fb": "That uses the height, not the base width.",
       "ok": false
      },
      {
       "t": "$\\sqrt{a^2 + b^2}$",
       "fb": "Pythagoras in the base rectangle.",
       "ok": true
      },
      {
       "t": "$\\sqrt{a^2 + b^2 + c^2}$",
       "fb": "That is the space diagonal.",
       "ok": false
      },
      {
       "t": "$a + b$",
       "fb": "That is a walk along edges.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Base is an $a$ by $b$ rectangle",
       "r": "Use two edges."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The space diagonal of a cube of side $s$ makes what angle with the base?",
     "opts": [
      {
       "t": "$35.3^\\circ$",
       "fb": "$\\tan^{-1}\\left(\\tfrac{1}{\\sqrt2}\\right)$.",
       "ok": true
      },
      {
       "t": "$54.7^\\circ$",
       "fb": "That is the angle with a vertical edge.",
       "ok": false
      },
      {
       "t": "$45^\\circ$",
       "fb": "That is for a face diagonal.",
       "ok": false
      },
      {
       "t": "$60^\\circ$",
       "fb": "It depends on the diagonal of the base.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 5.657,0 5.657,4 | rt 5.657,0 0,0 5.657,4 | side 5.657,0 0,0 s√2 | side 5.657,4 5.657,0 s | side 0,0 5.657,4 s√3 | ang 0,0 5.657,4 5.657,0 35.3°]]",
       "c": "The triangle through the space diagonal, with tan θ = 1/√2."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{s}{s\\sqrt2}$",
       "r": "Height over base diagonal."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A box",
     "stem": "A cuboid has base $8$ cm by $6$ cm and height $5$ cm.\n\n[[solid box 8 6 5 | w 8 cm | d 6 cm | h 5 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the diagonal of the base.",
       "sol": [
        {
         "w": "$\\sqrt{8^2 + 6^2}$",
         "r": "Use Pythagoras.",
         "m": "M1"
        },
        {
         "w": "$10$ cm",
         "r": "Work out.",
         "m": "A1"
        }
       ],
       "ans": "$10$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the angle between the space diagonal and the base.",
       "sol": [
        {
         "f": "[[solid box 8 6 5 | w 8 cm | d 6 cm | h 5 cm | bd 10 cm | sd ?]]",
         "c": ""
        },
        {
         "w": "$\\tan\\theta = \\dfrac{5}{10}$",
         "r": "Height over base diagonal.",
         "m": "M1"
        },
        {
         "w": "$\\theta = \\tan^{-1}(0.5)$",
         "r": "Apply inverse tangent.",
         "m": "M1"
        },
        {
         "w": "$\\theta = 26.6^\\circ$",
         "r": "One decimal place.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 10,0 10,5 | rt 10,0 0,0 10,5 | side 10,0 0,0 10 cm | side 10,5 10,0 5 cm | ang 0,0 10,5 10,0 26.6°]]",
         "c": ""
        }
       ],
       "ans": "$26.6^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t4-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A pyramid",
     "stem": "A square pyramid has base side $10$ m and height $12$ m. The apex is above the center.\n\n[[solid pyr 10 12 | w 10 m | h 12 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the angle between a slant edge and the base.",
       "sol": [
        {
         "w": "Half diagonal $= \\dfrac{10\\sqrt2}{2} = 7.07$ m",
         "r": "Projection of the edge.",
         "m": "M1"
        },
        {
         "w": "$\\tan\\theta = \\dfrac{12}{7.07}$",
         "r": "Height over projection.",
         "m": "M1"
        },
        {
         "w": "$\\theta = 59.5^\\circ$",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 7.07,0 7.07,12 | rt 7.07,0 0,0 7.07,12 | side 7.07,0 0,0 5√2 m | side 7.07,12 7.07,0 12 m | ang 0,0 7.07,12 7.07,0 59.5°]]",
         "c": "The base of this triangle is half of the diagonal of the square."
        }
       ],
       "ans": "$59.5^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the angle between a triangular face and the base.",
       "sol": [
        {
         "w": "Distance from the center to the middle of a side is $5$ m",
         "r": "Half the side.",
         "m": "M1"
        },
        {
         "w": "$\\tan\\phi = \\dfrac{12}{5}$",
         "r": "Height over this distance.",
         "m": "M1"
        },
        {
         "w": "$\\phi = 67.4^\\circ$",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 5 m | side 5,12 5,0 12 m | ang 0,0 5,12 5,0 67.4°]]",
         "c": "The base of this triangle goes from the center to the middle of a side."
        }
       ],
       "ans": "$67.4^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t4-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A mast",
     "stem": "A vertical mast stands at corner $D$ of a level rectangular field $ABCD$ with $AB = 40$ m and $BC = 30$ m. From $A$, the elevation of the top is $25^\\circ$.\n\n[[geo auto 320 220 | poly 0,0 40,0 52,16 12,16 | bold 12,16 12,32 | dash 0,0 12,32 | rt 12,16 52,16 12,32 | ang 0,0 12,16 12,32 25° | side 40,0 0,0 40 m | side 52,16 40,0 30 m | tag 0,0 sw A | tag 40,0 se B | tag 52,16 ne C | tag 12,16 se D]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the height of the mast. $AD = BC = 30$ m.",
       "sol": [
        {
         "w": "$h = 30\\tan 25^\\circ$",
         "r": "Right triangle at $D$.",
         "m": "M1"
        },
        {
         "w": "$h = 13.99$ m",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        },
        {
         "w": "$h = 14.0$ m",
         "r": "Round to $3$ significant figures.",
         "m": "A1"
        }
       ],
       "ans": "$14.0$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the elevation of the top from $B$.",
       "sol": [
        {
         "w": "$BD = \\sqrt{40^2 + 30^2} = 50$ m",
         "r": "Diagonal of the field.",
         "m": "M1"
        },
        {
         "w": "$\\tan\\theta = \\dfrac{13.99}{50}$",
         "r": "Height over horizontal distance.",
         "m": "M1"
        },
        {
         "w": "$\\theta = 15.6^\\circ$",
         "r": "Work this out with the calculator in degree mode.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 50,0 50,13.99 | rt 50,0 0,0 50,13.99 | side 50,0 0,0 50 m | side 50,13.99 50,0 14.0 m | ang 0,0 50,13.99 50,0 15.6°]]",
         "c": "DB is a diagonal of the field, so DB = √(40² + 30²) = 50 m."
        }
       ],
       "ans": "$15.6^\\circ$"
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
   "id": "t4-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equals $\\sin 30^\\circ$?",
   "opts": [
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "That is $\\cos 30^\\circ$.",
     "ok": false
    },
    {
     "t": "$\\dfrac12$",
     "fb": "The side opposite $30^\\circ$ is half the hypotenuse.",
     "ok": true
    },
    {
     "t": "$\\dfrac{1}{\\sqrt3}$",
     "fb": "That is $\\tan 30^\\circ$.",
     "ok": false
    },
    {
     "t": "$1$",
     "fb": "That is $\\sin 90^\\circ$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[geo auto | poly 0,0 4,0 2,3.464 | dash 2,3.464 2,0 | rt 2,0 2,3.464 4,0 | side 2,3.464 4,0 2 | side 4,0 2,0 1 | ang 2,3.464 2,0 4,0 30°]]",
     "c": "Half of an equilateral triangle with side 2."
    },
    {
     "w": "Triangle with sides $1$, $\\sqrt3$, $2$",
     "r": "Opposite is $1$, hypotenuse $2$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t4-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A leg next to a $25^\\circ$ angle is $7$. Which is the opposite leg?\n\n[[geo auto | poly 0,0 9,0 9,4.197 | rt 9,0 0,0 9,4.197 | side 9,0 0,0 7 | side 9,4.197 9,0 ? | ang 0,0 9,4.197 9,0 25°]]",
   "opts": [
    {
     "t": "$7\\cos 25^\\circ$",
     "fb": "That gives an adjacent side from a hypotenuse.",
     "ok": false
    },
    {
     "t": "$7\\sin 25^\\circ$",
     "fb": "That needs the hypotenuse.",
     "ok": false
    },
    {
     "t": "$7\\tan 25^\\circ$",
     "fb": "Opposite $=$ adjacent $\\times \\tan$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{7}{\\tan 25^\\circ}$",
     "fb": "That divides by tangent.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\tan 25^\\circ = \\dfrac{x}{7}$",
     "r": "Multiply by $7$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t4-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "If $\\sin\\theta = 0.5$ and $\\theta$ is acute, then $\\theta =$",
   "opts": [
    {
     "t": "$60^\\circ$",
     "fb": "That is $\\sin^{-1}(0.866)$.",
     "ok": false
    },
    {
     "t": "$30^\\circ$",
     "fb": "$\\sin^{-1}(0.5)$.",
     "ok": true
    },
    {
     "t": "$45^\\circ$",
     "fb": "$\\sin 45^\\circ = 0.707$.",
     "ok": false
    },
    {
     "t": "$50^\\circ$",
     "fb": "The ratio is not the angle.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\theta = \\sin^{-1}(0.5)$",
     "r": "Use the inverse."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "t4-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "An angle of elevation is $40^\\circ$ from $20$ m away. The height is\n\n[[geo auto | poly 0,0 20,0 20,16.782 | rt 20,0 0,0 20,16.782 | side 20,0 0,0 20 m | side 20,16.782 20,0 h | ang 0,0 20,16.782 20,0 40°]]",
   "opts": [
    {
     "t": "$20\\sin 40^\\circ$",
     "fb": "The distance is not the hypotenuse.",
     "ok": false
    },
    {
     "t": "$20\\cos 40^\\circ$",
     "fb": "This is not the height.",
     "ok": false
    },
    {
     "t": "$\\dfrac{20}{\\tan 40^\\circ}$",
     "fb": "The ratio is inverted.",
     "ok": false
    },
    {
     "t": "$20\\tan 40^\\circ$",
     "fb": "Height over distance.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$\\tan 40^\\circ = \\dfrac{h}{20}$",
     "r": "Opposite over adjacent."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t4-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The bearing due west is",
   "opts": [
    {
     "t": "$360^\\circ$",
     "fb": "That is north.",
     "ok": false
    },
    {
     "t": "$180^\\circ$",
     "fb": "That is south.",
     "ok": false
    },
    {
     "t": "$090^\\circ$",
     "fb": "That is east.",
     "ok": false
    },
    {
     "t": "$270^\\circ$",
     "fb": "Three quarters of a turn clockwise.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[geo auto | north 0,0 5 | arr 0,0 -6,0 | dash 0,0 0,-3 | bear 0,0 270 270°]]",
     "c": ""
    },
    {
     "w": "Clockwise from north",
     "r": "$270^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t4-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "In an isosceles triangle with legs $9$ and vertex angle $50^\\circ$, the half base is\n\n[[geo auto | poly -3.804,0 3.804,0 0,8.157 | side 0,8.157 3.804,0 9 | side -3.804,0 0,8.157 9 | ang 0,8.157 3.804,0 -3.804,0 50°]]",
   "opts": [
    {
     "t": "$18\\sin 25^\\circ$",
     "fb": "That is the full base.",
     "ok": false
    },
    {
     "t": "$9\\sin 25^\\circ$",
     "fb": "The altitude halves the angle.",
     "ok": true
    },
    {
     "t": "$9\\cos 25^\\circ$",
     "fb": "That gives the height.",
     "ok": false
    },
    {
     "t": "$9\\sin 50^\\circ$",
     "fb": "The angle must be halved.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[geo auto | poly -3.804,0 3.804,0 0,8.157 | side 0,8.157 3.804,0 9 | side -3.804,0 0,8.157 9 | dash 0,0 0,8.157 | rt 0,0 0,8 3,0 | ang 0,8.157 0,0 3.804,0 25°]]",
     "c": ""
    },
    {
     "w": "$\\sin 25^\\circ = \\dfrac{x}{9}$",
     "r": "Right triangle."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "t4-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The angle between a vertical pole and level ground is",
   "opts": [
    {
     "t": "$180^\\circ$",
     "fb": "That is a straight line.",
     "ok": false
    },
    {
     "t": "$90^\\circ$",
     "fb": "A vertical line is perpendicular to the plane.",
     "ok": true
    },
    {
     "t": "$0^\\circ$",
     "fb": "That is a line in the plane.",
     "ok": false
    },
    {
     "t": "$45^\\circ$",
     "fb": "This is not vertical.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Perpendicular to the plane",
     "r": "Projection is a point."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t4-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Solve with one angle",
   "stem": "A right triangle has an angle of $34^\\circ$ and hypotenuse $16$.\n\n[[geo auto | poly 0,0 13.265,0 13.265,8.947 | rt 13.265,0 0,0 13.265,8.947 | side 0,0 13.265,8.947 16 | ang 0,0 13.265,8.947 13.265,0 34°]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find both legs.",
     "sol": [
      {
       "w": "$a = 16\\sin 34^\\circ = 8.95$",
       "r": "Opposite side.",
       "m": "M1A1"
      },
      {
       "w": "$b = 16\\cos 34^\\circ = 13.3$",
       "r": "Adjacent side.",
       "m": "M1A1"
      }
     ],
     "ans": "$8.95$ and $13.3$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "t4-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Find angles",
   "stem": "A right triangle has legs $5$ and $12$.\n\n[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 12 | side 12,5 12,0 5]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the hypotenuse and the smallest angle.",
     "sol": [
      {
       "w": "$\\sqrt{25 + 144} = 13$",
       "r": "Pythagoras.",
       "m": "M1A1"
      },
      {
       "w": "$\\tan^{-1}\\left(\\dfrac{5}{12}\\right) = 22.6^\\circ$",
       "r": "Smallest angle is opposite $5$.",
       "m": "M1A1"
      }
     ],
     "ans": "$13$ and $22.6^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "t4-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A rhombus",
   "stem": "A rhombus has diagonals $16$ cm and $12$ cm.\n\n[[geo auto | poly 0,-6 8,0 0,6 -8,0 | dash -8,0 8,0 | dash 0,-6 0,6 | tag 4,0 s 16 cm | tag 0,-3 w 12 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find a side and an interior angle.",
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 | side 8,6 8,0 6 | side 0,0 8,6 side]]",
       "c": "The diagonals bisect each other at right angles, so each half diagonal is a leg."
      },
      {
       "w": "$\\sqrt{8^2 + 6^2} = 10$ cm",
       "r": "Half diagonals form a right triangle.",
       "m": "M1A1"
      },
      {
       "w": "$2\\tan^{-1}\\left(\\dfrac{6}{8}\\right) = 73.7^\\circ$",
       "r": "Diagonals bisect the angles.",
       "m": "M1A1"
      }
     ],
     "ans": "$10$ cm, $73.7^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "t4-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A kite",
   "stem": "A kite string is $70$ m long and makes $48^\\circ$ with the ground. The hand holding it is $1.2$ m above ground.\n\n[[geo auto 250 230 | seg 0,0 46.839,52.02 | dash 0,0 46.839,0 | dash 46.839,52.02 46.839,0 | seg -8,-7 60,-7 | seg 0,-7 0,0 | side 0,0 46.839,52.02 70 m | ang 0,0 46.839,0 46.839,52.02 48° | side 0,0 0,-7 1.2 m | dot 46.839,52.02]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the height of the kite.",
     "sol": [
      {
       "w": "$70\\sin 48^\\circ = 52.02$ m above the hand",
       "r": "Right triangle.",
       "m": "M1"
      },
      {
       "w": "$52.02 + 1.2$",
       "r": "Add the hand height.",
       "m": "M1"
      },
      {
       "w": "$53.2$ m",
       "r": "Round.",
       "m": "A1"
      }
     ],
     "ans": "$53.2$ m"
    }
   ],
   "marks": 3,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "t4-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A bearing",
   "stem": "A plane flies $90$ km east and then $40$ km south.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find its distance and bearing from the start.",
     "sol": [
      {
       "w": "$\\sqrt{90^2 + 40^2} = 98.5$ km",
       "r": "Pythagoras.",
       "m": "M1A1"
      },
      {
       "w": "$\\tan\\theta = \\dfrac{40}{90}$, $\\theta = 24.0^\\circ$ south of east",
       "r": "Angle from the east direction.",
       "m": "M1"
      },
      {
       "w": "Bearing $090 + 24 = 114^\\circ$",
       "r": "Measure clockwise from north.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 310 220 | north 0,0 35 | seg 0,0 90,0 | seg 90,0 90,-40 | seg 0,0 90,-40 | rt 90,0 0,0 90,-40 | side 0,0 90,0 90 km | side 90,0 90,-40 40 km | side 90,-40 0,0 98.5 km | ang 0,0 90,0 90,-40 24° | bear 0,0 114]]",
       "c": "The bearing is 90° + 24° = 114°."
      }
     ],
     "ans": "$98.5$ km, $114^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    7
   ],
   "calc": true
  },
  {
   "id": "t4-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A cuboid",
   "stem": "A cuboid is $12$ cm by $5$ cm by $9$ cm high.\n\n[[solid box 12 5 9 | w 12 cm | d 5 cm | h 9 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the angle between the space diagonal and the base.",
     "sol": [
      {
       "w": "Base diagonal $\\sqrt{144 + 25} = 13$ cm",
       "r": "Pythagoras in the base.",
       "m": "M1A1"
      },
      {
       "w": "$\\tan\\theta = \\dfrac{9}{13}$ so $\\theta = 34.7^\\circ$",
       "r": "Height over base diagonal.",
       "m": "M1A1"
      },
      {
       "f": "[[geo auto | poly 0,0 13,0 13,9 | rt 13,0 0,0 13,9 | side 13,0 0,0 13 cm | side 13,9 13,0 9 cm | ang 0,0 13,9 13,0 34.7°]]",
       "c": ""
      }
     ],
     "ans": "$34.7^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t4-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A ramp",
   "stem": "A ramp of length $6$ m rises to a door $0.9$ m above the ground.\n\n[[geo auto | poly 0,0 8,0 8,1.6 | rt 8,0 0,0 8,1.6 | side 8,1.6 8,0 0.9 m | side 0,0 8,1.6 6 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle of the ramp.",
     "sol": [
      {
       "w": "$\\sin\\theta = \\dfrac{0.9}{6}$",
       "r": "Opposite over hypotenuse.",
       "m": "M1"
      },
      {
       "w": "$\\theta = 8.63^\\circ$",
       "r": "Use inverse sine.",
       "m": "A1"
      }
     ],
     "ans": "$8.63^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the horizontal length.",
     "sol": [
      {
       "w": "$\\sqrt{6^2 - 0.9^2}$",
       "r": "Pythagoras.",
       "m": "M1"
      },
      {
       "w": "$5.93$ m",
       "r": "Work this out with the calculator in degree mode.",
       "m": "A1"
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,1.6 | rt 8,0 0,0 8,1.6 | side 8,0 0,0 5.93 m | side 8,1.6 8,0 0.9 m | side 0,0 8,1.6 6 m | ang 0,0 8,1.6 8,0 8.63°]]",
       "c": "Not to scale"
      }
     ],
     "ans": "$5.93$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A rule says the angle must be at most $5^\\circ$. Find the length needed.",
     "sol": [
      {
       "w": "$\\sin 5^\\circ = \\dfrac{0.9}{L}$",
       "r": "Use the maximum angle.",
       "m": "M1"
      },
      {
       "w": "$L = \\dfrac{0.9}{\\sin 5^\\circ}$",
       "r": "Swap the unknown length and the trig ratio.",
       "m": "M1"
      },
      {
       "w": "$10.3$ m",
       "r": "Work this out with the calculator in degree mode.",
       "m": "A1"
      }
     ],
     "ans": "$10.3$ m"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    3,
    6
   ],
   "calc": true
  },
  {
   "id": "t4-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A regular hexagon",
   "stem": "A regular hexagonal garden has sides $6$ m.\n\n[[geo auto | poly -3,-5.196 3,-5.196 6,0 3,5.196 -3,5.196 -6,0 | side 3,-5.196 -3,-5.196 6 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area.",
     "sol": [
      {
       "f": "[[geo auto | poly -3,-5.196 3,-5.196 6,0 3,5.196 -3,5.196 -6,0 | part 0,0 -3,-5.196 3,-5.196 | dash 0,0 -3,-5.196 | dash 0,0 3,-5.196 | dash 0,0 6,0 | dash 0,0 3,5.196 | dash 0,0 -3,5.196 | dash 0,0 -6,0 | side 3,-5.196 -3,-5.196 6 m]]",
       "c": "Six equilateral triangles with side 6 m."
      },
      {
       "w": "Six equilateral triangles of side $6$",
       "r": "Central angle $60^\\circ$.",
       "m": "M1"
      },
      {
       "w": "One area $\\dfrac12(6)(6\\sin 60^\\circ) = 15.59$ m$^2$",
       "r": "Height $6\\sin60^\\circ$.",
       "m": "A1"
      },
      {
       "w": "Total $93.5$ m$^2$",
       "r": "Multiply by $6$.",
       "m": "A1"
      }
     ],
     "ans": "$93.5$ m$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A pole at the center is $4$ m high. Find the angle of elevation of its top from a corner.",
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 6,0 6,4 | rt 6,0 0,0 6,4 | side 6,0 0,0 6 m | side 6,4 6,0 4 m | ang 0,0 6,4 6,0 ?]]",
       "c": "The distance from the center to a corner is also 6 m."
      },
      {
       "w": "Distance from center to corner is $6$ m",
       "r": "Equilateral triangle.",
       "m": "M1"
      },
      {
       "w": "$\\tan\\theta = \\dfrac46$",
       "r": "Height over distance.",
       "m": "M1"
      },
      {
       "w": "$\\theta = 33.7^\\circ$",
       "r": "Work this out with the calculator in degree mode.",
       "m": "A1"
      }
     ],
     "ans": "$33.7^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  }
 ]
};
