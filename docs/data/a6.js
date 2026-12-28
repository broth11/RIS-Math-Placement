window.UNITS=window.UNITS||{};
window.UNITS.a6={
 "id": "a6",
 "no": 6,
 "title": "Trigonometry",
 "pages": [
  {
   "n": 1,
   "title": "Right triangle trigonometry",
   "skills": "6.01",
   "topic": "Trigonometry",
   "uses": [],
   "goal": "Use sine, cosine and tangent to find sides and angles, and solve problems with angles of elevation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A right triangle has the side opposite angle $\\theta$ equal to $7$, the adjacent side $24$ and the hypotenuse $25$. What is $\\tan\\theta$?",
     "opts": [
      {
       "t": "$\\dfrac{7}{24}$",
       "fb": "Tangent is opposite over adjacent.",
       "ok": true
      },
      {
       "t": "$\\dfrac{24}{25}$",
       "fb": "That is $\\cos\\theta$.",
       "ok": false,
       "y": "Found the cosine."
      },
      {
       "t": "$\\dfrac{7}{25}$",
       "fb": "That is $\\sin\\theta$.",
       "ok": false,
       "y": "Used the hypotenuse."
      },
      {
       "t": "$\\dfrac{24}{7}$",
       "fb": "The opposite side goes on top.",
       "ok": false,
       "y": "Turned the ratio over."
      }
     ],
     "sol": [
      {
       "p": "Name the three sides relative to the angle, then choose the ratio."
      },
      {
       "f": "[[geo auto | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 24 | side 24,7 24,0 7 | side 0,0 24,7 25 | arc 0,0 24,0 24,7 | tag 2.6,0 ne θ]]",
       "c": ""
      },
      {
       "w": "$\\tan\\theta = \\dfrac{7}{24}$",
       "r": "Opposite is $7$, adjacent is $24$.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $7$, adjacent $24$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "The three sides satisfy $7^2 + 24^2 = 625 = 25^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p1-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The hypotenuse of a right triangle is $10$ and one angle is $40^\\circ$. Which equation gives the side $x$ next to that angle?",
     "opts": [
      {
       "t": "$x = 10\\cos 40^\\circ$",
       "fb": "Adjacent and hypotenuse go with cosine.",
       "ok": true
      },
      {
       "t": "$x = 10\\sin 40^\\circ$",
       "fb": "Sine gives the side opposite the angle.",
       "ok": false,
       "y": "Chose the opposite side."
      },
      {
       "t": "$x = 10\\tan 40^\\circ$",
       "fb": "Tangent does not use the hypotenuse.",
       "ok": false,
       "y": "Used a ratio with the other two sides."
      },
      {
       "t": "$x = \\dfrac{10}{\\cos 40^\\circ}$",
       "fb": "The adjacent side is shorter than the hypotenuse.",
       "ok": false,
       "y": "Divided instead of multiplying."
      }
     ],
     "sol": [
      {
       "p": "Identify which two sides are involved."
      },
      {
       "f": "[[geo auto | poly 0,0 7.66,0 7.66,6.43 | rt 7.66,0 0,0 7.66,6.43 | side 7.66,0 0,0 x | side 0,0 7.66,6.43 10 | ang 0,0 7.66,0 7.66,6.43 40°]]",
       "c": ""
      },
      {
       "w": "$\\cos 40^\\circ = \\dfrac{x}{10}$",
       "r": "Adjacent over hypotenuse.",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $x$, hypotenuse $10$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "k": "The answer, about $7.66$, is less than the hypotenuse."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student types $\\sin 30$ and the calculator shows $-0.988$. What went wrong?",
     "opts": [
      {
       "t": "Sine of an angle is always negative",
       "fb": "Sine is positive for acute angles.",
       "ok": false,
       "y": "Thought sine can be negative for small angles."
      },
      {
       "t": "The angle must be written as $-30$",
       "fb": "A sign change does not fix the units.",
       "ok": false,
       "y": "Changed the sign."
      },
      {
       "t": "The calculator needs $\\cos 30$",
       "fb": "The problem asked for a sine.",
       "ok": false,
       "y": "Switched functions."
      },
      {
       "t": "The calculator is in radian mode",
       "fb": "In degrees, $\\sin 30^\\circ = 0.5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare with the value you expect for a small acute angle."
      },
      {
       "w": "$\\sin 30^\\circ = 0.5$",
       "r": "The expected value in degrees.",
       "rules": [
        [
         "Radian and degree mode",
         "use radian mode for angles in radians and degree mode for angles in degrees",
         "set degrees for $30^\\circ$"
        ]
       ],
       "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne 30° | dash 0.866,0.5 0.866,0 | seg 0,0 0.154,-0.988 | pt 0.154,-0.988 se 30 radians | dash 0.154,-0.988 0.154,0]]",
       "c": "An angle of $30$ radians is almost five full turns, so it ends in another place."
      },
      {
       "w": "$\\sin(30 \\text{ radians}) = -0.988$",
       "r": "The display matches radians."
      },
      {
       "k": "Switching the mode to degrees gives $0.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The angle of elevation from a point to the top of a tree is $32^\\circ$ and the point is $15$ m from the base. Which gives the height $h$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$h = 15\\sin 32^\\circ$",
       "fb": "The distance is not the hypotenuse.",
       "ok": false,
       "y": "Treated the ground as the slope."
      },
      {
       "t": "$h = \\dfrac{15}{\\tan 32^\\circ}$",
       "fb": "Check which side is opposite.",
       "ok": false,
       "y": "Divided by the tangent."
      },
      {
       "t": "$h = 15\\cos 32^\\circ$",
       "fb": "Cosine gives a side adjacent to the angle.",
       "ok": false,
       "y": "Chose cosine for the height."
      },
      {
       "t": "$h = 15\\tan 32^\\circ$",
       "fb": "The height is opposite and the distance is adjacent.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The height and the ground are the two legs."
      },
      {
       "f": "[[geo auto | poly 0,0 15,0 15,9.37 | rt 15,0 0,0 15,9.37 | side 15,0 0,0 15 m | side 15,9.37 15,0 h | ang 0,0 15,0 15,9.37 32°]]",
       "c": ""
      },
      {
       "w": "$\\tan 32^\\circ = \\dfrac{h}{15}$",
       "r": "Opposite over adjacent.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $h$, adjacent $15$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "The height, about $9.4$ m, is less than the distance, as for an angle below $45^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two sides of a triangle",
     "stem": "A right triangle has a hypotenuse of $12$ cm and an angle of $35^\\circ$.\n\n[[geo auto | poly 0,0 9.83,0 9.83,6.88 | rt 9.83,0 0,0 9.83,6.88 | side 0,0 9.83,6.88 12 cm | ang 0,0 9.83,0 9.83,6.88 35°]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the side opposite the $35^\\circ$ angle.",
       "sol": [
        {
         "p": "Use the ratio that joins the opposite side and the hypotenuse."
        },
        {
         "w": "$\\text{opposite} = 12\\sin 35^\\circ$",
         "r": "Rearrange the sine ratio.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "hypotenuse $12$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$= 6.88$ cm",
         "r": "Calculate in degree mode.",
         "m": "A1"
        },
        {
         "k": "The side is shorter than $12$ cm."
        }
       ],
       "ans": "$6.88$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the side adjacent to the angle.",
       "sol": [
        {
         "p": "Use the other ratio with the hypotenuse."
        },
        {
         "w": "$\\text{adjacent} = 12\\cos 35^\\circ$",
         "r": "Rearrange the cosine ratio.",
         "m": "M1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "hypotenuse $12$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "w": "$= 9.83$ cm",
         "r": "Work out the value on the GDC.",
         "m": "A1"
        },
        {
         "k": "Squaring both sides, $6.88^2 + 9.83^2$ is close to $144$."
        }
       ],
       "ans": "$9.83$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "a6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A ladder",
     "stem": "A ladder $6$ m long leans against a vertical wall and makes an angle of $68^\\circ$ with the ground.\n\n[[geo auto | seg 0,0 0,6 | seg 0,0 4,0 | bold 2.25,0 0,5.56 | rt 0,0 2.25,0 0,5.56 | side 0,5.56 2.25,0 6 m | ang 2.25,0 0,5.56 0,0 68°]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How high up the wall does the ladder reach?",
       "sol": [
        {
         "p": "The height is opposite the angle at the ground."
        },
        {
         "w": "Height $= 6\\sin 68^\\circ$",
         "r": "Use the sine ratio.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "hypotenuse $6$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "Height $= 5.56$ m",
         "r": "Evaluate in degree mode.",
         "m": "A1"
        },
        {
         "k": "The height is just under the ladder's length."
        }
       ],
       "ans": "$5.56$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How far is the foot of the ladder from the wall?",
       "sol": [
        {
         "p": "The ground distance is adjacent to the angle."
        },
        {
         "w": "Ground distance $= 6\\cos 68^\\circ$",
         "r": "Use the cosine ratio.",
         "m": "M1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "hypotenuse $6$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "w": "Ground distance $= 2.25$ m",
         "r": "Keep three figures at the end.",
         "m": "A1"
        },
        {
         "k": "The square of $5.56$ and of $2.25$ total about $36$."
        }
       ],
       "ans": "$2.25$ m"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The foot is moved so that it is $3$ m from the wall. Find the new angle with the ground.",
       "sol": [
        {
         "p": "Now two sides are known, so use an inverse ratio."
        },
        {
         "f": "[[geo auto 150 190 | poly 0,0 3,0 3,5.196 | rt 3,0 0,0 3,5.196 | side 3,0 0,0 3 m | side 0,0 3,5.196 6 m | ang 0,0 3,0 3,5.196 θ]]",
         "c": "The ladder is still the hypotenuse."
        },
        {
         "w": "$\\cos\\theta = \\dfrac36$",
         "r": "Adjacent over hypotenuse.",
         "m": "M1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$\\theta = \\cos^{-1}\\dfrac12$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$\\theta = 60^\\circ$",
         "r": "The ground angle.",
         "m": "A1"
        },
        {
         "k": "Sine of this angle gives a height of $6\\sin 60^\\circ \\approx 5.2$ m."
        }
       ],
       "ans": "$60^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two sightings",
     "stem": "From point $A$ the angle of elevation of the top of a tower is $28^\\circ$. From point $B$, which is $40$ m closer to the tower on level ground, it is $47^\\circ$.\n\n[[geo auto 300 200 | seg 0,0 79.4,0 | bold 79.4,0 79.4,42.2 | rt 79.4,0 0,0 79.4,42.2 | seg 0,0 79.4,42.2 | seg 40,0 79.4,42.2 | ang 0,0 79.4,0 79.4,42.2 28° | ang 40,0 79.4,0 79.4,42.2 47° | tag 0,0 s A | tag 40,0 s B | side 40,0 0,0 40 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the height of the tower.",
       "sol": [
        {
         "p": "Write the distance to the tower from each point in terms of the height."
        },
        {
         "f": "[[geo auto 260 180 | seg 0,0 79.4,0 | bold 79.4,0 79.4,42.2 | rt 79.4,0 0,0 79.4,42.2 | seg 40,0 79.4,42.2 | tag 40,0 s B | side 79.4,42.2 79.4,0 h]]",
         "c": "Two right triangles share the height $h$. Their bases differ by $40$ m."
        },
        {
         "w": "Let $h$ be the height of the tower in metres. From $A$ the distance is $\\dfrac{h}{\\tan 28^\\circ}$, from $B$ it is $\\dfrac{h}{\\tan 47^\\circ}$",
         "r": "Rearrange the tangent ratio.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "height $h$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\dfrac{h}{\\tan 28^\\circ} - \\dfrac{h}{\\tan 47^\\circ} = 40$",
         "r": "The difference of the distances is $40$.",
         "m": "M1"
        },
        {
         "w": "$h = \\dfrac{40}{\\dfrac{1}{\\tan 28^\\circ} - \\dfrac{1}{\\tan 47^\\circ}}$",
         "r": "Factor out $h$.",
         "m": "A1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "the factor $h$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$h = 42.2$ m",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "The distances are $79.4$ m and $39.4$ m, which differ by $40$."
        }
       ],
       "ans": "$42.2$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the straight-line distance from $B$ to the top of the tower.",
       "sol": [
        {
         "p": "The line from $B$ is the hypotenuse of the right triangle at $B$."
        },
        {
         "w": "Distance $= \\dfrac{h}{\\sin 47^\\circ}$",
         "r": "Rearrange the sine ratio.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "height $h$ opposite"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "Distance $= 57.7$ m",
         "r": "Use the unrounded height.",
         "m": "A1"
        },
        {
         "k": "The distance is longer than the height, $42.2$ m."
        }
       ],
       "ans": "$57.7$ m"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 2,
   "title": "Bearings",
   "skills": "6.02",
   "topic": "Trigonometry",
   "uses": [
    1
   ],
   "goal": "Use three-figure bearings and right triangles to find distances and directions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the three-figure bearing of due west?",
     "opts": [
      {
       "t": "$180^\\circ$",
       "fb": "That is due south.",
       "ok": false,
       "y": "Stopped at half a turn."
      },
      {
       "t": "$360^\\circ$",
       "fb": "That is north again.",
       "ok": false,
       "y": "Turned a full circle."
      },
      {
       "t": "$090^\\circ$",
       "fb": "That is due east.",
       "ok": false,
       "y": "Turned the wrong way."
      },
      {
       "t": "$270^\\circ$",
       "fb": "Bearings turn clockwise from north.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start at north and turn clockwise."
      },
      {
       "f": "[[geo auto | dot 0,0 | north 0,0 2 | arr 0,0 -2,0 | dash 0,0 0,-1.8 | bear 0,0 270 270°]]",
       "c": ""
      },
      {
       "w": "North $000$, east $090$, south $180$, west $270$",
       "r": "Each quarter turn adds $90^\\circ$."
      },
      {
       "k": "West is three quarter turns from north."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A boat sails on a bearing of $070^\\circ$. On what bearing must it sail to return the same way?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$250^\\circ$",
       "fb": "A back bearing differs by $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$290^\\circ$",
       "fb": "Subtracting from $360^\\circ$ reflects it.",
       "ok": false,
       "y": "Reflected across north."
      },
      {
       "t": "$110^\\circ$",
       "fb": "Subtracting from $180^\\circ$ is not the back bearing.",
       "ok": false,
       "y": "Used a supplement."
      },
      {
       "t": "$070^\\circ$",
       "fb": "Going back means the opposite direction.",
       "ok": false,
       "y": "Kept the same bearing."
      }
     ],
     "sol": [
      {
       "p": "The return direction is opposite, half a turn away."
      },
      {
       "f": "[[geo auto 260 200 | north 0,0 1.6 | north 2.819,1.026 1.6 | arr 0,0 2.819,1.026 | bear 0,0 70 070° | bear 2.819,1.026 250 ?]]",
       "c": "The two north lines are parallel. Turning to face back is a half turn."
      },
      {
       "w": "$070 + 180 = 250$",
       "r": "Add half a turn.",
       "rules": [
        [
         "Back bearing",
         "back bearing $=$ bearing $\\pm 180^\\circ$",
         "$b = 070^\\circ$"
        ]
       ],
       "y": "Turning round is half a turn, and north points the same way at both ends."
      },
      {
       "k": "Adding another $180^\\circ$ returns to $070^\\circ$ after subtracting a full turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p2-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A ship sails $10$ km on a bearing of $060^\\circ$. How far north of its start is it?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$10$ km",
       "fb": "It did not sail directly north.",
       "ok": false,
       "y": "Used the whole distance."
      },
      {
       "t": "$10\\sin 60^\\circ$ km",
       "fb": "That is the east part.",
       "ok": false,
       "y": "Swapped north and east."
      },
      {
       "t": "$10\\cos 60^\\circ = 5$ km",
       "fb": "The north part is next to the angle measured from north.",
       "ok": true
      },
      {
       "t": "$10\\tan 60^\\circ$ km",
       "fb": "A leg cannot be longer than the path.",
       "ok": false,
       "y": "Used tangent with the hypotenuse."
      }
     ],
     "sol": [
      {
       "p": "Draw the north line and the path; the angle is at the start."
      },
      {
       "f": "[[geo auto | north 0,0 6 | arr 0,0 8.66,5 | dash 0,5 8.66,5 | rt 0,5 0,0 8.66,5 | bear 0,0 060 060° | side 0,0 8.66,5 10 km | side 0,5 0,0 north]]",
       "c": ""
      },
      {
       "w": "$\\cos 60^\\circ = \\dfrac{\\text{north}}{10}$",
       "r": "North is adjacent to the angle.",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "hypotenuse $10$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "k": "Five kilometres north and about $8.7$ km east give a path of $10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A point $Q$ is on a bearing of $135^\\circ$ from $P$. In which direction is $Q$ from $P$?",
     "opts": [
      {
       "t": "Southeast",
       "fb": "$135^\\circ$ is halfway between east and south.",
       "ok": true
      },
      {
       "t": "Southwest",
       "fb": "That is $225^\\circ$.",
       "ok": false,
       "y": "Turned a quarter turn too far."
      },
      {
       "t": "Northwest",
       "fb": "That is $315^\\circ$.",
       "ok": false,
       "y": "Measured anticlockwise."
      },
      {
       "t": "Northeast",
       "fb": "That is $045^\\circ$.",
       "ok": false,
       "y": "Turned a quarter turn short."
      }
     ],
     "sol": [
      {
       "p": "Turn clockwise from north."
      },
      {
       "f": "[[geo auto | north 0,0 3 | arr 0,0 2.12,-2.12 | bear 0,0 135 135° | tag 2.12,-2.12 se Q | tag 0,0 w P]]",
       "c": ""
      },
      {
       "w": "$90 < 135 < 180$",
       "r": "Between east and south."
      },
      {
       "k": "The angle is exactly halfway between $090^\\circ$ and $180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A walk",
     "stem": "A hiker walks $8$ km on a bearing of $040^\\circ$.\n\n[[geo auto | north 0,0 7 | arr 0,0 5.14,6.13 | bear 0,0 040 040° | side 0,0 5.14,6.13 8 km]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How far north has the hiker gone?",
       "sol": [
        {
         "p": "The north distance is adjacent to the bearing angle."
        },
        {
         "f": "[[geo auto 230 210 | poly 0,0 5.142,6.128 0,6.128 | rt 0,6.128 0,0 5.142,6.128 | side 0,0 0,6.128 north | side 0,6.128 5.142,6.128 east | side 5.142,6.128 0,0 8 km | ang 0,0 0,6.128 5.142,6.128 40°]]",
         "c": "The angle is measured from north, so north is the adjacent side."
        },
        {
         "w": "$\\text{north} = 8\\cos 40^\\circ$",
         "r": "Cosine gives the adjacent side.",
         "m": "M1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "hypotenuse $8$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "w": "$= 6.13$ km",
         "r": "Round to three figures.",
         "m": "A1"
        },
        {
         "k": "The north part is less than the distance walked."
        }
       ],
       "ans": "$6.13$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How far east has the hiker gone?",
       "sol": [
        {
         "p": "The east distance is opposite the bearing angle."
        },
        {
         "w": "$\\text{east} = 8\\sin 40^\\circ$",
         "r": "Sine gives the opposite side.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "hypotenuse $8$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$= 5.14$ km",
         "r": "Use unrounded values until here.",
         "m": "A1"
        },
        {
         "k": "The two squares add to about $64$."
        }
       ],
       "ans": "$5.14$ km"
      }
     ],
     "marks": 4
    },
    {
     "id": "a6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "North then east",
     "stem": "A boat sails $12$ km due north and then $9$ km due east.\n\n[[geo auto | north -3,0 4 | arr 0,0 0,12 | arr 0,12 9,12 | dash 0,0 9,12 | rt 0,12 0,0 9,12 | side 0,12 0,0 12 km | side 9,12 0,12 9 km]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How far is the boat from its start?",
       "sol": [
        {
         "p": "The path makes a right angle."
        },
        {
         "w": "Distance$^2$ $= 12^2 + 9^2 = 225$",
         "r": "Use the two legs.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $12$, $9$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "Distance $= 15$ km",
         "r": "Take the root.",
         "m": "A1"
        },
        {
         "k": "The distance is less than $12 + 9 = 21$."
        }
       ],
       "ans": "$15$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the bearing of the boat from the start.",
       "sol": [
        {
         "p": "The bearing is the angle from north at the start."
        },
        {
         "f": "[[geo auto 230 230 | poly 0,0 9,12 0,12 | rt 0,12 0,0 9,12 | side 0,0 0,12 12 km | side 0,12 9,12 9 km | ang 0,0 0,12 9,12 θ]]",
         "c": "The bearing is the angle from north."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{9}{12}$, so $\\theta = 36.9^\\circ$",
         "r": "Opposite is the east leg.",
         "m": "M1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$\\theta = \\tan^{-1} 0.75$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "Bearing $037^\\circ$",
         "r": "Write three figures.",
         "m": "A1"
        },
        {
         "k": "The angle is less than $45^\\circ$, since north is the longer leg."
        }
       ],
       "ans": "$037^\\circ$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "On what bearing must the boat sail to return directly to the start?",
       "sol": [
        {
         "p": "The return is the back bearing."
        },
        {
         "w": "$36.9 + 180 = 216.9^\\circ$",
         "r": "Add half a turn.",
         "m": "M1",
         "rules": [
          [
           "Back bearing",
           "back bearing $=$ bearing $\\pm 180^\\circ$",
           "$b = 36.9^\\circ$"
          ]
         ],
         "y": "Turning round is half a turn, and north points the same way at both ends."
        },
        {
         "w": "$217^\\circ$",
         "r": "To the nearest degree.",
         "m": "A1"
        },
        {
         "k": "The answer points south west, back toward the start."
        }
       ],
       "ans": "$217^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two legs",
     "stem": "A ship sails from port $P$ for $20$ km on a bearing of $050^\\circ$ to $Q$, then $15$ km on a bearing of $140^\\circ$ to $R$.\n\n[[geo auto | north 0,0 8 | arr 0,0 15.32,12.86 | north 15.32,12.86 7 | arr 15.32,12.86 24.96,1.37 | dash 0,0 24.96,1.37 | tag 0,0 w P | tag 15.32,12.86 nw Q | tag 24.96,1.37 e R | side 0,0 15.32,12.86 20 | side 15.32,12.86 24.96,1.37 15]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that angle $PQR$ is $90^\\circ$, and find $PR$.",
       "sol": [
        {
         "p": "Compare the direction back to $P$ with the direction to $R$."
        },
        {
         "w": "Back bearing from $Q$ to $P$ is $230^\\circ$, and $230 - 140 = 90^\\circ$",
         "r": "Difference of the two bearings at $Q$.",
         "m": "R1",
         "rules": [
          [
           "Back bearing",
           "back bearing $=$ bearing $\\pm 180^\\circ$",
           "$050 + 180$"
          ]
         ],
         "y": "Turning round is half a turn, and north points the same way at both ends."
        },
        {
         "w": "$PR^2 = 20^2 + 15^2 = 625$",
         "r": "The legs meet at a right angle.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $20$, $15$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$PR = 25$ km",
         "r": "Take the root.",
         "m": "A1"
        },
        {
         "k": "The sides $15$, $20$, $25$ form a familiar triple."
        }
       ],
       "ans": "$25$ km"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the bearing of $R$ from $P$.",
       "sol": [
        {
         "p": "Find the angle at $P$ and add it to the first bearing."
        },
        {
         "f": "[[geo auto 270 200 | north 0,0 8 | poly 0,0 24.96,1.37 15.32,12.86 | rt 15.32,12.86 0,0 24.96,1.37 | tag 0,0 w P | tag 15.32,12.86 n Q | tag 24.96,1.37 e R | side 0,0 15.32,12.86 20 | side 15.32,12.86 24.96,1.37 15 | ang 0,0 24.96,1.37 15.32,12.86 ? | side 24.96,1.37 0,0 25]]",
         "c": "Add this angle to the bearing of Q."
        },
        {
         "w": "$\\tan P = \\dfrac{15}{20}$, so $P = 36.9^\\circ$",
         "r": "Angle between $PQ$ and $PR$.",
         "m": "M1A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $QR$, adjacent $PQ$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$50 + 36.9 = 86.9^\\circ$, so $086.9^\\circ$",
         "r": "Turn clockwise from $PQ$.",
         "m": "A1"
        },
        {
         "k": "The bearing is just short of due east, since $R$ is barely north of $P$."
        }
       ],
       "ans": "$086.9^\\circ$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find the bearing of $P$ from $R$.",
       "sol": [
        {
         "p": "Use the back bearing."
        },
        {
         "w": "$86.9 + 180 = 266.9^\\circ$",
         "r": "Opposite direction.",
         "m": "A1",
         "rules": [
          [
           "Back bearing",
           "back bearing $=$ bearing $\\pm 180^\\circ$",
           "from $P$ to $R$"
          ]
         ],
         "y": "Turning round is half a turn, and north points the same way at both ends."
        },
        {
         "k": "The bearing points almost due west."
        }
       ],
       "ans": "$266.9^\\circ$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 3,
   "title": "The unit circle and reference angles",
   "skills": "6.03",
   "topic": "Trigonometry",
   "uses": [],
   "goal": "Find exact values of the trigonometric ratios for any angle using the unit circle and reference angles.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point on the unit circle matches an angle of $90^\\circ$?",
     "opts": [
      {
       "t": "$(-1, 0)$",
       "fb": "This is $180^\\circ$.",
       "ok": false,
       "y": "Turned twice as far."
      },
      {
       "t": "$(0, -1)$",
       "fb": "This is $270^\\circ$.",
       "ok": false,
       "y": "Turned the wrong way."
      },
      {
       "t": "$(0, 1)$",
       "fb": "A quarter turn from the positive $x$-axis lands at the top.",
       "ok": true
      },
      {
       "t": "$(1, 0)$",
       "fb": "This is $0^\\circ$.",
       "ok": false,
       "y": "Took the starting point."
      }
     ],
     "sol": [
      {
       "p": "Turn counterclockwise from $(1, 0)$."
      },
      {
       "f": "[[geo auto 280 280 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | pt 0,1 ne (0, 1)]]",
       "c": ""
      },
      {
       "w": "$(\\cos 90^\\circ, \\sin 90^\\circ) = (0, 1)$",
       "r": "The top of the circle.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "angle $90^\\circ$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "The sine of a right angle is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p3-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the reference angle of $150^\\circ$?",
     "opts": [
      {
       "t": "$210^\\circ$",
       "fb": "Do not add.",
       "ok": false,
       "y": "Added instead of subtracting."
      },
      {
       "t": "$60^\\circ$",
       "fb": "This measures to the $y$-axis.",
       "ok": false,
       "y": "Measured to the wrong axis."
      },
      {
       "t": "$30^\\circ$",
       "fb": "It is the acute angle to the $x$-axis: $180 - 150$.",
       "ok": true
      },
      {
       "t": "$150^\\circ$",
       "fb": "A reference angle is acute.",
       "ok": false,
       "y": "Left the angle unchanged."
      }
     ],
     "sol": [
      {
       "p": "Find the nearest part of the $x$-axis."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 150° | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 ?]]",
       "c": "The reference angle is measured to the $x$-axis."
      },
      {
       "w": "$180^\\circ - 150^\\circ = 30^\\circ$",
       "r": "The distance to the negative $x$-axis.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "angle in quadrant II"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "A reference angle of $30^\\circ$ is acute."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In which quadrant is $\\cos\\theta$ negative and $\\sin\\theta$ positive?",
     "opts": [
      {
       "t": "III",
       "fb": "Both are negative there.",
       "ok": false,
       "y": "Both signs negative."
      },
      {
       "t": "I",
       "fb": "Both are positive there.",
       "ok": false,
       "y": "Picked the first quadrant."
      },
      {
       "t": "IV",
       "fb": "Cosine is positive there.",
       "ok": false,
       "y": "Swapped the signs."
      },
      {
       "t": "II",
       "fb": "There $x < 0$ and $y > 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Cosine is the $x$-coordinate and sine the $y$-coordinate."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.574,0.819 | pt -0.574,0.819 nw (−, +) | dash -0.574,0.819 -0.574,0]]",
       "c": "Cosine is the $x$-coordinate and sine is the $y$-coordinate."
      },
      {
       "w": "$x < 0$, $y > 0$ is upper left",
       "r": "Read the signs.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "$\\cos < 0$, $\\sin > 0$"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "An angle of $120^\\circ$ has these signs."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p3-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is $\\sin 210^\\circ$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\dfrac12$",
       "fb": "The angle is below the $x$-axis.",
       "ok": false,
       "y": "Forgot the sign."
      },
      {
       "t": "$-\\dfrac12$",
       "fb": "The reference angle is $30^\\circ$ and sine is negative in quadrant III.",
       "ok": true
      },
      {
       "t": "$-\\dfrac{\\sqrt3}{2}$",
       "fb": "That is the cosine.",
       "ok": false,
       "y": "Gave the other coordinate."
      },
      {
       "t": "$\\dfrac{\\sqrt3}{2}$",
       "fb": "Check the sign and the ratio.",
       "ok": false,
       "y": "Used a reference angle of $60^\\circ$."
      }
     ],
     "sol": [
      {
       "p": "Use the reference angle, then decide the sign."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw 210° | dash -0.866,-0.5 -0.866,0]]",
       "c": "The point is $30^\\circ$ past the negative $x$-axis, and its height is negative."
      },
      {
       "w": "$210 - 180 = 30^\\circ$",
       "r": "Reference angle.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "quadrant III"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$\\sin 210^\\circ = -\\sin 30^\\circ = -\\dfrac12$",
       "r": "Sine is negative there.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "The point at $210^\\circ$ lies below the axis, so the value is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "Give exact values.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sin 135^\\circ$ and $\\cos 135^\\circ$",
       "sol": [
        {
         "p": "Use the reference angle and the quadrant."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 135° | dash -0.707,0.707 -0.707,0]]",
         "c": "The point is $45^\\circ$ from the negative $x$-axis. Its height is positive and its $x$-value is negative."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se −π/4 | dash 0.707,-0.707 0.707,0]]",
         "c": "Arcsin gives angles in the right half."
        },
        {
         "w": "Reference angle $45^\\circ$, in quadrant II",
         "r": "Find the acute angle to the axis.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$180 - 135$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$\\sin 135^\\circ = \\dfrac{\\sqrt2}{2}$, $\\cos 135^\\circ = -\\dfrac{\\sqrt2}{2}$",
         "r": "Attach the signs.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant II"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "The squares of the two values add to $1$."
        }
       ],
       "ans": "$\\dfrac{\\sqrt2}{2}$ and $-\\dfrac{\\sqrt2}{2}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\tan 135^\\circ$",
       "sol": [
        {
         "p": "Divide the two values from part (a)."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw 2π/3 | dash -0.5,0.866 -0.5,0 | ang 0,0 -0.5,0.866 -1,0 π/3]]",
         "c": "Arccos gives angles in the top half. The $x$-coordinate is $-\\dfrac12$."
        },
        {
         "w": "$\\tan 135^\\circ = -1$",
         "r": "Sine over cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "the two values from (a)"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "The line at $135^\\circ$ has a slope of minus one."
        }
       ],
       "ans": "$-1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "a6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A point on the arm",
     "stem": "The terminal side of angle $\\theta$ passes through $P(-5, 12)$.\n\n[[plot -8 4 -2 14 | arr 0,0 -5,12 | pt -5,12 nw P | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the distance $r$ from the origin to $P$.",
       "sol": [
        {
         "p": "Use the two coordinates as legs."
        },
        {
         "f": "[[geo auto 230 200 | arr -15.6,0 15.65,0 | arr 0,-15.6 0,15.65 | tag 15.65,0 e x | tag 0,15.65 n y | poly 0,0 -5,0 -5,12 | rt -5,0 0,0 -5,12 | dot -5,12 | tag -2.5,0 s 5 | tag -5,6 w 12 | tag -2.5,6 ne r]]",
         "c": "Let $r$ be the distance from the origin. It is the hypotenuse."
        },
        {
         "w": "$r^2 = (-5)^2 + 12^2 = 169$",
         "r": "Square both coordinates.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $5$, $12$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$r = 13$",
         "r": "The distance is positive.",
         "m": "A1"
        },
        {
         "k": "The triple $5, 12, 13$ confirms it."
        }
       ],
       "ans": "$13$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write down $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "Use the coordinates and $r$."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{12}{13}$",
         "r": "$y$ over $r$.",
         "m": "A1",
         "rules": [
          [
           "Point on the terminal side",
           "$\\sin\\theta = \\dfrac yr$, $\\cos\\theta = \\dfrac xr$, $\\tan\\theta = \\dfrac yx$, with $r = \\sqrt{x^2 + y^2}$",
           "$y = 12$"
          ]
         ],
         "y": "Every point on the same ray makes a similar triangle, so the ratios do not depend on which point is used."
        },
        {
         "w": "$\\cos\\theta = -\\dfrac{5}{13}$",
         "r": "$x$ over $r$.",
         "m": "A1"
        },
        {
         "w": "$\\tan\\theta = -\\dfrac{12}{5}$",
         "r": "$y$ over $x$.",
         "m": "A1"
        },
        {
         "k": "Sine is positive and cosine negative, as in quadrant II."
        }
       ],
       "ans": "$\\dfrac{12}{13}$, $-\\dfrac{5}{13}$, $-\\dfrac{12}{5}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a6-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "One ratio and a sign",
     "stem": "It is given that $\\sin\\theta = -\\dfrac35$ and $\\cos\\theta > 0$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the quadrant and find $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "The signs choose the quadrant. A right triangle gives the sizes."
        },
        {
         "w": "Quadrant IV",
         "r": "Sine negative, cosine positive.",
         "m": "R1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "$\\sin < 0$, $\\cos > 0$"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "w": "$\\cos^2\\theta = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}$, so $\\cos\\theta = \\dfrac45$",
         "r": "Use the circle equation.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\sin\\theta = -\\tfrac35$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\tan\\theta = -\\dfrac34$",
         "r": "Divide sine by cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\sin\\theta \\div \\cos\\theta$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "The triangle has sides $3$, $4$ and $5$."
        }
       ],
       "ans": "IV, $\\dfrac45$, $-\\dfrac34$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\sin(180^\\circ - \\theta)$ and $\\cos(180^\\circ + \\theta)$.",
       "sol": [
        {
         "p": "Picture where each related angle lands on the circle."
        },
        {
         "f": "[[geo auto 280 280 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | pt 0.8,-0.6 se θ | pt -0.8,-0.6 sw 180°−θ | pt -0.8,0.6 nw 180°+θ]]",
         "c": ""
        },
        {
         "w": "$\\sin(180^\\circ - \\theta) = \\sin\\theta = -\\dfrac35$",
         "r": "The height is unchanged by reflecting in the $y$-axis.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "reflection in the $y$-axis"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "$\\cos(180^\\circ + \\theta) = -\\cos\\theta = -\\dfrac45$",
         "r": "A half turn reverses both coordinates.",
         "m": "A1"
        },
        {
         "k": "Testing with $\\theta \\approx -36.9^\\circ$ gives the same two values."
        }
       ],
       "ans": "$-\\dfrac35$ and $-\\dfrac45$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 4,
   "title": "Degrees and radians",
   "skills": "6.04",
   "topic": "Trigonometry",
   "uses": [],
   "goal": "Convert between degrees and radians and find exact values of ratios of angles in radians.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many radians are in $180^\\circ$?",
     "opts": [
      {
       "t": "$2\\pi$",
       "fb": "That is a full turn.",
       "ok": false,
       "y": "Doubled the angle."
      },
      {
       "t": "$180$",
       "fb": "Degrees and radians are different units.",
       "ok": false,
       "y": "Kept the same number."
      },
      {
       "t": "$\\pi$",
       "fb": "Half of a full turn of $2\\pi$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{\\pi}{2}$",
       "fb": "That is a right angle.",
       "ok": false,
       "y": "Halved the angle."
      }
     ],
     "sol": [
      {
       "p": "A full turn is $2\\pi$ radians."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 1,0 | pt 1,0 ne 0 | seg 0,0 -1,0 | pt -1,0 nw π | seg 0,0 0,-1 | pt 0,-1 se 3π/2 | seg 0,0 0,1 | pt 0,1 ne π/2]]",
       "c": "A half turn is half of $2\\pi$."
      },
      {
       "w": "$360^\\circ = 2\\pi$, so $180^\\circ = \\pi$",
       "r": "Halve both.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "half turn"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "Two of these make one complete circle."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is $72^\\circ$ in radians?",
     "opts": [
      {
       "t": "$\\dfrac{\\pi}{5}$",
       "fb": "That is $36^\\circ$.",
       "ok": false,
       "y": "Halved the answer."
      },
      {
       "t": "$72\\pi$",
       "fb": "Divide by $180$ as well.",
       "ok": false,
       "y": "Multiplied by $\\pi$ only."
      },
      {
       "t": "$\\dfrac{2\\pi}{5}$",
       "fb": "Multiply by $\\dfrac{\\pi}{180}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5\\pi}{2}$",
       "fb": "The fraction is upside down.",
       "ok": false,
       "y": "Multiplied by the inverse."
      }
     ],
     "sol": [
      {
       "p": "Multiply the degrees by the conversion factor."
      },
      {
       "w": "$72 \\times \\dfrac{\\pi}{180} = \\dfrac{2\\pi}{5}$",
       "r": "Simplify the fraction.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$72^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "Five of these angles make $2\\pi$, which is $360^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p4-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $\\dfrac{5\\pi}{6}$ in degrees?",
     "opts": [
      {
       "t": "$150^\\circ$",
       "fb": "Multiply by $\\dfrac{180}{\\pi}$.",
       "ok": true
      },
      {
       "t": "$300^\\circ$",
       "fb": "That is $\\dfrac{5\\pi}{3}$.",
       "ok": false,
       "y": "Used $\\dfrac{\\pi}{3}$ as the unit."
      },
      {
       "t": "$216^\\circ$",
       "fb": "Check the fraction.",
       "ok": false,
       "y": "Turned the fraction over."
      },
      {
       "t": "$30^\\circ$",
       "fb": "That is $\\dfrac{\\pi}{6}$.",
       "ok": false,
       "y": "Dropped the $5$."
      }
     ],
     "sol": [
      {
       "p": "Use $\\pi = 180^\\circ$."
      },
      {
       "w": "$\\dfrac{5 \\times 180}{6} = 150$",
       "r": "Replace $\\pi$ by $180$.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$\\pi = 180^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 5π/6 | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 30°]]",
       "c": ""
      },
      {
       "k": "The angle is just under a half turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p4-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is larger, $2$ radians or $100^\\circ$?",
     "hint": "units",
     "opts": [
      {
       "t": "They are equal",
       "fb": "$\\pi$ radians is $180^\\circ$.",
       "ok": false,
       "y": "Used $50^\\circ$ per radian."
      },
      {
       "t": "Cannot compare",
       "fb": "Both measure angles.",
       "ok": false,
       "y": "Thought the units are unrelated."
      },
      {
       "t": "$2$ radians",
       "fb": "It is about $115^\\circ$.",
       "ok": true
      },
      {
       "t": "$100^\\circ$",
       "fb": "One radian is about $57^\\circ$.",
       "ok": false,
       "y": "Read $2$ as smaller than $100$."
      }
     ],
     "sol": [
      {
       "p": "Convert to the same unit."
      },
      {
       "w": "$2 \\times \\dfrac{180}{\\pi} \\approx 114.6^\\circ$",
       "r": "Change radians to degrees.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$2$ radians"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.416,0.909 | pt -0.416,0.909 w 2 rad | seg 0,0 -0.174,0.985 | pt -0.174,0.985 n 100°]]",
       "c": "$2$ radians is the larger turn."
      },
      {
       "k": "One radian is a little under $60^\\circ$, so two are under $120^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Convert both ways",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $135^\\circ$ in radians, in terms of $\\pi$.",
       "sol": [
        {
         "p": "Multiply by $\\pi$ over $180$."
        },
        {
         "w": "$135 \\times \\dfrac{\\pi}{180}$",
         "r": "Use the conversion factor.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$135^\\circ$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$= \\dfrac{3\\pi}{4}$",
         "r": "Cancel $45$.",
         "m": "A1"
        },
        {
         "k": "Four times this angle is $3\\pi$, which is $540^\\circ$, and that is four times $135^\\circ$."
        }
       ],
       "ans": "$\\dfrac{3\\pi}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\dfrac{7\\pi}{4}$ in degrees.",
       "sol": [
        {
         "p": "Replace $\\pi$ with $180^\\circ$."
        },
        {
         "w": "$\\dfrac{7 \\times 180}{4}$",
         "r": "Put in the angle to convert.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$\\pi = 180$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$= 315^\\circ$",
         "r": "Cancel the common factor.",
         "m": "A1"
        },
        {
         "k": "This is $45^\\circ$ short of a full turn."
        }
       ],
       "ans": "$315^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a6-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact values in radians",
     "stem": "Give exact values.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sin\\dfrac{2\\pi}{3}$",
       "sol": [
        {
         "p": "Find the reference angle and the sign."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw 2π/3 | dash -0.5,0.866 -0.5,0 | ang 0,0 -0.5,0.866 -1,0 π/3]]",
         "c": "The point on the unit circle gives the sign. The reference angle gives the size."
        },
        {
         "w": "Reference angle $\\dfrac{\\pi}{3}$, quadrant II",
         "r": "Subtract from $\\pi$.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$\\pi - \\tfrac{2\\pi}{3}$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$\\dfrac{\\sqrt3}{2}$",
         "r": "Sine is positive.",
         "m": "A1"
        },
        {
         "k": "The angle is $120^\\circ$, whose sine is that of $60^\\circ$."
        }
       ],
       "ans": "$\\dfrac{\\sqrt3}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\cos\\dfrac{7\\pi}{6}$",
       "sol": [
        {
         "p": "The angle is just past a half turn."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw 7π/6 | dash -0.866,-0.5 -0.866,0 | ang 0,0 -1,0 -0.866,-0.5 π/6]]",
         "c": "Both coordinates are negative here."
        },
        {
         "w": "Reference angle $\\dfrac{\\pi}{6}$, quadrant III",
         "r": "Subtract $\\pi$.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$\\tfrac{7\\pi}{6} - \\pi$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$-\\dfrac{\\sqrt3}{2}$",
         "r": "Cosine is negative.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant III"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "The point lies to the left, so the value is negative."
        }
       ],
       "ans": "$-\\dfrac{\\sqrt3}{2}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\tan\\dfrac{5\\pi}{4}$",
       "sol": [
        {
         "p": "Both sine and cosine are negative there."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,-0.707 | pt -0.707,-0.707 sw 5π/4 | dash -0.707,-0.707 -0.707,0 | ang 0,0 -1,0 -0.707,-0.707 π/4]]",
         "c": "Both coordinates are negative, so the tangent is positive."
        },
        {
         "w": "Reference angle $\\dfrac{\\pi}{4}$",
         "r": "Subtract $\\pi$.",
         "m": "M1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "tangent positive in III"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "w": "$1$",
         "r": "The quotient of two negatives.",
         "m": "A1"
        },
        {
         "k": "The tangent repeats every $\\pi$, so it equals $\\tan\\tfrac{\\pi}{4}$."
        }
       ],
       "ans": "$1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Coterminal angles",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the angle $\\theta$ in $0 \\leq \\theta < 2\\pi$ that is coterminal with $-\\dfrac{11\\pi}{3}$, and hence find $\\sin\\theta$.",
       "sol": [
        {
         "p": "Add full turns until the angle is in the range."
        },
        {
         "w": "$-\\dfrac{11\\pi}{3} + 4\\pi = \\dfrac{\\pi}{3}$",
         "r": "Add two full turns.",
         "m": "M1A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "period $2\\pi$"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne π/3 | dash 0.5,0.866 0.5,0]]",
         "c": "Two full turns end at the same point."
        },
        {
         "w": "$\\sin\\dfrac{\\pi}{3} = \\dfrac{\\sqrt3}{2}$",
         "r": "Exact value.",
         "m": "A1"
        },
        {
         "k": "A turn of $-660^\\circ$ ends at $60^\\circ$."
        }
       ],
       "ans": "$\\dfrac{\\pi}{3}$, $\\dfrac{\\sqrt3}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Do the same for $\\dfrac{23\\pi}{6}$ and find $\\cos$ of the angle.",
       "sol": [
        {
         "p": "Subtract whole turns this time."
        },
        {
         "w": "$\\dfrac{23\\pi}{6} - 2\\pi = \\dfrac{11\\pi}{6}$",
         "r": "Remove one turn.",
         "m": "M1A1"
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,-0.5 | pt 0.866,-0.5 se 11π/6 | dash 0.866,-0.5 0.866,0]]",
         "c": "The point is $\\frac{\\pi}{6}$ below the positive $x$-axis, so its $x$-value is positive."
        },
        {
         "w": "$\\cos\\dfrac{11\\pi}{6} = \\dfrac{\\sqrt3}{2}$",
         "r": "Quadrant IV, cosine positive.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant IV"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "$\\dfrac{11\\pi}{6}$ is $30^\\circ$ short of a full turn."
        }
       ],
       "ans": "$\\dfrac{11\\pi}{6}$, $\\dfrac{\\sqrt3}{2}$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 5,
   "title": "Arc length and sector area",
   "skills": "6.05",
   "topic": "Trigonometry",
   "uses": [
    4
   ],
   "goal": "Use radians to find arc lengths, sector areas and perimeters.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An arc of a circle of radius $6$ subtends an angle of $2$ radians. How long is the arc?",
     "opts": [
      {
       "t": "$36$",
       "fb": "That is the sector area.",
       "ok": false,
       "y": "Used the area expression."
      },
      {
       "t": "$12$",
       "fb": "The arc is radius times angle in radians.",
       "ok": true
      },
      {
       "t": "$12\\pi$",
       "fb": "The angle is already in radians.",
       "ok": false,
       "y": "Multiplied by an extra $\\pi$."
      },
      {
       "t": "$3$",
       "fb": "Multiply instead of dividing.",
       "ok": false,
       "y": "Divided the radius by the angle."
      }
     ],
     "sol": [
      {
       "p": "With radians, the arc is the radius times the angle."
      },
      {
       "f": "[[geo auto | circ 0,0 6 | seg 0,0 6,0 | seg 0,0 -2.5,5.46 | arc 0,0 6,0 -2.5,5.46 | side 6,0 0,0 6 | tag 1,1 ne 2 rad]]",
       "c": ""
      },
      {
       "w": "Arc $=$ radius $\\times$ angle $= 6 \\times 2 = 12$",
       "r": "Put in the radius and angle.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "$r = 6$, $\\theta = 2$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "Two radians is about $115^\\circ$, roughly a third of the circle, and a third of $12\\pi$ is about $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p5-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the area of a sector with radius $4$ and angle $1.5$ radians?",
     "opts": [
      {
       "t": "$9$",
       "fb": "Square the radius, not the angle.",
       "ok": false,
       "y": "Squared the angle."
      },
      {
       "t": "$12$",
       "fb": "Half of $r^2$ times the angle.",
       "ok": true
      },
      {
       "t": "$24$",
       "fb": "The factor one half is needed.",
       "ok": false,
       "y": "Left out the half."
      },
      {
       "t": "$6$",
       "fb": "That is the arc length.",
       "ok": false,
       "y": "Used $r\\theta$."
      }
     ],
     "sol": [
      {
       "p": "Use the area expression with radians."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 4,0 3.997,0.167 3.986,0.333 3.969,0.499 3.945,0.664 3.914,0.827 3.876,0.99 3.831,1.15 3.78,1.309 3.722,1.465 3.658,1.619 3.587,1.77 3.51,1.918 3.427,2.062 3.339,2.203 3.244,2.34 3.144,2.473 3.038,2.602 2.927,2.727 2.811,2.846 2.69,2.961 2.564,3.07 2.434,3.174 2.3,3.273 2.161,3.366 2.019,3.453 1.874,3.534 1.725,3.609 1.573,3.678 1.418,3.74 1.261,3.796 1.102,3.845 0.941,3.888 0.778,3.924 0.614,3.953 0.449,3.975 0.283,3.99 | side 4,0 0,0 4 | tag 2.927,2.727 ne  | ang 0,0 4,0 0.283,3.99 1.5 | name 1.9,1.9 A]]",
       "c": "Let $A$ be the area."
      },
      {
       "w": "$A = \\dfrac12 (4^2)(1.5) = 12$",
       "r": "Put in the radius and angle.",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "$r = 4$, $\\theta = 1.5$"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "k": "A full circle would be about $50$, and $1.5$ rad is about a quarter of it."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the arc of radius $10$ and angle $60^\\circ$ as $10 \\times 60 = 600$. What is wrong?",
     "opts": [
      {
       "t": "The arc is $r^2\\theta$",
       "fb": "Arc length does not square the radius.",
       "ok": false,
       "y": "Mixed up with area."
      },
      {
       "t": "The angle must be in radians",
       "fb": "$60^\\circ = \\dfrac{\\pi}{3}$.",
       "ok": true
      },
      {
       "t": "The answer is too small",
       "fb": "$600$ is far longer than the whole circle.",
       "ok": false,
       "y": "Ignored the size of the circle."
      },
      {
       "t": "The radius must be doubled",
       "fb": "The arc uses the radius.",
       "ok": false,
       "y": "Thought the diameter is needed."
      }
     ],
     "sol": [
      {
       "p": "Compare the answer with the size of the circle."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 10,0 9.996,0.291 9.983,0.581 9.962,0.872 9.932,1.161 9.894,1.449 9.848,1.736 9.793,2.022 9.73,2.306 9.659,2.588 9.58,2.868 9.492,3.145 9.397,3.42 9.293,3.692 9.182,3.961 9.063,4.226 8.936,4.488 8.802,4.746 8.66,5 8.511,5.25 8.355,5.495 8.192,5.736 8.021,5.972 7.844,6.202 7.66,6.428 7.47,6.648 7.274,6.862 7.071,7.071 6.862,7.274 6.648,7.47 6.428,7.66 6.202,7.844 5.972,8.021 5.736,8.192 5.495,8.355 5.25,8.511 5,8.66 | side 10,0 0,0 10 | tag 8.66,5 ne arc ? | ang 0,0 10,0 5,8.66 60°]]",
       "c": "The arc is only a little longer than the radius."
      },
      {
       "w": "Circumference $20\\pi \\approx 63$",
       "r": "The arc cannot be longer."
      },
      {
       "w": "Arc $= 10 \\times \\dfrac{\\pi}{3} \\approx 10.5$",
       "r": "Use radians.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "angle in radians"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "The arc is one sixth of the circumference."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p5-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the arc length for radius $8$ and angle $45^\\circ$, what should you do first?",
     "opts": [
      {
       "t": "Change $45^\\circ$ to $\\dfrac{\\pi}{4}$",
       "fb": "The arc expression needs radians.",
       "ok": true
      },
      {
       "t": "Double the radius",
       "fb": "The expression uses the radius as it is.",
       "ok": false,
       "y": "Used the diameter."
      },
      {
       "t": "Square the radius",
       "fb": "That is for the area.",
       "ok": false,
       "y": "Began with area."
      },
      {
       "t": "Divide $45$ by $8$",
       "fb": "The angle and radius multiply.",
       "ok": false,
       "y": "Divided."
      }
     ],
     "sol": [
      {
       "p": "The expression for arc length only works with one unit."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 8,0 7.998,0.175 7.992,0.349 7.983,0.523 7.97,0.697 7.952,0.871 7.932,1.044 7.907,1.217 7.878,1.389 7.846,1.561 7.81,1.732 7.771,1.901 7.727,2.071 7.68,2.239 7.63,2.406 7.575,2.572 7.518,2.736 7.456,2.9 7.391,3.061 7.322,3.222 7.25,3.381 7.175,3.538 7.096,3.694 7.014,3.848 6.928,4 6.839,4.15 6.747,4.298 6.652,4.445 6.553,4.589 6.452,4.73 6.347,4.87 6.239,5.007 6.128,5.142 6.015,5.275 5.898,5.405 5.779,5.532 5.657,5.657 | side 8,0 0,0 8 | tag 7.391,3.061 ne arc ? | ang 0,0 8,0 5.657,5.657 45°]]",
       "c": ""
      },
      {
       "w": "$45^\\circ = \\dfrac{\\pi}{4}$",
       "r": "Convert.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$45^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "Arc $= 8 \\times \\dfrac{\\pi}{4} = 2\\pi$",
       "r": "Then multiply.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "$r = 8$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "An eighth of the circle of radius $8$ is $2\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "An arc and a sector",
     "stem": "A sector has radius $9$ cm and angle $1.4$ radians.\n\n[[geo auto | seg 0,0 9,0 | seg 0,0 1.53,8.87 | circ 0,0 9 | part 0,0 9,0 8.4,3.2 6.9,5.8 4.6,7.7 1.53,8.87 | ang 0,0 9,0 1.53,8.87 1.4 | side 9,0 0,0 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the arc length.",
       "sol": [
        {
         "p": "Radius times angle."
        },
        {
         "w": "Arc $= 9 \\times 1.4$",
         "r": "Put in the radius and angle.",
         "m": "M1",
         "rules": [
          [
           "Arc length",
           "$s = r\\theta$, with $\\theta$ in radians",
           "$r = 9$, $\\theta = 1.4$"
          ]
         ],
         "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
        },
        {
         "w": "$= 12.6$ cm",
         "r": "Round to three figures.",
         "m": "A1"
        },
        {
         "k": "The circumference is about $56.5$ cm and this is under a quarter."
        }
       ],
       "ans": "$12.6$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the sector.",
       "sol": [
        {
         "p": "Half of radius squared times angle."
        },
        {
         "w": "Area $= \\dfrac12 (9^2)(1.4)$",
         "r": "Put in the radius and angle.",
         "m": "M1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "$r = 9$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "w": "$= 56.7$ cm$^2$",
         "r": "Square the radius first.",
         "m": "A1"
        },
        {
         "k": "The whole circle is about $254$ cm$^2$, so this is under a quarter."
        }
       ],
       "ans": "$56.7$ cm$^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Degrees given",
     "stem": "A sector has radius $12$ cm and angle $50^\\circ$.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the arc length.",
       "sol": [
        {
         "p": "Convert the angle, then multiply."
        },
        {
         "f": "[[geo auto 220 200 | poly 0,0 12,0 11.996,0.291 11.986,0.582 11.968,0.872 11.944,1.162 11.912,1.451 11.873,1.739 11.828,2.027 11.775,2.313 11.716,2.597 11.649,2.881 11.576,3.162 11.496,3.442 11.409,3.719 11.316,3.995 11.215,4.268 11.109,4.539 10.995,4.807 10.876,5.072 10.749,5.334 10.617,5.593 10.478,5.848 10.334,6.101 10.183,6.349 10.026,6.594 9.863,6.835 9.694,7.072 9.52,7.305 9.34,7.534 9.155,7.758 8.964,7.978 8.768,8.193 8.567,8.403 8.361,8.608 8.15,8.808 7.934,9.003 7.713,9.193 | side 12,0 0,0 12 cm | tag 10.876,5.072 ne arc ? | ang 0,0 12,0 7.713,9.193 50°]]",
         "c": ""
        },
        {
         "w": "$50^\\circ = \\dfrac{5\\pi}{18}$",
         "r": "Change to radians.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$50^\\circ$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "Arc $= 12 \\times \\dfrac{5\\pi}{18} = 10.5$ cm",
         "r": "Multiply by the radius.",
         "m": "A1"
        },
        {
         "k": "The arc is about $\\tfrac{5}{36}$ of the circumference $24\\pi$."
        }
       ],
       "ans": "$10.5$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the sector.",
       "sol": [
        {
         "p": "Use the radians from part (a)."
        },
        {
         "w": "Area $= \\dfrac12 (12^2)\\left(\\dfrac{5\\pi}{18}\\right)$",
         "r": "Use the angle in radians.",
         "m": "M1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "$r = 12$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "w": "$= 62.8$ cm$^2$",
         "r": "Round to three figures.",
         "m": "A1"
        },
        {
         "k": "It equals $20\\pi$, and $20 \\times 3.14$ is $62.8$."
        }
       ],
       "ans": "$62.8$ cm$^2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the perimeter of the sector.",
       "sol": [
        {
         "p": "The boundary is two radii and the arc."
        },
        {
         "f": "[[geo auto 220 200 | poly 0,0 12,0 11.996,0.291 11.986,0.582 11.968,0.872 11.944,1.162 11.912,1.451 11.873,1.739 11.828,2.027 11.775,2.313 11.716,2.597 11.649,2.881 11.576,3.162 11.496,3.442 11.409,3.719 11.316,3.995 11.215,4.268 11.109,4.539 10.995,4.807 10.876,5.072 10.749,5.334 10.617,5.593 10.478,5.848 10.334,6.101 10.183,6.349 10.026,6.594 9.863,6.835 9.694,7.072 9.52,7.305 9.34,7.534 9.155,7.758 8.964,7.978 8.768,8.193 8.567,8.403 8.361,8.608 8.15,8.808 7.934,9.003 7.713,9.193 | side 12,0 0,0 12 cm | tag 10.876,5.072 ne 10.5 cm | ang 0,0 12,0 7.713,9.193 50° | side 0,0 7.713,9.193 12 cm]]",
         "c": "The perimeter has one arc and two radii."
        },
        {
         "w": "Perimeter $= 12 + 12 + 10.47\\ldots$",
         "r": "Add the three parts.",
         "m": "M1"
        },
        {
         "w": "$= 34.5$ cm",
         "r": "Round at the end.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "the arc from part (a)"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "It is more than the two radii alone, $24$ cm."
        }
       ],
       "ans": "$34.5$ cm"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Perimeter and area",
     "stem": "A sector has perimeter $30$ cm and area $50$ cm$^2$. Let $r$ be its radius and $\\theta$ its angle in radians.\n\n[[geo auto | seg 0,0 10,0 | seg 0,0 5.4,8.41 | arc 0,0 10,0 5.4,8.41 | tag 4,0 s r | tag 2,4 nw r | tag 1.2,0.6 ne θ]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write two equations linking $r$ and $\\theta$.",
       "sol": [
        {
         "p": "Use the perimeter and the area."
        },
        {
         "w": "$2r + r\\theta = 30$",
         "r": "Two radii plus the arc.",
         "m": "A1",
         "rules": [
          [
           "Arc length",
           "$s = r\\theta$, with $\\theta$ in radians",
           "arc $r\\theta$"
          ]
         ],
         "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
        },
        {
         "w": "$\\dfrac12 r^2 \\theta = 50$",
         "r": "The sector area.",
         "m": "A1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "area $50$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "k": "With $r = 5$ and $\\theta = 4$, both equations hold."
        }
       ],
       "ans": "$2r + r\\theta = 30$ and $\\dfrac12 r^2\\theta = 50$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the possible values of $r$ and $\\theta$.",
       "sol": [
        {
         "p": "Replace $r\\theta$ from the first equation in the second."
        },
        {
         "w": "$r\\theta = 30 - 2r$",
         "r": "Rearrange the perimeter.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 r(30 - 2r) = 50$, so $r^2 - 15r + 50 = 0$",
         "r": "Substitute into the area.",
         "m": "M1"
        },
        {
         "w": "$(r - 5)(r - 10) = 0$, so $r = 5$ or $r = 10$",
         "r": "Factor the quadratic in $r$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$-5$ and $-10$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(r, \\theta) = (5, 4)$ or $(10, 1)$",
         "r": "Find each angle from $\\theta = \\dfrac{30 - 2r}{r}$.",
         "m": "A1"
        },
        {
         "k": "For $r = 10$, $\\theta = 1$: perimeter $20 + 10$ and area $50$."
        }
       ],
       "ans": "$(r, \\theta) = (5, 4)$ or $(10, 1)$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 6,
   "title": "Graphs of sine, cosine and tangent",
   "skills": "6.06",
   "topic": "Trigonometry",
   "uses": [
    3
   ],
   "goal": "Sketch sine, cosine and tangent, with their periods, ranges and asymptotes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the period of $y = \\tan x$?",
     "opts": [
      {
       "t": "$4\\pi$",
       "fb": "The graph repeats much sooner.",
       "ok": false,
       "y": "Doubled the period."
      },
      {
       "t": "$\\pi$",
       "fb": "Its values repeat after a half turn.",
       "ok": true
      },
      {
       "t": "$2\\pi$",
       "fb": "That is the period of sine and cosine.",
       "ok": false,
       "y": "Gave the period of sine."
      },
      {
       "t": "$\\dfrac{\\pi}{2}$",
       "fb": "The pattern is not complete after a quarter turn.",
       "ok": false,
       "y": "Halved the period."
      }
     ],
     "sol": [
      {
       "p": "Tangent is a quotient of two coordinates, which both change sign after a half turn."
      },
      {
       "w": "$\\tan(x + \\pi) = \\tan x$",
       "r": "The two sign changes cancel.",
       "rules": [
        [
         "Period of tangent",
         "$\\tan(bx)$ and $\\cot(bx)$ have period $\\dfrac{\\pi}{|b|}$",
         "period $\\pi$"
        ]
       ],
       "y": "Half a turn flips the signs of both sine and cosine, so their quotient is unchanged."
      },
      {
       "f": "[[plot -1.5 6.5 -4 4 | fn tan(x) ; -1.3 1.3 | fn tan(x) ; 1.84 4.46 | fn tan(x) ; 4.98 6.5 | va 1.5708 | va 4.7124 | pix 2 | step 1 2]]",
       "c": ""
      },
      {
       "k": "The branches look the same every $\\pi$ units."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p6-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which of these functions has a range of all real numbers?",
     "opts": [
      {
       "t": "$y = \\tan x$",
       "fb": "Each branch rises from far below the $x$-axis to far above it.",
       "ok": true
      },
      {
       "t": "$y = \\sin x$",
       "fb": "Look at the highest and lowest points of the wave.",
       "ok": false,
       "y": "Mixed up the domain, which is all real numbers, with the range."
      },
      {
       "t": "$y = 5\\sin x$",
       "fb": "A taller wave still stops at a highest point.",
       "ok": false,
       "y": "Thought that stretching a wave removes its limits."
      },
      {
       "t": "$y = \\cos x$",
       "fb": "This wave has a highest point and a lowest point.",
       "ok": false,
       "y": "Thought that a graph that never ends sideways also has no highest point."
      }
     ],
     "sol": [
      {
       "p": "The range is the set of heights, so look for a graph with no highest or lowest point."
      },
      {
       "w": "$-1 \\leq \\sin x \\leq 1$ and $-1 \\leq \\cos x \\leq 1$",
       "r": "Rule out the waves. Multiplying by $5$ only moves the limits to $-5$ and $5$.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "the coordinates of a point on the circle stay between $-1$ and $1$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "w": "$\\tan x = \\dfrac{\\sin x}{\\cos x}$",
       "r": "As $\\cos x$ gets close to $0$, the quotient grows without limit.",
       "rules": [
        [
         "Quotient identity",
         "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "$\\tan x$"
        ]
       ],
       "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
      },
      {
       "f": "[[plot -1.8 5 -6 6 | fn tan(x) ; -1.4 1.4 | fn tan(x) ; 1.742 4.54 | fd 5sin(x) ; -1.8 5 | vd -1.5708 | vd 1.5708 | vd 4.7124 | pix 2 | step 1 2]]",
       "c": "The dashed wave is $5\\sin x$, which stops at $5$ and $-5$. The branches of $\\tan x$ go past every height."
      },
      {
       "k": "Tangent can reach $100$: that needs an angle whose slope is $100$, which is just below $\\tfrac{\\pi}{2}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How can you move the graph of $y = \\sin x$ so that it lands on the graph of $y = \\cos x$?",
     "opts": [
      {
       "t": "Move it right by $\\dfrac{\\pi}{2}$",
       "fb": "Follow the peak at $\\tfrac{\\pi}{2}$. It would land on $\\pi$.",
       "ok": false,
       "y": "Moved the wave the wrong way, which gives $y = -\\cos x$."
      },
      {
       "t": "Move it up by $1$",
       "fb": "The wave would then run from $0$ to $2$.",
       "ok": false,
       "y": "Matched the starting heights at $x = 0$ and ignored the rest of the wave."
      },
      {
       "t": "Move it left by $\\pi$",
       "fb": "Follow the zero at $0$. It would land on another zero, but $\\cos(-\\pi) = -1$.",
       "ok": false,
       "y": "Used half a period instead of a quarter of a period."
      },
      {
       "t": "Move it left by $\\dfrac{\\pi}{2}$",
       "fb": "The peak of sine at $\\tfrac{\\pi}{2}$ moves to $0$, where cosine has its peak.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Both waves have the same shape, so compare where their peaks are."
      },
      {
       "w": "Sine peaks at $x = \\dfrac{\\pi}{2}$, cosine peaks at $x = 0$",
       "r": "Find one peak of each wave.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "highest at $(0, 1)$ for sine, furthest right at $(1, 0)$ for cosine"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "w": "$\\cos x = \\sin\\left(x + \\dfrac{\\pi}{2}\\right)$",
       "r": "The peak has to move left by a quarter of a period."
      },
      {
       "f": "[[plot -1.8 6.8 -1.5 1.5 | fd sin(x) ; -1.8 6.8 | fn cos(x) ; -1.8 6.8 | dots 1.5708,1 0,1 | pix 2 | step 1 1]]",
       "c": "The dashed wave is $\\sin x$. Its peak at $\\tfrac{\\pi}{2}$ moves to the peak of $\\cos x$ at $0$."
      },
      {
       "k": "Test another point: at $x = \\tfrac{\\pi}{2}$ the moved sine is $\\sin\\pi = 0$, and $\\cos\\tfrac{\\pi}{2} = 0$ too."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which point is on the graph of $y = \\sin x$?",
     "opts": [
      {
       "t": "$(0, 1)$",
       "fb": "At $0$ sine is zero.",
       "ok": false,
       "y": "Used the cosine value."
      },
      {
       "t": "$(\\pi, 1)$",
       "fb": "At $\\pi$ sine is zero.",
       "ok": false,
       "y": "Confused $\\pi$ with $\\tfrac{\\pi}{2}$."
      },
      {
       "t": "$\\left(\\dfrac{\\pi}{2}, 1\\right)$",
       "fb": "A quarter turn gives the highest value.",
       "ok": true
      },
      {
       "t": "$\\left(\\dfrac{3\\pi}{2}, 1\\right)$",
       "fb": "There sine is $-1$.",
       "ok": false,
       "y": "Missed the sign."
      }
     ],
     "sol": [
      {
       "p": "Recall the key points of the sine graph."
      },
      {
       "w": "$\\sin\\dfrac{\\pi}{2} = 1$",
       "r": "The top of the wave.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "the point $(0, 1)$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 6.2832 | pt 1.5708,1 n | pix 2 | step 1 1]]",
       "c": ""
      },
      {
       "k": "The graph is at its peak a quarter of the way along."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "The cosine graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the values of $\\cos x$ at $0$, $\\dfrac{\\pi}{2}$, $\\pi$, $\\dfrac{3\\pi}{2}$ and $2\\pi$.",
       "sol": [
        {
         "p": "Read the $x$-coordinate on the unit circle."
        },
        {
         "w": "At $0$, $\\dfrac{\\pi}{2}$, $\\pi$ the point is $(1, 0)$, $(0, 1)$, $(-1, 0)$, giving $1, 0, -1$",
         "r": "Turning a quarter each time.",
         "m": "M1"
        },
        {
         "w": "At $\\dfrac{3\\pi}{2}$ and $2\\pi$ the values are $0$ and $1$",
         "r": "Finish the full turn.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "$\\cos$ is the $x$-coordinate"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The first and last agree because the period is $2\\pi$."
        }
       ],
       "ans": "$1, 0, -1, 0, 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch $y = \\cos x$ for $0 \\leq x \\leq 2\\pi$.",
       "sol": [
        {
         "p": "Plot the five points and join them smoothly."
        },
        {
         "w": "Plot $(0, 1)$, $\\left(\\dfrac{\\pi}{2}, 0\\right)$, $(\\pi, -1)$, $\\left(\\dfrac{3\\pi}{2}, 0\\right)$, $(2\\pi, 1)$",
         "r": "Use the table.",
         "m": "M1"
        },
        {
         "w": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | dots 0,1 1.5708,0 3.1416,-1 4.7124,0 6.2832,1 | pix 2 | step 1 1]]",
         "r": "Join with a smooth wave.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "one full wave"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "k": "The curve is symmetric about $x = \\pi$."
        }
       ],
       "ans": "One full wave from $(0, 1)$ to $(2\\pi, 1)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a6-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The tangent graph",
     "stem": "Consider $y = \\tan x$ for $-\\dfrac{\\pi}{2} < x < \\dfrac{3\\pi}{2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the equations of the vertical asymptotes, including those at the ends.",
       "sol": [
        {
         "p": "Tangent is sine divided by cosine, so look for the zeros of cosine."
        },
        {
         "w": "$x = \\dfrac{\\pi}{2}$",
         "r": "Cosine is zero here, inside the interval.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\tan x = \\sin x / \\cos x$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$x = -\\dfrac{\\pi}{2}$ and $x = \\dfrac{3\\pi}{2}$",
         "r": "Cosine is zero at both ends too.",
         "m": "A1"
        },
        {
         "k": "The asymptotes are $\\pi$ apart, which matches the period of tangent."
        }
       ],
       "ans": "$x = -\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph.",
       "sol": [
        {
         "p": "Draw one branch from its zero and two easy points, then repeat it."
        },
        {
         "w": "Points $\\left(-\\dfrac{\\pi}{4}, -1\\right)$, $(0, 0)$, $\\left(\\dfrac{\\pi}{4}, 1\\right)$",
         "r": "Find three points on the first branch.",
         "m": "M1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "at $\\pm\\tfrac{\\pi}{4}$ sine and cosine have the same size"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "Points $\\left(\\dfrac{3\\pi}{4}, -1\\right)$, $(\\pi, 0)$, $\\left(\\dfrac{5\\pi}{4}, 1\\right)$",
         "r": "Move each point right by one period.",
         "m": "A1",
         "rules": [
          [
           "Period of tangent",
           "$\\tan(bx)$ and $\\cot(bx)$ have period $\\dfrac{\\pi}{|b|}$",
           "$b = 1$, period $\\pi$"
          ]
         ],
         "y": "Half a turn flips the signs of both sine and cosine, so their quotient is unchanged."
        },
        {
         "w": "[[plot -1.8 5 -4 4 | fn tan(x) ; -1.32 1.32 | fn tan(x) ; 1.822 4.46 | va -1.5708 | va 1.5708 | va 4.7124 | dots -0.7854,-1 0,0 0.7854,1 2.3562,-1 3.1416,0 3.927,1 | pix 2 | step 1 1]]",
         "r": "Draw each branch rising from one asymptote to the next.",
         "m": "A1"
        },
        {
         "k": "Both branches rise from left to right and cross the $x$-axis halfway between their asymptotes."
        }
       ],
       "ans": "Two rising branches, through $(0, 0)$ and $(\\pi, 0)$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How many solutions does $\\tan x = 4$ have in this interval?",
       "sol": [
        {
         "p": "Count the times the graph meets a horizontal line."
        },
        {
         "w": "$2$",
         "r": "The line $y = 4$ meets each branch once.",
         "m": "A1",
         "rules": [
          [
           "Period of tangent",
           "$\\tan(bx)$ and $\\cot(bx)$ have period $\\dfrac{\\pi}{|b|}$",
           "the interval is two periods long"
          ]
         ],
         "y": "Half a turn flips the signs of both sine and cosine, so their quotient is unchanged."
        },
        {
         "k": "One solution is $\\tan^{-1} 4$, and adding $\\pi$ gives the other. Adding $\\pi$ again leaves the interval."
        }
       ],
       "ans": "$2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Which wave is higher?",
     "stem": "Let $f(x) = \\sin x$ and $g(x) = \\cos x$ for $0 \\leq x \\leq 2\\pi$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the $x$-coordinates of the points where the graphs of $f$ and $g$ meet.",
       "sol": [
        {
         "p": "Dividing by cosine turns two functions into one, the tangent."
        },
        {
         "w": "$\\sin x = \\cos x$, so $\\dfrac{\\sin x}{\\cos x} = 1$",
         "r": "Divide both sides by $\\cos x$. It is not zero here, because sine and cosine are never zero together.",
         "m": "M1"
        },
        {
         "w": "$\\tan x = 1$",
         "r": "Write the quotient as a tangent.",
         "m": "",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\tan x = \\sin x / \\cos x$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$x = \\dfrac{\\pi}{4}$",
         "r": "The angle in the first quadrant with tangent $1$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{\\pi}{4} + \\pi = \\dfrac{5\\pi}{4}$",
         "r": "Add one period of tangent.",
         "m": "A1",
         "rules": [
          [
           "Period of tangent",
           "$\\tan(bx)$ and $\\cot(bx)$ have period $\\dfrac{\\pi}{|b|}$",
           "$b = 1$, period $\\pi$"
          ]
         ],
         "y": "Half a turn flips the signs of both sine and cosine, so their quotient is unchanged."
        },
        {
         "k": "At $\\tfrac{5\\pi}{4}$ sine and cosine are both $-\\tfrac{\\sqrt2}{2}$."
        }
       ],
       "ans": "$x = \\dfrac{\\pi}{4}, \\dfrac{5\\pi}{4}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch both graphs on the same axes, and mark the points where they meet.",
       "sol": [
        {
         "p": "Each wave needs its five key points, a quarter of a period apart."
        },
        {
         "w": "Sine: $(0, 0)$, $\\left(\\dfrac{\\pi}{2}, 1\\right)$, $(\\pi, 0)$, $\\left(\\dfrac{3\\pi}{2}, -1\\right)$, $(2\\pi, 0)$",
         "r": "Plot sine and join its points smoothly.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 1$, period $2\\pi$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "Cosine: $(0, 1)$, $\\left(\\dfrac{\\pi}{2}, 0\\right)$, $(\\pi, -1)$, $\\left(\\dfrac{3\\pi}{2}, 0\\right)$, $(2\\pi, 1)$",
         "r": "Do the same for cosine.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 1$, period $2\\pi$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 6.2832 | fd cos(x) ; 0 6.2832 | dots 0.7854,0.7071 3.927,-0.7071 | pix 2 | step 1 1]]",
         "r": "Mark both meeting points. Sine is solid and cosine is dashed.",
         "m": "A1"
        },
        {
         "k": "The two waves meet once above the $x$-axis and once below it."
        }
       ],
       "ans": "Two waves that meet at $x = \\tfrac{\\pi}{4}$ and $x = \\tfrac{5\\pi}{4}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write down the values of $x$ for which $f(x) > g(x)$.",
       "sol": [
        {
         "p": "The solution is where the sine graph is above the cosine graph."
        },
        {
         "w": "At $x = \\dfrac{\\pi}{2}$, $\\sin x = 1$ and $\\cos x = 0$",
         "r": "Test a point between the two meeting points.",
         "m": "M1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "the point $(0, 1)$"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "$\\dfrac{\\pi}{4} < x < \\dfrac{5\\pi}{4}$",
         "r": "Sine stays above until the graphs meet again.",
         "m": "A1"
        },
        {
         "k": "Outside the interval, at $x = 0$, sine is $0$ and cosine is $1$, so sine is lower there."
        }
       ],
       "ans": "$\\dfrac{\\pi}{4} < x < \\dfrac{5\\pi}{4}$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 13,
   "title": "Graphs of secant, cosecant and cotangent",
   "skills": "6.06",
   "topic": "Trigonometry",
   "uses": [
    6
   ],
   "goal": "Sketch the three reciprocal functions from the graphs of sine, cosine and tangent.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p13-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the period of $y = \\csc x$?",
     "opts": [
      {
       "t": "It has no period",
       "fb": "Asymptotes repeat too.",
       "ok": false,
       "y": "Thought that a graph with breaks cannot repeat."
      },
      {
       "t": "$2\\pi$",
       "fb": "It repeats exactly when sine repeats.",
       "ok": true
      },
      {
       "t": "$\\pi$",
       "fb": "After $\\pi$ the sign of sine has changed, so cosecant has not repeated.",
       "ok": false,
       "y": "Used the period of tangent and cotangent."
      },
      {
       "t": "$\\dfrac{1}{2\\pi}$",
       "fb": "The heights are turned into reciprocals, not the distances along the $x$-axis.",
       "ok": false,
       "y": "Took the reciprocal of the period."
      }
     ],
     "sol": [
      {
       "p": "Cosecant is built only from sine, so ask when the values of sine repeat."
      },
      {
       "w": "$\\csc(x + 2\\pi) = \\dfrac{1}{\\sin(x + 2\\pi)} = \\dfrac{1}{\\sin x} = \\csc x$",
       "r": "Add one period of sine.",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\csc x = 1/\\sin x$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "f": "[[plot -0.3 12.9 -5 5 | fd sin(x) ; 0 12.5664 | fn 1/sin(x) ; 0.2 2.94 | fn 1/sin(x) ; 3.342 6.083 | fn 1/sin(x) ; 6.483 9.224 | fn 1/sin(x) ; 9.625 12.366 | vd 3.1416 | vd 6.2832 | vd 9.4248 | vd 12.5664 | pix 2 | step 1 1]]",
       "c": "One upper branch and one lower branch make a full cycle, as one hill and one valley do for the dashed sine wave."
      },
      {
       "k": "A shift of $\\pi$ is not enough: $\\csc\\tfrac{\\pi}{2} = 1$ but $\\csc\\tfrac{3\\pi}{2} = -1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p13-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Where does $y = \\sec x$ have vertical asymptotes?",
     "opts": [
      {
       "t": "Nowhere",
       "fb": "A zero denominator makes an asymptote.",
       "ok": false,
       "y": "Forgot the denominator."
      },
      {
       "t": "Where $\\sin x = 0$",
       "fb": "That is where cosecant has asymptotes.",
       "ok": false,
       "y": "Mixed up secant and cosecant."
      },
      {
       "t": "Where $\\cos x = 1$",
       "fb": "There $\\sec x = 1$.",
       "ok": false,
       "y": "Used where the value is one."
      },
      {
       "t": "Where $\\cos x = 0$",
       "fb": "$\\sec x = 1 \\div \\cos x$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write secant as a fraction."
      },
      {
       "w": "$\\sec x = \\dfrac{1}{\\cos x}$",
       "r": "The bottom is zero at odd multiples of $\\tfrac{\\pi}{2}$.",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\sec x$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "f": "[[plot -0.5 6.8 -5 5 | fd cos(x) ; 0 6.2832 | fn 1/cos(x) ; 0 1.37 | fn 1/cos(x) ; 1.772 4.511 | fn 1/cos(x) ; 4.913 6.2832 | vd 1.5708 | vd 4.7124 | pix 2 | step 1 1]]",
       "c": "The dashed wave is $\\cos x$. Where it is zero, $\\sec x$ has an asymptote."
      },
      {
       "k": "At $x = \\tfrac{\\pi}{2}$ cosine is zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the range of $y = \\csc x$?",
     "opts": [
      {
       "t": "$y \\leq -1$ or $y \\geq 1$",
       "fb": "The reciprocal of a number between $-1$ and $1$ is outside that band.",
       "ok": true
      },
      {
       "t": "$-1 \\leq y \\leq 1$",
       "fb": "That is the range of sine.",
       "ok": false,
       "y": "Copied the range of sine."
      },
      {
       "t": "$y \\geq 0$",
       "fb": "It takes negative values too.",
       "ok": false,
       "y": "Kept only positive values."
      },
      {
       "t": "All real numbers",
       "fb": "No value lies between $-1$ and $1$.",
       "ok": false,
       "y": "Assumed it takes every value."
      }
     ],
     "sol": [
      {
       "p": "Take the reciprocal of the values of sine."
      },
      {
       "w": "$-1 \\leq \\sin x \\leq 1$, $\\sin x \\neq 0$",
       "r": "The range of sine.",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\csc x = 1/\\sin x$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "w": "$|\\csc x| \\geq 1$",
       "r": "Reciprocals of small numbers are large."
      },
      {
       "f": "[[plot -0.5 6.8 -5 5 | fd sin(x) ; 0 6.2832 | fn 1/sin(x) ; 0.2 2.94 | fn 1/sin(x) ; 3.343 6.082 | vd 3.1416 | vd 6.2832 | pix 2 | step 1 1]]",
       "c": "The dashed wave is $\\sin x$. The branches of $\\csc x$ never enter the band between $-1$ and $1$."
      },
      {
       "k": "When $\\sin x = 0.5$ the value is $2$, outside the band."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The point $(a, 0.25)$ is on the graph of $y = \\cos x$. Which point is on the graph of $y = \\sec x$?",
     "opts": [
      {
       "t": "$\\left(\\dfrac{1}{a}, 0.25\\right)$",
       "fb": "Secant changes the output, not the input.",
       "ok": false,
       "y": "Took the reciprocal of the input."
      },
      {
       "t": "$(4, a)$",
       "fb": "The input is still $a$.",
       "ok": false,
       "y": "Swapped the coordinates, as for an inverse function."
      },
      {
       "t": "$(a, 4)$",
       "fb": "Keep the input and take the reciprocal of the output.",
       "ok": true
      },
      {
       "t": "$(a, -0.25)$",
       "fb": "A reciprocal is $1$ divided by the number.",
       "ok": false,
       "y": "Changed the sign instead of taking the reciprocal."
      }
     ],
     "sol": [
      {
       "p": "Both graphs use the same input, so only the height changes."
      },
      {
       "w": "$\\sec a = \\dfrac{1}{\\cos a} = \\dfrac{1}{0.25} = 4$",
       "r": "Take the reciprocal of the height.",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\cos a = 0.25$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "f": "[[plot -0.4 2.2 -1 6 | fd cos(x) ; -0.4 2.2 | fn 1/cos(x) ; -0.4 1.4 | dots 1.3181,0.25 | vd 1.5708 | tag 1.25,-0.1 s (a, 0.25) | pt 1.3181,4 w (a, 4) | noxt | step 1 1]]",
       "c": "The dashed curve is $\\cos x$. The point on $\\sec x$ is straight above it."
      },
      {
       "k": "The heights multiply to $1$: $0.25 \\times 4 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "The cotangent graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the values of $\\cot x$ at $\\dfrac{\\pi}{4}$, $\\dfrac{\\pi}{2}$ and $\\dfrac{3\\pi}{4}$.",
       "sol": [
        {
         "p": "Write cotangent as cosine over sine, so that $\\tfrac{\\pi}{2}$ causes no trouble."
        },
        {
         "w": "$\\cot\\dfrac{\\pi}{2} = \\dfrac{0}{1} = 0$",
         "r": "Divide cosine by sine at $\\tfrac{\\pi}{2}$.",
         "m": "M1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\cos\\tfrac{\\pi}{2} = 0$, $\\sin\\tfrac{\\pi}{2} = 1$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$\\cot\\dfrac{\\pi}{4} = 1$ and $\\cot\\dfrac{3\\pi}{4} = -1$",
         "r": "At these angles cosine and sine have the same size. Their signs differ at $\\tfrac{3\\pi}{4}$.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "II: cosine negative, sine positive"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "Tangent is $1$ and $-1$ at the outer two angles, and those numbers are their own reciprocals."
        }
       ],
       "ans": "$1, 0, -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch $y = \\cot x$ for $0 < x < \\pi$.",
       "sol": [
        {
         "p": "Sine is zero at both ends, so the graph runs between two asymptotes."
        },
        {
         "w": "Plot $\\left(\\dfrac{\\pi}{4}, 1\\right)$, $\\left(\\dfrac{\\pi}{2}, 0\\right)$, $\\left(\\dfrac{3\\pi}{4}, -1\\right)$",
         "r": "Use the three values.",
         "m": "M1"
        },
        {
         "w": "[[plot -0.4 3.6 -4 4 | fn 1/tan(x) ; 0.25 2.892 | va 0 | va 3.1416 | dots 0.7854,1 1.5708,0 2.3562,-1 | pix 2 | step 1 1]]",
         "r": "Join them with a falling curve that approaches $x = 0$ and $x = \\pi$.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\cot x = \\cos x / \\sin x$, with $\\sin 0 = \\sin\\pi = 0$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "Close to $0$, tangent is small and positive, so its reciprocal is large and positive."
        }
       ],
       "ans": "One falling branch through $\\left(\\tfrac{\\pi}{2}, 0\\right)$, with asymptotes $x = 0$ and $x = \\pi$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a6-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The secant graph",
     "stem": "Consider $y = \\sec x$ for $0 \\leq x \\leq 2\\pi$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the equations of the asymptotes.",
       "sol": [
        {
         "p": "Find where the cosine is zero."
        },
        {
         "w": "$x = \\dfrac{\\pi}{2}$",
         "r": "The first zero of the bottom of the fraction.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{3\\pi}{2}$",
         "r": "The second zero in the interval.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$\\sec x = 1/\\cos x$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "k": "Cosine is zero at the quarter and three-quarter turns."
        }
       ],
       "ans": "$x = \\dfrac{\\pi}{2}$, $x = \\dfrac{3\\pi}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph.",
       "sol": [
        {
         "p": "Reciprocate the cosine wave: peaks become turning points."
        },
        {
         "w": "Turning points $(0, 1)$, $(\\pi, -1)$, $(2\\pi, 1)$",
         "r": "Where cosine is $\\pm 1$.",
         "m": "M1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "cosine is $\\pm1$ there"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "[[plot -0.5 6.8 -5 5 | fn 1/cos(x) ; 0 1.37 | fn 1/cos(x) ; 1.77 4.51 | fn 1/cos(x) ; 4.91 6.2832 | va 1.5708 | va 4.7124 | dots 0,1 3.1416,-1 6.2832,1 | pix 2 | step 1 1]]",
         "r": "Draw each branch approaching the asymptotes.",
         "m": "A1A1"
        },
        {
         "k": "No part of the curve lies between $-1$ and $1$."
        }
       ],
       "ans": "Three branches with asymptotes at $\\tfrac{\\pi}{2}$ and $\\tfrac{3\\pi}{2}$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the range.",
       "sol": [
        {
         "p": "Read the heights the graph reaches."
        },
        {
         "w": "$y \\leq -1$ or $y \\geq 1$",
         "r": "No value in between.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$|\\sec x| \\geq 1$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "k": "The turning heights are exactly $\\pm 1$."
        }
       ],
       "ans": "$y \\leq -1$ or $y \\geq 1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Tangent meets cotangent",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the asymptotes of $y = \\cot x$ for $0 \\leq x \\leq 2\\pi$.",
       "sol": [
        {
         "p": "Cotangent has sine on the bottom."
        },
        {
         "w": "$x = \\pi$",
         "r": "Sine is zero in the middle.",
         "m": "A1"
        },
        {
         "w": "$x = 0$ and $x = 2\\pi$",
         "r": "Sine is zero at both ends too.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$\\cot x = \\cos x / \\sin x$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "k": "At these inputs the sine vanishes."
        }
       ],
       "ans": "$x = 0, \\pi, 2\\pi$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $\\tan x = \\cot x$ for $0 < x < 2\\pi$.",
       "sol": [
        {
         "p": "Write cotangent as one over tangent."
        },
        {
         "w": "$\\tan x = \\dfrac{1}{\\tan x}$, so $\\tan^2 x = 1$",
         "r": "Multiply by $\\tan x$.",
         "m": "M1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$\\cot x = 1/\\tan x$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "w": "$\\tan x = \\pm 1$",
         "r": "Take square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$\\tan^2 x = 1$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = \\dfrac{\\pi}{4}, \\dfrac{3\\pi}{4}, \\dfrac{5\\pi}{4}, \\dfrac{7\\pi}{4}$",
         "r": "List the angles with reference $\\tfrac{\\pi}{4}$.",
         "m": "M1A1",
         "rules": [
          [
           "All solutions on an interval",
           "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
           "$0 < x < 2\\pi$"
          ]
         ],
         "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
        },
        {
         "f": "[[plot -0.2 6.5 -4 4 | fn tan(x) ; 0 1.33 | fn tan(x) ; 1.81 4.47 | fn tan(x) ; 4.95 6.28 | fd 1/tan(x) ; 0.25 2.9 | fd 1/tan(x) ; 3.39 6.0 | pix 2 | step 1 2]]",
         "c": ""
        },
        {
         "k": "Tangent and cotangent are both $-1$ at $\\tfrac{3\\pi}{4}$."
        }
       ],
       "ans": "$\\dfrac{\\pi}{4}, \\dfrac{3\\pi}{4}, \\dfrac{5\\pi}{4}, \\dfrac{7\\pi}{4}$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Equations from trigonometric graphs",
   "skills": "6.07",
   "topic": "Trigonometry",
   "uses": [
    6
   ],
   "goal": "Read the amplitude, midline, period and shift of a wave, and write an equation for it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A wave has a maximum of $7$ and a minimum of $1$. What is its amplitude?",
     "opts": [
      {
       "t": "$6$",
       "fb": "That is the whole distance.",
       "ok": false,
       "y": "Forgot to halve."
      },
      {
       "t": "$4$",
       "fb": "That is the midline.",
       "ok": false,
       "y": "Found the average."
      },
      {
       "t": "$3$",
       "fb": "Half the distance between the highest and lowest values.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "Add is not needed.",
       "ok": false,
       "y": "Added the values."
      }
     ],
     "sol": [
      {
       "p": "Amplitude measures from the middle to the top."
      },
      {
       "f": "[[plot -0.5 6.8 -1 8.5 | fn 3*sin(x)+4 ; 0 6.2832 | ha 4 | ha 7 | ha 1 | seg 1.5708,4 1.5708,7 -- | tag 1.5708,5.5 e amplitude | tag 5.6,4 n midline | pix 2 | step 1 1]]",
       "c": "The amplitude is half of the full height."
      },
      {
       "w": "$\\dfrac{7 - 1}{2} = 3$",
       "r": "Half the range.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $7$, min $1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "k": "The midline $4$ plus $3$ gives $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p7-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A wave has a maximum of $7$ and a minimum of $1$. What is its midline?",
     "opts": [
      {
       "t": "$y = 4$",
       "fb": "The average of the maximum and minimum.",
       "ok": true
      },
      {
       "t": "$y = 3$",
       "fb": "That is the amplitude.",
       "ok": false,
       "y": "Took half the difference."
      },
      {
       "t": "$y = 6$",
       "fb": "That is the range.",
       "ok": false,
       "y": "Took the difference."
      },
      {
       "t": "$y = 8$",
       "fb": "Halve the total.",
       "ok": false,
       "y": "Added without halving."
      }
     ],
     "sol": [
      {
       "p": "Average the highest and lowest values."
      },
      {
       "f": "[[plot -0.5 6.8 -1 8.5 | fn 3*sin(x)+4 ; 0 6.2832 | ha 4 | ha 7 | ha 1 | tag 5.6,4 n midline | pix 2 | step 1 1]]",
       "c": "The midline is halfway between the top and the bottom."
      },
      {
       "w": "$\\dfrac{7 + 1}{2} = 4$",
       "r": "The middle height.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $7$, min $1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "k": "The top is $3$ above and the bottom $3$ below."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A wave has period $\\dfrac{\\pi}{2}$. What is $b$ in $y = \\sin bx$?",
     "opts": [
      {
       "t": "$\\dfrac14$",
       "fb": "That would give a period of $8\\pi$.",
       "ok": false,
       "y": "Turned the fraction over."
      },
      {
       "t": "$4$",
       "fb": "The period is $2\\pi \\div b$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "That gives a period of $\\pi$.",
       "ok": false,
       "y": "Used half the needed value."
      },
      {
       "t": "$\\dfrac{\\pi}{2}$",
       "fb": "$b$ is not the period.",
       "ok": false,
       "y": "Copied the period."
      }
     ],
     "sol": [
      {
       "p": "Set the period expression equal to the given value."
      },
      {
       "w": "$\\dfrac{2\\pi}{b} = \\dfrac{\\pi}{2}$, so $b = 4$",
       "r": "Solve for $b$.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $\\pi/2$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "f": "[[plot -0.3 6.8 -1.6 1.6 | fn sin(4*x) ; 0 6.2832 | pix 2 | step 1 1]]",
       "c": "There are $4$ full waves in $2\\pi$."
      },
      {
       "k": "$\\sin 4x$ completes one cycle in $\\dfrac{\\pi}{2}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A graph starts at its maximum at $x = 0$. Which form fits best?",
     "opts": [
      {
       "t": "$y = a\\sin bx + d$",
       "fb": "Sine begins at the midline.",
       "ok": false,
       "y": "Used sine."
      },
      {
       "t": "$y = a\\tan bx$",
       "fb": "Tangent has no maximum.",
       "ok": false,
       "y": "Chose a graph without a peak."
      },
      {
       "t": "$y = a\\cos bx + d$ with $a > 0$",
       "fb": "Cosine begins at its highest point.",
       "ok": true
      },
      {
       "t": "$y = -a\\cos bx + d$",
       "fb": "A negative cosine starts at the lowest point.",
       "ok": false,
       "y": "Got the sign wrong."
      }
     ],
     "sol": [
      {
       "p": "Compare the starting height of the basic graphs."
      },
      {
       "w": "$\\cos 0 = 1$ is the top",
       "r": "Cosine starts at a peak.",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "cosine at $0$"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "f": "[[plot -0.5 6.8 -1.6 1.6 | fn cos(x) ; 0 6.2832 | pt 0,1 ne start | pix 2 | step 1 1]]",
       "c": ""
      },
      {
       "k": "At $x = 0$ the value is $a + d$, the maximum."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read a wave",
     "stem": "The graph shows $y = a\\cos x + d$.\n\n[[plot -0.5 6.8 -3 5 | fn 3cos(x)+1 ; 0 6.2832 | dots 0,4 3.1416,-2 6.2832,4 | pix 2 | step 1 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the amplitude and the midline.",
       "sol": [
        {
         "p": "Use the highest and lowest points."
        },
        {
         "f": "[[plot -0.5 6.8 -3 5 | fn 3cos(x)+1 ; 0 6.2832 | ha 1 | ha 4 | ha -2 | seg 3.1416,1 3.1416,-2 -- | tag 3.2,-0.6 e amplitude | tag 5.2,1 nw midline | pix 2 | step 1 1]]",
         "c": "The midline is halfway between the top and the bottom."
        },
        {
         "w": "Amplitude $\\dfrac{4 - (-2)}{2} = 3$",
         "r": "Half the range.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "max $4$, min $-2$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "w": "Midline $y = 1$",
         "r": "The average.",
         "m": "A1"
        },
        {
         "k": "From the line $y = 1$ the graph rises $3$ and falls $3$."
        }
       ],
       "ans": "Amplitude $3$, midline $y = 1$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the equation.",
       "sol": [
        {
         "p": "The graph starts at a maximum."
        },
        {
         "w": "$y = 3\\cos x + 1$",
         "r": "Put the amplitude and midline in.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "$a = 3$, $d = 1$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "k": "At $x = \\pi$ this gives $-2$."
        }
       ],
       "ans": "$y = 3\\cos x + 1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "a6-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A faster wave",
     "stem": "The graph shows $y = a\\sin bx + d$.\n\n[[plot -0.5 6.8 -4 2.5 | fn 2sin(2x)-1 ; 0 6.2832 | dots 0.7854,1 2.3562,-3 3.9270,1 5.4978,-3 | pix 2 | step 1 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $a$ and $d$.",
       "sol": [
        {
         "p": "Use the extreme values."
        },
        {
         "w": "$a = \\dfrac{1 - (-3)}{2} = 2$",
         "r": "Half the range.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "max $1$, min $-3$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "w": "$d = -1$",
         "r": "The middle height.",
         "m": "A1"
        },
        {
         "k": "The midline is halfway between $1$ and $-3$."
        }
       ],
       "ans": "$a = 2$, $d = -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $b$.",
       "sol": [
        {
         "p": "Read the distance between two peaks."
        },
        {
         "f": "[[plot -0.5 6.8 -4 2.5 | fn 2sin(2x)-1 ; 0 6.2832 | dots 0.7854,1 3.927,1 | arr 2.3,1.5 0.7854,1.5 | arr 2.3,1.5 3.927,1.5 | tag 2.356,1.5 n period | pix 2 | step 1 1]]",
         "c": "One period runs from one top to the next."
        },
        {
         "w": "Period $\\pi$, from $\\dfrac{\\pi}{4}$ to $\\dfrac{5\\pi}{4}$",
         "r": "Two maxima are one period apart.",
         "m": "M1"
        },
        {
         "w": "$b = 2$",
         "r": "Since $2\\pi/b = \\pi$.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "period $\\pi$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "k": "Two full waves fit into $2\\pi$."
        }
       ],
       "ans": "$b = 2$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Write the equation.",
       "sol": [
        {
         "p": "Put the three constants into the form."
        },
        {
         "w": "$y = 2\\sin 2x - 1$",
         "r": "Put the four constants into the model.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 2$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "k": "At $x = \\tfrac{\\pi}{4}$ it gives $1$, the maximum."
        }
       ],
       "ans": "$y = 2\\sin 2x - 1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a6-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Shifted wave",
     "stem": "A graph of the form $y = a\\sin(b(x - c)) + d$ with $a, b > 0$ has a maximum at $\\left(\\dfrac{\\pi}{2}, 5\\right)$ and the next minimum at $\\left(\\dfrac{7\\pi}{6}, -1\\right)$.\n\n[[plot -0.5 4.5 -2.5 6.5 | fn 3sin(1.5(x-0.5236))+2 | pt 1.5708,5 n (π/2, 5) | pt 3.6652,-1 s (7π/6, −1) | pix 6 | step 1 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$, $d$ and $b$.",
       "sol": [
        {
         "p": "Heights give $a$ and $d$; half a period separates the maximum and minimum."
        },
        {
         "w": "$a = 3$, $d = 2$",
         "r": "Half the difference and the average of $5$ and $-1$.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "max $5$, min $-1$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "w": "Half period $\\dfrac{7\\pi}{6} - \\dfrac{\\pi}{2} = \\dfrac{2\\pi}{3}$",
         "r": "The distance from top to bottom.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "full period $4\\pi/3$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$b = \\dfrac{2\\pi}{4\\pi/3} = \\dfrac32$",
         "r": "Use the period.",
         "m": "A1"
        },
        {
         "k": "Two full periods span $\\tfrac{8\\pi}{3}$."
        }
       ],
       "ans": "$a = 3$, $d = 2$, $b = \\dfrac32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the smallest positive value of $c$.",
       "sol": [
        {
         "p": "A sine wave peaks a quarter period after its starting shift."
        },
        {
         "w": "Quarter period $\\dfrac{\\pi}{3}$",
         "r": "A quarter of $\\dfrac{4\\pi}{3}$.",
         "m": "M1"
        },
        {
         "w": "$c = \\dfrac{\\pi}{2} - \\dfrac{\\pi}{3} = \\dfrac{\\pi}{6}$",
         "r": "Go back a quarter period from the peak.",
         "m": "A1",
         "rules": [
          [
           "Phase shift",
           "$f(b(x - c))$ is the graph of $f(bx)$ moved $c$ to the right",
           "peak at $\\pi/2$"
          ]
         ],
         "y": "The value that used to happen at $x = 0$ now happens at $x = c$."
        },
        {
         "k": "$\\tfrac32\\left(\\tfrac{\\pi}{2} - \\tfrac{\\pi}{6}\\right) = \\tfrac{\\pi}{2}$, where sine is $1$."
        }
       ],
       "ans": "$c = \\dfrac{\\pi}{6}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write an equivalent equation using cosine.",
       "sol": [
        {
         "p": "A cosine peaks at its shift."
        },
        {
         "w": "Shift $\\dfrac{\\pi}{2}$, with the same $a$, $b$ and $d$",
         "r": "The maximum is at this input.",
         "m": "A1"
        },
        {
         "w": "$y = 3\\cos\\left(\\dfrac32\\left(x - \\dfrac{\\pi}{2}\\right)\\right) + 2$",
         "r": "Write the equation.",
         "m": "A1",
         "rules": [
          [
           "Phase shift",
           "$f(b(x - c))$ is the graph of $f(bx)$ moved $c$ to the right",
           "cosine form"
          ]
         ],
         "y": "The value that used to happen at $x = 0$ now happens at $x = c$."
        },
        {
         "k": "At $x = \\tfrac{\\pi}{2}$ the cosine is $1$, giving $5$."
        }
       ],
       "ans": "$y = 3\\cos\\left(\\dfrac32\\left(x - \\dfrac{\\pi}{2}\\right)\\right) + 2$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 8,
   "title": "Periodic functions",
   "skills": "6.08",
   "topic": "Functions",
   "uses": [
    7
   ],
   "goal": "Recognise periodic functions, find periods and use periodicity to find values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does it mean for $f$ to have period $p$?",
     "opts": [
      {
       "t": "$f(x) + p = f(x)$",
       "fb": "This forces $p = 0$.",
       "ok": false,
       "y": "Added to the output."
      },
      {
       "t": "$f(px) = f(x)$",
       "fb": "The input moves by adding, not multiplying.",
       "ok": false,
       "y": "Multiplied the input."
      },
      {
       "t": "$f(p) = 0$",
       "fb": "Zero values do not give repetition.",
       "ok": false,
       "y": "Confused a zero with a period."
      },
      {
       "t": "$f(x + p) = f(x)$ for every $x$ in the domain",
       "fb": "The graph repeats every $p$ units.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A period is a shift of the input that changes nothing."
      },
      {
       "w": "$f(x + p) = f(x)$",
       "r": "Moving $p$ units gives the same height.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         "period $p$"
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "f": "[[plot 0 9 -1 2.5 | fn abs(x-1) ; 0 2 | fn abs(x-3) ; 2 4 | fn abs(x-5) ; 4 6 | fn abs(x-7) ; 6 8 | step 1 1]]",
       "c": "A graph with period 2."
      },
      {
       "k": "The pattern over any block of $2$ units repeats."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p8-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$f$ has period $5$ and $f(2) = 7$. What is $f(17)$?",
     "opts": [
      {
       "t": "$7$",
       "fb": "$17 = 2 + 3 \\times 5$.",
       "ok": true
      },
      {
       "t": "$35$",
       "fb": "Periodicity does not multiply values.",
       "ok": false,
       "y": "Multiplied $7$ by $5$."
      },
      {
       "t": "$2$",
       "fb": "Do not swap input and output.",
       "ok": false,
       "y": "Gave the input."
      },
      {
       "t": "$22$",
       "fb": "The value repeats, it does not add.",
       "ok": false,
       "y": "Added $15$ to the output."
      }
     ],
     "sol": [
      {
       "p": "Take away whole periods until the input is one you know."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 0.667,-0.15 0.667,0.15 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 2 | seg 2,-0.15 2,0.15 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 4 | seg 3.333,-0.15 3.333,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 6 | seg 4.667,-0.15 4.667,0.15 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 8 | seg 6,-0.15 6,0.15 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 10 | seg 7.333,-0.15 7.333,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 12 | seg 8.667,-0.15 8.667,0.15 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 14 | seg 10,-0.15 10,0.15 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 16 | seg 11.333,-0.15 11.333,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 18 | arr 11.333,0.75 8,0.75 | name 9.667,1.25  | arr 8,1.9 4.667,1.9 | name 6.333,2.4  | dash 8,0.75 8,1.9 | arr 4.667,3.05 1.333,3.05 | name 3,3.55  | dash 4.667,1.9 4.667,3.05 | dot 1.333,0 | dot 11.333,0]]",
       "c": "Step back by whole periods until the input is known."
      },
      {
       "w": "$17 - 3 \\times 5 = 2$",
       "r": "Remove three periods.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         "period $5$"
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "w": "$f(17) = f(2) = 7$",
       "r": "Same output."
      },
      {
       "k": "Moving back one period at a time gives $12$, then $7$, then $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which function is **not** periodic?",
     "opts": [
      {
       "t": "$y = \\sin 2x$",
       "fb": "This repeats every $\\pi$.",
       "ok": false,
       "y": "Thought a changed frequency stops repetition."
      },
      {
       "t": "$y = |\\cos x|$",
       "fb": "This repeats every $\\pi$.",
       "ok": false,
       "y": "Thought absolute value destroys repetition."
      },
      {
       "t": "$y = 3 - \\tan x$",
       "fb": "This repeats every $\\pi$.",
       "ok": false,
       "y": "Thought a moved graph is not periodic."
      },
      {
       "t": "$y = x + \\sin x$",
       "fb": "The added $x$ keeps the graph climbing.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask whether the graph can ever return to the same shape at the same height."
      },
      {
       "w": "$(x + p) + \\sin(x + p) \\neq x + \\sin x$",
       "r": "The height keeps rising.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         "requires $f(x + p) = f(x)$"
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "f": "[[plot -6.8 6.8 -7 7 | fn x+sin(x) | pix 1 | step 1 2 | arr 0,-4.5 6.2832,-4.5 | tag 3.1416,-4.5 n p]]",
       "c": "Let $p$ be a possible period. The graph of $y = x + \\sin x$ keeps climbing, so its heights never repeat."
      },
      {
       "k": "The value at $x + 2\\pi$ is larger by $2\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the period of $y = \\sin\\dfrac{x}{3}$?",
     "opts": [
      {
       "t": "$3\\pi$",
       "fb": "That is only half.",
       "ok": false,
       "y": "Used half the period."
      },
      {
       "t": "$6\\pi$",
       "fb": "Divide $2\\pi$ by $\\tfrac13$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{2\\pi}{3}$",
       "fb": "That belongs to $\\sin 3x$.",
       "ok": false,
       "y": "Multiplied by the coefficient."
      },
      {
       "t": "$2\\pi$",
       "fb": "The inner coefficient changes the period.",
       "ok": false,
       "y": "Ignored the coefficient."
      }
     ],
     "sol": [
      {
       "p": "Use the coefficient of $x$ inside the sine."
      },
      {
       "w": "$\\dfrac{2\\pi}{1/3} = 6\\pi$",
       "r": "Divide by the coefficient of $x$.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = \\tfrac13$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "f": "[[plot -1 20 -1.6 1.6 | fn sin(x/3) ; 0 18.8496 | pix 1 | step 1 1]]",
       "c": "One full wave takes $6\\pi$."
      },
      {
       "k": "The inside runs from $0$ to $2\\pi$ as $x$ runs from $0$ to $6\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Periods",
     "stem": "Find the period of each function.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$y = \\cos 4x$",
       "sol": [
        {
         "p": "Divide the basic period by the coefficient."
        },
        {
         "w": "$\\dfrac{2\\pi}{4}$",
         "r": "Cosine has period $2\\pi$.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 4$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$= \\dfrac{\\pi}{2}$",
         "r": "Cancel the fraction.",
         "m": "A1"
        },
        {
         "k": "Four waves fit in $2\\pi$."
        }
       ],
       "ans": "$\\dfrac{\\pi}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$y = \\tan\\dfrac x2$",
       "sol": [
        {
         "p": "Tangent has basic period $\\pi$."
        },
        {
         "w": "$\\dfrac{\\pi}{1/2}$",
         "r": "Divide by the coefficient.",
         "m": "M1",
         "rules": [
          [
           "Period of tangent",
           "$\\tan(bx)$ and $\\cot(bx)$ have period $\\dfrac{\\pi}{|b|}$",
           "$b = \\tfrac12$"
          ]
         ],
         "y": "Half a turn flips the signs of both sine and cosine, so their quotient is unchanged."
        },
        {
         "w": "$= 2\\pi$",
         "r": "Tidy the fraction.",
         "m": "A1"
        },
        {
         "k": "The half input reaches $\\pi$ when $x$ is $2\\pi$."
        }
       ],
       "ans": "$2\\pi$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$y = \\sin \\pi x$",
       "sol": [
        {
         "p": "The coefficient contains $\\pi$."
        },
        {
         "w": "$\\dfrac{2\\pi}{\\pi}$",
         "r": "Divide the basic period by $b$.",
         "m": "M1"
        },
        {
         "w": "$= 2$",
         "r": "The $\\pi$ cancels.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = \\pi$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "k": "The input $\\pi x$ reaches $2\\pi$ at $x = 2$."
        }
       ],
       "ans": "$2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A repeating graph",
     "stem": "The function $f$ has period $6$ and $f(x) = |x - 3|$ for $0 \\leq x < 6$.\n\n[[plot -1 13 -1 4.5 | fn abs(x-3) ; 0 6 | fn abs(x-9) ; 6 12 | step 1 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(20)$.",
       "sol": [
        {
         "p": "Remove whole periods."
        },
        {
         "w": "$20 - 3 \\times 6 = 2$",
         "r": "Three periods.",
         "m": "M1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           "period $6$"
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "w": "$f(20) = f(2) = 1$",
         "r": "Read the value on the basic interval.",
         "m": "A1"
        },
        {
         "k": "Stepping back gives $14$, then $8$, then $2$."
        }
       ],
       "ans": "$1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f(-1)$.",
       "sol": [
        {
         "p": "Add a period to reach the basic interval."
        },
        {
         "w": "$-1 + 6 = 5$",
         "r": "One period forward.",
         "m": "M1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           "adds $6$"
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "w": "$f(-1) = f(5) = 2$",
         "r": "Shift one period to a known input.",
         "m": "A1"
        },
        {
         "k": "The graph repeats backwards in the same way."
        }
       ],
       "ans": "$2$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Solve $f(x) = 0$ for $0 \\leq x \\leq 20$.",
       "sol": [
        {
         "p": "Find the zero in one period and keep adding $6$."
        },
        {
         "w": "$f(x) = 0$ in $[0, 6)$ at $x = 3$",
         "r": "The bottom of the V.",
         "m": "M1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           "zeros repeat every $6$"
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "w": "$x = 3, 9, 15$",
         "r": "Add $6$ until past $20$.",
         "m": "A1A1"
        },
        {
         "k": "The next one, $21$, is outside the range."
        }
       ],
       "ans": "$3, 9, 15$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a6-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two waves",
     "stem": "Let $f(x) = \\sin 2x + \\cos 3x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the period of $\\sin 2x$ and of $\\cos 3x$.",
       "sol": [
        {
         "p": "Use the coefficient of each."
        },
        {
         "w": "$\\sin 2x$ has period $\\pi$",
         "r": "Divide $2\\pi$ by $2$.",
         "m": "A1"
        },
        {
         "w": "$\\cos 3x$ has period $\\dfrac{2\\pi}{3}$",
         "r": "Divide $2\\pi$ by $3$.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 2$ and $b = 3$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "k": "Two waves of the first and three of the second fit into $2\\pi$."
        }
       ],
       "ans": "$\\pi$, $\\dfrac{2\\pi}{3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $f$ has period $2\\pi$.",
       "sol": [
        {
         "p": "Find a length that is a whole number of both periods."
        },
        {
         "w": "$2\\pi = 2 \\times \\pi = 3 \\times \\dfrac{2\\pi}{3}$",
         "r": "The smallest common multiple.",
         "m": "M1"
        },
        {
         "w": "$f(x + 2\\pi) = \\sin(2x + 4\\pi) + \\cos(3x + 6\\pi)$",
         "r": "Replace every $x$ by $x + 2\\pi$.",
         "m": "M1"
        },
        {
         "w": "$= \\sin 2x + \\cos 3x = f(x)$",
         "r": "Whole turns change nothing.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           "$f(x + 2\\pi) = f(x)$"
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "f": "[[plot -0.5 13 -2.5 2.5 | fn sin(2x)+cos(3x) | pix 1 | step 1 1]]",
         "c": ""
        },
        {
         "k": "At $x = 0$ and at $x = 2\\pi$ the value is $1$."
        }
       ],
       "ans": "Period $2\\pi$"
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
   "title": "Trigonometric modelling",
   "skills": "6.09",
   "topic": "Trigonometry",
   "uses": [
    7
   ],
   "goal": "Use sine and cosine functions to model waves, tides and wheels, and use the calculator to find when values are reached.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In $h(t) = a\\cos bt + d$, what does $d$ represent?",
     "opts": [
      {
       "t": "The largest height",
       "fb": "That is $d + |a|$.",
       "ok": false,
       "y": "Took the midline for the maximum."
      },
      {
       "t": "The average height",
       "fb": "The wave moves equally above and below it.",
       "ok": true
      },
      {
       "t": "The time for one cycle",
       "fb": "That is $2\\pi/b$.",
       "ok": false,
       "y": "Read a constant as the period."
      },
      {
       "t": "The amplitude",
       "fb": "That is $|a|$.",
       "ok": false,
       "y": "Swapped the constants."
      }
     ],
     "sol": [
      {
       "p": "The cosine averages zero, so the constant sets the middle."
      },
      {
       "w": "$h$ moves between $d - |a|$ and $d + |a|$",
       "r": "Find the extreme heights.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "midline $y = d$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "f": "[[plot -0.5 13 -1 9 | fn 3cos(0.5236x)+4 | ha 4 | name 11,4.5 y = d]]",
       "c": "The wave swings about the line y = d."
      },
      {
       "k": "The average of the highest $7$ and lowest $1$ is $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p9-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A tide has a period of $12.4$ hours. Which value of $b$ fits $\\cos bt$ with $t$ in hours?",
     "opts": [
      {
       "t": "$\\dfrac{2\\pi}{12.4}$",
       "fb": "One full turn every $12.4$ hours.",
       "ok": true
      },
      {
       "t": "$12.4$",
       "fb": "That would repeat every half hour.",
       "ok": false,
       "y": "Used the period as $b$."
      },
      {
       "t": "$\\dfrac{\\pi}{12.4}$",
       "fb": "That doubles the period.",
       "ok": false,
       "y": "Used half a turn."
      },
      {
       "t": "$\\dfrac{12.4}{2\\pi}$",
       "fb": "The fraction is upside down.",
       "ok": false,
       "y": "Inverted the ratio."
      }
     ],
     "sol": [
      {
       "p": "Divide the full turn by the period."
      },
      {
       "w": "$b = \\dfrac{2\\pi}{12.4}$",
       "r": "Solve $12.4b = 2\\pi$.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $12.4$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "At $t = 12.4$ the input is exactly $2\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A Ferris wheel rider starts at the lowest point at $t = 0$. Which form fits, with $a > 0$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$h = -a\\cos bt + d$",
       "fb": "A negative cosine begins at the bottom.",
       "ok": true
      },
      {
       "t": "$h = a\\cos bt + d$",
       "fb": "This starts at the top.",
       "ok": false,
       "y": "Used a positive cosine."
      },
      {
       "t": "$h = a\\sin bt + d$",
       "fb": "This starts at the midline.",
       "ok": false,
       "y": "Used sine."
      },
      {
       "t": "$h = -a\\sin bt + d$",
       "fb": "This starts at the midline and goes down.",
       "ok": false,
       "y": "Chose a sine with a reversed sign."
      }
     ],
     "sol": [
      {
       "p": "Compare each function at time zero."
      },
      {
       "f": "[[plot 0 7 -1.5 5 | pix 1 | noyt | fn 2-1.5cos(x) ; 0 6.28 | dash 0,2 | dots 0,0.5 | tag 3.5,2 s d | xl t | yl h]]",
       "c": "The height starts at its lowest value, then rises."
      },
      {
       "w": "$-a\\cos 0 + d = d - a$",
       "r": "The lowest point.",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "cosine at $0$"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "k": "At $t = 0$ the height equals the midline minus the radius."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A wave reaches a high of $9$ and a low of $3$. What is its amplitude?",
     "opts": [
      {
       "t": "$3$",
       "fb": "Half of $9 - 3$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "That adds the values.",
       "ok": false,
       "y": "Added them."
      },
      {
       "t": "$6.5$",
       "fb": "That is not the difference.",
       "ok": false,
       "y": "Averaged wrongly."
      },
      {
       "t": "$6$",
       "fb": "That is the whole height difference.",
       "ok": false,
       "y": "Did not halve."
      }
     ],
     "sol": [
      {
       "p": "Amplitude is half of the total swing."
      },
      {
       "f": "[[plot -0.5 6.8 -1 10.5 | fn 3*sin(x)+6 ; 0 6.2832 | ha 6 | ha 9 | ha 3 | seg 1.5708,6 1.5708,9 -- | tag 1.5708,7.4 e ? | pix 2 | step 1 3]]",
       "c": "The amplitude goes from the midline to the top."
      },
      {
       "w": "$\\dfrac{9 - 3}{2} = 3$",
       "r": "Compute.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $9$, min $3$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "k": "The midline $6$ is $3$ from each extreme."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A daily temperature",
     "stem": "The temperature in a room is $T(t) = 18 + 6\\sin\\dfrac{\\pi t}{12}$ degrees, where $t$ is in hours.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the highest and lowest temperatures.",
       "sol": [
        {
         "p": "The sine moves between $-1$ and $1$."
        },
        {
         "f": "[[plot -1 26 -3 28 | fn 18+6*sin(3.1416*x/12) ; 0 24 | ha 18 | pt 6,24 n highest | pt 18,12 s lowest | step 6 6 | xl t (hours) | yl T (degrees)]]",
         "c": "The wave goes $6$ above and $6$ below the midline."
        },
        {
         "w": "Highest $18 + 6 = 24$",
         "r": "Sine equals $1$.",
         "m": "A1"
        },
        {
         "w": "Lowest $18 - 6 = 12$",
         "r": "Sine equals $-1$.",
         "m": "A1",
         "rules": [
          [
           "Highest and lowest values",
           "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
           "amplitude $6$"
          ]
         ],
         "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
        },
        {
         "k": "The midline $18$ is halfway between $24$ and $12$."
        }
       ],
       "ans": "$24$ and $12$ degrees"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the period.",
       "sol": [
        {
         "p": "Divide the full turn by the coefficient of $t$."
        },
        {
         "w": "$\\dfrac{2\\pi}{\\pi/12}$",
         "r": "Use the period rule.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = \\pi/12$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$= 24$ hours",
         "r": "Work out the period in hours.",
         "m": "A1"
        },
        {
         "k": "One cycle takes a whole day."
        }
       ],
       "ans": "$24$ hours"
      }
     ],
     "marks": 4
    },
    {
     "id": "a6-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Water in a harbour",
     "stem": "The depth of water in a harbour is $d(t) = 8 + 3\\cos\\dfrac{\\pi t}{6}$ metres, $t$ hours after midnight.\n\n[[plot 0 24 0 12 | fn 8+3cos(0.5236x) | ha 9.5 | xl t | yl d | step 4 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the depth at $t = 0$ and at $t = 6$.",
       "sol": [
        {
         "p": "Substitute the two times."
        },
        {
         "w": "$d(0) = 11$",
         "r": "Cosine of $0$ is $1$.",
         "m": "A1"
        },
        {
         "w": "$d(6) = 5$",
         "r": "Cosine of $\\pi$ is $-1$.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "cosine at $0$ and $\\pi$"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The values differ by twice the amplitude."
        }
       ],
       "ans": "$11$ m and $5$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A ship needs a depth of at least $9.5$ m. During the first $12$ hours, find for how many hours it can be in the harbour.",
       "sol": [
        {
         "p": "Find where the depth equals $9.5$, then measure the allowed time."
        },
        {
         "f": "[[plot 0 24 0 12 | fd 8+3cos(0.5236x) | fn 8+3cos(0.5236x) ; 0 2 | fn 8+3cos(0.5236x) ; 10 12 | ha 9.5 | dots 2,9.5 10,9.5 | xl t | yl d | step 4 2]]",
         "c": "The solid parts are at least $9.5$ m, in the first $12$ hours."
        },
        {
         "w": "$\\cos\\dfrac{\\pi t}{6} \\geq \\dfrac12$",
         "r": "Rearrange the inequality.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{\\pi t}{6} \\leq \\dfrac{\\pi}{3}$ or $\\geq \\dfrac{5\\pi}{3}$",
         "r": "Solve on one cycle.",
         "m": "M1",
         "rules": [
          [
           "All solutions on an interval",
           "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
           "$0 \\leq \\tfrac{\\pi t}{6} \\leq 2\\pi$"
          ]
         ],
         "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
        },
        {
         "w": "$t \\leq 2$ or $t \\geq 10$, giving $4$ hours",
         "r": "Add the two pieces.",
         "m": "A1"
        },
        {
         "k": "The two pieces are symmetric about $t = 6$."
        }
       ],
       "ans": "$4$ hours"
      }
     ],
     "marks": 5
    },
    {
     "id": "a6-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A Ferris wheel",
     "stem": "A wheel of radius $15$ m has its centre $17$ m above the ground. It turns once every $40$ seconds. A rider starts at the lowest point.\n\n[[geo auto 260 200 | circ 0,17 15 | dot 0,17 | seg -18,0 18,0 | seg 0,17 0,2 | dot 0,2 | side 0,17 0,2 15 m | dim -17,0 -17,17 17 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a model $h(t)$ for the height after $t$ seconds.",
       "sol": [
        {
         "p": "Choose a negative cosine since the start is the lowest point."
        },
        {
         "w": "Amplitude $15$, midline $17$",
         "r": "From the wheel.",
         "m": "A1"
        },
        {
         "w": "Coefficient of $t$ is $\\dfrac{2\\pi}{40} = \\dfrac{\\pi}{20}$",
         "r": "One turn in $40$ s.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "period $40$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$h(t) = 17 - 15\\cos\\dfrac{\\pi t}{20}$",
         "r": "Put in the sign.",
         "m": "A1"
        },
        {
         "k": "At $t = 0$ the height is $2$ m, the lowest point."
        }
       ],
       "ans": "$h(t) = 17 - 15\\cos\\dfrac{\\pi t}{20}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find for how long during one turn the rider is higher than $25$ m.",
       "sol": [
        {
         "p": "Solve for the two times with height $25$ and subtract."
        },
        {
         "w": "$\\cos\\dfrac{\\pi t}{20} = -\\dfrac{8}{15}$",
         "r": "Set $h = 25$.",
         "m": "M1"
        },
        {
         "w": "$t = 13.6$ and $26.4$",
         "r": "Use G-Solv or the inverse cosine.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$\\cos^{-1}\\left(-\\tfrac{8}{15}\\right)$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$26.42 - 13.58 = 12.8$ s",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 40 0 36 | fn 17-15cos(0.15708x) | ha 25 | xl t | yl h | step 10 8]]",
         "c": ""
        },
        {
         "k": "The two times are symmetric about $t = 20$."
        }
       ],
       "ans": "$12.8$ seconds"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 10,
   "title": "Identities: sum, difference and double angle",
   "skills": "6.10",
   "topic": "Trigonometry",
   "uses": [
    3
   ],
   "goal": "Use the sum, difference and double angle identities to find exact values and prove results.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\sin 2x$?",
     "opts": [
      {
       "t": "$\\sin^2 x - \\cos^2 x$",
       "fb": "That is close to $-\\cos 2x$.",
       "ok": false,
       "y": "Used the cosine pattern."
      },
      {
       "t": "$\\sin x \\cos x$",
       "fb": "A factor of $2$ is missing.",
       "ok": false,
       "y": "Dropped the $2$."
      },
      {
       "t": "$2\\sin x\\cos x$",
       "fb": "This is the double angle result for sine.",
       "ok": true
      },
      {
       "t": "$2\\sin x$",
       "fb": "A double angle does not double the value.",
       "ok": false,
       "y": "Moved the $2$ outside."
      }
     ],
     "sol": [
      {
       "p": "Recall the sum of two equal angles."
      },
      {
       "w": "$\\sin(x + x) = 2\\sin x\\cos x$",
       "r": "Put both angles equal in the sum.",
       "rules": [
        [
         "Sine of a sum or difference",
         "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$",
         "$a = b = x$"
        ]
       ],
       "y": "The height of the point after turning $A$ and then $B$ is built from the two smaller turns, one triangle stacked on the other."
      },
      {
       "k": "With $x = \\tfrac{\\pi}{4}$ the sum is a right angle, whose sine matches $2\\sin x\\cos x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p10-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which of these is **not** equal to $\\cos 2x$?",
     "opts": [
      {
       "t": "$2\\cos^2 x - 1$",
       "fb": "This follows from $\\sin^2 x = 1 - \\cos^2 x$.",
       "ok": false,
       "y": "Thought the form was wrong."
      },
      {
       "t": "$\\cos^2 x - \\sin^2 x$",
       "fb": "This is the basic form.",
       "ok": false,
       "y": "Did not recognise the basic form."
      },
      {
       "t": "$2\\sin x\\cos x$",
       "fb": "This is $\\sin 2x$.",
       "ok": true
      },
      {
       "t": "$1 - 2\\sin^2 x$",
       "fb": "This follows from $\\cos^2 x = 1 - \\sin^2 x$.",
       "ok": false,
       "y": "Thought the form was wrong."
      }
     ],
     "sol": [
      {
       "p": "Compare with the three known forms of the double angle of cosine."
      },
      {
       "w": "Three forms of $\\cos 2x$ appear in the other choices",
       "r": "Rule out the valid ones.",
       "rules": [
        [
         "Double angle for cosine",
         "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         "three forms"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
      },
      {
       "k": "At $x = \\tfrac{\\pi}{4}$, $\\cos 2x = 0$ but $2\\sin x\\cos x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\sin(x + \\pi)$?",
     "opts": [
      {
       "t": "$-\\sin x$",
       "fb": "A half turn reverses the height.",
       "ok": true
      },
      {
       "t": "$\\sin x + \\sin \\pi$",
       "fb": "Sine does not split over a sum.",
       "ok": false,
       "y": "Distributed sine over the bracket."
      },
      {
       "t": "$\\sin x$",
       "fb": "The period of sine is $2\\pi$, not $\\pi$.",
       "ok": false,
       "y": "Took $\\pi$ as a period."
      },
      {
       "t": "$\\cos x$",
       "fb": "A quarter turn changes to cosine, not a half turn.",
       "ok": false,
       "y": "Used a quarter turn."
      }
     ],
     "sol": [
      {
       "p": "Use the sum identity and the values at $\\pi$."
      },
      {
       "w": "$\\sin x\\cos\\pi + \\cos x\\sin\\pi = -\\sin x$",
       "r": "Expand and simplify.",
       "rules": [
        [
         "Sine of a sum or difference",
         "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$",
         "$b = \\pi$"
        ]
       ],
       "y": "The height of the point after turning $A$ and then $B$ is built from the two smaller turns, one triangle stacked on the other."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.766,0.643 | pt 0.766,0.643 ne x | dash 0.766,0.643 0.766,0 | seg 0,0 -0.766,-0.643 | pt -0.766,-0.643 sw x + π | dash -0.766,-0.643 -0.766,0]]",
       "c": "Half a turn changes the sign of the height."
      },
      {
       "k": "Putting in $\\tfrac{\\pi}{2}$ turns each expression into $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $\\sin x = \\dfrac13$, what is $\\cos 2x$?",
     "opts": [
      {
       "t": "$\\dfrac23$",
       "fb": "A double angle is not twice the value.",
       "ok": false,
       "y": "Doubled sine."
      },
      {
       "t": "$\\dfrac79$",
       "fb": "$1 - 2\\left(\\dfrac13\\right)^2$.",
       "ok": true
      },
      {
       "t": "$-\\dfrac79$",
       "fb": "The sign is reversed.",
       "ok": false,
       "y": "Used $2\\sin^2 x - 1$."
      },
      {
       "t": "$\\dfrac89$",
       "fb": "That is $\\cos^2 x$.",
       "ok": false,
       "y": "Used $1 - \\sin^2 x$."
      }
     ],
     "sol": [
      {
       "p": "Choose the form that needs only sine."
      },
      {
       "w": "$\\cos 2x = 1 - \\dfrac29 = \\dfrac79$",
       "r": "Put in the known sine.",
       "rules": [
        [
         "Double angle for cosine",
         "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         "$1 - 2\\sin^2 x$"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
      },
      {
       "k": "The result lies between $-1$ and $1$, as a cosine must."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "An exact value",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $\\cos 75^\\circ$ exactly.",
       "sol": [
        {
         "p": "Write $75^\\circ$ as a sum of two known angles."
        },
        {
         "w": "$\\cos(45^\\circ + 30^\\circ)$",
         "r": "Split the angle.",
         "m": "M1",
         "rules": [
          [
           "Cosine of a sum or difference",
           "$\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$",
           "$45^\\circ$ and $30^\\circ$"
          ]
         ],
         "y": "The distance across after two turns is the part gained along the first turn minus the part lost sideways."
        },
        {
         "w": "$= \\dfrac{\\sqrt2}{2}\\cdot\\dfrac{\\sqrt3}{2} - \\dfrac{\\sqrt2}{2}\\cdot\\dfrac12$",
         "r": "Put in the exact values.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "and 45-45-90"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "w": "$= \\dfrac{\\sqrt6 - \\sqrt2}{4}$",
         "r": "Write over one denominator.",
         "m": "A1"
        },
        {
         "k": "The value is about $0.259$, small as for an angle near $90^\\circ$."
        }
       ],
       "ans": "$\\dfrac{\\sqrt6 - \\sqrt2}{4}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "a6-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two angles",
     "stem": "$A$ and $B$ are acute angles with $\\sin A = \\dfrac35$ and $\\cos B = \\dfrac{5}{13}$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $\\sin(A + B)$.",
       "sol": [
        {
         "p": "Find the missing ratios from the right triangles."
        },
        {
         "f": "[[geo auto 360 170 | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 4 | side 4,3 4,0 3 | side 0,0 4,3 5 | ang 0,0 4,0 4,3 A | poly 7,0 9.5,0 9.5,6 | rt 9.5,0 7,0 9.5,6 | side 9.5,0 7,0 5 | side 9.5,6 9.5,0 12 | side 7,0 9.5,6 13 | ang 7,0 9.5,0 9.5,6 B]]",
         "c": "Draw a right triangle for each angle and find its third side."
        },
        {
         "w": "$\\cos A = \\dfrac45$, $\\sin B = \\dfrac{12}{13}$",
         "r": "Acute angles give positive values.",
         "m": "A1A1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\sin^2 + \\cos^2 = 1$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\sin(A + B) = \\dfrac35\\cdot\\dfrac{5}{13} + \\dfrac45\\cdot\\dfrac{12}{13}$",
         "r": "Put in the four ratios.",
         "m": "M1",
         "rules": [
          [
           "Sine of a sum or difference",
           "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$",
           "$\\sin(A+B)$"
          ]
         ],
         "y": "The height of the point after turning $A$ and then $B$ is built from the two smaller turns, one triangle stacked on the other."
        },
        {
         "w": "$= \\dfrac{63}{65}$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "k": "The value is just under $1$, so it is a valid sine."
        }
       ],
       "ans": "$\\dfrac{63}{65}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\cos 2A$.",
       "sol": [
        {
         "p": "Choose a form that uses sine only."
        },
        {
         "w": "$1 - 2\\left(\\dfrac35\\right)^2$",
         "r": "Put in the known sine.",
         "m": "M1",
         "rules": [
          [
           "Double angle for cosine",
           "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
           "$1 - 2\\sin^2 A$"
          ]
         ],
         "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
        },
        {
         "w": "$= \\dfrac{7}{25}$",
         "r": "Subtract from one.",
         "m": "A1"
        },
        {
         "k": "Since $A$ is under $45^\\circ$, $2A$ is acute and cosine is positive."
        }
       ],
       "ans": "$\\dfrac{7}{25}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Prove it",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $\\dfrac{\\cos 2x}{\\cos x - \\sin x} = \\cos x + \\sin x$, where $\\cos x \\neq \\sin x$.",
       "sol": [
        {
         "p": "Factor the top as a difference of squares."
        },
        {
         "w": "$\\cos 2x = \\cos^2 x - \\sin^2 x$",
         "r": "Use the basic form.",
         "m": "M1",
         "rules": [
          [
           "Double angle for cosine",
           "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
           "$\\cos^2 x - \\sin^2 x$"
          ]
         ],
         "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
        },
        {
         "w": "$= (\\cos x - \\sin x)(\\cos x + \\sin x)$",
         "r": "Factor the difference of squares.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$\\cos x$ and $\\sin x$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "The quotient is $\\cos x + \\sin x$",
         "r": "Cancel the common factor.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ both sides equal $1$."
        }
       ],
       "ans": "Proven"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Show that $\\sin(x + y)\\sin(x - y) = \\sin^2 x - \\sin^2 y$.",
       "sol": [
        {
         "p": "Expand both brackets and use the difference of squares."
        },
        {
         "w": "$(\\sin x\\cos y + \\cos x\\sin y)(\\sin x\\cos y - \\cos x\\sin y)$",
         "r": "Expand each factor.",
         "m": "M1",
         "rules": [
          [
           "Sine of a sum or difference",
           "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$",
           "plus and minus"
          ]
         ],
         "y": "The height of the point after turning $A$ and then $B$ is built from the two smaller turns, one triangle stacked on the other."
        },
        {
         "w": "$= \\sin^2 x\\cos^2 y - \\cos^2 x\\sin^2 y$",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "the two terms"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$= \\sin^2 x(1 - \\sin^2 y) - (1 - \\sin^2 x)\\sin^2 y$",
         "r": "Change both cosines.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "twice"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$= \\sin^2 x - \\sin^2 y$",
         "r": "The mixed terms cancel.",
         "m": "A1"
        },
        {
         "k": "With $x = y$ both sides are zero."
        }
       ],
       "ans": "Proven"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Inverse trigonometric functions",
   "skills": "6.11",
   "topic": "Functions",
   "uses": [
    3
   ],
   "goal": "Find exact values of arcsine, arccosine and arctangent, and use their domains and ranges.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\arcsin\\dfrac12$?",
     "opts": [
      {
       "t": "$30$",
       "fb": "The answer is an angle in radians here.",
       "ok": false,
       "y": "Gave degrees without saying."
      },
      {
       "t": "$\\dfrac{\\pi}{3}$",
       "fb": "Its sine is $\\dfrac{\\sqrt3}{2}$.",
       "ok": false,
       "y": "Used the wrong angle."
      },
      {
       "t": "$\\dfrac{5\\pi}{6}$",
       "fb": "It is outside the range.",
       "ok": false,
       "y": "Ignored the range."
      },
      {
       "t": "$\\dfrac{\\pi}{6}$",
       "fb": "The angle in $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$ with sine one half.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The inverse sine gives one angle in a fixed range."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne height ½ | dash 0.866,0.5 0.866,0]]",
       "c": "Which angle in the right half gives this height?"
      },
      {
       "w": "$\\sin\\dfrac{\\pi}{6} = \\dfrac12$",
       "r": "Choose the angle in the range.",
       "rules": [
        [
         "Ranges of inverse trigonometry",
         "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
         "arcsine"
        ]
       ],
       "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
      },
      {
       "k": "The sine of $\\dfrac{\\pi}{6}$ is one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p11-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the range of $y = \\arccos x$?",
     "opts": [
      {
       "t": "$[-1, 1]$",
       "fb": "That is the domain.",
       "ok": false,
       "y": "Gave the domain."
      },
      {
       "t": "$\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$",
       "fb": "That is the range of arcsine.",
       "ok": false,
       "y": "Mixed up with arcsine."
      },
      {
       "t": "$[0, 2\\pi]$",
       "fb": "Cosine repeats values on this interval.",
       "ok": false,
       "y": "Took a full turn."
      },
      {
       "t": "$[0, \\pi]$",
       "fb": "Cosine is one to one on this interval.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An inverse needs a part of cosine that never repeats."
      },
      {
       "w": "$y \\in [0, \\pi]$",
       "r": "Cosine decreases from $1$ to $-1$.",
       "rules": [
        [
         "Ranges of inverse trigonometry",
         "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
         "arccosine"
        ]
       ],
       "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
      },
      {
       "f": "[[plot -1.6 1.6 -0.6 3.9 | fn acos(x) ; -1 1 | ha 3.1416 | dots -1,3.1416 1,0 | tag 0.9,3.1416 s y = π]]",
       "c": "The heights run from $0$ to $\\pi$."
      },
      {
       "k": "$\\arccos(-1) = \\pi$ and $\\arccos 1 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\arccos\\left(\\cos\\dfrac{5\\pi}{3}\\right)$?",
     "opts": [
      {
       "t": "$-\\dfrac{\\pi}{3}$",
       "fb": "The range does not include negatives.",
       "ok": false,
       "y": "Used a negative angle."
      },
      {
       "t": "$\\dfrac{5\\pi}{3}$",
       "fb": "This is outside the range.",
       "ok": false,
       "y": "Cancelled the two functions."
      },
      {
       "t": "$\\dfrac{\\pi}{3}$",
       "fb": "The result must lie in $[0, \\pi]$, and cosine there is the same.",
       "ok": true
      },
      {
       "t": "$\\dfrac{2\\pi}{3}$",
       "fb": "Its cosine is $-\\dfrac12$.",
       "ok": false,
       "y": "Used the wrong reference."
      }
     ],
     "sol": [
      {
       "p": "First find the cosine, then ask which angle in the range gives it."
      },
      {
       "w": "$\\cos\\dfrac{5\\pi}{3} = \\dfrac12$",
       "r": "Evaluate inside.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "quadrant IV"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se 5π/3 | dash 0.5,-0.866 0.5,0 | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne ? | dash 0.5,0.866 0.5,0]]",
       "c": "Both angles have the same cosine. Arccos gives the one in the top half."
      },
      {
       "w": "$\\arccos\\dfrac12 = \\dfrac{\\pi}{3}$",
       "r": "Choose the angle in the range.",
       "rules": [
        [
         "Ranges of inverse trigonometry",
         "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
         "$[0, \\pi]$"
        ]
       ],
       "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
      },
      {
       "k": "The two cosines, of $\\dfrac{\\pi}{3}$ and $\\dfrac{5\\pi}{3}$, agree."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For which $x$ is $\\arcsin x$ defined?",
     "opts": [
      {
       "t": "$-1 \\leq x \\leq 1$",
       "fb": "Sine only takes these values.",
       "ok": true
      },
      {
       "t": "All real $x$",
       "fb": "That is arctangent.",
       "ok": false,
       "y": "Mixed up with arctangent."
      },
      {
       "t": "$x \\geq 0$",
       "fb": "Negative values are allowed.",
       "ok": false,
       "y": "Excluded negatives."
      },
      {
       "t": "$0 \\leq x \\leq \\pi$",
       "fb": "That is a range of angles.",
       "ok": false,
       "y": "Gave angles."
      }
     ],
     "sol": [
      {
       "p": "The inputs of an inverse are the outputs of the original."
      },
      {
       "w": "$-1 \\leq \\sin\\theta \\leq 1$",
       "r": "Range of sine.",
       "rules": [
        [
         "Ranges of inverse trigonometry",
         "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
         "domain"
        ]
       ],
       "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
      },
      {
       "f": "[[plot -1.6 1.6 -2 2 | fn asin(x) ; -1 1 | dots -1,-1.5708 1,1.5708 | step 1 1]]",
       "c": "The graph of $y = \\arcsin x$ exists only from $-1$ to $1$."
      },
      {
       "k": "$\\arcsin(-1) = -\\dfrac{\\pi}{2}$ exists."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "Find the exact value of each.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$\\arcsin\\left(-\\dfrac{\\sqrt2}{2}\\right)$",
       "sol": [
        {
         "p": "Find the angle in the range of arcsine."
        },
        {
         "w": "$-\\dfrac{\\pi}{4}$",
         "r": "Negative input gives a negative angle.",
         "m": "A1",
         "rules": [
          [
           "Ranges of inverse trigonometry",
           "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
           "arcsine"
          ]
         ],
         "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
        },
        {
         "k": "The sine of $-\\tfrac{\\pi}{4}$ is $-\\tfrac{\\sqrt2}{2}$."
        }
       ],
       "ans": "$-\\dfrac{\\pi}{4}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\arccos\\left(-\\dfrac12\\right)$",
       "sol": [
        {
         "p": "Arccosine gives an obtuse angle for a negative input."
        },
        {
         "w": "$\\dfrac{2\\pi}{3}$",
         "r": "Cosine negative in quadrant II.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant II"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "$\\cos 120^\\circ$ is $-\\tfrac12$."
        }
       ],
       "ans": "$\\dfrac{2\\pi}{3}$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$\\arctan\\sqrt3$",
       "sol": [
        {
         "p": "Which acute angle has tangent root three?"
        },
        {
         "w": "$\\dfrac{\\pi}{3}$",
         "r": "Use the special triangle.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "sides $1, \\sqrt3, 2$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "k": "The sine over cosine at $60^\\circ$ is $\\sqrt3$."
        }
       ],
       "ans": "$\\dfrac{\\pi}{3}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "a6-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ratios of inverses",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\sin\\left(\\arccos\\dfrac35\\right)$.",
       "sol": [
        {
         "p": "Draw the triangle with the given ratio."
        },
        {
         "w": "[[geo auto 220 | poly 0,0 3,0 3,4 | rt 3,0 0,0 3,4 | side 3,0 0,0 3 | side 3,4 3,0 4 | side 0,0 3,4 5 | tag 0.6,0.2 ne θ]]",
         "r": "The angle with cosine 3 over 5.",
         "m": "M1"
        },
        {
         "w": "$\\sin\\theta = \\dfrac45$",
         "r": "Opposite over hypotenuse.",
         "m": "A1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $4$, hypotenuse $5$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "k": "The angle is acute, so the sine is positive."
        }
       ],
       "ans": "$\\dfrac45$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\tan\\left(\\arcsin\\left(-\\dfrac{5}{13}\\right)\\right)$.",
       "sol": [
        {
         "p": "Use the sign of the angle and a right triangle."
        },
        {
         "w": "The angle is in quadrant IV, with adjacent $12$",
         "r": "The third side by Pythagoras.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "sides $5$, $13$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$-\\dfrac{5}{12}$",
         "r": "Tangent is negative there.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant IV"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "The sine is negative and the cosine positive."
        }
       ],
       "ans": "$-\\dfrac{5}{12}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $\\arcsin\\left(\\sin\\dfrac{3\\pi}{4}\\right)$.",
       "sol": [
        {
         "p": "Evaluate the sine first."
        },
        {
         "w": "$\\sin\\dfrac{3\\pi}{4} = \\dfrac{\\sqrt2}{2}$",
         "r": "Inner value.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$\\pi/4$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$\\dfrac{\\pi}{4}$",
         "r": "The angle in the range with that sine.",
         "m": "A1",
         "rules": [
          [
           "Ranges of inverse trigonometry",
           "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
           "range of arcsine"
          ]
         ],
         "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
        },
        {
         "k": "$\\tfrac{3\\pi}{4}$ is outside the range, so the answer differs."
        }
       ],
       "ans": "$\\dfrac{\\pi}{4}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An arccosine graph",
     "stem": "Let $f(x) = \\arccos(x - 1)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the domain and range of $f$.",
       "sol": [
        {
         "p": "The input of arccosine lies between $-1$ and $1$."
        },
        {
         "w": "$-1 \\leq x - 1 \\leq 1$, so $0 \\leq x \\leq 2$",
         "r": "Solve the inequality.",
         "m": "A1",
         "rules": [
          [
           "Ranges of inverse trigonometry",
           "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
           "domain"
          ]
         ],
         "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
        },
        {
         "w": "Range $[0, \\pi]$",
         "r": "The shift does not change outputs.",
         "m": "A1"
        },
        {
         "k": "The ends give $f(0) = \\pi$ and $f(2) = 0$."
        }
       ],
       "ans": "$0 \\leq x \\leq 2$; $[0, \\pi]$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $f(x) = \\dfrac{\\pi}{3}$.",
       "sol": [
        {
         "p": "Take the cosine of both sides."
        },
        {
         "w": "$x - 1 = \\cos\\dfrac{\\pi}{3} = \\dfrac12$",
         "r": "Undo the arccosine.",
         "m": "M1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "cosine of $60^\\circ$"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "$x = \\dfrac32$",
         "r": "Add $1$.",
         "m": "A1"
        },
        {
         "k": "$\\arccos\\tfrac12$ is $\\tfrac{\\pi}{3}$."
        }
       ],
       "ans": "$x = \\dfrac32$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch $y = f(x)$.",
       "sol": [
        {
         "p": "Start at the two ends and the middle point."
        },
        {
         "w": "Plot $(0, \\pi)$, $\\left(1, \\dfrac{\\pi}{2}\\right)$, $(2, 0)$",
         "r": "Key points.",
         "m": "M1"
        },
        {
         "w": "[[plot -0.5 2.8 -0.5 3.8 | fn acos(x-1) ; 0 2 | dots 0,3.1416 1,1.5708 2,0 | step 1 1]]",
         "r": "Draw a decreasing curve.",
         "m": "A1",
         "rules": [
          [
           "Ranges of inverse trigonometry",
           "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
           "arccosine"
          ]
         ],
         "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
        },
        {
         "k": "The curve falls all the way from left to right."
        }
       ],
       "ans": "A decreasing curve from $(0, \\pi)$ to $(2, 0)$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Solving trigonometric equations",
   "skills": "6.12",
   "topic": "Trigonometry",
   "uses": [
    3,
    11
   ],
   "goal": "Find all solutions of a trigonometric equation on an interval.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a6-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Solve $\\sin x = \\dfrac12$ for $0 \\leq x < 2\\pi$.",
     "opts": [
      {
       "t": "$x = \\dfrac{\\pi}{3}, \\dfrac{2\\pi}{3}$",
       "fb": "Those give $\\dfrac{\\sqrt3}{2}$.",
       "ok": false,
       "y": "Used the wrong reference."
      },
      {
       "t": "$x = \\dfrac{\\pi}{6}, \\dfrac{7\\pi}{6}$",
       "fb": "Sine is negative in quadrant III.",
       "ok": false,
       "y": "Added $\\pi$."
      },
      {
       "t": "$x = \\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}$",
       "fb": "Sine is positive in quadrants I and II.",
       "ok": true
      },
      {
       "t": "$x = \\dfrac{\\pi}{6}$ only",
       "fb": "There is a second angle in quadrant II.",
       "ok": false,
       "y": "Found one solution."
      }
     ],
     "sol": [
      {
       "p": "Find the reference angle, then the quadrants with a positive sine."
      },
      {
       "w": "Reference angle $\\dfrac{\\pi}{6}$",
       "r": "The acute angle with sine one half.",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "$0 \\leq x < 2\\pi$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$\\dfrac{\\pi}{6}$ and $\\pi - \\dfrac{\\pi}{6}$",
       "r": "Quadrants I and II.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "sine positive"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 6.2832 | ha 0.5 | dots 0.5236,0.5 2.618,0.5 | pix 2 | step 1 1]]",
       "c": ""
      },
      {
       "k": "The line $y = 0.5$ meets the wave twice in one turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p12-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $2\\sin^2 x - \\sin x = 0$?",
     "opts": [
      {
       "t": "Divide both sides by $\\sin x$",
       "fb": "That loses the solutions where $\\sin x = 0$.",
       "ok": false,
       "y": "Divided by a factor that can be zero."
      },
      {
       "t": "Use $\\sin 2x$",
       "fb": "The equation has $\\sin^2 x$, not $\\sin 2x$.",
       "ok": false,
       "y": "Confused a square with a double angle."
      },
      {
       "t": "Take the square root",
       "fb": "The equation has two different powers.",
       "ok": false,
       "y": "Treated it like a single square."
      },
      {
       "t": "Factor out $\\sin x$",
       "fb": "Then use the zero product property.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A common factor splits the equation into two simpler ones."
      },
      {
       "w": "$\\sin x(2\\sin x - 1) = 0$",
       "r": "Take out the common factor.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "two factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Expanding gives $2\\sin^2 x - \\sin x$ again."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How many solutions does $\\sin 2x = \\dfrac12$ have for $0 \\leq x < 2\\pi$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$1$",
       "fb": "There are two per turn.",
       "ok": false,
       "y": "Took one reference angle."
      },
      {
       "t": "$8$",
       "fb": "Each turn gives two, and there are two turns.",
       "ok": false,
       "y": "Doubled twice."
      },
      {
       "t": "$4$",
       "fb": "$2x$ runs through two full turns.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "That is for $\\sin x = \\dfrac12$.",
       "ok": false,
       "y": "Ignored the double angle."
      }
     ],
     "sol": [
      {
       "p": "Count the turns made by the angle inside."
      },
      {
       "f": "[[plot 0 6.6 -1.4 1.4 | pix 2 | fn sin(2x) ; 0 6.28 | dash 0,0.5 | dots 0.2618,0.5 1.309,0.5 3.403,0.5 4.451,0.5]]",
       "c": "The graph makes two full waves, and the line $y = \\frac12$ cuts each wave twice."
      },
      {
       "w": "$0 \\leq 2x < 4\\pi$, two solutions per turn",
       "r": "Double the interval.",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "inside angle $2x$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "Sine takes the value one half four times over two turns."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solve $\\cos x = 0$ for $0 \\leq x < 2\\pi$.",
     "opts": [
      {
       "t": "$x = \\dfrac{\\pi}{2}, \\pi$",
       "fb": "At $\\pi$ cosine is $-1$.",
       "ok": false,
       "y": "Guessed a second point."
      },
      {
       "t": "$x = 0, \\pi$",
       "fb": "Sine is zero there.",
       "ok": false,
       "y": "Swapped sine and cosine."
      },
      {
       "t": "$x = \\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$",
       "fb": "The points at the top and bottom of the circle.",
       "ok": true
      },
      {
       "t": "$x = \\dfrac{\\pi}{2}$ only",
       "fb": "There is a second point.",
       "ok": false,
       "y": "Stopped early."
      }
     ],
     "sol": [
      {
       "p": "Cosine is the horizontal coordinate, so it is zero at the top and bottom."
      },
      {
       "w": "$x = \\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$",
       "r": "Read the circle.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "points $(0, \\pm1)$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "f": "[[plot -0.5 6.8 -1.6 1.6 | fn cos(x) ; 0 6.2832 | dots 1.5708,0 4.7124,0 | pix 2 | step 1 1]]",
       "c": "The wave crosses the axis twice in one turn."
      },
      {
       "k": "Both points are directly above or below the centre."
      }
     ],
     "marks": 1
    },
    {
     "id": "a6-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One ratio",
     "stem": "Solve for $0 \\leq x < 2\\pi$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$2\\cos x + \\sqrt3 = 0$",
       "sol": [
        {
         "p": "Isolate the cosine, then use the reference angle."
        },
        {
         "w": "$\\cos x = -\\dfrac{\\sqrt3}{2}$",
         "r": "Make the cosine the subject.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw  | dash -0.866,0.5 -0.866,0 | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw  | dash -0.866,-0.5 -0.866,0]]",
         "c": "Cosine is the $x$-value. It is negative on the left side of the circle."
        },
        {
         "w": "Reference angle $\\dfrac{\\pi}{6}$, quadrants II and III",
         "r": "Cosine negative.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "cosine negative"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "w": "$x = \\dfrac{5\\pi}{6}, \\dfrac{7\\pi}{6}$",
         "r": "Apply the reference angle.",
         "m": "A1"
        },
        {
         "k": "The two answers share the cosine $-\\tfrac{\\sqrt3}{2}$."
        }
       ],
       "ans": "$\\dfrac{5\\pi}{6}, \\dfrac{7\\pi}{6}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\tan x = -1$",
       "sol": [
        {
         "p": "Tangent is negative in two quadrants."
        },
        {
         "w": "Reference angle $\\dfrac{\\pi}{4}$",
         "r": "Ignore the sign.",
         "m": "M1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "tangent negative in II, IV"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 3π/4 | dash -0.707,0.707 -0.707,0 | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se 7π/4 | dash 0.707,-0.707 0.707,0]]",
         "c": "The slope of the radius is $-1$ in quadrants II and IV."
        },
        {
         "w": "$x = \\dfrac{3\\pi}{4}$ and $\\dfrac{7\\pi}{4}$",
         "r": "The two quadrants.",
         "m": "A1A1"
        },
        {
         "k": "The two solutions differ by one period of tangent."
        }
       ],
       "ans": "$\\dfrac{3\\pi}{4}, \\dfrac{7\\pi}{4}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a6-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A quadratic in sine",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $2\\sin^2 x + \\sin x - 1 = 0$ for $0 \\leq x < 2\\pi$.",
       "sol": [
        {
         "p": "This is a quadratic in the sine, so factor it."
        },
        {
         "w": "$2(\\sin x)^2 + (\\sin x) - 1 = 0$",
         "r": "Treat $\\sin x$ as the unknown.",
         "m": "M1"
        },
        {
         "w": "$(2\\sin x - 1)(\\sin x + 1) = 0$",
         "r": "Factor the quadratic.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "two factors"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$\\sin x = \\dfrac12$ or $\\sin x = -1$",
         "r": "Set each factor to zero.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}, \\dfrac{3\\pi}{2}$",
         "r": "Solve each on the interval.",
         "m": "A1A1",
         "rules": [
          [
           "All solutions on an interval",
           "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
           "$0 \\leq x < 2\\pi$"
          ]
         ],
         "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
        },
        {
         "f": "[[plot -0.5 6.8 -1.6 1.5 | fn sin(x) ; 0 6.2832 | ha 0.5 | ha -1 | dots 0.5236,0.5 2.618,0.5 4.7124,-1 | pix 2 | step 1 1]]",
         "c": ""
        },
        {
         "k": "The last root works, since $2 - 1 - 1 = 0$."
        }
       ],
       "ans": "$\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}, \\dfrac{3\\pi}{2}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a6-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Use a double angle",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 6,
       "text": "Solve $\\sin 2x = \\sqrt3\\cos x$ for $0 \\leq x < 2\\pi$.",
       "sol": [
        {
         "p": "Rewrite the double angle, then factor without dividing."
        },
        {
         "w": "$2\\sin x\\cos x = \\sqrt3\\cos x$",
         "r": "Expand the left side.",
         "m": "M1",
         "rules": [
          [
           "Double angle for sine",
           "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$",
           "$\\sin 2x$"
          ]
         ],
         "y": "Put $A = B = \\theta$ in the formula for $\\sin(A + B)$."
        },
        {
         "w": "$\\cos x(2\\sin x - \\sqrt3) = 0$",
         "r": "Move everything to one side and factor.",
         "m": "M1A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "two factors"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$\\cos x = 0$ gives $x = \\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$",
         "r": "First factor.",
         "m": "A1"
        },
        {
         "w": "$\\sin x = \\dfrac{\\sqrt3}{2}$ gives $x = \\dfrac{\\pi}{3}, \\dfrac{2\\pi}{3}$",
         "r": "Second factor.",
         "m": "A1A1",
         "rules": [
          [
           "All solutions on an interval",
           "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
           "$0 \\leq x < 2\\pi$"
          ]
         ],
         "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
        },
        {
         "f": "[[plot -0.5 6.8 -2.2 2.2 | fn sin(2*x) ; 0 6.2832 | fd 1.7321*cos(x) ; 0 6.2832 | dots 1.0472,0.866 1.5708,0 2.0944,-0.866 4.7124,0 | pix 2 | step 1 1]]",
         "c": "The graphs of the two sides meet four times."
        },
        {
         "k": "The root $\\tfrac{\\pi}{3}$ gives $\\tfrac{\\sqrt3}{2}$ on each side."
        }
       ],
       "ans": "$\\dfrac{\\pi}{3}, \\dfrac{\\pi}{2}, \\dfrac{2\\pi}{3}, \\dfrac{3\\pi}{2}$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": true
  }
 ],
 "set": [
  {
   "id": "a6-a-s-m1",
   "type": "mcq",
   "kind": "First step",
   "stem": "A ramp rises $1.2$ m and makes an angle of $5^\\circ$ with the ground. Which gives the length $L$ of the ramp?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$L = 1.2\\sin 5^\\circ$",
     "fb": "The ramp must be longer than the rise.",
     "ok": false,
     "y": "Multiplied when division is needed."
    },
    {
     "t": "$L = \\dfrac{1.2}{\\cos 5^\\circ}$",
     "fb": "Cosine links the ground distance.",
     "ok": false,
     "y": "Used cosine for the height."
    },
    {
     "t": "$L = \\dfrac{1.2}{\\tan 5^\\circ}$",
     "fb": "That gives the ground distance.",
     "ok": false,
     "y": "Found the other leg."
    },
    {
     "t": "$L = \\dfrac{1.2}{\\sin 5^\\circ}$",
     "fb": "The height is opposite the angle and the ramp is the hypotenuse.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The unknown is the slanted side and the known side is opposite the angle."
    },
    {
     "f": "[[geo auto | poly 0,0 13.7,0 13.7,1.2 | rt 13.7,0 0,0 13.7,1.2 | side 13.7,1.2 13.7,0 1.2 m | side 0,0 13.7,1.2 L | arc 0,0 13.7,0 13.7,1.2 | tag 2,0.4 ne 5°]]",
     "c": ""
    },
    {
     "w": "$\\sin 5^\\circ = \\dfrac{1.2}{L}$",
     "r": "Opposite over hypotenuse.",
     "rules": [
      [
       "Sine ratio",
       "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "opposite $1.2$"
      ]
     ],
     "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
    },
    {
     "k": "The length is about $13.8$ m, much longer than the rise."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A ship returns along a path it sailed on a bearing of $285^\\circ$. What bearing is this?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$105^\\circ$",
     "fb": "Subtract $180^\\circ$ since $285$ is more than $180$.",
     "ok": true
    },
    {
     "t": "$075^\\circ$",
     "fb": "That reflects across north.",
     "ok": false,
     "y": "Used $360 - 285$."
    },
    {
     "t": "$465^\\circ$",
     "fb": "A bearing stays below $360^\\circ$.",
     "ok": false,
     "y": "Added without taking away a full turn."
    },
    {
     "t": "$285^\\circ$",
     "fb": "The return is the opposite way.",
     "ok": false,
     "y": "Kept the same bearing."
    }
   ],
   "sol": [
    {
     "p": "Go half a turn from the given bearing."
    },
    {
     "f": "[[geo auto 260 200 | north 0,0 1.6 | north -2.898,0.776 1.6 | arr 0,0 -2.898,0.776 | bear 0,0 285 | tag 0.5,0.4 e 285° | bear -2.898,0.776 105 ?]]",
     "c": "The two north lines are parallel. Turning to face back is a half turn."
    },
    {
     "w": "$285 - 180 = 105$",
     "r": "Stay within one turn.",
     "rules": [
      [
       "Back bearing",
       "back bearing $=$ bearing $\\pm 180^\\circ$",
       "over $180^\\circ$"
      ]
     ],
     "y": "Turning round is half a turn, and north points the same way at both ends."
    },
    {
     "k": "Adding $180$ to $105$ gives $285$ again."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-m3",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is $\\cos 300^\\circ$?",
   "opts": [
    {
     "t": "$-\\dfrac{\\sqrt3}{2}$",
     "fb": "That is $\\sin 300^\\circ$.",
     "ok": false,
     "y": "Gave the sine."
    },
    {
     "t": "$\\dfrac12$",
     "fb": "Reference angle $60^\\circ$ and cosine is positive in quadrant IV.",
     "ok": true
    },
    {
     "t": "$-\\dfrac12$",
     "fb": "Cosine is positive in quadrant IV.",
     "ok": false,
     "y": "Attached the wrong sign."
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "The reference angle is $60^\\circ$, not $30^\\circ$.",
     "ok": false,
     "y": "Used the wrong reference."
    }
   ],
   "sol": [
    {
     "p": "Find the reference angle and the quadrant."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se 300° | dash 0.5,-0.866 0.5,0 | ang 0,0 0.5,-0.866 1,0 60°]]",
     "c": "The $x$-coordinate is positive."
    },
    {
     "w": "$360 - 300 = 60^\\circ$",
     "r": "Measured to the positive $x$-axis.",
     "rules": [
      [
       "Reference angle",
       "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
       "quadrant IV"
      ]
     ],
     "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
    },
    {
     "w": "$\\cos 60^\\circ = \\dfrac12$",
     "r": "Cosine stays positive.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "cosine in IV"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "k": "The point is to the right of the origin."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is $\\dfrac{2\\pi}{9}$ radians in degrees?",
   "opts": [
    {
     "t": "$20^\\circ$",
     "fb": "The factor is $2$.",
     "ok": false,
     "y": "Forgot the $2$."
    },
    {
     "t": "$810^\\circ$",
     "fb": "The fraction is upside down.",
     "ok": false,
     "y": "Inverted the ratio."
    },
    {
     "t": "$40^\\circ$",
     "fb": "Use $\\pi = 180^\\circ$.",
     "ok": true
    },
    {
     "t": "$80^\\circ$",
     "fb": "Multiply $180$ by $\\tfrac29$, not $\\tfrac49$.",
     "ok": false,
     "y": "Doubled again."
    }
   ],
   "sol": [
    {
     "p": "Replace $\\pi$ by $180$."
    },
    {
     "w": "$\\dfrac{2 \\times 180}{9} = 40$",
     "r": "Compute.",
     "rules": [
      [
       "Degrees and radians",
       "$\\pi \\text{ rad} = 180^\\circ$",
       "$\\pi = 180$"
      ]
     ],
     "y": "Half a turn on the unit circle has arc length $\\pi$."
    },
    {
     "k": "Nine of these angles make $360^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "An arc of length $15$ cm lies on a circle of radius $5$ cm. What is its angle in radians?",
   "opts": [
    {
     "t": "$\\dfrac13$",
     "fb": "The fraction is upside down.",
     "ok": false,
     "y": "Divided radius by arc."
    },
    {
     "t": "$75$",
     "fb": "Do not multiply.",
     "ok": false,
     "y": "Multiplied the lengths."
    },
    {
     "t": "$3\\pi$",
     "fb": "No $\\pi$ is needed here.",
     "ok": false,
     "y": "Added a factor of $\\pi$."
    },
    {
     "t": "$3$",
     "fb": "Angle is arc divided by radius.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Rearrange the arc expression."
    },
    {
     "f": "[[geo auto 240 140 | poly 0,0 5,0 4.983,0.416 4.931,0.829 4.845,1.237 4.725,1.636 4.572,2.024 4.388,2.397 4.173,2.754 3.929,3.092 3.658,3.408 3.362,3.701 3.042,3.968 2.702,4.207 2.342,4.418 1.966,4.597 1.577,4.745 1.176,4.86 0.768,4.941 0.354,4.987 -0.063,5 -0.479,4.977 -0.891,4.92 -1.298,4.829 -1.695,4.704 -2.081,4.546 -2.452,4.358 -2.806,4.138 -3.141,3.89 -3.454,3.615 -3.743,3.315 -4.006,2.992 -4.241,2.649 -4.447,2.286 -4.622,1.908 -4.764,1.517 -4.874,1.115 -4.95,0.706 | side 5,0 0,0 5 cm | tag 0.354,4.987 ne 15 cm | ang 0,0 5,0 -4.95,0.706 θ]]",
     "c": "The arc is three times as long as the radius."
    },
    {
     "w": "$\\theta = \\dfrac{15}{5} = 3$",
     "r": "Divide the arc by the radius.",
     "rules": [
      [
       "Arc length",
       "$s = r\\theta$, with $\\theta$ in radians",
       "$l = 15$, $r = 5$"
      ]
     ],
     "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
    },
    {
     "k": "The arc $5 \\times 3$ returns $15$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Where are the vertical asymptotes of $y = \\cot x$?",
   "opts": [
    {
     "t": "Only $x = 0$",
     "fb": "The sine is zero every $\\pi$.",
     "ok": false,
     "y": "Stopped at one point."
    },
    {
     "t": "$x = 0, \\pi, 2\\pi, \\ldots$",
     "fb": "Cotangent has sine in the denominator.",
     "ok": true
    },
    {
     "t": "Nowhere",
     "fb": "A zero denominator gives an asymptote.",
     "ok": false,
     "y": "Ignored the denominator."
    },
    {
     "t": "$x = \\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$",
     "fb": "Those are for tangent.",
     "ok": false,
     "y": "Used the tangent asymptotes."
    }
   ],
   "sol": [
    {
     "p": "Write cotangent as a fraction and find where the bottom is zero."
    },
    {
     "w": "$\\cot x = \\dfrac{\\cos x}{\\sin x}$, $\\sin x = 0$ at multiples of $\\pi$",
     "r": "Find the zeros.",
     "rules": [
      [
       "Reciprocal trigonometric functions",
       "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
       "$\\cot x$"
      ]
     ],
     "y": "They are names for the other three ratios of the sides, each one turned upside down."
    },
    {
     "f": "[[plot -0.5 6.8 -5 5 | fd sin(x) ; 0 6.2832 | fn 1/tan(x) ; 0.2 2.94 | fn 1/tan(x) ; 3.342 6.083 | vd 3.1416 | vd 6.2832 | vd 0.001 | pix 2 | step 1 1]]",
     "c": "The dashed wave is $\\sin x$. Where it is zero, $\\cot x$ has an asymptote."
    },
    {
     "k": "At $x = \\pi$ the sine vanishes."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the maximum value of $y = 4\\sin x - 2$?",
   "opts": [
    {
     "t": "$6$",
     "fb": "Subtract the $2$.",
     "ok": false,
     "y": "Added the shift."
    },
    {
     "t": "$2$",
     "fb": "The amplitude is $4$ above the midline $-2$.",
     "ok": true
    },
    {
     "t": "$-6$",
     "fb": "That is the minimum.",
     "ok": false,
     "y": "Gave the lowest value."
    },
    {
     "t": "$4$",
     "fb": "The midline shifts the graph down.",
     "ok": false,
     "y": "Forgot the shift."
    }
   ],
   "sol": [
    {
     "p": "Start at the midline and add the amplitude."
    },
    {
     "w": "$-2 + 4 = 2$",
     "r": "Sine reaches $1$.",
     "rules": [
      [
       "Amplitude and midline",
       "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
       "$a = 4$, $d = -2$"
      ]
     ],
     "y": "The wave swings equally far above and below its middle."
    },
    {
     "f": "[[plot -0.5 6.8 -7 3.5 | fn 4*sin(x)-2 ; 0 6.2832 | ha -2 | pt 1.5708,2 n maximum | pix 2 | step 1 1]]",
     "c": "The top is $4$ above the midline."
    },
    {
     "k": "A quarter turn in, the curve reaches height $2$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the period of $y = \\cos\\dfrac{2\\pi x}{5}$?",
   "opts": [
    {
     "t": "$2\\pi$",
     "fb": "The coefficient changes the period.",
     "ok": false,
     "y": "Ignored the coefficient."
    },
    {
     "t": "$5$",
     "fb": "Divide $2\\pi$ by the coefficient.",
     "ok": true
    },
    {
     "t": "$\\dfrac{2\\pi}{5}$",
     "fb": "That is the coefficient itself.",
     "ok": false,
     "y": "Read the coefficient as the period."
    },
    {
     "t": "$\\dfrac52$",
     "fb": "Divide the whole of $2\\pi$.",
     "ok": false,
     "y": "Halved the period."
    }
   ],
   "sol": [
    {
     "p": "Set the inside equal to one full turn."
    },
    {
     "w": "$\\dfrac{2\\pi x}{5} = 2\\pi$, so $x = 5$",
     "r": "Solve for one cycle.",
     "rules": [
      [
       "Period of sine and cosine",
       "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
       "coefficient $2\\pi/5$"
      ]
     ],
     "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
    },
    {
     "f": "[[plot -0.6 11 -1.6 1.6 | fn cos(6.28319*x/5) ; 0 11 | dots 0,1 5,1 10,1]]",
     "c": "The tops are $5$ apart."
    },
    {
     "k": "The inside goes from $0$ to $2\\pi$ as $x$ goes from $0$ to $5$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The height of a buoy is $5 + 2\\sin\\dfrac{\\pi t}{6}$ metres. When is it first at its maximum?",
   "opts": [
    {
     "t": "$t = 0$",
     "fb": "At $t = 0$ the height is the midline.",
     "ok": false,
     "y": "Took the start."
    },
    {
     "t": "$t = 6$",
     "fb": "There the sine is zero.",
     "ok": false,
     "y": "Used half a period."
    },
    {
     "t": "$t = 12$",
     "fb": "That is a full cycle.",
     "ok": false,
     "y": "Used the period."
    },
    {
     "t": "$t = 3$",
     "fb": "The sine first equals $1$ when the inside is $\\tfrac{\\pi}{2}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A sine peaks when its inside is a quarter turn."
    },
    {
     "w": "$\\dfrac{\\pi t}{6} = \\dfrac{\\pi}{2}$, so $t = 3$",
     "r": "The sine must equal $1$.",
     "rules": [
      [
       "Highest and lowest values",
       "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
       "sine equals $1$"
      ]
     ],
     "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
    },
    {
     "f": "[[plot -0.8 13 -1 8.5 | fn 5+2*sin(3.1416*x/6) ; 0 13 | ha 5 | pt 3,7 n first maximum | step 3 1 | xl t | yl height (m)]]",
     "c": ""
    },
    {
     "k": "At $t = 3$ the height is $7$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-m10",
   "type": "mcq",
   "kind": "Definition",
   "stem": "If $\\cos x = \\dfrac14$, what is $\\cos 2x$?",
   "opts": [
    {
     "t": "$-\\dfrac78$",
     "fb": "$2\\left(\\dfrac14\\right)^2 - 1$.",
     "ok": true
    },
    {
     "t": "$\\dfrac12$",
     "fb": "A double angle does not double the cosine.",
     "ok": false,
     "y": "Doubled the value."
    },
    {
     "t": "$\\dfrac78$",
     "fb": "The sign is reversed.",
     "ok": false,
     "y": "Used $1 - 2\\cos^2 x$."
    },
    {
     "t": "$\\dfrac1{16}$",
     "fb": "That is $\\cos^2 x$.",
     "ok": false,
     "y": "Stopped before doubling."
    }
   ],
   "sol": [
    {
     "p": "Use the form of the double angle that needs only cosine."
    },
    {
     "w": "$\\cos 2x = \\dfrac{2}{16} - 1 = -\\dfrac78$",
     "r": "Put in the known cosine.",
     "rules": [
      [
       "Double angle for cosine",
       "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
       "$2\\cos^2 x - 1$"
      ]
     ],
     "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
    },
    {
     "k": "The value lies between $-1$ and $1$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\arctan(-1)$?",
   "opts": [
    {
     "t": "$-\\dfrac{\\pi}{4}$",
     "fb": "The range of arctangent is between $-\\tfrac{\\pi}{2}$ and $\\tfrac{\\pi}{2}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\pi}{4}$",
     "fb": "The sign matters.",
     "ok": false,
     "y": "Dropped the negative."
    },
    {
     "t": "$\\dfrac{3\\pi}{4}$",
     "fb": "It is outside the range.",
     "ok": false,
     "y": "Used a quadrant II angle."
    },
    {
     "t": "$\\dfrac{7\\pi}{4}$",
     "fb": "It is outside the range.",
     "ok": false,
     "y": "Used a coterminal angle."
    }
   ],
   "sol": [
    {
     "p": "Choose the angle in the range with the given tangent."
    },
    {
     "w": "$\\tan\\left(-\\dfrac{\\pi}{4}\\right) = -1$",
     "r": "A negative angle.",
     "rules": [
      [
       "Ranges of inverse trigonometry",
       "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
       "arctangent"
      ]
     ],
     "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se −π/4 | dash 0.707,-0.707 0.707,0]]",
     "c": "Arctan gives angles in the right half. The coordinates here are opposite in sign and equal in size."
    },
    {
     "k": "Tangent is negative just below zero."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Solve $\\cos x = -\\dfrac12$ for $0 \\leq x < 2\\pi$.",
   "opts": [
    {
     "t": "$\\dfrac{2\\pi}{3}, \\dfrac{5\\pi}{3}$",
     "fb": "Cosine is positive at $\\tfrac{5\\pi}{3}$.",
     "ok": false,
     "y": "Mixed quadrants."
    },
    {
     "t": "$\\dfrac{2\\pi}{3}$ only",
     "fb": "There is a second angle.",
     "ok": false,
     "y": "Stopped at one."
    },
    {
     "t": "$\\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}$",
     "fb": "Cosine is negative in quadrants II and III.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\pi}{3}, \\dfrac{5\\pi}{3}$",
     "fb": "Those give $+\\tfrac12$.",
     "ok": false,
     "y": "Ignored the sign."
    }
   ],
   "sol": [
    {
     "p": "Reference angle first, then the quadrants where cosine is negative."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw ? | dash -0.5,0.866 -0.5,0 | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw ? | dash -0.5,-0.866 -0.5,0 | ang 0,0 -0.5,0.866 -1,0 π/3 | dash -0.5,-1.2 -0.5,1.2 | tag -0.5,1.2 n x = −½]]",
     "c": "Two points on the circle have the $x$-coordinate $-\\dfrac12$."
    },
    {
     "w": "Reference $\\dfrac{\\pi}{3}$; quadrants II and III",
     "r": "Find both.",
     "rules": [
      [
       "All solutions on an interval",
       "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
       "cosine negative"
      ]
     ],
     "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
    },
    {
     "w": "$\\pi - \\dfrac{\\pi}{3}$ and $\\pi + \\dfrac{\\pi}{3}$",
     "r": "Build the angles.",
     "rules": [
      [
       "Reference angle",
       "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
       "$\\pi/3$"
      ]
     ],
     "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
    },
    {
     "k": "Both lie to the left of the circle."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-m13",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "How many times does the graph of $y = \\cos x$ meet the $x$-axis for $0 \\leq x \\leq 2\\pi$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "One full wave crosses its midline only twice.",
     "ok": false,
     "y": "Counted the zeros in two full waves."
    },
    {
     "t": "$2$",
     "fb": "Once on the way down and once on the way up.",
     "ok": true
    },
    {
     "t": "$1$",
     "fb": "The wave comes back up after its lowest point.",
     "ok": false,
     "y": "Stopped at the lowest point of the wave."
    },
    {
     "t": "$3$",
     "fb": "That is the number for $y = \\sin x$, which starts and ends on the axis.",
     "ok": false,
     "y": "Counted the zeros of sine."
    }
   ],
   "sol": [
    {
     "p": "One period is a single wave, so follow it from its peak at $x = 0$."
    },
    {
     "w": "$\\cos x = 0$ at $x = \\dfrac{\\pi}{2}$ and $x = \\dfrac{3\\pi}{2}$",
     "r": "Find where the point on the circle is on the vertical axis.",
     "rules": [
      [
       "Unit circle",
       "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
       "the points $(0, 1)$ and $(0, -1)$"
      ]
     ],
     "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
    },
    {
     "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | dots 1.5708,0 4.7124,0 | pix 2 | step 1 1]]",
     "c": ""
    },
    {
     "k": "The wave goes from $1$ down to $-1$ and back to $1$, so it passes $0$ twice."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A ramp",
   "stem": "A ramp to a door rises $0.9$ m over a horizontal distance of $10$ m.\n\n[[geo auto | poly 0,0 10,0 10,0.9 | rt 10,0 0,0 10,0.9 | side 10,0 0,0 10 m | side 10,0.9 10,0 0.9 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle the ramp makes with the ground.",
     "sol": [
      {
       "p": "Both legs are known, so use an inverse ratio."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{0.9}{10}$",
       "r": "Opposite over adjacent.",
       "m": "M1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$\\theta = \\tan^{-1}0.09$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$\\theta = 5.14^\\circ$",
       "r": "Evaluate in degrees.",
       "m": "A1"
      },
      {
       "k": "The angle is small because the rise is small."
      }
     ],
     "ans": "$5.14^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the length of the ramp.",
     "sol": [
      {
       "p": "The ramp is the hypotenuse."
      },
      {
       "w": "Length $= \\sqrt{10^2 + 0.9^2}$",
       "r": "Use the two legs.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $10$, $0.9$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "Length $= 10.04$ m",
       "r": "Round to two decimal places.",
       "m": "A1"
      },
      {
       "k": "The ramp is only slightly longer than the ground."
      }
     ],
     "ans": "$10.0$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A rule says the angle may be at most $4.8^\\circ$. Find the least horizontal distance for the same rise.",
     "sol": [
      {
       "p": "Set the angle to the limit and find the ground length."
      },
      {
       "w": "Distance $= \\dfrac{0.9}{\\tan 4.8^\\circ}$",
       "r": "Rearrange the tangent ratio.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "adjacent $d$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "Distance $= 10.7$ m",
       "r": "Round to three figures.",
       "m": "A1"
      },
      {
       "k": "A longer ground distance gives a smaller angle."
      }
     ],
     "ans": "$10.7$ m"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A lighthouse",
   "stem": "Ship $A$ is $7$ km from a lighthouse $L$ on a bearing of $025^\\circ$ from $L$. Ship $B$ is $24$ km from $L$ on a bearing of $115^\\circ$.\n\n[[geo auto 260 220 | north 0,0 7 | seg 0,0 2.96,6.34 | seg 0,0 21.75,-10.14 | dash 2.96,6.34 21.75,-10.14 | tag 0,0 w L | tag 2.96,6.34 n A | tag 21.75,-10.14 e B | side 0,0 2.96,6.34 7 | side 21.75,-10.14 0,0 24]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that angle $ALB$ is $90^\\circ$, and find $AB$.",
     "sol": [
      {
       "p": "Compare the two bearings from the lighthouse."
      },
      {
       "w": "$115 - 25 = 90^\\circ$",
       "r": "Difference of bearings.",
       "m": "R1"
      },
      {
       "w": "$AB^2 = 7^2 + 24^2 = 625$",
       "r": "The angle at $L$ is right.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $7$, $24$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$AB = 25$ km",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "The triple $7, 24, 25$ confirms this."
      }
     ],
     "ans": "$25$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the bearing of $B$ from $A$.",
     "sol": [
      {
       "p": "Find the angle at $A$, then turn from the direction back to $L$."
      },
      {
       "w": "$\\tan A = \\dfrac{24}{7}$, so $A = 73.7^\\circ$",
       "r": "Angle in the right triangle.",
       "m": "M1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$\\tan^{-1}\\tfrac{24}{7}$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "Bearing of $L$ from $A$ is $205^\\circ$",
       "r": "The back bearing.",
       "m": "M1",
       "rules": [
        [
         "Back bearing",
         "back bearing $=$ bearing $\\pm 180^\\circ$",
         "$25 + 180$"
        ]
       ],
       "y": "Turning round is half a turn, and north points the same way at both ends."
      },
      {
       "w": "$205 - 73.7 = 131^\\circ$",
       "r": "Turn from $AL$ toward $B$.",
       "m": "A1"
      },
      {
       "k": "$B$ is south east of $A$, so a bearing between $090$ and $180$ fits."
      }
     ],
     "ans": "$131^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "One ratio and a quadrant",
   "stem": "$\\theta$ is in quadrant III and $\\cos\\theta = -\\dfrac23$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the exact values of $\\sin\\theta$ and $\\tan\\theta$.",
     "sol": [
      {
       "p": "Use the circle equation, then the signs."
      },
      {
       "f": "[[geo auto 240 200 | arr -3.019,0 3.019,0 | arr 0,-3.019 0,3.019 | tag 3.019,0 e x | tag 0,3.019 n y | poly 0,0 -2,0 -2,-2.236 | rt -2,0 0,0 -2,-2.236 | dot -2,-2.236 | name -1,0.241 −2 | tag -2,-1.118 w ? | name -0.617,-1.51 3]]",
       "c": "In quadrant III both coordinates are negative. The hypotenuse is always positive."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\dfrac49 = \\dfrac59$",
       "r": "Make $\\sin^2\\theta$ the subject.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\cos\\theta = -\\tfrac23$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac{\\sqrt5}{3}$",
       "r": "Sine is negative in III.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{\\sqrt5}{2}$",
       "r": "Divide sine by cosine.",
       "m": "A1",
       "rules": [
        [
         "Quotient identity",
         "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "two negatives"
        ]
       ],
       "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
      },
      {
       "k": "Tangent is positive in quadrant III."
      }
     ],
     "ans": "$-\\dfrac{\\sqrt5}{3}$, $\\dfrac{\\sqrt5}{2}$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Exact values",
   "stem": "Give exact values.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$\\sin\\dfrac{5\\pi}{6} + \\cos\\dfrac{4\\pi}{3}$",
     "sol": [
      {
       "p": "Find each value with a reference angle."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 5π/6 | dash -0.866,0.5 -0.866,0 | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw 4π/3 | dash -0.5,-0.866 -0.5,0]]",
       "c": "The height gives the sine. The $x$-coordinate gives the cosine."
      },
      {
       "w": "$\\sin\\dfrac{5\\pi}{6} = \\dfrac12$",
       "r": "Reference $\\tfrac{\\pi}{6}$, positive.",
       "m": "A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "quadrant II"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$\\cos\\dfrac{4\\pi}{3} = -\\dfrac12$",
       "r": "Reference $\\tfrac{\\pi}{3}$, negative.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "Sum $0$",
       "r": "Add them.",
       "m": "A1"
      },
      {
       "k": "The two terms cancel exactly."
      }
     ],
     "ans": "$0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\tan\\dfrac{11\\pi}{6}$",
     "sol": [
      {
       "p": "The angle is just short of a full turn."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,-0.5 | pt 0.866,-0.5 se 11π/6 | dash 0.866,-0.5 0.866,0 | ang 0,0 0.866,-0.5 1,0 π/6]]",
       "c": "The $x$-coordinate is positive and the $y$-coordinate is negative."
      },
      {
       "w": "Reference angle $\\dfrac{\\pi}{6}$, quadrant IV",
       "r": "Subtract from $2\\pi$.",
       "m": "M1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "$2\\pi - \\tfrac{11\\pi}{6}$"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$-\\dfrac{\\sqrt3}{3}$",
       "r": "Tangent is negative.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "A small negative angle gives a negative tangent."
      }
     ],
     "ans": "$-\\dfrac{\\sqrt3}{3}$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A wiper blade",
   "stem": "A wiper arm turns through $120^\\circ$ about a pivot. The blade covers distances from $20$ cm to $50$ cm from the pivot.\n\n[[geo auto 260 160 | circ 0,0 50 | circ 0,0 20 | seg 0,0 43.3,25 | seg 0,0 -43.3,25 | tag 0,29 n 120° | tag 0,0 s O | tag 43.3,25 e 50 | tag 17.3,10 se 20]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area swept by the blade.",
     "sol": [
      {
       "p": "Subtract the small sector from the large one."
      },
      {
       "w": "$120^\\circ = \\dfrac{2\\pi}{3}$",
       "r": "Convert the angle.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$120^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "Area $= \\dfrac12\\cdot\\dfrac{2\\pi}{3}(50^2 - 20^2)$",
       "r": "Large minus small sector.",
       "m": "M1",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "two sectors"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "w": "Area $= 2200$ cm$^2$",
       "r": "To 3 significant figures.",
       "m": "A1"
      },
      {
       "k": "The area is about $\\tfrac13$ of a ring of area $6600$ cm$^2$."
      }
     ],
     "ans": "$2200$ cm$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the perimeter of the swept region.",
     "sol": [
      {
       "p": "The boundary has two arcs and two straight pieces."
      },
      {
       "w": "Arcs $50\\cdot\\dfrac{2\\pi}{3} + 20\\cdot\\dfrac{2\\pi}{3}$",
       "r": "Add both arcs.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "radii $50$ and $20$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "Straight parts $30 + 30$",
       "r": "Each is $50 - 20$.",
       "m": "A1"
      },
      {
       "w": "Perimeter $= 207$ cm",
       "r": "Sum.",
       "m": "A1"
      },
      {
       "k": "The arcs contribute about $147$ cm."
      }
     ],
     "ans": "$207$ cm"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "The cosecant graph",
   "stem": "Consider $y = \\csc x$ for $0 < x < 2\\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the equations of the vertical asymptotes, including those at the ends.",
     "sol": [
      {
       "p": "Find the zeros of sine."
      },
      {
       "w": "$x = \\pi$",
       "r": "Where sine is zero inside the interval.",
       "m": "A1"
      },
      {
       "w": "$x = 0$ and $x = 2\\pi$",
       "r": "Where sine is zero at the ends.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\csc x = 1/\\sin x$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "k": "Each is where the wave crosses its midline."
      }
     ],
     "ans": "$x = 0, \\pi, 2\\pi$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph.",
     "sol": [
      {
       "p": "Reciprocate the sine wave."
      },
      {
       "w": "Turning points $\\left(\\dfrac{\\pi}{2}, 1\\right)$ and $\\left(\\dfrac{3\\pi}{2}, -1\\right)$",
       "r": "Where sine is $\\pm 1$.",
       "m": "M1",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "sine peaks"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "w": "[[plot -0.5 6.8 -5 5 | fn 1/sin(x) ; 0.2 2.94 | fn 1/sin(x) ; 3.34 6.08 | va 3.1416 | va 6.2832 | dots 1.5708,1 4.7124,-1 | pix 2 | step 1 1]]",
       "r": "Draw the two branches.",
       "m": "A1A1"
      },
      {
       "k": "The branches never enter the band between $-1$ and $1$."
      }
     ],
     "ans": "Two branches with turning points $(\\tfrac{\\pi}{2}, 1)$ and $(\\tfrac{3\\pi}{2}, -1)$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A wave from a graph",
   "stem": "The graph shows $y = a\\cos bx + d$.\n\n[[plot -0.5 6.8 -1 6 | fn -2cos(2x)+3 ; 0 6.2832 | dots 0,1 1.5708,5 3.1416,1 4.7124,5 6.2832,1 | pix 2 | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$, $b$ and $d$.",
     "sol": [
      {
       "p": "Read the extremes and the distance between minima."
      },
      {
       "w": "$d = 3$, $a = -2$",
       "r": "The graph starts at a minimum.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $5$, min $1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "$b = 2$",
       "r": "The period is $\\pi$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $\\pi$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "The curve starts at height $1$, because $-2 + 3 = 1$."
      }
     ],
     "ans": "$a = -2$, $b = 2$, $d = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the first positive $x$ at which $y = 3$.",
     "sol": [
      {
       "p": "The curve is on its midline when the cosine is zero."
      },
      {
       "f": "[[plot -0.5 6.8 -1 6 | fn -2cos(2x)+3 ; 0 6.2832 | ha 3 | pt 0.7854,3 nw first | pix 2 | step 1 1]]",
       "c": "The height $3$ is the midline."
      },
      {
       "w": "$\\cos 2x = 0$",
       "r": "Set $y = 3$.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{\\pi}{4}$",
       "r": "The first solution.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "first root"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "At $x = \\tfrac{\\pi}{4}$ the cosine term vanishes."
      }
     ],
     "ans": "$\\dfrac{\\pi}{4}$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A repeating function",
   "stem": "The function $f$ has period $4$, and $f(x) = x(4 - x)$ for $0 \\leq x < 4$.\n\n[[plot -1 13 -0.5 5 | fn x(4-x) ; 0 4 | fn (x-4)(8-x) ; 4 8 | fn (x-8)(12-x) ; 8 12 | step 2 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(11)$ and $f(-6)$.",
     "sol": [
      {
       "p": "Move by whole periods into the basic interval."
      },
      {
       "w": "$f(11) = f(3) = 3$",
       "r": "Subtract $8$.",
       "m": "A1"
      },
      {
       "w": "$f(-6) = f(2) = 4$",
       "r": "Add $8$.",
       "m": "A1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         "period $4$"
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "The graph repeats every $4$ units."
      }
     ],
     "ans": "$3$ and $4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many solutions does $f(x) = 3$ have for $0 \\leq x \\leq 12$?",
     "sol": [
      {
       "p": "Count the solutions in one period and multiply."
      },
      {
       "f": "[[plot -1 13 -0.5 5 | fn x(4-x) ; 0 4 | fn (x-4)(8-x) ; 4 8 | fn (x-8)(12-x) ; 8 12 | ha 3 | dots 1,3 3,3 5,3 7,3 9,3 11,3 | step 2 1]]",
       "c": "Count where the graph meets the dashed line."
      },
      {
       "w": "$x(4 - x) = 3$ gives $x = 1, 3$",
       "r": "Solve in one period.",
       "m": "M1A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$(x - 1)(x - 3) = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$6$ solutions",
       "r": "Three periods of length $4$.",
       "m": "A1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         "three copies"
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "The values are $1, 3, 5, 7, 9, 11$."
      }
     ],
     "ans": "$6$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A tide",
   "stem": "High water of $5.4$ m is at 03:00 and the next low water of $1.2$ m is at 09:15. The depth $t$ hours after midnight is modelled by $h(t) = a\\cos(b(t - 3)) + d$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $a$, $b$ and $d$.",
     "sol": [
      {
       "p": "Use the two heights, and half a period between high and low."
      },
      {
       "f": "[[plot 0 16 0 6.5 | fn 2.1cos(0.50265(x-3))+3.3 ; 0 15.5 | ha 3.3 | pt 3,5.4 n (3, 5.4) | pt 9.25,1.2 s (9.25, 1.2) | tag 14.5,3.3 s d | xl t (hours) | yl depth (m)]]",
       "c": "High water to low water is half a period. The dashed line is halfway between them."
      },
      {
       "w": "$a = 2.1$, $d = 3.3$",
       "r": "Half the difference and the average.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $5.4$, min $1.2$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "Period $2 \\times 6.25 = 12.5$ hours",
       "r": "High to low is half a cycle.",
       "m": "M1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "half period $6.25$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$b = \\dfrac{2\\pi}{12.5}$",
       "r": "One full cycle is $12.5$.",
       "m": "A1"
      },
      {
       "k": "At $t = 9.25$ the cosine is $-1$, giving $1.2$."
      }
     ],
     "ans": "$a = 2.1$, $b = \\dfrac{2\\pi}{12.5}$, $d = 3.3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the first time after 03:00 when the depth is $2.5$ m.",
     "sol": [
      {
       "p": "Solve the model for the cosine, then the time."
      },
      {
       "f": "[[plot 0 16 0 6.5 | fn 2.1cos(0.50265(x-3))+3.3 ; 0 15.5 | dash 0,2.5 | pt 6.90,2.5 ne | xl t (hours) | yl depth (m)]]",
       "c": "Look for the first crossing after high water."
      },
      {
       "w": "$\\cos(b(t - 3)) = \\dfrac{2.5 - 3.3}{2.1}$",
       "r": "Make the cosine the subject.",
       "m": "M1"
      },
      {
       "w": "$t = 6.90$",
       "r": "Use G-Solv or inverse cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$\\cos^{-1}(-0.381)$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "About 06:54",
       "r": "Change the decimal hours.",
       "m": "A1"
      },
      {
       "k": "The time is between the high and the low water."
      }
     ],
     "ans": "06:54"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Double an obtuse angle",
   "stem": "$A$ is obtuse with $\\sin A = \\dfrac{5}{13}$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $\\sin 2A$ and $\\cos 2A$.",
     "sol": [
      {
       "p": "Find the cosine first, with its sign."
      },
      {
       "f": "[[geo auto 240 200 | arr -16.2,0 16.2,0 | arr 0,-16.2 0,16.2 | tag 16.2,0 e x | tag 0,16.2 n y | poly 0,0 -12,0 -12,5 | rt -12,0 0,0 -12,5 | dot -12,5 | name -6,-2.592 −12 | tag -12,2.5 w 5 | name -4.941,4.257 13]]",
       "c": "An obtuse angle is in quadrant II, so the $x$-value is negative."
      },
      {
       "w": "$\\cos A = -\\dfrac{12}{13}$",
       "r": "Obtuse angles have a negative cosine.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\sin A = \\tfrac5{13}$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin 2A = 2\\cdot\\dfrac{5}{13}\\cdot\\left(-\\dfrac{12}{13}\\right) = -\\dfrac{120}{169}$",
       "r": "Use the double angle.",
       "m": "A1",
       "rules": [
        [
         "Double angle for sine",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$",
         "$2\\sin A\\cos A$"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\sin(A + B)$."
      },
      {
       "w": "$\\cos 2A = 1 - 2\\cdot\\dfrac{25}{169} = \\dfrac{119}{169}$",
       "r": "The sine form.",
       "m": "A1",
       "rules": [
        [
         "Double angle for cosine",
         "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         "$1 - 2\\sin^2 A$"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
      },
      {
       "k": "$120^2 + 119^2 = 169^2$."
      }
     ],
     "ans": "$-\\dfrac{120}{169}$, $\\dfrac{119}{169}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the quadrant of $2A$.",
     "sol": [
      {
       "p": "Use the signs."
      },
      {
       "w": "Quadrant IV",
       "r": "Sine negative and cosine positive.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "$\\sin < 0$, $\\cos > 0$"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "An angle near $315^\\circ$ fits since $A$ is near $157^\\circ$."
      }
     ],
     "ans": "IV"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Inverse functions inside",
   "stem": "",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\cos\\left(\\arctan\\dfrac{8}{15}\\right)$.",
     "sol": [
      {
       "p": "Draw a right triangle for the inner angle."
      },
      {
       "f": "[[geo auto 200 160 | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 15 | side 15,8 15,0 8 | side 0,0 15,8 ? | ang 0,0 15,0 15,8 θ]]",
       "c": "The arctan is an angle $\\theta$ with opposite $8$ and adjacent $15$."
      },
      {
       "w": "Opposite $8$, adjacent $15$, hypotenuse $17$",
       "r": "Use the ratio.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $8$, $15$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\dfrac{15}{17}$",
       "r": "Adjacent over hypotenuse.",
       "m": "A1",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "the triangle"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "k": "The angle is acute, so the value is positive."
      }
     ],
     "ans": "$\\dfrac{15}{17}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the exact value of $\\sin\\left(2\\arcsin\\dfrac13\\right)$.",
     "sol": [
      {
       "p": "Name the inner angle and use the double angle."
      },
      {
       "f": "[[geo auto 200 160 | poly 0,0 2.828,0 2.828,1 | rt 2.828,0 0,0 2.828,1 | side 2.828,0 0,0 √8 | side 2.828,1 2.828,0 1 | side 0,0 2.828,1 3 | ang 0,0 2.828,0 2.828,1 θ]]",
       "c": "The arcsin is an angle $\\theta$ with opposite $1$ and hypotenuse $3$. The third side is $\\sqrt{9 - 1} = 2\\sqrt2$."
      },
      {
       "w": "$\\sin\\theta = \\dfrac13$, $\\cos\\theta = \\dfrac{2\\sqrt2}{3}$",
       "r": "Acute angle.",
       "m": "M1A1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "the angle"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$2\\sin\\theta\\cos\\theta = \\dfrac{4\\sqrt2}{9}$",
       "r": "Put in both ratios.",
       "m": "A1",
       "rules": [
        [
         "Double angle for sine",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$",
         "$2\\theta$"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\sin(A + B)$."
      },
      {
       "k": "The value is about $0.63$, a valid sine."
      }
     ],
     "ans": "$\\dfrac{4\\sqrt2}{9}$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Mixed squares",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 6,
     "text": "Solve $2\\cos^2 x = 3\\sin x$ for $0 \\leq x < 2\\pi$.",
     "sol": [
      {
       "p": "Write everything in terms of sine, then factor."
      },
      {
       "w": "$2(1 - \\sin^2 x) = 3\\sin x$",
       "r": "Replace $\\cos^2 x$.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\cos^2 x = 1 - \\sin^2 x$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$2\\sin^2 x + 3\\sin x - 2 = 0$",
       "r": "Collect on one side.",
       "m": "A1"
      },
      {
       "w": "$(2\\sin x - 1)(\\sin x + 2) = 0$",
       "r": "Factor the quadratic in $\\sin x$.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "two brackets"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$\\sin x = \\dfrac12$, since $\\sin x \\neq -2$",
       "r": "Reject the impossible value.",
       "m": "R1"
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne ? | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw ? | dash -0.866,0.5 -0.866,0]]",
       "c": "Two points on the circle have the height $\\dfrac12$."
      },
      {
       "w": "$x = \\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}$",
       "r": "Solve on the interval.",
       "m": "A1A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "$0 \\leq x < 2\\pi$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "Putting in $\\tfrac{\\pi}{6}$ gives $1.5$ each way."
      }
     ],
     "ans": "$\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}$"
    }
   ],
   "marks": 6,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f17",
   "type": "frq",
   "level": "On-level",
   "title": "An upside-down wave",
   "stem": "Let $y = -3\\sin x$ for $0 \\leq x \\leq 2\\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the greatest value of $y$, and the value of $x$ where it occurs.",
     "sol": [
      {
       "p": "The negative sign turns the sine wave over, so its lowest point becomes the highest."
      },
      {
       "w": "$\\sin x = -1$ at $x = \\dfrac{3\\pi}{2}$",
       "r": "Find where sine is lowest.",
       "m": "M1",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "the point $(0, -1)$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "w": "$y = -3(-1) = 3$",
       "r": "Put this value into the function.",
       "m": "A1"
      },
      {
       "k": "The other extreme, $\\sin x = 1$, gives $-3$, which is the lowest value."
      }
     ],
     "ans": "$3$ at $x = \\dfrac{3\\pi}{2}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph.",
     "sol": [
      {
       "p": "Find the five key points, a quarter of a period apart."
      },
      {
       "w": "$(0, 0)$, $\\left(\\dfrac{\\pi}{2}, -3\\right)$, $(\\pi, 0)$, $\\left(\\dfrac{3\\pi}{2}, 3\\right)$, $(2\\pi, 0)$",
       "r": "Multiply each key height of sine by $-3$.",
       "m": "M1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 1$, period $2\\pi$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "[[plot -0.5 6.8 -4 4 | fn -3sin(x) ; 0 6.2832 | dots 0,0 1.5708,-3 3.1416,0 4.7124,3 6.2832,0 | pix 2 | step 1 1]]",
       "r": "Join them with a smooth wave that goes down first.",
       "m": "A1A1"
      },
      {
       "k": "The zeros are the same as for $\\sin x$, because $-3 \\times 0 = 0$."
      }
     ],
     "ans": "One wave that starts at $(0, 0)$ and goes down first, between $-3$ and $3$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "A yacht race",
   "stem": "A yacht sails $6$ km from $S$ on a bearing of $030^\\circ$ to a buoy $B$, then $8$ km on a bearing of $120^\\circ$ to a buoy $C$, then directly back to $S$.\n\n[[geo auto 260 220 | north 0,0 4 | arr 0,0 3,5.2 | arr 3,5.2 9.93,1.2 | arr 9.93,1.2 0,0 | tag 0,0 w S | tag 3,5.2 n B | tag 9.93,1.2 e C | side 0,0 3,5.2 6 | side 3,5.2 9.93,1.2 8]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that angle $SBC$ is $90^\\circ$ and find $SC$.",
     "sol": [
      {
       "p": "Compare the direction back to the start with the next bearing."
      },
      {
       "w": "From $B$ the bearing of $S$ is $210^\\circ$, and $210 - 120 = 90^\\circ$",
       "r": "Back bearing minus the next bearing.",
       "m": "R1",
       "rules": [
        [
         "Back bearing",
         "back bearing $=$ bearing $\\pm 180^\\circ$",
         "$30 + 180$"
        ]
       ],
       "y": "Turning round is half a turn, and north points the same way at both ends."
      },
      {
       "w": "$SC^2 = 6^2 + 8^2$",
       "r": "A right triangle.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $6$, $8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$SC = 10$ km",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "The triple $6, 8, 10$ fits."
      }
     ],
     "ans": "$10$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the bearing on which the yacht sails from $C$ back to $S$.",
     "sol": [
      {
       "p": "Find the bearing of $C$ from $S$, then reverse it."
      },
      {
       "w": "Angle $BSC = \\tan^{-1}\\dfrac86 = 53.1^\\circ$",
       "r": "Angle at the start.",
       "m": "M1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$\\tan^{-1}\\tfrac43$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "Bearing of $C$ from $S$ is $030 + 53.1 = 083.1^\\circ$",
       "r": "Turn from $SB$.",
       "m": "A1"
      },
      {
       "w": "Return bearing $263^\\circ$",
       "r": "Add half a turn.",
       "m": "A1",
       "rules": [
        [
         "Back bearing",
         "back bearing $=$ bearing $\\pm 180^\\circ$",
         "$083 + 180$"
        ]
       ],
       "y": "Turning round is half a turn, and north points the same way at both ends."
      },
      {
       "k": "The return heads just south of due west."
      }
     ],
     "ans": "$263^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A rock forces the yacht to leave the straight line $CS$ for a semicircular arc of diameter $3$ km. Find the total distance sailed.",
     "sol": [
      {
       "p": "Replace a straight piece of length $3$ by half a circle."
      },
      {
       "w": "Arc $= 1.5\\pi = 4.71$ km",
       "r": "Half the circumference.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "radius $1.5$, angle $\\pi$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "Total $6 + 8 + (10 - 3) + 1.5\\pi$",
       "r": "Replace the straight piece.",
       "m": "M1"
      },
      {
       "w": "$= 25.7$ km",
       "r": "Round to three figures.",
       "m": "A1"
      },
      {
       "k": "The detour adds about $1.7$ km to the $24$ km course."
      }
     ],
     "ans": "$25.7$ km"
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
   "id": "a6-a-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A sine wave",
   "stem": "Let $f(x) = 2\\sin x + 1$ for $0 \\leq x \\leq 2\\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the range of $f$ and the period of $f$.",
     "sol": [
      {
       "p": "Sine runs between $-1$ and $1$."
      },
      {
       "w": "Range $-1 \\leq f(x) \\leq 3$",
       "r": "Scale and shift.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "$a = 2$, $d = 1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "Period $2\\pi$",
       "r": "The coefficient of $x$ is $1$.",
       "m": "A1"
      },
      {
       "k": "The top value $3$ is reached at $\\tfrac{\\pi}{2}$."
      }
     ],
     "ans": "$[-1, 3]$, $2\\pi$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $f(x) = 0$.",
     "sol": [
      {
       "p": "Isolate the sine."
      },
      {
       "w": "$\\sin x = -\\dfrac12$",
       "r": "Make the sine the subject.",
       "m": "M1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "sine negative"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$x = \\dfrac{7\\pi}{6}, \\dfrac{11\\pi}{6}$",
       "r": "Quadrants III and IV.",
       "m": "A1A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "III and IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "Both give $2\\left(-\\tfrac12\\right) + 1 = 0$."
      }
     ],
     "ans": "$\\dfrac{7\\pi}{6}, \\dfrac{11\\pi}{6}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Sketch $y = f(x)$, showing the zeros.",
     "sol": [
      {
       "p": "Plot the five key points, then the zeros."
      },
      {
       "w": "Key points $(0, 1)$, $\\left(\\dfrac{\\pi}{2}, 3\\right)$, $(\\pi, 1)$, $\\left(\\dfrac{3\\pi}{2}, -1\\right)$, $(2\\pi, 1)$",
       "r": "A quarter at a time.",
       "m": "M1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "one cycle"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "[[plot -0.5 6.8 -2 4 | fn 2sin(x)+1 ; 0 6.2832 | dots 3.6652,0 5.7596,0 1.5708,3 | pix 2 | step 1 1]]",
       "r": "Join smoothly through the zeros.",
       "m": "A1A1"
      },
      {
       "k": "The curve dips below the axis only between the two zeros."
      }
     ],
     "ans": "A wave from $(0, 1)$ with zeros at $\\tfrac{7\\pi}{6}$ and $\\tfrac{11\\pi}{6}$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Solve $f(x) \\geq 2$.",
     "sol": [
      {
       "p": "Find where the curve is at or above the line."
      },
      {
       "w": "$\\sin x \\geq \\dfrac12$",
       "r": "Make the sine the subject.",
       "m": "M1"
      },
      {
       "w": "$\\sin x = \\dfrac12$ at $\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}$",
       "r": "Ends of the interval.",
       "m": "A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "$\\pi/6$"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$\\dfrac{\\pi}{6} \\leq x \\leq \\dfrac{5\\pi}{6}$",
       "r": "Between them.",
       "m": "A1"
      },
      {
       "k": "At $\\tfrac{\\pi}{2}$ the value $3$ is above $2$."
      }
     ],
     "ans": "$\\dfrac{\\pi}{6} \\leq x \\leq \\dfrac{5\\pi}{6}$"
    }
   ],
   "marks": 11,
   "pages": [
    3,
    4,
    6,
    12
   ],
   "calc": false
  },
  {
   "id": "a6-a-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A windmill blade",
   "stem": "The hub of a windmill is $30$ m above the ground and each blade is $20$ m long. The blades turn once every $6$ seconds. A tip starts at the top.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write a model $h(t)$ for the height of the tip.",
     "sol": [
      {
       "p": "A cosine starts at its highest value."
      },
      {
       "f": "[[geo auto 220 260 | circ 0,30 20 | bold 0,30 0,50 | seg 0,30 0,0 | seg -22,0 22,0 | dot 0,30 | tag 0,50 n start | name 0,-7 h = 30 + 20 cos(b t) | side 0,30 0,50 20 m | side 0,0 0,30 30 m]]",
       "c": "The tip starts at the top, $20$ m above the hub, so use a positive cosine."
      },
      {
       "w": "$h = 30 + 20\\cos bt$",
       "r": "Midline and amplitude.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "hub and blade"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "$b = \\dfrac{2\\pi}{6} = \\dfrac{\\pi}{3}$",
       "r": "Let $b$ set the period of $6$ seconds. One turn in $6$ s.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $6$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$h(t) = 30 + 20\\cos\\dfrac{\\pi t}{3}$",
       "r": "Put the constants into the model.",
       "m": "A1"
      },
      {
       "k": "At $t = 0$ the height is $50$ m."
      }
     ],
     "ans": "$h(t) = 30 + 20\\cos\\dfrac{\\pi t}{3}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "For how long in each turn is the tip higher than $40$ m?",
     "sol": [
      {
       "p": "Solve the inequality over one period."
      },
      {
       "f": "[[plot 0 7 0 56 | fn 30+20cos(3.14159x/3) ; 0 6 | dash 0,40 | dots 1,40 5,40 | xl t (s) | yl h (m)]]",
       "c": "The tip is above the dashed line at the start and at the end of each turn."
      },
      {
       "w": "$\\cos\\dfrac{\\pi t}{3} \\geq \\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1"
      },
      {
       "w": "$0 \\leq t \\leq 1$ or $5 \\leq t \\leq 6$",
       "r": "Solve on one turn.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "$0 \\leq t \\leq 6$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$2$ seconds",
       "r": "Add the two pieces.",
       "m": "A1"
      },
      {
       "k": "The pieces are symmetric about $t = 3$."
      }
     ],
     "ans": "$2$ seconds"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find how far the tip travels in those $2$ seconds.",
     "sol": [
      {
       "p": "The tip moves along a circle of radius $20$."
      },
      {
       "w": "Angle turned $\\dfrac{\\pi}{3}\\cdot 2 = \\dfrac{2\\pi}{3}$",
       "r": "Angle per second times time.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "radius $20$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "$20\\cdot\\dfrac{2\\pi}{3} = 41.9$ m",
       "r": "Work out the arc on the GDC.",
       "m": "A1"
      },
      {
       "k": "That is a third of the circumference $40\\pi$."
      }
     ],
     "ans": "$41.9$ m"
    }
   ],
   "marks": 8,
   "pages": [
    7,
    9
   ],
   "calc": true
  },
  {
   "id": "a6-a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Double angle to quadratic",
   "stem": "Let $f(x) = \\cos 2x + 3\\sin x - 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $f(x) = -2\\sin^2 x + 3\\sin x - 1$.",
     "sol": [
      {
       "p": "Use the sine form of the double angle."
      },
      {
       "w": "$\\cos 2x = 1 - 2\\sin^2 x$",
       "r": "Choose the form with sine.",
       "m": "M1",
       "rules": [
        [
         "Double angle for cosine",
         "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         "$1 - 2\\sin^2 x$"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
      },
      {
       "w": "$f(x) = 1 - 2\\sin^2 x + 3\\sin x - 2 = -2\\sin^2 x + 3\\sin x - 1$",
       "r": "Collect.",
       "m": "A1"
      },
      {
       "k": "At $x = 0$ both forms give $-1$."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve $f(x) = 0$ for $0 \\leq x < 2\\pi$.",
     "sol": [
      {
       "p": "Factor the quadratic in sine."
      },
      {
       "w": "$(2\\sin x - 1)(\\sin x - 1) = 0$",
       "r": "Multiply by $-1$ and factor.",
       "m": "M1A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "two brackets"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$\\sin x = \\dfrac12$ gives $\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}$",
       "r": "First factor.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "two angles"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$\\sin x = 1$ gives $\\dfrac{\\pi}{2}$",
       "r": "Second factor.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.5 6.8 -7 2 | fn cos(2*x)+3*sin(x)-2 ; 0 6.2832 | dots 0.5236,0 1.5708,0 2.618,0 | pix 2 | step 1 1]]",
       "c": "The graph of $f$ meets the $x$-axis at the three solutions."
      },
      {
       "k": "The top of the circle satisfies it, as $-1 + 3 - 2$ is zero."
      }
     ],
     "ans": "$\\dfrac{\\pi}{6}, \\dfrac{\\pi}{2}, \\dfrac{5\\pi}{6}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the greatest value of $f(x)$.",
     "sol": [
      {
       "p": "Treat the expression as a quadratic in $\\sin x$ and find its vertex."
      },
      {
       "w": "Vertex at $\\sin x = \\dfrac34$",
       "r": "Use $-b/(2a)$.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -2$, $b = 3$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$f_{\\max} = -2\\left(\\dfrac{9}{16}\\right) + \\dfrac94 - 1 = \\dfrac18$",
       "r": "Put the best value into the quadratic.",
       "m": "M1A1"
      },
      {
       "k": "The value $\\tfrac34$ is a possible sine."
      }
     ],
     "ans": "$\\dfrac18$"
    }
   ],
   "marks": 9,
   "pages": [
    10,
    11,
    12
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "a6-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A right triangle has $\\tan\\theta = 2.4$. Which gives $\\theta$ to the nearest degree?",
   "opts": [
    {
     "t": "$67^\\circ$",
     "fb": "Use the inverse tangent in degree mode.",
     "ok": true
    },
    {
     "t": "$23^\\circ$",
     "fb": "That is $90 - 67$.",
     "ok": false,
     "y": "Gave the other acute angle."
    },
    {
     "t": "$45^\\circ$",
     "fb": "$\\tan 45^\\circ$ is $1$.",
     "ok": false,
     "y": "Picked a familiar angle."
    },
    {
     "t": "$2.4^\\circ$",
     "fb": "The ratio is not the angle.",
     "ok": false,
     "y": "Copied the ratio."
    }
   ],
   "sol": [
    {
     "p": "Undo the tangent."
    },
    {
     "f": "[[geo auto 110 190 | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 1 | side 5,12 5,0 2.4 | ang 0,0 5,0 5,12 θ]]",
     "c": "The opposite side is $2.4$ times the adjacent side."
    },
    {
     "w": "$\\theta = \\tan^{-1}2.4 = 67.4^\\circ$",
     "r": "Inverse tangent.",
     "rules": [
      [
       "Inverse trigonometric ratio",
       "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
       "$\\tan\\theta = 2.4$"
      ]
     ],
     "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
    },
    {
     "k": "$\\tan 67.4^\\circ$ is close to $2.4$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-m2",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the three-figure bearing of northwest?",
   "opts": [
    {
     "t": "$045^\\circ$",
     "fb": "That is northeast.",
     "ok": false,
     "y": "Turned anticlockwise."
    },
    {
     "t": "$135^\\circ$",
     "fb": "That is southeast.",
     "ok": false,
     "y": "Picked the opposite side."
    },
    {
     "t": "$225^\\circ$",
     "fb": "That is southwest.",
     "ok": false,
     "y": "Turned a quarter too little."
    },
    {
     "t": "$315^\\circ$",
     "fb": "Three quarters of a turn plus half a quarter.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Northwest is halfway between west and north."
    },
    {
     "f": "[[geo auto | north 0,0 3 | arr 0,0 -2,2 | dash 0,0 0,-2 | bear 0,0 315 315°]]",
     "c": ""
    },
    {
     "w": "$\\dfrac{270 + 360}{2} = 315$",
     "r": "Average the two bearings."
    },
    {
     "k": "The angle is between $270^\\circ$ and $360^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$\\sin\\theta < 0$ and $\\cos\\theta < 0$. In which quadrant is $\\theta$?",
   "opts": [
    {
     "t": "I",
     "fb": "Both are positive there.",
     "ok": false,
     "y": "Chose the first quadrant."
    },
    {
     "t": "IV",
     "fb": "Cosine is positive there.",
     "ok": false,
     "y": "Chose the lower right."
    },
    {
     "t": "III",
     "fb": "Both coordinates are negative.",
     "ok": true
    },
    {
     "t": "II",
     "fb": "Sine is positive there.",
     "ok": false,
     "y": "Chose the upper left."
    }
   ],
   "sol": [
    {
     "p": "Cosine is $x$ and sine is $y$."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.643,-0.766 | pt -0.643,-0.766 sw (−, −) | dash -0.643,-0.766 -0.643,0]]",
     "c": "Both coordinates are negative."
    },
    {
     "w": "$x < 0$ and $y < 0$",
     "r": "The lower left.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "both negative"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "k": "An angle of $225^\\circ$ has these signs."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is $210^\\circ$ in radians?",
   "opts": [
    {
     "t": "$\\dfrac{6\\pi}{7}$",
     "fb": "The fraction is inverted.",
     "ok": false,
     "y": "Turned the ratio over."
    },
    {
     "t": "$\\dfrac{7\\pi}{12}$",
     "fb": "That is half.",
     "ok": false,
     "y": "Used $360$ as a half turn."
    },
    {
     "t": "$\\dfrac{21\\pi}{6}$",
     "fb": "Cancel fully with $180$.",
     "ok": false,
     "y": "Simplified the fraction wrongly."
    },
    {
     "t": "$\\dfrac{7\\pi}{6}$",
     "fb": "Multiply by $\\dfrac{\\pi}{180}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Use the conversion factor."
    },
    {
     "w": "$210 \\times \\dfrac{\\pi}{180} = \\dfrac{7\\pi}{6}$",
     "r": "Cancel $30$.",
     "rules": [
      [
       "Degrees and radians",
       "$\\pi \\text{ rad} = 180^\\circ$",
       "$210^\\circ$"
      ]
     ],
     "y": "Half a turn on the unit circle has arc length $\\pi$."
    },
    {
     "k": "The angle is a little past $\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A sector has radius $10$ and angle $\\dfrac{\\pi}{5}$. What is its area?",
   "opts": [
    {
     "t": "$2\\pi$",
     "fb": "That is the arc length.",
     "ok": false,
     "y": "Used the arc expression."
    },
    {
     "t": "$20\\pi$",
     "fb": "The one half was left out.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$10\\pi$",
     "fb": "Half of radius squared times the angle.",
     "ok": true
    },
    {
     "t": "$50\\pi$",
     "fb": "Use the angle $\\dfrac{\\pi}{5}$, not $\\pi$.",
     "ok": false,
     "y": "Dropped the $5$."
    }
   ],
   "sol": [
    {
     "p": "Use the sector area with radians."
    },
    {
     "f": "[[geo auto 220 200 | poly 0,0 10,0 9.998,0.175 9.994,0.349 9.986,0.523 9.976,0.698 9.962,0.872 9.945,1.045 9.925,1.219 9.903,1.392 9.877,1.564 9.848,1.736 9.816,1.908 9.781,2.079 9.744,2.25 9.703,2.419 9.659,2.588 9.613,2.756 9.563,2.924 9.511,3.09 9.455,3.256 9.397,3.42 9.336,3.584 9.272,3.746 9.205,3.907 9.135,4.067 9.063,4.226 8.988,4.384 8.91,4.54 8.829,4.695 8.746,4.848 8.66,5 8.572,5.15 8.48,5.299 8.387,5.446 8.29,5.592 8.192,5.736 8.09,5.878 | side 10,0 0,0 10 | tag 9.511,3.09 ne  | ang 0,0 10,0 8.09,5.878 π/5]]",
     "c": ""
    },
    {
     "w": "$\\dfrac12\\cdot 100\\cdot\\dfrac{\\pi}{5} = 10\\pi$",
     "r": "Put in the radius and angle.",
     "rules": [
      [
       "Sector area",
       "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
       "$r = 10$"
      ]
     ],
     "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
    },
    {
     "k": "It is one tenth of the circle area $100\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-m6",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the range of $y = \\sec x$?",
   "opts": [
    {
     "t": "$y \\leq -1$ or $y \\geq 1$",
     "fb": "Reciprocal of cosine is never between $-1$ and $1$.",
     "ok": true
    },
    {
     "t": "All real $y$",
     "fb": "Values between $-1$ and $1$ are missed.",
     "ok": false,
     "y": "Assumed all values."
    },
    {
     "t": "$y \\geq 1$",
     "fb": "Negative values occur too.",
     "ok": false,
     "y": "Kept only the upper part."
    },
    {
     "t": "$-1 \\leq y \\leq 1$",
     "fb": "That is cosine.",
     "ok": false,
     "y": "Took the range of cosine."
    }
   ],
   "sol": [
    {
     "p": "Take reciprocals of the values of cosine."
    },
    {
     "w": "$|\\cos x| \\leq 1$, so $|\\sec x| \\geq 1$",
     "r": "Reciprocate.",
     "rules": [
      [
       "Reciprocal trigonometric functions",
       "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
       "$\\sec x$"
      ]
     ],
     "y": "They are names for the other three ratios of the sides, each one turned upside down."
    },
    {
     "f": "[[plot -0.5 6.8 -5 5 | fd cos(x) ; 0 6.2832 | fn 1/cos(x) ; 0 1.37 | fn 1/cos(x) ; 1.772 4.511 | fn 1/cos(x) ; 4.913 6.2832 | vd 1.5708 | vd 4.7124 | pix 2 | step 1 1]]",
     "c": "The dashed wave is $\\cos x$. No branch enters the band between $-1$ and $1$."
    },
    {
     "k": "At $x = 0$ it equals $1$, the lowest upper value."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the value of $y = -3\\cos x$ at $x = 0$?",
   "opts": [
    {
     "t": "$1$",
     "fb": "The amplitude multiplies.",
     "ok": false,
     "y": "Ignored the coefficient."
    },
    {
     "t": "$3$",
     "fb": "The negative sign flips the graph.",
     "ok": false,
     "y": "Dropped the negative."
    },
    {
     "t": "$-3$",
     "fb": "$\\cos 0 = 1$ and the sign stays.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "$\\sin 0 = 0$, not cosine.",
     "ok": false,
     "y": "Used sine."
    }
   ],
   "sol": [
    {
     "p": "Substitute into the expression."
    },
    {
     "w": "$-3\\cos 0 = -3(1) = -3$",
     "r": "The cosine of zero is one.",
     "rules": [
      [
       "Unit circle",
       "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
       "$\\cos 0 = 1$"
      ]
     ],
     "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
    },
    {
     "f": "[[plot -0.5 6.8 -4 4 | fn -3*cos(x) ; 0 6.2832 | pt 0,-3 e (0, −3) | pix 2 | step 1 1]]",
     "c": "The minus sign turns the cosine wave upside down."
    },
    {
     "k": "A negative cosine starts at its lowest point."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function is periodic?",
   "opts": [
    {
     "t": "$y = e^x$",
     "fb": "It only increases.",
     "ok": false,
     "y": "Chose an increasing function."
    },
    {
     "t": "$y = |\\sin x|$",
     "fb": "Its values repeat every $\\pi$.",
     "ok": true
    },
    {
     "t": "$y = x\\sin x$",
     "fb": "The amplitude grows with $x$.",
     "ok": false,
     "y": "Ignored the factor $x$."
    },
    {
     "t": "$y = x^2$",
     "fb": "It never repeats.",
     "ok": false,
     "y": "Thought symmetry is periodicity."
    }
   ],
   "sol": [
    {
     "p": "Ask if some shift leaves the graph unchanged."
    },
    {
     "w": "$|\\sin(x + \\pi)| = |-\\sin x| = |\\sin x|$",
     "r": "Shift by $\\pi$.",
     "rules": [
      [
       "Periodic function",
       "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
       "$|\\sin x|$"
      ]
     ],
     "y": "The outputs repeat in the same order after every $p$ units."
    },
    {
     "f": "[[plot -0.5 10 -0.5 1.6 | fn abs(sin(x)) ; 0 9.8 | pix 2 | step 1 1]]",
     "c": "The graph of $y = |\\sin x|$ repeats every $\\pi$."
    },
    {
     "k": "The graph is a row of equal arches."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "A wheel carries a seat between $2$ m and $32$ m above the ground. What are the midline and amplitude?",
   "opts": [
    {
     "t": "Midline $30$, amplitude $2$",
     "fb": "These are not averages.",
     "ok": false,
     "y": "Used the given numbers."
    },
    {
     "t": "Midline $16$, amplitude $30$",
     "fb": "The amplitude is half the range.",
     "ok": false,
     "y": "Used the whole difference."
    },
    {
     "t": "Midline $15$, amplitude $17$",
     "fb": "The values are swapped.",
     "ok": false,
     "y": "Mixed up the two."
    },
    {
     "t": "Midline $17$, amplitude $15$",
     "fb": "Average and half the difference.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Average the extremes and halve their difference."
    },
    {
     "f": "[[geo auto 230 220 | circ 0,17 15 | seg -20,0 20,0 | dash -20,17 20,17 | dot 0,17 | dot 0,32 | dot 0,2 | tag 0,32 n 32 m | tag 0,2 ne 2 m | tag 20,17 e midline | tag -12,0 s ground]]",
     "c": "The midline is at the center of the wheel. The amplitude is its radius."
    },
    {
     "w": "$\\dfrac{32 + 2}{2} = 17$, $\\dfrac{32 - 2}{2} = 15$",
     "r": "Compute.",
     "rules": [
      [
       "Amplitude and midline",
       "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
       "min $2$, max $32$"
      ]
     ],
     "y": "The wave swings equally far above and below its middle."
    },
    {
     "k": "The midline plus amplitude gives $32$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\sin\\left(x - \\dfrac{\\pi}{2}\\right)$?",
   "opts": [
    {
     "t": "$-\\cos x$",
     "fb": "Use the difference identity.",
     "ok": true
    },
    {
     "t": "$\\sin x$",
     "fb": "A quarter turn changes the function.",
     "ok": false,
     "y": "Ignored the shift."
    },
    {
     "t": "$\\cos x$",
     "fb": "The sign is negative.",
     "ok": false,
     "y": "Missed the minus."
    },
    {
     "t": "$\\sin x - 1$",
     "fb": "Sine does not split over subtraction.",
     "ok": false,
     "y": "Distributed the sine."
    }
   ],
   "sol": [
    {
     "p": "Expand with the difference of angles."
    },
    {
     "w": "$\\sin x\\cos\\dfrac{\\pi}{2} - \\cos x\\sin\\dfrac{\\pi}{2} = -\\cos x$",
     "r": "The cosine term is zero.",
     "rules": [
      [
       "Sine of a sum or difference",
       "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$",
       "$b = \\pi/2$"
      ]
     ],
     "y": "The height of the point after turning $A$ and then $B$ is built from the two smaller turns, one triangle stacked on the other."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.643,0.766 | pt 0.643,0.766 ne x | dash 0.643,0.766 0.643,0 | seg 0,0 0.766,-0.643 | pt 0.766,-0.643 se x − π/2 | dash 0.766,-0.643 0.766,0]]",
     "c": "A quarter turn back. The new height is the old $x$-coordinate with the sign changed."
    },
    {
     "k": "Each form gives $-1$ when $x$ is zero."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m11",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the domain of $y = \\arccos 2x$?",
   "opts": [
    {
     "t": "$-2 \\leq x \\leq 2$",
     "fb": "Divide by $2$, do not multiply.",
     "ok": false,
     "y": "Multiplied by $2$."
    },
    {
     "t": "$-\\dfrac12 \\leq x \\leq \\dfrac12$",
     "fb": "Require $-1 \\leq 2x \\leq 1$.",
     "ok": true
    },
    {
     "t": "$0 \\leq x \\leq \\pi$",
     "fb": "These are outputs.",
     "ok": false,
     "y": "Gave the range."
    },
    {
     "t": "$-1 \\leq x \\leq 1$",
     "fb": "The input is $2x$.",
     "ok": false,
     "y": "Ignored the $2$."
    }
   ],
   "sol": [
    {
     "p": "The input of arccosine lies between $-1$ and $1$."
    },
    {
     "w": "$-1 \\leq 2x \\leq 1$",
     "r": "Divide by $2$.",
     "rules": [
      [
       "Ranges of inverse trigonometry",
       "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
       "domain of arccosine"
      ]
     ],
     "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
    },
    {
     "f": "[[nl -1 1 0.5 | [-0.5,0.5] ]]",
     "c": ""
    },
    {
     "k": "At $x = 0.5$ the input is $1$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Solve $\\sin x = -1$ for $0 \\leq x < 2\\pi$.",
   "opts": [
    {
     "t": "$0$",
     "fb": "There sine is $0$.",
     "ok": false,
     "y": "Took the start."
    },
    {
     "t": "$\\dfrac{3\\pi}{2}$",
     "fb": "The bottom of the circle.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\pi}{2}$",
     "fb": "There sine is $1$.",
     "ok": false,
     "y": "Chose the top."
    },
    {
     "t": "$\\pi$",
     "fb": "There sine is $0$.",
     "ok": false,
     "y": "Used half a turn."
    }
   ],
   "sol": [
    {
     "p": "Find where the height on the circle is lowest."
    },
    {
     "w": "$x = \\dfrac{3\\pi}{2}$",
     "r": "Three quarters of a turn.",
     "rules": [
      [
       "Unit circle",
       "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
       "point $(0, -1)$"
      ]
     ],
     "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0,-1 | pt 0,-1 se 3π/2]]",
     "c": "Only the lowest point has the height $-1$."
    },
    {
     "k": "Only one angle in one turn reaches the lowest height."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-m13",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "How many vertical asymptotes does the graph of $y = \\tan x$ have for $0 \\leq x \\leq 2\\pi$?",
   "opts": [
    {
     "t": "$3$",
     "fb": "At $0$, $\\pi$ and $2\\pi$ the graph crosses the $x$-axis.",
     "ok": false,
     "y": "Used the zeros of sine instead of the zeros of cosine."
    },
    {
     "t": "$0$",
     "fb": "A quotient has no value where its denominator is zero.",
     "ok": false,
     "y": "Treated tangent as a wave like sine."
    },
    {
     "t": "$2$",
     "fb": "Cosine is zero twice in one full turn.",
     "ok": true
    },
    {
     "t": "$1$",
     "fb": "Another one follows $\\pi$ later.",
     "ok": false,
     "y": "Found the first asymptote and forgot that the pattern repeats."
    }
   ],
   "sol": [
    {
     "p": "Tangent is a quotient, so count the zeros of its denominator."
    },
    {
     "w": "$\\tan x = \\dfrac{\\sin x}{\\cos x}$, and $\\cos x = 0$ at $x = \\dfrac{\\pi}{2}$ and $x = \\dfrac{3\\pi}{2}$",
     "r": "Find the zeros of the denominator.",
     "rules": [
      [
       "Quotient identity",
       "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
       "$\\tan x$"
      ]
     ],
     "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
    },
    {
     "f": "[[plot -0.3 6.6 -4 4 | fn tan(x) ; 0 1.32 | fn tan(x) ; 1.822 4.46 | fn tan(x) ; 4.964 6.2832 | va 1.5708 | va 4.7124 | pix 2 | step 1 1]]",
     "c": ""
    },
    {
     "k": "The interval is two periods of tangent long, with one asymptote in each period."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A boat from a cliff",
   "stem": "From the top of a $45$ m cliff, the angle of depression of a boat is $18^\\circ$. Later it is $32^\\circ$.\n\n[[geo auto 300 160 | seg 0,0 150,0 | bold 0,0 0,45 | dash 0,45 150,45 | seg 0,45 138.5,0 | seg 0,45 72,0 | dot 138.5,0 | dot 72,0 | side 0,0 0,45 45 m | ang 0,45 150,45 138.5,0 18°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "How far from the foot of the cliff was the boat each time?",
     "sol": [
      {
       "p": "The angle of depression equals the angle of elevation from the boat."
      },
      {
       "f": "[[geo auto 280 130 | poly 0,0 138.5,0 138.5,45 | rt 138.5,0 0,0 138.5,45 | side 138.5,0 0,0 ? | side 138.5,45 138.5,0 45 m | ang 0,0 138.5,0 138.5,45 18°]]",
       "c": "The angle at the boat equals the angle of depression."
      },
      {
       "w": "First distance $= \\dfrac{45}{\\tan 18^\\circ} = 138$ m",
       "r": "Opposite over adjacent.",
       "m": "M1A1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "height $45$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "f": "[[geo auto 180 140 | poly 0,0 72,0 72,45 | rt 72,0 0,0 72,45 | side 72,0 0,0 ? | side 72,45 72,0 45 m | ang 0,0 72,0 72,45 32°]]",
       "c": "The same height with the larger angle."
      },
      {
       "w": "Second distance $= \\dfrac{45}{\\tan 32^\\circ} = 72.0$ m",
       "r": "The same ratio.",
       "m": "A1",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "depression equals elevation"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "k": "The boat is closer when the angle is bigger."
      }
     ],
     "ans": "$138$ m and $72.0$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The boat took $30$ s to move between the two points. Find its average speed.",
     "sol": [
      {
       "p": "Distance moved divided by time."
      },
      {
       "w": "$\\dfrac{138.496 - 72.015}{30}$",
       "r": "Subtract the unrounded distances.",
       "m": "M1",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         "before dividing"
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "w": "$2.22$ m/s",
       "r": "Divide by the time taken.",
       "m": "A1"
      },
      {
       "k": "About $66$ m in half a minute is a little over $2$ m/s."
      }
     ],
     "ans": "$2.22$ m/s"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "South then west",
   "stem": "A walker goes $5$ km due south and then $12$ km due west.\n\n[[geo auto | north 0,0 3 | arr 0,0 0,-5 | arr 0,-5 -12,-5 | dash 0,0 -12,-5 | rt 0,-5 0,0 -12,-5 | side 0,-5 0,0 5 | side -12,-5 0,-5 12]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far is the walker from the start?",
     "sol": [
      {
       "p": "The two legs are at right angles."
      },
      {
       "w": "Distance$^2$ $= 5^2 + 12^2 = 169$",
       "r": "Legs.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$5$ and $12$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "Distance $= 13$ km",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "The walk was $17$ km, longer than the straight line."
      }
     ],
     "ans": "$13$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the bearing of the walker from the start.",
     "sol": [
      {
       "p": "Find the angle from south, then add it to $180$."
      },
      {
       "f": "[[geo auto 260 170 | poly 0,0 -12,-5 0,-5 | rt 0,-5 0,0 -12,-5 | side 0,0 0,-5 5 | side 0,-5 -12,-5 12 | ang 0,0 -12,-5 0,-5 θ | north 0,0 3]]",
       "c": "Let $\\theta$ be the angle past south."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{12}{5}$, so $\\theta = 67.4^\\circ$",
       "r": "Angle west of south.",
       "m": "M1A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$\\tan^{-1}2.4$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$180 + 67.4 = 247^\\circ$",
       "r": "Turn past south toward west.",
       "m": "A1"
      },
      {
       "k": "The direction is south west, between $180$ and $270$."
      }
     ],
     "ans": "$247^\\circ$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Find the bearing needed to walk straight back.",
     "sol": [
      {
       "p": "Reverse the direction."
      },
      {
       "w": "$247 - 180 = 067^\\circ$",
       "r": "Back bearing.",
       "m": "A1",
       "rules": [
        [
         "Back bearing",
         "back bearing $=$ bearing $\\pm 180^\\circ$",
         "over $180^\\circ$"
        ]
       ],
       "y": "Turning round is half a turn, and north points the same way at both ends."
      },
      {
       "k": "The return points north east."
      }
     ],
     "ans": "$067^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A point below the axis",
   "stem": "The terminal side of $\\theta$ passes through $(8, -6)$.\n\n[[plot -2 10 -8 4 | arr 0,0 8,-6 | pt 8,-6 e P | step 2 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
     "sol": [
      {
       "p": "Find the radius first."
      },
      {
       "f": "[[geo auto 230 200 | arr -10.4,0 10.45,0 | arr 0,-10.4 0,10.45 | tag 10.45,0 e x | tag 0,10.45 n y | poly 0,0 8,0 8,-6 | rt 8,0 0,0 8,-6 | dot 8,-6 | tag 4,0 n 8 | tag 8,-3 e −6 | tag 4,-3 sw ?]]",
       "c": "The radius is the hypotenuse. The $y$-coordinate is negative."
      },
      {
       "w": "Radius $= \\sqrt{8^2 + 6^2} = 10$",
       "r": "Distance from the origin.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$8$ and $6$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac35$, $\\cos\\theta = \\dfrac45$",
       "r": "Divide the coordinates by the radius.",
       "m": "A1",
       "rules": [
        [
         "Point on the terminal side",
         "$\\sin\\theta = \\dfrac yr$, $\\cos\\theta = \\dfrac xr$, $\\tan\\theta = \\dfrac yx$, with $r = \\sqrt{x^2 + y^2}$",
         "$(8, -6)$"
        ]
       ],
       "y": "Every point on the same ray makes a similar triangle, so the ratios do not depend on which point is used."
      },
      {
       "w": "$\\tan\\theta = -\\dfrac34$",
       "r": "Divide $y$ by $x$.",
       "m": "A1"
      },
      {
       "k": "Cosine is positive and sine negative in quadrant IV."
      }
     ],
     "ans": "$-\\dfrac35$, $\\dfrac45$, $-\\dfrac34$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\theta$ in degrees, with $0^\\circ \\leq \\theta < 360^\\circ$.",
     "sol": [
      {
       "p": "Use the reference angle and the quadrant."
      },
      {
       "w": "Reference angle $\\tan^{-1}0.75 = 36.9^\\circ$",
       "r": "Ignore the signs.",
       "m": "M1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "quadrant IV"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$360 - 36.9 = 323^\\circ$",
       "r": "Subtract from a full turn.",
       "m": "A1"
      },
      {
       "k": "The angle lies in the fourth quadrant."
      }
     ],
     "ans": "$323^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Exact values again",
   "stem": "Give exact values.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$\\cos\\left(-\\dfrac{\\pi}{3}\\right) + \\sin\\dfrac{3\\pi}{2}$",
     "sol": [
      {
       "p": "Use the unit circle for each."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se −π/3 | dash 0.5,-0.866 0.5,0 | seg 0,0 0,-1 | pt 0,-1 se 3π/2]]",
       "c": ""
      },
      {
       "w": "$\\cos\\left(-\\dfrac{\\pi}{3}\\right) = \\dfrac12$",
       "r": "Cosine is even.",
       "m": "A1",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "angle $-60^\\circ$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "w": "$\\sin\\dfrac{3\\pi}{2} = -1$",
       "r": "Bottom of the circle.",
       "m": "A1"
      },
      {
       "w": "Sum $-\\dfrac12$",
       "r": "Add them.",
       "m": "A1"
      },
      {
       "k": "The first term is positive and the second is bigger in size."
      }
     ],
     "ans": "$-\\dfrac12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\sin\\dfrac{10\\pi}{3}$",
     "sol": [
      {
       "p": "Remove a full turn first."
      },
      {
       "w": "$\\dfrac{10\\pi}{3} - 2\\pi = \\dfrac{4\\pi}{3}$",
       "r": "Coterminal angle.",
       "m": "M1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "period $2\\pi$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw 4π/3 | dash -0.5,-0.866 -0.5,0 | ang 0,0 -1,0 -0.5,-0.866 π/3]]",
       "c": "The height is negative."
      },
      {
       "w": "$-\\dfrac{\\sqrt3}{2}$",
       "r": "Sine is negative in III.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "The angle $600^\\circ$ ends at $240^\\circ$."
      }
     ],
     "ans": "$-\\dfrac{\\sqrt3}{2}$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Find the radius",
   "stem": "A sector has arc length $8$ cm and area $40$ cm$^2$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find its radius and its angle in radians.",
     "sol": [
      {
       "p": "Combine the arc and area expressions."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 10,0 9.998,0.222 9.99,0.444 9.978,0.666 9.961,0.888 9.938,1.109 9.911,1.329 9.879,1.549 9.842,1.768 9.801,1.987 9.754,2.204 9.703,2.42 9.647,2.635 9.586,2.849 9.52,3.061 9.45,3.272 9.375,3.481 9.295,3.689 9.211,3.894 9.122,4.098 9.028,4.3 8.931,4.499 8.829,4.696 8.722,4.891 8.611,5.084 8.496,5.274 8.377,5.462 8.253,5.646 8.126,5.828 7.994,6.008 7.859,6.184 7.72,6.357 7.576,6.527 7.429,6.693 7.279,6.857 7.125,7.017 6.967,7.174 | side 10,0 0,0 r | tag 9.211,3.894 ne 8 cm | ang 0,0 10,0 6.967,7.174 θ]]",
       "c": "Let $r$ be the radius and let $\\theta$ be the angle in radians."
      },
      {
       "w": "$r\\theta = 8$ and $\\dfrac12 r^2\\theta = 40$",
       "r": "Write both facts.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "arc $8$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "$\\dfrac12 r (r\\theta) = 40$, so $4r = 40$",
       "r": "Substitute $r\\theta$.",
       "m": "M1",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "area $40$"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "w": "$r = 10$",
       "r": "Divide both sides by $4$.",
       "m": "A1"
      },
      {
       "w": "$\\theta = 0.8$",
       "r": "From $r\\theta = 8$.",
       "m": "A1"
      },
      {
       "k": "Half of $100 \\times 0.8$ recovers the area $40$."
      }
     ],
     "ans": "$r = 10$, $\\theta = 0.8$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the perimeter.",
     "sol": [
      {
       "p": "Two radii and the arc."
      },
      {
       "w": "$10 + 10 + 8 = 28$ cm",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "The boundary is longer than the two radii alone."
      }
     ],
     "ans": "$28$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A stretched tangent",
   "stem": "Let $y = \\tan\\dfrac x2$ for $-\\pi < x < \\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the period and the asymptotes.",
     "sol": [
      {
       "p": "Divide the basic period by the coefficient."
      },
      {
       "w": "Period $2\\pi$",
       "r": "$\\pi \\div \\tfrac12$.",
       "m": "A1",
       "rules": [
        [
         "Period of tangent",
         "$\\tan(bx)$ and $\\cot(bx)$ have period $\\dfrac{\\pi}{|b|}$",
         "$b = \\tfrac12$"
        ]
       ],
       "y": "Half a turn flips the signs of both sine and cosine, so their quotient is unchanged."
      },
      {
       "w": "$x = -\\pi$, $x = \\pi$",
       "r": "Where the inside is $\\pm\\tfrac{\\pi}{2}$.",
       "m": "A1"
      },
      {
       "k": "The inside reaches $\\tfrac{\\pi}{2}$ at $x = \\pi$."
      }
     ],
     "ans": "$2\\pi$; $x = \\pm\\pi$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph.",
     "sol": [
      {
       "p": "Plot the zero and two quarter points."
      },
      {
       "w": "Points $\\left(-\\dfrac{\\pi}{2}, -1\\right)$, $(0, 0)$, $\\left(\\dfrac{\\pi}{2}, 1\\right)$",
       "r": "Halfway to each asymptote.",
       "m": "M1",
       "rules": [
        [
         "Quotient identity",
         "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "tangent of $\\pm\\tfrac{\\pi}{4}$"
        ]
       ],
       "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
      },
      {
       "w": "[[plot -3.6 3.6 -4 4 | fn tan(x/2) ; -2.65 2.65 | va -3.1416 | va 3.1416 | dots -1.5708,-1 0,0 1.5708,1 | pix 2 | step 1 1]]",
       "r": "Rise between the two asymptotes.",
       "m": "A1A1"
      },
      {
       "k": "The curve is increasing on the whole interval."
      }
     ],
     "ans": "Increasing branch through the origin with asymptotes $x = \\pm\\pi$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A wave from a graph",
   "stem": "The graph shows $y = a\\cos bx + d$.\n\n[[plot -0.5 13.1 -2 6 | fn 3cos(0.5x)+2 ; 0 12.566 | dots 0,5 6.2832,-1 12.566,5 | pix 1 | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $a$, $b$ and $d$.",
     "sol": [
      {
       "p": "Use the extremes and the length of one cycle."
      },
      {
       "w": "$a = 3$, $d = 2$",
       "r": "Half the range and the average.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $5$, min $-1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "Period $4\\pi$",
       "r": "From one peak to the next.",
       "m": "M1"
      },
      {
       "w": "$b = \\dfrac12$",
       "r": "Since $2\\pi/b = 4\\pi$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $4\\pi$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "One full turn in, $3\\cos\\pi + 2$ is the minimum $-1$."
      }
     ],
     "ans": "$a = 3$, $b = \\dfrac12$, $d = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the first positive $x$ with $y = 2$.",
     "sol": [
      {
       "p": "This is where the cosine is zero."
      },
      {
       "f": "[[plot -0.5 13.1 -2 6 | fn 3cos(0.5x)+2 ; 0 12.566 | ha 2 | pt 3.1416,2 ne first | pix 1 | step 1 1]]",
       "c": "The height $2$ is the midline."
      },
      {
       "w": "$\\cos\\dfrac x2 = 0$",
       "r": "Set equal to the midline.",
       "m": "M1"
      },
      {
       "w": "$x = \\pi$",
       "r": "First root.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "first root"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "The curve is at $2$ a quarter period after the peak."
      }
     ],
     "ans": "$\\pi$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A sum of repeats",
   "stem": "$f$ has period $3$ with $f(1) = 4$ and $f(2) = -1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(10)$ and $f(-1)$.",
     "sol": [
      {
       "p": "Shift by whole periods."
      },
      {
       "w": "$f(10) = f(1) = 4$",
       "r": "$10 - 9 = 1$.",
       "m": "A1"
      },
      {
       "w": "$f(-1) = f(2) = -1$",
       "r": "$-1 + 3 = 2$.",
       "m": "A1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         "period $3$"
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "Both shifts are multiples of $3$."
      }
     ],
     "ans": "$4$ and $-1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f(100) + f(101)$.",
     "sol": [
      {
       "p": "Reduce both inputs by the period."
      },
      {
       "w": "$100 = 99 + 1$, so $f(100) = f(1) = 4$",
       "r": "Remainder $1$.",
       "m": "M1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         "remainders"
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "w": "$101 = 99 + 2$, so $f(101) = -1$",
       "r": "Remainder $2$.",
       "m": "A1"
      },
      {
       "w": "Sum $3$",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "$99$ is a multiple of $3$."
      }
     ],
     "ans": "$3$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Daylight hours",
   "stem": "The hours of daylight on day $t$ are $D(t) = 12.2 + 1.6\\sin\\dfrac{2\\pi(t - 80)}{365}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the greatest and least number of hours, and the first day with the greatest.",
     "sol": [
      {
       "p": "Use the extremes of the sine."
      },
      {
       "f": "[[plot -12 372 -1 16 | fn 12.2+1.6*sin(6.28319*(x-80)/365) ; 0 365 | step 60 2 | xl day t | yl hours D | ha 12.2 | pt 171.25,13.8 n greatest | pt 353.75,10.6 s least]]",
       "c": "The wave goes $1.6$ above and below $12.2$."
      },
      {
       "w": "Greatest $13.8$, least $10.6$",
       "r": "$12.2 \\pm 1.6$.",
       "m": "A1A1",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "amplitude $1.6$"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "w": "Day $80 + \\dfrac{365}{4} = 171$",
       "r": "The sine is $1$.",
       "m": "A1",
       "rules": [
        [
         "Phase shift",
         "$f(b(x - c))$ is the graph of $f(bx)$ moved $c$ to the right",
         "$80$ days"
        ]
       ],
       "y": "The value that used to happen at $x = 0$ now happens at $x = c$."
      },
      {
       "k": "The longest day is about a quarter year after day $80$."
      }
     ],
     "ans": "$13.8$, $10.6$; day $171$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "For how many days is $D(t) \\geq 13$?",
     "sol": [
      {
       "p": "Find where the sine equals a half."
      },
      {
       "f": "[[plot -12 372 -1 16 | fn 12.2+1.6*sin(6.28319*(x-80)/365) ; 0 365 | step 60 2 | xl day t | yl hours D | ha 13 | dots 110.4,13 232.1,13]]",
       "c": "Count the days between the two points."
      },
      {
       "w": "$\\sin\\dfrac{2\\pi(t - 80)}{365} \\geq \\dfrac12$",
       "r": "Make the sine the subject.",
       "m": "M1"
      },
      {
       "w": "Between angles $\\dfrac{\\pi}{6}$ and $\\dfrac{5\\pi}{6}$",
       "r": "One stretch.",
       "m": "M1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "one cycle"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$\\dfrac13 \\times 365 \\approx 122$ days",
       "r": "A third of a turn.",
       "m": "A1"
      },
      {
       "k": "$13$ hours is $0.8$ above the midline, half the amplitude."
      }
     ],
     "ans": "About $122$ days"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "From a tangent",
   "stem": "$x$ is acute and $\\tan x = \\dfrac13$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $\\sin 2x$ and $\\cos 2x$.",
     "sol": [
      {
       "p": "Build a right triangle from the tangent."
      },
      {
       "f": "[[geo auto 200 160 | poly 0,0 3,0 3,1 | rt 3,0 0,0 3,1 | side 3,0 0,0 3 | side 3,1 3,0 1 | side 0,0 3,1 √10 | ang 0,0 3,0 3,1 x]]",
       "c": "Opposite $1$ and adjacent $3$ give the hypotenuse $\\sqrt{1 + 9}$."
      },
      {
       "w": "$\\sin x = \\dfrac{1}{\\sqrt{10}}$, $\\cos x = \\dfrac{3}{\\sqrt{10}}$",
       "r": "Legs $1$ and $3$.",
       "m": "M1A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $1$, $3$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\sin 2x = 2\\cdot\\dfrac{3}{10} = \\dfrac35$",
       "r": "Double angle.",
       "m": "A1",
       "rules": [
        [
         "Double angle for sine",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$",
         "$x$ acute"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\sin(A + B)$."
      },
      {
       "w": "$\\cos 2x = \\dfrac{9}{10} - \\dfrac{1}{10} = \\dfrac45$",
       "r": "Double angle.",
       "m": "A1",
       "rules": [
        [
         "Double angle for cosine",
         "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         "$\\cos^2 x - \\sin^2 x$"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\cos(A + B)$, then use $\\sin^2\\theta + \\cos^2\\theta = 1$."
      },
      {
       "k": "The squares of the two answers add to $1$."
      }
     ],
     "ans": "$\\dfrac35$, $\\dfrac45$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Inverse pairs",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $\\sin(\\arccos x)$ for $-1 \\leq x \\leq 1$.",
     "sol": [
      {
       "p": "Call the inner angle a new letter."
      },
      {
       "f": "[[geo auto 180 | poly 0,0 3,0 3,4 | rt 3,0 0,0 3,4 | side 0,0 3,4 1 | side 3,0 0,0 x | side 3,4 3,0 sin u | tag 0.6,0.2 ne u]]",
       "c": ""
      },
      {
       "w": "Let $u$ be $\\arccos x$, so $\\cos u = x$ with $u \\in [0, \\pi]$",
       "r": "Name it.",
       "m": "M1",
       "rules": [
        [
         "Ranges of inverse trigonometry",
         "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
         "arccosine"
        ]
       ],
       "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
      },
      {
       "w": "$\\sin u = \\sqrt{1 - x^2}$",
       "r": "Sine is not negative there.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\sin^2 u = 1 - x^2$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "k": "Zero has arccosine $\\tfrac{\\pi}{2}$, whose sine is $1$."
      }
     ],
     "ans": "$\\sqrt{1 - x^2}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\arcsin x = \\arccos x$.",
     "sol": [
      {
       "p": "Set both equal to one angle."
      },
      {
       "w": "$\\sin\\theta = \\cos\\theta = x$",
       "r": "Same angle for both.",
       "m": "M1",
       "rules": [
        [
         "Ranges of inverse trigonometry",
         "$\\sin^{-1}x$ in $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$, $\\cos^{-1}x$ in $[0, \\pi]$, $\\tan^{-1}x$ in $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
         "both ranges"
        ]
       ],
       "y": "Each trigonometric function repeats, so it is restricted to one stretch where it is one-to-one before it is inverted."
      },
      {
       "w": "$\\theta = \\dfrac{\\pi}{4}$",
       "r": "Within both ranges.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{\\sqrt2}{2}$",
       "r": "Take the sine.",
       "m": "A1"
      },
      {
       "k": "Both inverse functions give $\\tfrac{\\pi}{4}$ there."
      }
     ],
     "ans": "$x = \\dfrac{\\sqrt2}{2}$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "A squared tangent",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Solve $3\\tan^2 x - 1 = 0$ for $0 \\leq x < 2\\pi$.",
     "sol": [
      {
       "p": "Isolate the square and take both roots."
      },
      {
       "w": "$\\tan^2 x = \\dfrac13$",
       "r": "Make the square the subject.",
       "m": "M1"
      },
      {
       "w": "$\\tan x = \\pm\\dfrac{1}{\\sqrt3}$",
       "r": "Take both roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$\\tan^2 x$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "Reference angle $\\dfrac{\\pi}{6}$",
       "r": "The angle for $1/\\sqrt3$.",
       "m": "M1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "$\\pi/6$"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne π/6 | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 5π/6 | dash -0.866,0.5 -0.866,0 | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw 7π/6 | dash -0.866,-0.5 -0.866,0 | seg 0,0 0.866,-0.5 | pt 0.866,-0.5 se 11π/6 | dash 0.866,-0.5 0.866,0]]",
       "c": "Each quadrant has one angle with this reference angle."
      },
      {
       "w": "$x = \\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}, \\dfrac{7\\pi}{6}, \\dfrac{11\\pi}{6}$",
       "r": "One in each quadrant.",
       "m": "A1A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "four angles"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "Each angle gives a tangent squared of $\\tfrac13$."
      }
     ],
     "ans": "$\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}, \\dfrac{7\\pi}{6}, \\dfrac{11\\pi}{6}$"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f17",
   "type": "frq",
   "level": "On-level",
   "title": "A stretched secant",
   "stem": "Let $y = 2\\sec x$ for $-\\dfrac{\\pi}{2} < x < \\dfrac{3\\pi}{2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of the two turning points.",
     "sol": [
      {
       "p": "Secant turns where cosine reaches its greatest and least values."
      },
      {
       "w": "$\\cos 0 = 1$, so $y = \\dfrac{2}{1} = 2$",
       "r": "Use the greatest value of cosine.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$y = 2/\\cos x$, with $\\cos x = 1$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "w": "$\\cos\\pi = -1$, so $y = \\dfrac{2}{-1} = -2$",
       "r": "Use the least value of cosine.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$y = 2/\\cos x$, with $\\cos x = -1$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "k": "Near $x = 0$ the cosine is a little less than $1$, so $y$ is a little more than $2$. The point is a minimum of its branch."
      }
     ],
     "ans": "$(0, 2)$ and $(\\pi, -2)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph, showing the asymptotes.",
     "sol": [
      {
       "p": "Place the asymptotes at the zeros of cosine, then fit one branch between each pair."
      },
      {
       "w": "$x = -\\dfrac{\\pi}{2}$, $x = \\dfrac{\\pi}{2}$, $x = \\dfrac{3\\pi}{2}$",
       "r": "Find where cosine is zero.",
       "m": "M1",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "the points $(0, 1)$ and $(0, -1)$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "w": "[[plot -1.9 5 -8 8 | fn 2/cos(x) ; -1.31 1.31 | fn 2/cos(x) ; 1.832 4.451 | va -1.5708 | va 1.5708 | va 4.7124 | dots 0,2 3.1416,-2 | pix 2 | step 1 2]]",
       "r": "Draw the branch above, then the branch below.",
       "m": "A1A1"
      },
      {
       "k": "No point has a height between $-2$ and $2$."
      }
     ],
     "ans": "A branch above with lowest point $(0, 2)$ and a branch below with highest point $(\\pi, -2)$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "A radar screen",
   "stem": "A radar station at $O$ sees aircraft $A$ on a bearing of $062^\\circ$ at $40$ km and aircraft $B$ on a bearing of $152^\\circ$ at $30$ km.\n\n[[geo auto 260 240 | north 0,0 14 | seg 0,0 35.3,18.8 | seg 0,0 14.1,-26.5 | dash 35.3,18.8 14.1,-26.5 | tag 0,0 w O | tag 35.3,18.8 e A | tag 14.1,-26.5 s B | side 0,0 35.3,18.8 40 | side 14.1,-26.5 0,0 30]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that angle $AOB = 90^\\circ$ and find $AB$.",
     "sol": [
      {
       "p": "Subtract the bearings."
      },
      {
       "w": "$152 - 62 = 90^\\circ$",
       "r": "Angle between them.",
       "m": "R1"
      },
      {
       "w": "$AB^2 = 40^2 + 30^2$",
       "r": "The angle is right.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$40$ and $30$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$AB = 50$ km",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "This is the $3, 4, 5$ triple times ten."
      }
     ],
     "ans": "$50$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the bearing of $B$ from $A$.",
     "sol": [
      {
       "p": "Find the angle at $A$ and turn from the line back to $O$."
      },
      {
       "w": "Angle $OAB = \\tan^{-1}\\dfrac{30}{40} = 36.9^\\circ$",
       "r": "Angle at $A$.",
       "m": "M1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$\\tan^{-1}\\tfrac34$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "Bearing of $O$ from $A$ is $242^\\circ$",
       "r": "Back bearing.",
       "m": "A1",
       "rules": [
        [
         "Back bearing",
         "back bearing $=$ bearing $\\pm 180^\\circ$",
         "$62 + 180$"
        ]
       ],
       "y": "Turning round is half a turn, and north points the same way at both ends."
      },
      {
       "w": "$242 - 36.9 = 205^\\circ$",
       "r": "Turn toward $B$.",
       "m": "A1"
      },
      {
       "k": "$B$ is south west of $A$, so $205$ fits."
      }
     ],
     "ans": "$205^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The radar beam sweeps from $OA$ to $OB$ at radius $50$ km. Find the area swept and the length of the outer arc.",
     "sol": [
      {
       "p": "The angle is a quarter turn."
      },
      {
       "w": "$\\theta = \\dfrac{\\pi}{2}$",
       "r": "Convert $90^\\circ$.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$90^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "Area $\\dfrac12\\cdot 50^2\\cdot\\dfrac{\\pi}{2} \\approx 1963$ km$^2$",
       "r": "Sector area.",
       "m": "A1",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "$r = 50$"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "w": "Arc $50\\cdot\\dfrac{\\pi}{2} = 78.5$ km",
       "r": "Arc length.",
       "m": "A1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "$r = 50$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "A quarter of the circle area $7854$ is about $1963$."
      }
     ],
     "ans": "$1960$ km$^2$, $78.5$ km"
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
   "id": "a6-b-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A cosine wave",
   "stem": "Let $g(x) = 1 - 2\\cos x$ for $0 \\leq x \\leq 2\\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the range and period of $g$.",
     "sol": [
      {
       "p": "Scale and shift the cosine range."
      },
      {
       "w": "Range $-1 \\leq g(x) \\leq 3$",
       "r": "$1 \\mp 2$.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "$a = 2$, $d = 1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "Period $2\\pi$",
       "r": "Coefficient $1$.",
       "m": "A1"
      },
      {
       "k": "The top is reached at $x = \\pi$."
      }
     ],
     "ans": "$[-1, 3]$, $2\\pi$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $g(x) = 0$.",
     "sol": [
      {
       "p": "Isolate the cosine."
      },
      {
       "w": "$\\cos x = \\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "cosine positive"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$x = \\dfrac{\\pi}{3}, \\dfrac{5\\pi}{3}$",
       "r": "Quadrants I and IV.",
       "m": "A1A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "I and IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "Putting either root back leaves $1 - 1$."
      }
     ],
     "ans": "$\\dfrac{\\pi}{3}, \\dfrac{5\\pi}{3}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Sketch $y = g(x)$.",
     "sol": [
      {
       "p": "Plot the five key points and the zeros."
      },
      {
       "w": "Key points $(0, -1)$, $\\left(\\dfrac{\\pi}{2}, 1\\right)$, $(\\pi, 3)$, $\\left(\\dfrac{3\\pi}{2}, 1\\right)$, $(2\\pi, -1)$",
       "r": "A quarter at a time.",
       "m": "M1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "one cycle"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "[[plot -0.5 6.8 -2 4 | fn 1-2cos(x) ; 0 6.2832 | dots 1.0472,0 5.236,0 3.1416,3 | pix 2 | step 1 1]]",
       "r": "Join smoothly.",
       "m": "A1A1"
      },
      {
       "k": "The graph is symmetric about $x = \\pi$."
      }
     ],
     "ans": "A wave from $(0, -1)$ to $(2\\pi, -1)$ with zeros at $\\tfrac{\\pi}{3}$ and $\\tfrac{5\\pi}{3}$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Solve $g(x) \\leq 0$.",
     "sol": [
      {
       "p": "Find where the curve is on or below the axis."
      },
      {
       "w": "$\\cos x \\geq \\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1"
      },
      {
       "w": "$0 \\leq x \\leq \\dfrac{\\pi}{3}$ or $\\dfrac{5\\pi}{3} \\leq x \\leq 2\\pi$",
       "r": "The two ends.",
       "m": "A1A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "the two pieces"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "At $x = 0$ the value is $-1$, so the start is included."
      }
     ],
     "ans": "$0 \\leq x \\leq \\dfrac{\\pi}{3}$ or $\\dfrac{5\\pi}{3} \\leq x \\leq 2\\pi$"
    }
   ],
   "marks": 11,
   "pages": [
    3,
    4,
    6,
    12
   ],
   "calc": false
  },
  {
   "id": "a6-b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A bouncing spring",
   "stem": "The height of a weight on a spring is $d(t) = 10 + 4\\cos\\pi t$ cm, $t$ in seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the amplitude and the period.",
     "sol": [
      {
       "p": "Read them from the expression."
      },
      {
       "w": "Amplitude $4$ cm",
       "r": "The coefficient.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "$a = 4$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "Period $2$ s",
       "r": "$2\\pi \\div \\pi$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = \\pi$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "One full oscillation takes two seconds."
      }
     ],
     "ans": "$4$ cm, $2$ s"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the first time when the height is $8$ cm.",
     "sol": [
      {
       "p": "Set the model to $8$ and solve."
      },
      {
       "f": "[[plot -0.3 4.4 -1 16 | fn 10+4*cos(3.14159*x) ; 0 4 | ha 8 | pt 0.6667,8 sw (?, 8) | step 1 2 | xl t (s) | yl d (cm)]]",
       "c": "Find the first time the curve reaches the dashed line."
      },
      {
       "w": "$\\cos\\pi t = -\\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "cosine negative"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "$\\pi t = \\dfrac{2\\pi}{3}$",
       "r": "First angle with that cosine.",
       "m": "A1"
      },
      {
       "w": "$t = \\dfrac23$ s",
       "r": "Divide by $\\pi$.",
       "m": "A1"
      },
      {
       "k": "Substituting back, $10 + 4(-0.5)$ returns $8$."
      }
     ],
     "ans": "$\\dfrac23$ s"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For how long in each period is the height below $8$ cm?",
     "sol": [
      {
       "p": "Find both times when it is $8$."
      },
      {
       "f": "[[plot -0.3 4.4 -1 16 | fd 10+4*cos(3.14159*x) ; 0 4 | fn 10+4*cos(3.14159*x) ; 0.6667 1.3333 | fn 10+4*cos(3.14159*x) ; 2.6667 3.3333 | ha 8 | step 1 2 | xl t (s) | yl d (cm)]]",
       "c": "The solid parts are below $8$ cm."
      },
      {
       "w": "$\\cos\\pi t < -\\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac23 < t < \\dfrac43$",
       "r": "One period.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "$0 \\leq t \\leq 2$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$\\dfrac23$ s",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "The interval is centred on $t = 1$, the lowest point."
      }
     ],
     "ans": "$\\dfrac23$ s"
    }
   ],
   "marks": 8,
   "pages": [
    7,
    9
   ],
   "calc": true
  },
  {
   "id": "a6-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "A product of waves",
   "stem": "Let $h(x) = \\sin 2x - \\cos x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $h(x) = \\cos x(2\\sin x - 1)$.",
     "sol": [
      {
       "p": "Expand the double angle."
      },
      {
       "w": "$\\sin 2x = 2\\sin x\\cos x$",
       "r": "Double angle.",
       "m": "M1",
       "rules": [
        [
         "Double angle for sine",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$",
         "$\\sin 2x$"
        ]
       ],
       "y": "Put $A = B = \\theta$ in the formula for $\\sin(A + B)$."
      },
      {
       "w": "$h(x) = \\cos x(2\\sin x - 1)$",
       "r": "Take out $\\cos x$.",
       "m": "A1"
      },
      {
       "k": "At $x = 0$ both forms give $-1$."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve $h(x) = 0$ for $0 \\leq x < 2\\pi$.",
     "sol": [
      {
       "p": "Use the zero product property."
      },
      {
       "w": "$\\cos x = 0$ gives $\\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$",
       "r": "First factor.",
       "m": "M1A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "two factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$\\sin x = \\dfrac12$ gives $\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}$",
       "r": "Second factor.",
       "m": "A1A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "$0 \\leq x < 2\\pi$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "f": "[[plot -0.5 6.8 -2.4 2.4 | fn sin(2*x)-cos(x) ; 0 6.2832 | dots 0.5236,0 1.5708,0 2.618,0 4.7124,0 | pix 2 | step 1 1]]",
       "c": "The graph of $h$ meets the $x$-axis four times."
      },
      {
       "k": "There are four solutions in one turn."
      }
     ],
     "ans": "$\\dfrac{\\pi}{6}, \\dfrac{\\pi}{2}, \\dfrac{5\\pi}{6}, \\dfrac{3\\pi}{2}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the exact value of $h\\left(\\dfrac{\\pi}{4}\\right)$.",
     "sol": [
      {
       "p": "Put the angle into either form."
      },
      {
       "w": "$\\sin\\dfrac{\\pi}{2} - \\cos\\dfrac{\\pi}{4}$",
       "r": "Put the angle into the first form.",
       "m": "M1",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "exact values"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "w": "$1 - \\dfrac{\\sqrt2}{2}$",
       "r": "Use the two exact values.",
       "m": "A1"
      },
      {
       "k": "The value is about $0.293$."
      }
     ],
     "ans": "$1 - \\dfrac{\\sqrt2}{2}$"
    }
   ],
   "marks": 8,
   "pages": [
    10,
    11,
    12
   ],
   "calc": false
  }
 ]
};
