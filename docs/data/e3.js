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
   "id": "e3-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Two parallel lines are cut by a transversal. Corresponding angles are\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 0,4 10,4 | seg 1,-2.5 8.5,6.875 | para 7,0 10,0 | para 8,4 10,4 | ang 6.2,4 10,4 8.5,6.875 1 | ang 3,0 10,0 6.2,4 2]]",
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
     "f": "[[geo auto 200 180 | poly -2.5,-4.33 2.5,-4.33 5,0 2.5,4.33 -2.5,4.33 -5,0 | dash -2.5,-4.33 5,0 | dash -2.5,-4.33 2.5,4.33 | dash -2.5,-4.33 -2.5,4.33]]",
     "c": "A hexagon splits into 6 − 2 = 4 triangles."
    },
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
   "stem": "The angles of a triangle are $x^\\circ$, $(x + 20)^\\circ$ and $(2x - 12)^\\circ$.\n\n[[geo auto 330 230 | poly 0,0 9,0 6.101,5.689 | ang 0,0 6.101,5.689 9,0 x° | ang 9,0 0,0 6.101,5.689 (x + 20)° | ang 6.101,5.689 9,0 0,0 (2x − 12)°]]",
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
       "f": "[[geo auto 200 190 | poly -1.71,-4.698 1.71,-4.698 4.33,-2.5 4.924,0.868 3.214,3.83 0,5 -3.214,3.83 -4.924,0.868 -4.33,-2.5 | ang 1.71,-4.698 -1.71,-4.698 4.33,-2.5 140° | dash 1.71,-4.698 4.446,-4.698 | ang 1.71,-4.698 4.446,-4.698 4.33,-2.5]]",
       "c": "The interior and exterior angles make a straight line."
      },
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
   "stem": "At the same time of day, a $1.6$ m girl casts a $2.4$ m shadow and a tree casts a $10.5$ m shadow.\n\n[[geo auto 320 180 | poly 0,0 3,0 3,2 | rt 3,0 0,0 3,2 | side 3,0 0,0 2.4 m | side 3,2 3,0 1.6 m | poly 6,0 17,0 17,7.33 | rt 17,0 6,0 17,7.33 | side 17,0 6,0 10.5 m | side 17,7.33 17,0 h]]",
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
