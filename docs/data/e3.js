window.UNITS=window.UNITS||{};
window.UNITS.e3={
 "id": "e3",
 "no": 3,
 "title": "Angles and Triangles",
 "pages": [
  {
   "n": 1,
   "title": "Parallel lines and transversals",
   "skills": "Parallel lines and transversals",
   "topic": "Angles",
   "uses": [],
   "goal": "Name the angles formed by a transversal and find their measures when the lines are parallel.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e3-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "When two parallel lines are cut by a transversal, corresponding angles are",
     "opts": [
      {
       "t": "equal",
       "fb": "They sit in matching positions at the two crossings.",
       "ok": true
      },
      {
       "t": "never equal",
       "fb": "With parallel lines they are always equal.",
       "ok": false
      },
      {
       "t": "complementary",
       "fb": "They do not have to add to $90^\\circ$.",
       "ok": false
      },
      {
       "t": "supplementary",
       "fb": "That is true for same-side interior angles.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Matching positions give equal angles",
       "r": "Recall the parallel lines rule."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Lines $r$ and $s$ are parallel.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]\n\nWhich angle is an alternate interior angle with $\\angle 3$?",
     "opts": [
      {
       "t": "$\\angle 2$",
       "fb": "This is at the same crossing.",
       "ok": false
      },
      {
       "t": "$\\angle 7$",
       "fb": "This corresponds to $\\angle 3$.",
       "ok": false
      },
      {
       "t": "$\\angle 6$",
       "fb": "It is between the lines on the other side of the transversal.",
       "ok": true
      },
      {
       "t": "$\\angle 5$",
       "fb": "This is on the same side as $\\angle 3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Inside the parallel lines, on opposite sides",
       "r": "Use the meaning of alternate interior."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says any two angles formed by a transversal are either equal or add to $180^\\circ$, even when the lines are not parallel. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Without parallel lines the two crossings are independent.",
       "ok": false
      },
      {
       "t": "They are always equal",
       "fb": "Vertical angles are equal but others are not.",
       "ok": false
      },
      {
       "t": "Only angles at the same crossing are sure to be related",
       "fb": "The rules linking the two crossings need parallel lines.",
       "ok": true
      },
      {
       "t": "They always add to $90^\\circ$",
       "fb": "No rule gives this.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "The crossing rules need $r \\parallel s$",
       "r": "Check the condition before using a rule."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One crossing",
     "stem": "Lines $r$ and $s$ are parallel and $\\angle 2 = 56^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\angle 1$ and $\\angle 3$.",
       "sol": [
        {
         "w": "$\\angle 1 = 180 - 56 = 124^\\circ$",
         "r": "Angles on a straight line add to $180^\\circ$.",
         "m": "A1"
        },
        {
         "w": "$\\angle 3 = 56^\\circ$",
         "r": "Vertical angles are equal.",
         "m": "A1"
        }
       ],
       "ans": "$124^\\circ$ and $56^\\circ$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $\\angle 6$ and give the reason.",
       "sol": [
        {
         "w": "$\\angle 6 = 56^\\circ$, corresponding to $\\angle 2$",
         "r": "Corresponding angles of parallel lines are equal.",
         "m": "A1"
        }
       ],
       "ans": "$56^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve for x",
     "stem": "Lines $r$ and $s$ are parallel. $\\angle 3 = (2x + 10)^\\circ$ and $\\angle 6 = (3x - 14)^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ and $\\angle 3$.",
       "sol": [
        {
         "w": "$2x + 10 = 3x - 14$",
         "r": "Alternate interior angles are equal.",
         "m": "M1"
        },
        {
         "w": "$x = 24$",
         "r": "Subtract $2x$ and add $14$.",
         "m": "A1"
        },
        {
         "w": "$\\angle 3 = 58^\\circ$",
         "r": "Put $x = 24$ into $2x + 10$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 24$, $58^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Same side",
     "stem": "Lines $r$ and $s$ are parallel. $\\angle 4 = (8y)^\\circ$ and $\\angle 6 = (5y - 2)^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $y$.",
       "sol": [
        {
         "w": "$\\angle 4$ and $\\angle 6$ are same-side interior angles, so they add to $180^\\circ$",
         "r": "Name the pair first.",
         "m": "R1"
        },
        {
         "w": "$8y + 5y - 2 = 180$",
         "r": "Write the equation.",
         "m": "M1"
        },
        {
         "w": "$y = 14$",
         "r": "Add $2$, then divide by $13$.",
         "m": "A1"
        }
       ],
       "ans": "$y = 14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\angle 1$.",
       "sol": [
        {
         "w": "$\\angle 4 = 112^\\circ$",
         "r": "Put $y = 14$ into $8y$.",
         "m": "M1"
        },
        {
         "w": "$\\angle 1 = 112^\\circ$",
         "r": "$\\angle 1$ and $\\angle 4$ are vertical angles.",
         "m": "A1"
        }
       ],
       "ans": "$112^\\circ$"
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
   "title": "Angles of triangles",
   "skills": "Angles of triangles",
   "topic": "Angles",
   "uses": [
    1
   ],
   "goal": "Use the $180^\\circ$ angle sum and the exterior angle rule.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e3-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The angles of a triangle add to",
     "opts": [
      {
       "t": "$180^\\circ$",
       "fb": "This holds for every triangle.",
       "ok": true
      },
      {
       "t": "$360^\\circ$",
       "fb": "That is for a quadrilateral.",
       "ok": false
      },
      {
       "t": "$90^\\circ$",
       "fb": "That is the sum of the two acute angles of a right triangle.",
       "ok": false
      },
      {
       "t": "a different number for each triangle",
       "fb": "The sum is fixed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Sum of interior angles $= 180^\\circ$",
       "r": "Recall the triangle angle sum."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p2-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "An exterior angle of a triangle equals",
     "opts": [
      {
       "t": "half of the angle opposite",
       "fb": "No rule says this.",
       "ok": false
      },
      {
       "t": "the sum of all three interior angles",
       "fb": "That is $180^\\circ$.",
       "ok": false
      },
      {
       "t": "the interior angle next to it",
       "fb": "The two add to $180^\\circ$.",
       "ok": false
      },
      {
       "t": "the sum of the two angles that are not next to it",
       "fb": "These are called the remote interior angles.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Exterior $=$ sum of the remote interior angles",
       "r": "Recall the exterior angle rule."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A right triangle has one angle $35^\\circ$. A student says the third angle is $145^\\circ$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$145 + 90 + 35$ is over $180$.",
       "ok": false
      },
      {
       "t": "The third angle is $90^\\circ$",
       "fb": "The right angle is already counted.",
       "ok": false
      },
      {
       "t": "The $90^\\circ$ angle must be subtracted too: it is $55^\\circ$",
       "fb": "$180 - 90 - 35 = 55$.",
       "ok": true
      },
      {
       "t": "The third angle is $35^\\circ$",
       "fb": "Then the sum is only $160^\\circ$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$180 - 90 - 35 = 55$",
       "r": "Subtract both known angles."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Missing angle",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A triangle has angles $38^\\circ$, $117^\\circ$ and $x^\\circ$. Find $x$.",
       "sol": [
        {
         "w": "$x + 38 + 117 = 180$",
         "r": "The angles add to $180^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$x = 25$",
         "r": "Subtract $155$.",
         "m": "A1"
        }
       ],
       "ans": "$25$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "An exterior angle is next to the $117^\\circ$ angle. Find it.",
       "sol": [
        {
         "w": "$180 - 117 = 63^\\circ$",
         "r": "Angles on a straight line add to $180^\\circ$.",
         "m": "A1"
        }
       ],
       "ans": "$63^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exterior angle",
     "stem": "The two remote interior angles of a triangle are $2x^\\circ$ and $(3x - 8)^\\circ$. The exterior angle is $(4x + 17)^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ and the exterior angle.",
       "sol": [
        {
         "w": "$2x + 3x - 8 = 4x + 17$",
         "r": "The exterior angle is the sum of the remote angles.",
         "m": "M1"
        },
        {
         "w": "$x = 25$",
         "r": "Subtract $4x$ and add $8$.",
         "m": "A1"
        },
        {
         "w": "$4(25) + 17 = 117^\\circ$",
         "r": "Put $x = 25$ into the exterior angle.",
         "m": "A1"
        }
       ],
       "ans": "$x = 25$, $117^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A ratio",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The acute angles of a right triangle are in the ratio $4 : 11$. Find the smaller angle.",
       "sol": [
        {
         "w": "$4k + 11k = 90$",
         "r": "The two acute angles add to $90^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$k = 6$",
         "r": "Divide by $15$.",
         "m": "M1"
        },
        {
         "w": "$24^\\circ$",
         "r": "Multiply $4$ by $6$.",
         "m": "A1"
        }
       ],
       "ans": "$24^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Can a triangle have two obtuse angles? Explain.",
       "sol": [
        {
         "w": "Two obtuse angles add to more than $180^\\circ$",
         "r": "Compare with the angle sum.",
         "m": "M1"
        },
        {
         "w": "No",
         "r": "The total would already be too large.",
         "m": "R1"
        }
       ],
       "ans": "No"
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
   "title": "Angles of polygons",
   "skills": "Angles of polygons",
   "topic": "Angles",
   "uses": [
    2
   ],
   "goal": "Find interior angle sums and exterior angles of polygons.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The interior angles of a polygon with $n$ sides add to",
     "opts": [
      {
       "t": "$n \\cdot 180^\\circ$",
       "fb": "This counts two triangles too many.",
       "ok": false
      },
      {
       "t": "$360^\\circ$",
       "fb": "That is the exterior angle sum.",
       "ok": false
      },
      {
       "t": "$(n - 1) \\cdot 180^\\circ$",
       "fb": "This counts one triangle too many.",
       "ok": false
      },
      {
       "t": "$(n - 2) \\cdot 180^\\circ$",
       "fb": "The polygon splits into $n - 2$ triangles.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$S = (n - 2) \\cdot 180^\\circ$",
       "r": "Recall the polygon angle sum."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polygon gets more sides. What happens to the sum of its exterior angles?",
     "opts": [
      {
       "t": "It grows by $180^\\circ$ each time",
       "fb": "That is the interior sum.",
       "ok": false
      },
      {
       "t": "It stays $360^\\circ$",
       "fb": "One exterior angle at each vertex always makes a full turn.",
       "ok": true
      },
      {
       "t": "It gets smaller",
       "fb": "Each angle may shrink but the total does not.",
       "ok": false
      },
      {
       "t": "It depends on the side lengths",
       "fb": "Lengths do not change the turn.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Exterior angle sum $= 360^\\circ$",
       "r": "Walk once around the polygon."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says each angle of a regular pentagon is $540^\\circ$. What is wrong?",
     "opts": [
      {
       "t": "$540^\\circ$ is the total, so each angle is $108^\\circ$",
       "fb": "Divide by the $5$ equal angles.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "One angle cannot exceed $360^\\circ$.",
       "ok": false
      },
      {
       "t": "Each angle is $72^\\circ$",
       "fb": "That is the exterior angle.",
       "ok": false
      },
      {
       "t": "Each angle is $180^\\circ$",
       "fb": "A pentagon's angles are less than that.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$540 \\div 5 = 108$",
       "r": "Divide the sum by the number of angles."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Angle sum",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the sum of the interior angles of an octagon.",
       "sol": [
        {
         "w": "$S = (8 - 2) \\cdot 180$",
         "r": "Use $n = 8$.",
         "m": "M1"
        },
        {
         "w": "$S = 1080^\\circ$",
         "r": "Work out the product.",
         "m": "A1"
        }
       ],
       "ans": "$1080^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find one exterior angle of a regular octagon.",
       "sol": [
        {
         "w": "$360 \\div 8$",
         "r": "Share the full turn equally.",
         "m": "M1"
        },
        {
         "w": "$45^\\circ$",
         "r": "Work out the quotient.",
         "m": "A1"
        }
       ],
       "ans": "$45^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Missing angle",
     "stem": "A hexagon has five angles of $144^\\circ$, $90^\\circ$, $132^\\circ$, $108^\\circ$ and $121^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the sixth angle.",
       "sol": [
        {
         "w": "$S = (6 - 2) \\cdot 180 = 720^\\circ$",
         "r": "Find the angle sum first.",
         "m": "M1"
        },
        {
         "w": "$144 + 90 + 132 + 108 + 121 = 595$",
         "r": "Add the known angles.",
         "m": "M1"
        },
        {
         "w": "$125^\\circ$",
         "r": "Subtract from $720$.",
         "m": "A1"
        }
       ],
       "ans": "$125^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the number of sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Each interior angle of a regular polygon is $156^\\circ$. How many sides does it have?",
       "sol": [
        {
         "h": "Method 1: Exterior angles"
        },
        {
         "w": "Exterior angle $= 24^\\circ$",
         "r": "Subtract $156$ from $180$.",
         "m": "M1"
        },
        {
         "w": "$n = \\dfrac{360}{24}$",
         "r": "Exterior angles add to $360^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$n = 15$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "h": "Method 2: Interior sum"
        },
        {
         "w": "$(n - 2) \\cdot 180 = 156n$",
         "r": "Write the sum two ways.",
         "m": "M1"
        },
        {
         "w": "$24n = 360$",
         "r": "Multiply out and collect $n$.",
         "m": "M1"
        },
        {
         "w": "$n = 15$",
         "r": "Divide by $24$.",
         "m": "A1"
        }
       ],
       "ans": "$15$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The angles of a quadrilateral are $x$, $2x$, $2x$ and $(x + 30)$ degrees. Find the largest.",
       "sol": [
        {
         "w": "$6x + 30 = 360$",
         "r": "A quadrilateral has angle sum $360^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$x = 55$",
         "r": "Subtract $30$, then divide by $6$.",
         "m": "A1"
        },
        {
         "w": "$110^\\circ$",
         "r": "The largest is $2x$.",
         "m": "A1"
        }
       ],
       "ans": "$110^\\circ$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Similar triangles",
   "skills": "Using similar triangles",
   "topic": "Similarity",
   "uses": [
    2,
    "e2.6"
   ],
   "goal": "Use matching angles to show triangles are similar, then find lengths you cannot measure.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e3-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two triangles are similar if",
     "opts": [
      {
       "t": "one angle of one equals one angle of the other",
       "fb": "One pair of angles is not enough.",
       "ok": false
      },
      {
       "t": "they have one equal side",
       "fb": "A single side fixes no shape.",
       "ok": false
      },
      {
       "t": "two angles of one equal two angles of the other",
       "fb": "The third angles must then match too.",
       "ok": true
      },
      {
       "t": "both have a $90^\\circ$ angle",
       "fb": "Another pair of angles is needed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Two pairs of equal angles are enough",
       "r": "Recall the angle-angle rule."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "One triangle has angles $50^\\circ$ and $60^\\circ$. Another has $60^\\circ$ and $70^\\circ$. Are they similar?",
     "opts": [
      {
       "t": "Yes",
       "fb": "The third angle of the first is $70^\\circ$.",
       "ok": true
      },
      {
       "t": "Not enough information",
       "fb": "Two angles fix the third.",
       "ok": false
      },
      {
       "t": "Only if the sides are equal",
       "fb": "Similar triangles can differ in size.",
       "ok": false
      },
      {
       "t": "No, the angles listed differ",
       "fb": "Find the third angle of each first.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$180 - 50 - 60 = 70$",
       "r": "Find the missing angle."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Triangles have angles $90^\\circ, 41^\\circ$ and $90^\\circ, 48^\\circ$. A student says they are similar because both are right triangles. What is wrong?",
     "opts": [
      {
       "t": "The acute angles do not match: $41, 49$ against $48, 42$",
       "fb": "All three angles must match.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "One shared angle is not enough.",
       "ok": false
      },
      {
       "t": "The sides must be equal",
       "fb": "Sides only need to be proportional.",
       "ok": false
      },
      {
       "t": "Right triangles are never similar",
       "fb": "They are when an acute angle matches.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$49 \\ne 48$",
       "r": "Compare all the angles."
      }
     ],
     "marks": 1
    },
    {
     "id": "e3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Check the angles",
     "stem": "Triangle $A$ has angles $34^\\circ$ and $79^\\circ$. Triangle $B$ has angles $79^\\circ$ and $67^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Are the triangles similar? Explain.",
       "sol": [
        {
         "w": "Third angle of $A$: $180 - 34 - 79 = 67^\\circ$",
         "r": "Use the angle sum.",
         "m": "M1"
        },
        {
         "w": "Third angle of $B$: $34^\\circ$",
         "r": "Do the same for $B$.",
         "m": "A1"
        },
        {
         "w": "Similar, because all angles match",
         "r": "Two matching pairs are enough.",
         "m": "R1"
        }
       ],
       "ans": "Similar"
      }
     ],
     "marks": 3
    },
    {
     "id": "e3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A tree",
     "stem": "A $1.5$ m stick casts a $2$ m shadow. At the same time a tree casts a $14$ m shadow.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the height of the tree.",
       "sol": [
        {
         "w": "The two triangles are similar: each has a right angle and the same sun angle",
         "r": "Explain why a proportion applies.",
         "m": "R1"
        },
        {
         "w": "$\\dfrac{h}{14} = \\dfrac{1.5}{2}$",
         "r": "Match height with shadow.",
         "m": "M1"
        },
        {
         "w": "$h = 10.5$ m",
         "r": "Multiply by $14$.",
         "m": "A1"
        }
       ],
       "ans": "$10.5$ m"
      }
     ],
     "marks": 3
    },
    {
     "id": "e3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Across a river",
     "stem": "[[plot -1 11 -2 7 | bare | seg 0,0 3,0 | seg 3,0 3,1.5 | seg 0,0 9,4.5 | seg 9,4.5 9,0 | seg 3,0 9,0 | name -0.5,-0.3 A | name 2.9,-0.7 B | name 2.6,2.0 C | name 9.2,-0.7 E | name 9.3,4.7 D]]\n\nIn the diagram, $AB = 40$ m, $BC = 25$ m and $BE = 80$ m. $BC$ and $ED$ are both perpendicular to $AE$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why triangles $ABC$ and $AED$ are similar.",
       "sol": [
        {
         "w": "They share $\\angle A$",
         "r": "Look for a common angle.",
         "m": "A1"
        },
        {
         "w": "Each has a right angle, so two angle pairs match",
         "r": "Use the angle-angle rule.",
         "m": "R1"
        }
       ],
       "ans": "Angle-angle"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $ED$.",
       "sol": [
        {
         "w": "$AE = 40 + 80 = 120$ m",
         "r": "Use the whole base of the larger triangle.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{ED}{25} = \\dfrac{120}{40}$",
         "r": "Match heights with bases.",
         "m": "M1"
        },
        {
         "w": "$ED = 75$ m",
         "r": "Multiply by $25$.",
         "m": "A1"
        }
       ],
       "ans": "$75$ m"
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
   "id": "e3-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Two parallel lines are cut by a transversal. Corresponding angles are",
   "opts": [
    {
     "t": "equal",
     "fb": "They sit in matching positions.",
     "ok": true
    },
    {
     "t": "supplementary",
     "fb": "That is true of same-side interior angles.",
     "ok": false
    },
    {
     "t": "never equal",
     "fb": "Parallel lines make them equal.",
     "ok": false
    },
    {
     "t": "complementary",
     "fb": "They need not add to $90^\\circ$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Matching positions",
     "r": "Recall the parallel line rules."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e3-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The sum of the interior angles of a hexagon is found from",
   "opts": [
    {
     "t": "$360^\\circ \\div 6$",
     "fb": "That is one exterior angle of a regular hexagon.",
     "ok": false
    },
    {
     "t": "$6 \\cdot 180^\\circ$",
     "fb": "That counts angles at the center too.",
     "ok": false
    },
    {
     "t": "$(6 - 1) \\cdot 180^\\circ$",
     "fb": "Subtract $2$, not $1$.",
     "ok": false
    },
    {
     "t": "$(6 - 2) \\cdot 180^\\circ$",
     "fb": "A hexagon splits into $4$ triangles.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$4 \\cdot 180 = 720$",
     "r": "Count the triangles."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e3-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Triangle angles",
   "stem": "The angles of a triangle are $x^\\circ$, $(x + 20)^\\circ$ and $(2x - 12)^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the three angles.",
     "sol": [
      {
       "w": "$x + x + 20 + 2x - 12 = 180$",
       "r": "Angles of a triangle add to $180$.",
       "m": "M1"
      },
      {
       "w": "$4x = 172$, so $x = 43$",
       "r": "Collect terms and solve.",
       "m": "M1"
      },
      {
       "w": "$43^\\circ, 63^\\circ, 74^\\circ$",
       "r": "Put $x$ into each angle.",
       "m": "A1"
      }
     ],
     "ans": "$43^\\circ, 63^\\circ, 74^\\circ$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e3-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Regular polygon",
   "stem": "A regular polygon has interior angles of $140^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find one exterior angle.",
     "sol": [
      {
       "w": "$180 - 140$",
       "r": "Angles on a straight line.",
       "m": "M1"
      },
      {
       "w": "$40^\\circ$",
       "r": "Work out the difference.",
       "m": "A1"
      }
     ],
     "ans": "$40^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many sides does it have?",
     "sol": [
      {
       "w": "$n = \\dfrac{360}{40}$",
       "r": "Exterior angles add to $360$.",
       "m": "M1"
      },
      {
       "w": "$9$ sides",
       "r": "Work out the quotient.",
       "m": "A1"
      }
     ],
     "ans": "$9$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    3
   ],
   "calc": false
  },
  {
   "id": "e3-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "Shadows",
   "stem": "At the same time of day, a $1.6$ m girl casts a $2.4$ m shadow and a tree casts a $10.5$ m shadow.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Why are the two triangles similar?",
     "sol": [
      {
       "w": "Both have a right angle at the ground",
       "r": "Compare the first pair of angles.",
       "m": "M1"
      },
      {
       "w": "The sun's rays make equal angles, so angle-angle applies",
       "r": "Give the second pair and the rule.",
       "m": "R1"
      }
     ],
     "ans": "Angle-angle similarity"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How tall is the tree?",
     "sol": [
      {
       "w": "$\\dfrac{h}{10.5} = \\dfrac{1.6}{2.4}$",
       "r": "Match height with shadow.",
       "m": "M1"
      },
      {
       "w": "$h = 7$ m",
       "r": "Solve the proportion.",
       "m": "A1"
      }
     ],
     "ans": "$7$ m"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  }
 ]
};
