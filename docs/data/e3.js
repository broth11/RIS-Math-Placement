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
     "stem": "When two parallel lines are cut by a transversal, corresponding angles are\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 0,4 10,4 | seg 1,-2.5 8.5,6.875 | para 7,0 10,0 | para 8,4 10,4 | ang 6.2,4 10,4 8.5,6.875 1 | ang 3,0 10,0 6.2,4 2]]",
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
       "f": "[[geo auto 260 170 | seg 0,0 10,0 | seg 0,3 10,5 | seg 1,-2.5 8.5,6.875 | ang 6.65,4.33 10,5 8.5,6.875 1 | ang 3,0 10,0 6.2,4 2]]",
       "c": "These lines are not parallel, so angles 1 and 2 are not equal, and they do not add to 180° either."
      },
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
       "f": "[[geo auto | poly 0,0 8,0 5.264,7.518 | ang 0,0 5.264,7.518 8,0 a | ang 8,0 0,0 5.264,7.518 b | ang 5.264,7.518 8,0 0,0 c]]",
       "c": "a + b + c = 180° in every triangle."
      },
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
     "stem": "An exterior angle of a triangle equals\n\n[[geo auto | poly 0,0 8,0 4.802,6.858 | seg 8,0 11.5,0 | ang 0,0 8,0 4.802,6.858 1 | ang 4.802,6.858 0,0 8,0 2 | ang 8,0 11.5,0 4.802,6.858 4 | ang 8,0 0,0 4.802,6.858 3]]",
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
     "stem": "A right triangle has one angle $35^\\circ$. A student says the third angle is $145^\\circ$. What is wrong?\n\n[[geo auto | poly 0,0 8,0 8,5.602 | rt 8,0 0,0 8,5.602 | ang 0,0 8,5.602 8,0 35° | ang 8,5.602 8,0 0,0 ?]]",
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
       "text": "A triangle has angles $38^\\circ$, $117^\\circ$ and $x^\\circ$. Find $x$.\n\n[[geo auto | poly 0,0 10,0 3.738,2.92 | ang 0,0 3.738,2.92 10,0 38° | ang 10,0 0,0 3.738,2.92 x° | ang 3.738,2.92 10,0 0,0 117°]]",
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
         "f": "[[geo auto | poly 0,0 10,0 3.738,2.92 | seg 3.738,2.92 5.98,4.672 | ang 3.738,2.92 0,0 10,0 117° | ang 3.738,2.92 10,0 5.98,4.672 ?]]",
         "c": "Extend one side past the 117° corner. The two angles make a straight line."
        },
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
     "stem": "The two remote interior angles of a triangle are $2x^\\circ$ and $(3x - 8)^\\circ$. The exterior angle is $(4x + 17)^\\circ$.\n\n[[geo auto 330 230 | poly 0,0 8,0 4.978,5.932 | seg 8,0 11.5,0 | ang 0,0 8,0 4.978,5.932 2x° | ang 4.978,5.932 0,0 8,0 (3x − 8)° | ang 8,0 11.5,0 4.978,5.932 (4x + 17)°]]",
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
         "f": "[[geo auto | poly 0,0 4.5,0 4.5,10.107 | rt 4.5,0 0,0 4.5,10.107 | ang 0,0 4.5,10.107 4.5,0 11k | ang 4.5,10.107 4.5,0 0,0 4k]]",
         "c": "Call the two acute angles 4k and 11k."
        },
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
       "f": "[[geo auto 200 180 | poly -2.5,-4.33 2.5,-4.33 5,0 2.5,4.33 -2.5,4.33 -5,0 | dash -2.5,-4.33 5,0 | dash -2.5,-4.33 2.5,4.33 | dash -2.5,-4.33 -2.5,4.33]]",
       "c": "A polygon with 6 sides splits into 6 − 2 = 4 triangles from one corner, and each triangle has 180°."
      },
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
       "f": "[[geo auto 200 180 | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | dash -2.939,-4.045 -2.303,-6.002 | ang -2.939,-4.045 -2.303,-6.002 2.939,-4.045 | dash 2.939,-4.045 4.996,-4.045 | ang 2.939,-4.045 4.996,-4.045 4.755,1.545 | dash 4.755,1.545 5.391,3.502 | ang 4.755,1.545 5.391,3.502 0,5 | dash 0,5 -1.664,6.209 | ang 0,5 -1.664,6.209 -4.755,1.545 | dash -4.755,1.545 -6.419,0.336 | ang -4.755,1.545 -6.419,0.336 -2.939,-4.045]]",
       "c": "Walking once around the polygon turns you through all the exterior angles: one full turn, 360°."
      },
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
     "stem": "A student says each angle of a regular pentagon is $540^\\circ$. What is wrong?\n\n[[geo auto 200 170 | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | ang -2.939,-4.045 -4.755,1.545 2.939,-4.045 ? | ang 2.939,-4.045 -2.939,-4.045 4.755,1.545 ? | ang 4.755,1.545 2.939,-4.045 0,5 ? | ang 0,5 4.755,1.545 -4.755,1.545 ? | ang -4.755,1.545 0,5 -2.939,-4.045 ?]]",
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
         "f": "[[geo auto 200 180 | poly -1.913,-4.619 1.913,-4.619 4.619,-1.913 4.619,1.913 1.913,4.619 -1.913,4.619 -4.619,1.913 -4.619,-1.913 | dash -1.913,-4.619 4.619,-1.913 | dash -1.913,-4.619 4.619,1.913 | dash -1.913,-4.619 1.913,4.619 | dash -1.913,-4.619 -1.913,4.619 | dash -1.913,-4.619 -4.619,1.913]]",
         "c": "An octagon splits into 8 − 2 = 6 triangles."
        },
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
         "f": "[[geo auto 200 180 | poly -1.913,-4.619 1.913,-4.619 4.619,-1.913 4.619,1.913 1.913,4.619 -1.913,4.619 -4.619,1.913 -4.619,-1.913 | dash 1.913,-4.619 4.974,-4.619 | ang 1.913,-4.619 4.974,-4.619 4.619,-1.913 ?]]",
         "c": "An exterior angle is between one side and the next side extended."
        },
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
     "stem": "A hexagon has five angles of $144^\\circ$, $90^\\circ$, $132^\\circ$, $108^\\circ$ and $121^\\circ$.\n\n[[geo auto 280 230 | poly 0,0 5,0 5,3 2.473,5.275 -0.991,3.275 -1.035,0.752 | ang 0,0 -1.035,0.752 5,0 144° | ang 5,0 0,0 5,3 90° | ang 5,3 5,0 2.473,5.275 132° | ang 2.473,5.275 5,3 -0.991,3.275 108° | ang -0.991,3.275 2.473,5.275 -1.035,0.752 121° | ang -1.035,0.752 -0.991,3.275 0,0 ?]]",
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
         "f": "[[geo auto 200 190 | poly -1.04,-4.891 1.04,-4.891 2.939,-4.045 4.33,-2.5 4.973,-0.523 4.755,1.545 3.716,3.346 2.034,4.568 0,5 -2.034,4.568 -3.716,3.346 -4.755,1.545 -4.973,-0.523 -4.33,-2.5 -2.939,-4.045 | ang 1.04,-4.891 -1.04,-4.891 2.939,-4.045 156° | dash 1.04,-4.891 2.912,-4.891 | ang 1.04,-4.891 2.912,-4.891 2.939,-4.045]]",
         "c": "Extend one side. The exterior angle is 180° − 156° = 24°."
        },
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
       "text": "The angles of a quadrilateral are $x$, $2x$, $2x$ and $(x + 30)$ degrees. Find the largest.\n\n[[geo auto 260 200 | poly 0,0 6,0 7.71,4.698 4.926,7.035 | ang 0,0 4.926,7.035 6,0 x° | ang 6,0 0,0 7.71,4.698 2x° | ang 7.71,4.698 6,0 4.926,7.035 2x° | ang 4.926,7.035 7.71,4.698 0,0 (x + 30)°]]",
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
       "f": "[[geo auto 320 180 | poly 0,0 5,0 2.962,3.53 | ang 0,0 2.962,3.53 5,0 50° | ang 5,0 0,0 2.962,3.53 60° | poly 8,0 16,0 12.739,5.648 | ang 8,0 12.739,5.648 16,0 50° | ang 16,0 8,0 12.739,5.648 60°]]",
       "c": "Two pairs of equal angles, so the triangles have the same shape."
      },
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
     "stem": "One triangle has angles $50^\\circ$ and $60^\\circ$. Another has $60^\\circ$ and $70^\\circ$. Are they similar?\n\n[[geo auto 320 180 | poly 0,0 7,0 4.147,4.942 | ang 0,0 4.147,4.942 7,0 50° | ang 7,0 0,0 4.147,4.942 60° | poly 10,0 17,0 14.293,7.436 | ang 10,0 14.293,7.436 17,0 60° | ang 17,0 10,0 14.293,7.436 70°]]",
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
     "stem": "Triangles have angles $90^\\circ, 41^\\circ$ and $90^\\circ, 48^\\circ$. A student says they are similar because both are right triangles. What is wrong?\n\n[[geo auto 320 180 | poly 0,0 7,0 7,6.085 | rt 7,0 0,0 7,6.085 | ang 0,0 7,6.085 7,0 41° | poly 11,0 17.5,0 17.5,7.219 | rt 17.5,0 11,0 17.5,7.219 | ang 11,0 17.5,7.219 17.5,0 48°]]",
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
     "stem": "Triangle $A$ has angles $34^\\circ$ and $79^\\circ$. Triangle $B$ has angles $79^\\circ$ and $67^\\circ$.\n\n[[geo auto 320 180 | poly 0,0 8,0 7.073,4.771 | ang 0,0 7.073,4.771 8,0 34° | ang 8,0 0,0 7.073,4.771 79° | poly 11,0 18,0 15.801,11.311 | ang 11,0 15.801,11.311 18,0 67° | ang 18,0 11,0 15.801,11.311 79° | name 4,-2.6 A | name 14.5,-2.6 B]]",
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
     "stem": "A $1.5$ m stick casts a $2$ m shadow. At the same time a tree casts a $14$ m shadow.\n\n[[geo auto 320 180 | poly 0,0 3,0 3,2.25 | rt 3,0 0,0 3,2.25 | side 3,0 0,0 2 m | side 3,2.25 3,0 1.5 m | poly 6,0 17,0 17,8.25 | rt 17,0 6,0 17,8.25 | side 17,0 6,0 14 m | side 17,8.25 17,0 h]]",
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
     "stem": "[[geo auto 340 210 | poly 0,0 12,0 12,7.5 | seg 4,0 4,2.5 | rt 4,0 12,0 4,2.5 | rt 12,0 0,0 12,7.5 | side 4,0 0,0 40 m | side 12,0 4,0 80 m | side 4,2.5 4,0 25 m | tag 0,0 w A | tag 4,0 s B | tag 4,2.5 nw C | tag 12,0 se E | tag 12,7.5 ne D]]\n\nIn the diagram, $AB = 40$ m, $BC = 25$ m and $BE = 80$ m. $BC$ and $ED$ are both perpendicular to $AE$.",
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
   "id": "e3-a-s-m1",
   "type": "mcq",
   "kind": "Same side",
   "stem": "The two lines are parallel. The angle marked $?$ measures\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 0,4 10,4 | seg 1.834,-2.5 6.031,6.5 | para 8,0 10,0 | para 8,4 10,4 | ang 3,0 10,0 4.865,4 65° | ang 4.865,4 3,0 10,4 ?]]",
   "opts": [
    {
     "t": "$65^\\circ$",
     "fb": "The two angles are equal only when they are corresponding or alternate angles.",
     "ok": false
    },
    {
     "t": "$25^\\circ$",
     "fb": "The two angles add to $180^\\circ$, not $90^\\circ$.",
     "ok": false
    },
    {
     "t": "$115^\\circ$",
     "fb": "Same-side interior angles add to $180^\\circ$.",
     "ok": true
    },
    {
     "t": "$295^\\circ$",
     "fb": "That is $360^\\circ - 65^\\circ$. The angle is on one side of a straight line.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$65 + {?} = 180$",
     "r": "The two angles are same-side interior angles."
    },
    {
     "w": "${?} = 115$",
     "r": "Subtract $65$ from both sides."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-m2",
   "type": "mcq",
   "kind": "Third angle",
   "stem": "Two angles of a triangle measure $48^\\circ$ and $67^\\circ$. The third angle measures",
   "opts": [
    {
     "t": "$115^\\circ$",
     "fb": "That is $48 + 67$. Subtract it from $180^\\circ$.",
     "ok": false
    },
    {
     "t": "$19^\\circ$",
     "fb": "Subtract both angles from $180^\\circ$.",
     "ok": false
    },
    {
     "t": "$65^\\circ$",
     "fb": "$180 - 48 - 67 = 65$.",
     "ok": true
    },
    {
     "t": "$245^\\circ$",
     "fb": "The angles of a triangle add to $180^\\circ$, not $360^\\circ$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[geo auto | poly 0,0 10,0 5.956,6.615 | ang 0,0 5.956,6.615 10,0 48° | ang 10,0 0,0 5.956,6.615 ? | ang 5.956,6.615 10,0 0,0 67°]]",
     "c": ""
    },
    {
     "w": "$180^\\circ - 48^\\circ - 67^\\circ = 65^\\circ$",
     "r": "The three angles add to $180^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-m3",
   "type": "mcq",
   "kind": "Octagon",
   "stem": "The sum of the interior angles of an octagon is",
   "opts": [
    {
     "t": "$1080^\\circ$",
     "fb": "$(8 - 2) \\cdot 180 = 1080$.",
     "ok": true
    },
    {
     "t": "$135^\\circ$",
     "fb": "That is one angle of a regular octagon.",
     "ok": false
    },
    {
     "t": "$1440^\\circ$",
     "fb": "Subtract $2$ from the number of sides first.",
     "ok": false
    },
    {
     "t": "$360^\\circ$",
     "fb": "That is the sum of the exterior angles.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$S = (n - 2) \\cdot 180^\\circ$",
     "r": "Write the angle sum rule."
    },
    {
     "w": "$S = (8 - 2) \\cdot 180^\\circ = 1080^\\circ$",
     "r": "An octagon has $n = 8$ sides."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-m4",
   "type": "mcq",
   "kind": "Similar or not",
   "stem": "A triangle has angles of $40^\\circ$ and $75^\\circ$. A triangle with which two angles is similar to it?",
   "opts": [
    {
     "t": "$75^\\circ$ and $65^\\circ$",
     "fb": "Its third angle is $40^\\circ$, so two pairs of angles match.",
     "ok": true
    },
    {
     "t": "$65^\\circ$ and $55^\\circ$",
     "fb": "Neither $40^\\circ$ nor $75^\\circ$ appears.",
     "ok": false
    },
    {
     "t": "$40^\\circ$ and $55^\\circ$",
     "fb": "Its third angle is $85^\\circ$.",
     "ok": false
    },
    {
     "t": "$75^\\circ$ and $50^\\circ$",
     "fb": "Its third angle is $55^\\circ$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ$",
     "r": "Find the third angle of the first triangle."
    },
    {
     "w": "Its angles are $40^\\circ$, $65^\\circ$ and $75^\\circ$",
     "r": "A similar triangle has the same three angles."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Alternate angles",
   "stem": "The two lines are parallel.\n\n[[geo auto 300 200 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.33,-2.5 4.742,6.5 | para 8,0 10,0 | para 8,4 10,4 | ang 3,0 10,0 4.072,4 (3x + 15)° | ang 4.072,4 0,4 3,0 (5x − 25)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$ and the size of the two marked angles.",
     "sol": [
      {
       "w": "$3x + 15 = 5x - 25$",
       "r": "Alternate interior angles are equal.",
       "m": "M1"
      },
      {
       "w": "$40 = 2x$, so $x = 20$",
       "r": "Subtract $3x$, add $25$, then divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$3(20) + 15 = 75^\\circ$",
       "r": "Put $x = 20$ into one of the angles.",
       "m": "A1"
      }
     ],
     "ans": "$x = 20$, both angles $75^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the other angle that makes a straight line with the lower marked angle.",
     "sol": [
      {
       "w": "$180^\\circ - 75^\\circ = 105^\\circ$",
       "r": "Angles on a straight line add to $180^\\circ$.",
       "m": "A1"
      }
     ],
     "ans": "$105^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Three angles",
   "stem": "The angles of a triangle are $x^\\circ$, $(x + 10)^\\circ$ and $(2x - 30)^\\circ$.\n\n[[geo auto 320 220 | poly 0,0 10,0 4.679,5.576 | ang 0,0 4.679,5.576 10,0 x° | ang 10,0 0,0 4.679,5.576 (x + 10)° | ang 4.679,5.576 10,0 0,0 (2x − 30)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the three angles.",
     "sol": [
      {
       "w": "$x + (x + 10) + (2x - 30) = 180$",
       "r": "The angles of a triangle add to $180^\\circ$.",
       "m": "M1"
      },
      {
       "w": "$4x - 20 = 180$, so $x = 50$",
       "r": "Collect like terms, add $20$, then divide by $4$.",
       "m": "A1"
      },
      {
       "w": "$50^\\circ$, $60^\\circ$, $70^\\circ$",
       "r": "Put $x = 50$ into each angle.",
       "m": "A1"
      }
     ],
     "ans": "$50^\\circ$, $60^\\circ$, $70^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is the triangle acute, right or obtuse?",
     "sol": [
      {
       "w": "Acute, because all three angles are less than $90^\\circ$",
       "r": "Compare the largest angle with $90^\\circ$.",
       "m": "R1"
      }
     ],
     "ans": "Acute"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Hexagon angles",
   "stem": "Five angles of a hexagon measure $100^\\circ$, $105^\\circ$, $125^\\circ$, $130^\\circ$ and $140^\\circ$.\n\n[[geo auto 240 210 | poly 0,0 5,0 7.5,4 5,8 0,8.5 -2.5,4 | name 2.5,4 6 sides]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the sum of the interior angles of a hexagon.",
     "sol": [
      {
       "w": "$(6 - 2) \\cdot 180^\\circ$",
       "r": "Use $(n - 2) \\cdot 180^\\circ$ with $n = 6$.",
       "m": "M1"
      },
      {
       "w": "$720^\\circ$",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$720^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the sixth angle.",
     "sol": [
      {
       "w": "$720 - (100 + 105 + 125 + 130 + 140)$",
       "r": "Take the five known angles from the sum.",
       "m": "M1"
      },
      {
       "w": "$720 - 600 = 120^\\circ$",
       "r": "Work out the difference.",
       "m": "A1"
      }
     ],
     "ans": "$120^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Flagpole shadow",
   "stem": "At the same time of day, a $1.5$ m student casts a $2$ m shadow and a flagpole casts a $12$ m shadow.\n\n[[geo auto 320 180 | poly 0,0 2,0 2,1.5 | rt 2,0 0,0 2,1.5 | side 2,0 0,0 2 m | side 2,1.5 2,0 1.5 m | poly 5,0 17,0 17,9 | rt 17,0 5,0 17,9 | side 17,0 5,0 12 m | side 17,9 17,0 h]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Explain why the two triangles are similar.",
     "sol": [
      {
       "w": "Both have a right angle at the ground",
       "r": "Name the first pair of equal angles.",
       "m": "M1"
      },
      {
       "w": "The sun's rays make the same angle with the ground, so two pairs of angles are equal",
       "r": "Name the second pair and conclude.",
       "m": "R1"
      }
     ],
     "ans": "They have two pairs of equal angles"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the height of the flagpole.",
     "sol": [
      {
       "w": "$\\dfrac{h}{1.5} = \\dfrac{12}{2}$",
       "r": "Matching sides of similar triangles are in proportion.",
       "m": "M1"
      },
      {
       "w": "$h = 9$ m",
       "r": "Multiply both sides by $1.5$.",
       "m": "A1"
      }
     ],
     "ans": "$9$ m"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Between parallel lines",
   "stem": "The two horizontal lines are parallel. Two straight paths from point $P$ cross to the lower line.\n\n[[geo auto 320 200 | seg 0,0 11,0 | seg 0,4 11,4 | para 10,0 11,0 | para 10,4 11,4 | seg 2.2,0 5,4 | seg 5,4 9,0 | ang 2.2,0 9,0 5,4 55° | ang 9,0 5,4 2.2,0 45° | tag 5,4 n P | tag 2.2,0 s Q | tag 9,0 s R]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle between $PQ$ and the upper line, on the left of $P$.",
     "sol": [
      {
       "w": "It is an alternate interior angle to $\\angle PQR$",
       "r": "Use the transversal $PQ$.",
       "m": "M1"
      },
      {
       "w": "$55^\\circ$",
       "r": "Alternate interior angles of parallel lines are equal.",
       "m": "A1"
      }
     ],
     "ans": "$55^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the angle between $PR$ and the upper line, on the right of $P$.",
     "sol": [
      {
       "w": "It is an alternate interior angle to $\\angle PRQ$",
       "r": "Use the transversal $PR$.",
       "m": "M1"
      },
      {
       "w": "$45^\\circ$",
       "r": "Alternate interior angles of parallel lines are equal.",
       "m": "A1"
      }
     ],
     "ans": "$45^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $\\angle QPR$.",
     "sol": [
      {
       "w": "$55^\\circ + \\angle QPR + 45^\\circ = 180^\\circ$",
       "r": "The three angles at $P$ make a straight line.",
       "m": "M1"
      },
      {
       "w": "$\\angle QPR = 80^\\circ$",
       "r": "Subtract $55^\\circ$ and $45^\\circ$ from $180^\\circ$.",
       "m": "A1"
      }
     ],
     "ans": "$80^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "e3-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Two triangles",
   "stem": "In triangle $ABC$, $\\angle A = 35^\\circ$ and $\\angle B = 80^\\circ$. In triangle $DEF$, $\\angle D = 80^\\circ$ and $\\angle E = 65^\\circ$.\n\n[[geo auto 330 200 | poly 0,0 8,0 7.121,4.986 | tag 0,0 sw A | tag 8,0 se B | tag 7.121,4.986 n C | ang 0,0 7.121,4.986 8,0 35° | ang 8,0 0,0 7.121,4.986 80° | poly 11,0 23,0 21.681,7.479 | tag 23,0 se D | tag 21.681,7.479 n E | tag 11,0 sw F | ang 23,0 11,0 21.681,7.479 80° | ang 21.681,7.479 23,0 11,0 65°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\angle C$ and $\\angle F$.",
     "sol": [
      {
       "w": "$\\angle C = 180 - 35 - 80 = 65^\\circ$",
       "r": "The angles of a triangle add to $180^\\circ$.",
       "m": "A1"
      },
      {
       "w": "$\\angle F = 180 - 80 - 65 = 35^\\circ$",
       "r": "Do the same for the second triangle.",
       "m": "A1"
      }
     ],
     "ans": "$\\angle C = 65^\\circ$, $\\angle F = 35^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Are the triangles similar? If they are, write down the matching vertices.",
     "sol": [
      {
       "w": "Both have angles $35^\\circ$, $65^\\circ$ and $80^\\circ$, so they are similar",
       "r": "Compare the angles.",
       "m": "R1"
      },
      {
       "w": "$A \\to F$, $B \\to D$, $C \\to E$",
       "r": "Match the equal angles.",
       "m": "A1"
      }
     ],
     "ans": "Yes: $A$ with $F$, $B$ with $D$, $C$ with $E$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "$AB = 8$ cm, $BC = 5$ cm and $FD = 12$ cm. Find $DE$.",
     "sol": [
      {
       "w": "$AB$ matches $FD$ and $BC$ matches $DE$",
       "r": "Use the matching vertices.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{DE}{5} = \\dfrac{12}{8}$",
       "r": "Matching sides are in proportion.",
       "m": "M1"
      },
      {
       "w": "$DE = 7.5$ cm",
       "r": "Multiply both sides by $5$.",
       "m": "A1"
      }
     ],
     "ans": "$7.5$ cm"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    4
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "e3-b-s-m1",
   "type": "mcq",
   "kind": "Find the matches",
   "stem": "The two lines are parallel and $\\angle 1 = 110^\\circ$. Which other angles also measure $110^\\circ$?\n\n[[geo auto 260 190 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.09,-2.5 5.366,6.5 | para 8,0 10,0 | para 8,4 10,4 | name 3.6,4.8 1 | name 5.5,4.8 2 | name 3.3,3.2 3 | name 5.2,3.2 4 | name 2.1,0.8 5 | name 4,0.8 6 | name 1.8,-0.8 7 | name 3.7,-0.8 8]]",
   "opts": [
    {
     "t": "$\\angle 4$, $\\angle 6$ and $\\angle 7$",
     "fb": "$\\angle 6$ and $\\angle 7$ each measure $70^\\circ$.",
     "ok": false
    },
    {
     "t": "$\\angle 2$, $\\angle 3$ and $\\angle 6$",
     "fb": "These are the $70^\\circ$ angles.",
     "ok": false
    },
    {
     "t": "$\\angle 4$, $\\angle 5$ and $\\angle 8$",
     "fb": "$\\angle 4$ is vertical to $\\angle 1$, $\\angle 5$ corresponds to $\\angle 1$, and $\\angle 8$ is vertical to $\\angle 5$.",
     "ok": true
    },
    {
     "t": "$\\angle 5$ only",
     "fb": "Vertical angles of $\\angle 1$ and $\\angle 5$ are also equal to them.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\angle 4 = \\angle 1$ and $\\angle 5 = \\angle 1$",
     "r": "Use vertical angles and corresponding angles."
    },
    {
     "w": "$\\angle 8 = \\angle 5$",
     "r": "Use vertical angles again."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-m2",
   "type": "mcq",
   "kind": "Exterior angle",
   "stem": "An exterior angle of a triangle measures $130^\\circ$. One of the two interior angles not next to it is $55^\\circ$. The other one is",
   "opts": [
    {
     "t": "$185^\\circ$",
     "fb": "Subtract $55$ from the exterior angle. Do not add it.",
     "ok": false
    },
    {
     "t": "$125^\\circ$",
     "fb": "That is $180 - 55$.",
     "ok": false
    },
    {
     "t": "$50^\\circ$",
     "fb": "That is the interior angle next to the exterior angle.",
     "ok": false
    },
    {
     "t": "$75^\\circ$",
     "fb": "The exterior angle equals the sum of the two interior angles: $130 - 55 = 75$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[geo auto | poly 0,0 8,0 5.482,7.826 | seg 8,0 11.5,0 | ang 8,0 11.5,0 5.482,7.826 130° | ang 0,0 5.482,7.826 8,0 55° | ang 5.482,7.826 8,0 0,0 ?]]",
     "c": ""
    },
    {
     "w": "$130^\\circ - 55^\\circ = 75^\\circ$",
     "r": "An exterior angle equals the sum of the two interior angles away from it."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-m3",
   "type": "mcq",
   "kind": "Count the sides",
   "stem": "The interior angles of a polygon add to $900^\\circ$. The number of sides is",
   "opts": [
    {
     "t": "$9$",
     "fb": "A nine-sided polygon has an angle sum of $1260^\\circ$.",
     "ok": false
    },
    {
     "t": "$3$",
     "fb": "Add $2$ to $5$. Do not subtract it.",
     "ok": false
    },
    {
     "t": "$5$",
     "fb": "That is $900 \\div 180$. Add $2$ to it.",
     "ok": false
    },
    {
     "t": "$7$",
     "fb": "$(7 - 2) \\cdot 180 = 900$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$(n - 2) \\cdot 180 = 900$",
     "r": "Set the angle sum rule equal to $900$."
    },
    {
     "w": "$n - 2 = 5$, so $n = 7$",
     "r": "Divide by $180$, then add $2$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-m4",
   "type": "mcq",
   "kind": "Two right triangles",
   "stem": "Two right triangles each have an angle of $35^\\circ$. Which statement is true?",
   "opts": [
    {
     "t": "They are similar only if their sides are equal",
     "fb": "Similar triangles can have different sizes.",
     "ok": false
    },
    {
     "t": "They are similar, because two pairs of angles are equal",
     "fb": "The angles are $90^\\circ$ and $35^\\circ$ in both.",
     "ok": true
    },
    {
     "t": "There is not enough information to tell",
     "fb": "Two pairs of equal angles are enough.",
     "ok": false
    },
    {
     "t": "They are congruent, because their angles are equal",
     "fb": "Equal angles do not fix the size.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Both have angles $90^\\circ$, $35^\\circ$ and $55^\\circ$",
     "r": "Find the third angle of each triangle."
    },
    {
     "w": "Equal angles give similar triangles",
     "r": "Say what equal angles tell you."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A road across two streets",
   "stem": "A straight road crosses two parallel streets. The two angles shown are on the same side of the road.\n\n[[geo auto 300 200 | seg 0,0 10,0 | seg 0,4 10,4 | seg 7.91,-2.5 4.634,6.5 | para 2,0 3,0 | para 2,4 3,4 | ang 7,0 10,0 5.544,4 (x + 40)° | ang 5.544,4 7,0 10,4 x°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the two angles.",
     "sol": [
      {
       "w": "$x + (x + 40) = 180$",
       "r": "Same-side interior angles add to $180^\\circ$.",
       "m": "M1"
      },
      {
       "w": "$2x = 140$, so $x = 70$",
       "r": "Subtract $40$, then divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$70^\\circ$ and $110^\\circ$",
       "r": "Add $40$ to get the other angle.",
       "m": "A1"
      }
     ],
     "ans": "$70^\\circ$ and $110^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What angle does the road make with the upper street, on the other side of the road from the $x^\\circ$ angle and between the two streets?",
     "sol": [
      {
       "w": "$180^\\circ - 70^\\circ = 110^\\circ$",
       "r": "The two angles make a straight line along the street.",
       "m": "A1"
      }
     ],
     "ans": "$110^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A roof frame",
   "stem": "A roof frame is an isosceles triangle. The angle at the top is $110^\\circ$.\n\n[[geo auto 320 150 | poly 0,0 10,0 5,3.501 | tick 0,0 5,3.501 1 | tick 5,3.501 10,0 1 | seg 10,0 13,0 | ang 5,3.501 0,0 10,0 110° | ang 0,0 5,3.501 10,0 x° | ang 10,0 0,0 5,3.501 x°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the size of each angle $x$.",
     "sol": [
      {
       "w": "$2x + 110 = 180$",
       "r": "The two base angles are equal and the three angles add to $180^\\circ$.",
       "m": "M1"
      },
      {
       "w": "$x = 35$",
       "r": "Subtract $110$, then divide by $2$.",
       "m": "A1"
      }
     ],
     "ans": "$35^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A beam continues the base past one corner. Find the angle between the roof and the beam.",
     "sol": [
      {
       "w": "$180^\\circ - 35^\\circ$",
       "r": "The angle makes a straight line with the base angle.",
       "m": "M1"
      },
      {
       "w": "$145^\\circ$",
       "r": "Work out the difference.",
       "m": "A1"
      }
     ],
     "ans": "$145^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A garden bed",
   "stem": "A garden bed is a pentagon. Two of its angles are right angles and the other three are equal.\n\n[[geo auto 220 210 | poly 0,0 6,0 6,4 3,5.732 0,4 | rt 0,0 6,0 0,4 | rt 6,0 6,4 0,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the sum of the interior angles of a pentagon.",
     "sol": [
      {
       "w": "$(5 - 2) \\cdot 180^\\circ$",
       "r": "Use $(n - 2) \\cdot 180^\\circ$ with $n = 5$.",
       "m": "M1"
      },
      {
       "w": "$540^\\circ$",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$540^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the size of each of the three equal angles.",
     "sol": [
      {
       "w": "$540 - 2 \\cdot 90 = 360$",
       "r": "Take the two right angles from the sum.",
       "m": "M1"
      },
      {
       "w": "$360 \\div 3 = 120^\\circ$",
       "r": "Share the rest equally.",
       "m": "A1"
      }
     ],
     "ans": "$120^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Width of a river",
   "stem": "To find the width $TA$ of a river, Mia stands at $A$ opposite a tree $T$. She marks $B$ and $C$ along the bank, then walks away from the river to $D$, so that $T$, $B$ and $D$ are in a straight line.\n\n[[geo auto 320 260 | poly 0,30 0,0 20,0 | poly 20,0 28,0 28,-12 | rt 0,0 20,0 0,30 | rt 28,0 20,0 28,-12 | tag 0,30 nw T | tag 0,0 sw A | tag 20,0 ne B | tag 28,0 ne C | tag 28,-12 se D | side 20,0 0,0 20 m | side 28,0 20,0 8 m | side 28,0 28,-12 12 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Explain why triangles $TAB$ and $DCB$ are similar.",
     "sol": [
      {
       "w": "The angles at $B$ are vertical angles, so they are equal",
       "r": "Name the first pair of equal angles.",
       "m": "M1"
      },
      {
       "w": "Both triangles have a right angle, so two pairs of angles are equal",
       "r": "Name the second pair and conclude.",
       "m": "R1"
      }
     ],
     "ans": "They have two pairs of equal angles"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the width of the river.",
     "sol": [
      {
       "w": "$\\dfrac{TA}{12} = \\dfrac{20}{8}$",
       "r": "Matching sides of similar triangles are in proportion.",
       "m": "M1"
      },
      {
       "w": "$TA = 30$ m",
       "r": "Multiply both sides by $12$.",
       "m": "A1"
      }
     ],
     "ans": "$30$ m"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A line across a triangle",
   "stem": "In triangle $ABC$, $DE$ is parallel to $BC$, $\\angle A = 50^\\circ$ and $\\angle ADE = 60^\\circ$.\n\n[[geo auto 260 250 | poly 0,0 10,0 6.133,10.623 | seg 3.373,5.843 7.873,5.843 | tag 0,0 sw B | tag 10,0 se C | tag 6.133,10.623 n A | tag 3.373,5.843 w D | tag 7.873,5.843 e E | ang 6.133,10.623 0,0 10,0 50° | ang 3.373,5.843 7.873,5.843 6.133,10.623 60°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\angle ABC$.",
     "sol": [
      {
       "w": "$\\angle ABC$ and $\\angle ADE$ are corresponding angles",
       "r": "Use $AB$ as the transversal.",
       "m": "M1"
      },
      {
       "w": "$60^\\circ$",
       "r": "Corresponding angles of parallel lines are equal.",
       "m": "A1"
      }
     ],
     "ans": "$60^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\angle ACB$.",
     "sol": [
      {
       "w": "$\\angle ACB = 180 - 50 - 60$",
       "r": "The angles of triangle $ABC$ add to $180^\\circ$.",
       "m": "M1"
      },
      {
       "w": "$70^\\circ$",
       "r": "Work out the difference.",
       "m": "A1"
      }
     ],
     "ans": "$70^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $\\angle DEC$.",
     "sol": [
      {
       "w": "$\\angle DEC + \\angle ACB = 180^\\circ$",
       "r": "These are same-side interior angles with transversal $AC$.",
       "m": "M1"
      },
      {
       "w": "$\\angle DEC = 110^\\circ$",
       "r": "Subtract $70^\\circ$ from $180^\\circ$.",
       "m": "A1"
      }
     ],
     "ans": "$110^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "e3-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A ramp and its post",
   "stem": "A ramp rises $1.5$ m over a horizontal distance of $6$ m. It makes an angle of $14^\\circ$ with the ground. A vertical post holds it up, $2$ m from the low end.\n\n[[geo auto 340 190 | poly 0,0 6,0 6,1.5 | seg 2,0 2,0.5 | rt 6,0 0,0 6,1.5 | rt 2,0 6,0 2,0.5 | ang 0,0 6,1.5 6,0 14° | side 6,0 0,0 6 m | side 6,1.5 6,0 1.5 m | tag 2,0.5 n h | tag 0,0 sw A]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle between the ramp and the vertical end of the ramp.",
     "sol": [
      {
       "w": "$180 - 90 - 14$",
       "r": "The angles of the large triangle add to $180^\\circ$.",
       "m": "M1"
      },
      {
       "w": "$76^\\circ$",
       "r": "Work out the difference.",
       "m": "A1"
      }
     ],
     "ans": "$76^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Explain why the small triangle made by the post is similar to the large triangle.",
     "sol": [
      {
       "w": "Both triangles share the $14^\\circ$ angle at $A$",
       "r": "Name the first pair of equal angles.",
       "m": "M1"
      },
      {
       "w": "Both have a right angle, so two pairs of angles are equal",
       "r": "Name the second pair and conclude.",
       "m": "R1"
      }
     ],
     "ans": "They have two pairs of equal angles"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the height of the post.",
     "sol": [
      {
       "w": "$\\dfrac{h}{1.5} = \\dfrac{2}{6}$",
       "r": "Matching sides of similar triangles are in proportion.",
       "m": "M1"
      },
      {
       "w": "$h = 1.5 \\times \\dfrac13$",
       "r": "Multiply both sides by $1.5$.",
       "m": "M1"
      },
      {
       "w": "$h = 0.5$ m",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$0.5$ m"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    4
   ],
   "calc": false
  }
 ]
};
