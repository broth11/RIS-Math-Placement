window.UNITS=window.UNITS||{};
window.UNITS.e8={
 "id": "e8",
 "no": 8,
 "title": "Volume and Similar Solids",
 "pages": [
  {
   "n": 1,
   "title": "Volumes of cylinders",
   "skills": "Volumes of cylinders",
   "topic": "Volume",
   "uses": [],
   "goal": "Use $V = \\pi r^2 h$ to find a volume or a missing height.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e8-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The volume of a cylinder with radius $r$ and height $h$ is\n\n[[solid cyl 3 5 | r r | h h]]",
     "opts": [
      {
       "t": "$\\dfrac13 \\pi r^2 h$",
       "fb": "That is a cone.",
       "ok": false,
       "y": "Used the factor that belongs to a pointed solid."
      },
      {
       "t": "$\\pi r^2$",
       "fb": "That is the area of one base.",
       "ok": false,
       "y": "Stopped at the base and never used the height."
      },
      {
       "t": "$\\pi r^2 h$",
       "fb": "Base area times height.",
       "ok": true
      },
      {
       "t": "$2\\pi r h$",
       "fb": "That is the curved surface area.",
       "ok": false,
       "y": "Found the area of the label wrapped round the side."
      }
     ],
     "sol": [
      {
       "p": "A cylinder has the same cross-section all the way up, so volume is base area times height."
      },
      {
       "w": "Volume $=$ base area $\\times\\, h = \\pi r^2 h$",
       "r": "Multiply the base area by the height.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "the base is a circle of radius $r$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "k": "The answer multiplies three lengths, as a volume must."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p1-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The radius of a cylinder is doubled and the height stays the same. The volume is multiplied by\n\n[[solid cyl 2 4 | r r | h h | cyl 4 4 | r 2r | h h]]",
     "opts": [
      {
       "t": "$1$",
       "fb": "A wider cylinder holds more.",
       "ok": false,
       "y": "Expected no change because the height is the same."
      },
      {
       "t": "$8$",
       "fb": "Only two lengths change.",
       "ok": false,
       "y": "Added a third doubling, for a height that did not change."
      },
      {
       "t": "$4$",
       "fb": "The radius is squared, so $2^2 = 4$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "The radius appears squared.",
       "ok": false,
       "y": "Forgot that the radius is squared."
      }
     ],
     "sol": [
      {
       "p": "Only the radius changes, and the radius is squared in the volume."
      },
      {
       "w": "$\\pi (2r)^2 h = 4 \\pi r^2 h$",
       "r": "Replace $r$ with $2r$.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "the new radius is $2r$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "k": "With $r = 1$ and $h = 1$ the volume goes from $\\pi$ to $4\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A cylinder has diameter $10$ cm and height $3$ cm. A student writes $V = \\pi (10)^2 (3)$. What is wrong?\n\n[[solid cyl 5 3 | d 10 cm | h 3 cm]]",
     "opts": [
      {
       "t": "The height should be squared",
       "fb": "Only the radius is squared.",
       "ok": false,
       "y": "Thought the height needs squaring as well as the radius."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The formula uses the radius.",
       "ok": false,
       "y": "Did not spot that a diameter was given."
      },
      {
       "t": "The radius is $5$, not $10$",
       "fb": "Halve the diameter before squaring.",
       "ok": true
      },
      {
       "t": "The $\\pi$ should be left out",
       "fb": "A circle needs $\\pi$.",
       "ok": false,
       "y": "Forgot that the base is a circle."
      }
     ],
     "sol": [
      {
       "p": "The formula asks for a radius, and the question gives a diameter."
      },
      {
       "f": "[[solid cyl 5 3 | r 5 cm | h 3 cm]]",
       "c": "The radius goes from the center to the edge, so it is half of the diameter."
      },
      {
       "w": "Radius $= 10 \\div 2 = 5$, so the volume is $75\\pi$",
       "r": "Find the radius first.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "radius $5$ and height $3$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "k": "The student's $300\\pi$ is four times too big, as doubling a radius would do."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the volume",
     "stem": "A cylinder has radius $4$ cm and height $9$ cm.\n\n[[solid cyl 4 9 | r 4 cm | h 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume. Round to the nearest tenth.",
       "sol": [
        {
         "p": "Both the radius and the height are given, so substitute them straight in."
        },
        {
         "w": "Volume $= \\pi (4)^2 (9)$",
         "r": "Substitute into $V = \\pi r^2 h$.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$r = 4$ and $h = 9$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
        },
        {
         "w": "$144\\pi \\approx 452.4$ cm³",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "Roughly, $3 \\times 16 \\times 9 = 432$, a little below the answer."
        }
       ],
       "ans": "$452.4$ cm³"
      }
     ],
     "marks": 2
    },
    {
     "id": "e8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the height",
     "stem": "A can holds $500$ cm³ and has radius $4$ cm.\n\n[[solid cyl 4 9.9 | r 4 cm | h h]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its height to the nearest tenth.",
       "sol": [
        {
         "p": "The volume is known and the height is not. Substitute, then solve."
        },
        {
         "w": "$500 = \\pi (4)^2 h$",
         "r": "Substitute into the volume formula.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$V = 500$ and $r = 4$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
        },
        {
         "w": "$h = \\dfrac{500}{16\\pi}$",
         "r": "Divide both sides by $16\\pi$.",
         "m": "M1"
        },
        {
         "w": "$h \\approx 9.9$ cm",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "The base is about $50$ cm², and ten layers of that hold about $500$ cm³."
        }
       ],
       "ans": "$9.9$ cm"
      }
     ],
     "marks": 3
    },
    {
     "id": "e8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A hollow pipe",
     "stem": "A concrete pipe is $3$ m long. Its outer radius is $6$ m and its inner radius is $2$ m.\n\n[[solid pipe 6 2 3 | R 6 m | r 2 m | h 3 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the volume of concrete in terms of $\\pi$.",
       "sol": [
        {
         "p": "The concrete is what is left when the hole is taken out of a solid cylinder."
        },
        {
         "w": "Outer: $\\pi (6)^2 (3) = 108\\pi$",
         "r": "Find the volume of the whole cylinder.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$r = 6$ and $h = 3$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
        },
        {
         "w": "Inner: $\\pi (2)^2 (3) = 12\\pi$",
         "r": "Find the volume of the hole.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$r = 2$ and the same height"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
        },
        {
         "w": "$96\\pi$ m³",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "The ring-shaped end has area $36\\pi - 4\\pi = 32\\pi$, and $3$ m of it gives $96\\pi$."
        }
       ],
       "ans": "$96\\pi$ m³"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Volumes of cones",
   "skills": "Volumes of cones",
   "topic": "Volume",
   "uses": [
    1
   ],
   "goal": "A cone holds one third of the cylinder with the same base and height.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e8-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A cone and a cylinder have the same radius and height. The cylinder holds $60$ cm³. The cone holds\n\n[[solid cyl 3 6 | r r | h h | cone 3 6 | r r | h h]]",
     "opts": [
      {
       "t": "$180$ cm³",
       "fb": "The cone is smaller than the cylinder.",
       "ok": false,
       "y": "Multiplied by $3$ where it should divide."
      },
      {
       "t": "$30$ cm³",
       "fb": "The factor is one third, not one half.",
       "ok": false,
       "y": "Halved, as if a cone were half of a cylinder."
      },
      {
       "t": "$20$ cm³",
       "fb": "A cone is one third of the cylinder.",
       "ok": true
      },
      {
       "t": "$60$ cm³",
       "fb": "The cone tapers to a point.",
       "ok": false,
       "y": "Treated the two shapes as holding the same amount."
      }
     ],
     "sol": [
      {
       "p": "Same base and same height means the cone is a fixed fraction of the cylinder."
      },
      {
       "w": "$\\dfrac13 \\times 60 = 20$",
       "r": "Take one third.",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "a third of the matching cylinder's $60$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "k": "Three such cones of $20$ cm³ refill the cylinder."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the height of a cone from its volume and radius, you first\n\n[[solid cone 4 6 | r r | h h]]",
     "opts": [
      {
       "t": "divide the volume by the height",
       "fb": "The height is unknown.",
       "ok": false,
       "y": "Divided by a length that is exactly what is being looked for."
      },
      {
       "t": "double the radius",
       "fb": "The formula uses the radius.",
       "ok": false,
       "y": "Changed the radius, which the question already gives."
      },
      {
       "t": "substitute into $V = \\dfrac13 \\pi r^2 h$",
       "fb": "Then solve the equation for $h$.",
       "ok": true
      },
      {
       "t": "take the square root of the volume",
       "fb": "There is no square root for $h$.",
       "ok": false,
       "y": "Took a root, though $h$ appears only to the first power."
      }
     ],
     "sol": [
      {
       "p": "Decide which formula links volume, radius and height, then see what is unknown in it."
      },
      {
       "w": "Volume $= \\dfrac13 \\pi r^2 h$, then solve for $h$",
       "r": "Start from the formula.",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "the volume and $r$ are known"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "k": "Once the two known numbers are in, the equation has only one unknown."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A cone has radius $3$ and height $5$. A student says $V = 45\\pi$. What is wrong?\n\n[[solid cone 3 5 | r 3 | h 5]]",
     "opts": [
      {
       "t": "The radius should not be squared",
       "fb": "The base is a circle of area $\\pi r^2$.",
       "ok": false,
       "y": "Did not think the formula squares the radius."
      },
      {
       "t": "The height should be squared",
       "fb": "Only the radius is squared.",
       "ok": false,
       "y": "Squared the wrong measurement."
      },
      {
       "t": "Nothing is wrong",
       "fb": "That is the cylinder.",
       "ok": false,
       "y": "Accepted the cylinder volume for a cone."
      },
      {
       "t": "The factor $\\dfrac13$ is missing: $V = 15\\pi$",
       "fb": "$\\tfrac13 \\pi (9)(5) = 15\\pi$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the student's number with what the cone formula gives."
      },
      {
       "w": "$\\dfrac13 \\pi (3)^2 (5) = 15\\pi$",
       "r": "Include the one third.",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "$r = 3$ and $h = 5$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "k": "The student's $45\\pi$ is exactly three times as large."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the volume",
     "stem": "A cone has radius $6$ cm and height $7$ cm.\n\n[[solid cone 6 7 | r 6 cm | h 7 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume. Round to the nearest tenth.",
       "sol": [
        {
         "p": "Substitute the radius and height into the cone formula."
        },
        {
         "w": "Volume $= \\dfrac13 \\pi (6)^2 (7)$",
         "r": "Substitute into the cone formula.",
         "m": "M1",
         "rules": [
          [
           "Cone volume",
           "$V = \\dfrac13 \\pi r^2 h$",
           "$r = 6$ and $h = 7$"
          ]
         ],
         "y": "Three full cones of water exactly fill the cylinder with the same base and height."
        },
        {
         "w": "$84\\pi \\approx 263.9$ cm³",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "A cylinder of this size would hold $252\\pi$, three times as much."
        }
       ],
       "ans": "$263.9$ cm³"
      }
     ],
     "marks": 2
    },
    {
     "id": "e8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the height",
     "stem": "A cone has volume $50\\pi$ in³ and radius $5$ in.\n\n[[solid cone 5 6 | r 5 in | h h]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its height.",
       "sol": [
        {
         "p": "Everything except the height is known, so form an equation for $h$."
        },
        {
         "w": "$50\\pi = \\dfrac13 \\pi (25) h$",
         "r": "Substitute into the cone formula.",
         "m": "M1",
         "rules": [
          [
           "Cone volume",
           "$V = \\dfrac13 \\pi r^2 h$",
           "$r = 5$ and the volume is $50\\pi$"
          ]
         ],
         "y": "Three full cones of water exactly fill the cylinder with the same base and height."
        },
        {
         "w": "$150 = 25h$",
         "r": "Multiply by $3$ and divide by $\\pi$.",
         "m": "M1"
        },
        {
         "w": "$h = 6$ in",
         "r": "Divide by $25$.",
         "m": "A1"
        },
        {
         "k": "A third of $25\\pi \\times 6$ is $50\\pi$ again."
        }
       ],
       "ans": "$6$ in"
      }
     ],
     "marks": 3
    },
    {
     "id": "e8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two containers",
     "stem": "A cone-shaped cup has radius $4$ cm and height $12$ cm. A cylinder has radius $4$ cm.\n\n[[solid cone 4 12 | tip down | r 4 cm | h 12 cm | cyl 4 9 | r 4 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The full cone is poured into the cylinder. How high does the water reach?",
       "sol": [
        {
         "p": "The water keeps its volume when it is poured. Find that volume, then fit it into the cylinder."
        },
        {
         "f": "[[solid cone 4 12 | tip down | r 4 cm | h 12 cm | cyl 4 9 | r 4 cm | fill .4444 | cap water height h]]",
         "c": "The same volume of water fills the cone and the bottom part of the cylinder."
        },
        {
         "w": "Cone: $\\dfrac13 \\pi (16)(12) = 64\\pi$ cm³",
         "r": "Find the volume of water.",
         "m": "M1",
         "rules": [
          [
           "Cone volume",
           "$V = \\dfrac13 \\pi r^2 h$",
           "$r = 4$ and $h = 12$"
          ]
         ],
         "y": "Three full cones of water exactly fill the cylinder with the same base and height."
        },
        {
         "w": "$64\\pi = \\pi (16) h$",
         "r": "Let $h$ be the height of the water in the cylinder.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "the water is a cylinder of height $h$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
        },
        {
         "w": "$h = 4$ cm",
         "r": "Divide by $16\\pi$.",
         "m": "A1"
        },
        {
         "k": "With equal radii, the water stands a third as high as in the cone."
        }
       ],
       "ans": "$4$ cm"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Volumes of spheres",
   "skills": "Volumes of spheres",
   "topic": "Volume",
   "uses": [
    2
   ],
   "goal": "Use $V = \\dfrac43 \\pi r^3$ to find a volume or a radius.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e8-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The volume of a sphere with radius $r$ is\n\n[[solid sph 5 | r r]]",
     "opts": [
      {
       "t": "$\\dfrac43 \\pi r^2$",
       "fb": "A volume needs a cubed length.",
       "ok": false,
       "y": "Squared the radius, which gives an area."
      },
      {
       "t": "$4 \\pi r^2$",
       "fb": "That is the surface area.",
       "ok": false,
       "y": "Gave the area of the skin of the sphere."
      },
      {
       "t": "$\\dfrac43 \\pi r^3$",
       "fb": "The radius is cubed.",
       "ok": true
      },
      {
       "t": "$\\dfrac13 \\pi r^3$",
       "fb": "The factor is four thirds.",
       "ok": false,
       "y": "Used the fraction from the cone formula."
      }
     ],
     "sol": [
      {
       "p": "A volume formula has a cubed length. Among those, pick the right fraction."
      },
      {
       "w": "Volume $= \\dfrac43 \\pi r^3$",
       "r": "Recall the sphere formula.",
       "rules": [
        [
         "Sphere volume",
         "$V = \\dfrac43\\pi r^3$",
         "radius $r$"
        ]
       ],
       "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
      },
      {
       "k": "For $r = 3$ this gives $36\\pi$, two thirds of the cylinder that just holds it."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A sphere has diameter $12$ cm. Before using the formula for its volume, you should\n\n[[solid sph 6 | d 12 cm]]",
     "opts": [
      {
       "t": "cube the diameter",
       "fb": "That gives eight times too much.",
       "ok": false,
       "y": "Cubed $12$, the measurement right across."
      },
      {
       "t": "halve the diameter to get $r = 6$",
       "fb": "The formula needs the radius.",
       "ok": true
      },
      {
       "t": "double the diameter",
       "fb": "The radius is smaller than the diameter.",
       "ok": false,
       "y": "Went the wrong way between diameter and radius."
      },
      {
       "t": "use $\\pi = 12$",
       "fb": "$\\pi$ is a constant.",
       "ok": false,
       "y": "Gave a new value to a fixed constant."
      }
     ],
     "sol": [
      {
       "p": "Check which measurement the formula uses."
      },
      {
       "f": "[[solid sph 6 | r 6 cm]]",
       "c": ""
      },
      {
       "w": "Radius $= 12 \\div 2 = 6$",
       "r": "Find the radius.",
       "rules": [
        [
         "Diameter and radius",
         "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
         "$d = 12$"
        ]
       ],
       "y": "A diameter runs right across through the center, so it is two radii end to end."
      },
      {
       "k": "Twice $6$ cm reaches right across the ball."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The radius of a sphere is tripled. The volume is multiplied by\n\n[[solid sph 2 | d 2r | sph 6 | d 6r]]",
     "opts": [
      {
       "t": "$27$",
       "fb": "$3^3 = 27$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "Volume grows with the cube of the length.",
       "ok": false,
       "y": "Tripled once, as if volume were a length."
      },
      {
       "t": "$81$",
       "fb": "The radius is cubed, not raised to the fourth power.",
       "ok": false,
       "y": "Counted the radius four times."
      },
      {
       "t": "$9$",
       "fb": "That is how area grows.",
       "ok": false,
       "y": "Used the factor for area."
      }
     ],
     "sol": [
      {
       "p": "The volume depends on the radius cubed, so the factor of $3$ is cubed too."
      },
      {
       "w": "$(3r)^3 = 27 r^3$",
       "r": "Cube the new radius.",
       "rules": [
        [
         "Sphere volume",
         "$V = \\dfrac43\\pi r^3$",
         "the new radius is $3r$"
        ]
       ],
       "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
      },
      {
       "k": "With radius $1$ and then $3$, the volumes are $\\dfrac43 \\pi$ and $36\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the volume",
     "stem": "A ball has radius $6$ cm.\n\n[[solid sph 6 | r 6 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume. Round to the nearest tenth.",
       "sol": [
        {
         "p": "The radius is given, so substitute it into the sphere formula."
        },
        {
         "w": "Volume $= \\dfrac43 \\pi (6)^3$",
         "r": "Substitute into the sphere formula.",
         "m": "M1",
         "rules": [
          [
           "Sphere volume",
           "$V = \\dfrac43\\pi r^3$",
           "$r = 6$"
          ]
         ],
         "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
        },
        {
         "w": "$288\\pi \\approx 904.8$ cm³",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "With $\\pi$ taken as about $3$, expect a little over $4 \\times 216 = 864$ cm³."
        }
       ],
       "ans": "$904.8$ cm³"
      }
     ],
     "marks": 2
    },
    {
     "id": "e8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the radius",
     "stem": "A sphere has volume $972\\pi$ m³.\n\n[[solid sph 9 | r r]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its radius.",
       "sol": [
        {
         "p": "Put the volume into the formula, isolate $r^3$, then take the cube root."
        },
        {
         "w": "$972\\pi = \\dfrac43 \\pi r^3$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Sphere volume",
           "$V = \\dfrac43\\pi r^3$",
           "the volume is $972\\pi$"
          ]
         ],
         "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
        },
        {
         "w": "$r^3 = 729$",
         "r": "Divide by $\\pi$ and multiply by $\\dfrac34$.",
         "m": "M1"
        },
        {
         "w": "$r = 9$ m",
         "r": "Take the cube root.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$9^3 = 729$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "k": "$\\dfrac43 \\times 729 = 972$, as given."
        }
       ],
       "ans": "$9$ m"
      }
     ],
     "marks": 3
    },
    {
     "id": "e8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A capsule",
     "stem": "A capsule is a cylinder with a half sphere on each end. The radius is $3$ cm and the whole length is $16$ cm.\n\n[[solid caps 3 16 | l 16 cm | r 3 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the volume in terms of $\\pi$.",
       "sol": [
        {
         "p": "Split the capsule into a cylinder in the middle and two half spheres, which make one sphere."
        },
        {
         "f": "[[solid caps 3 16 | l 16 cm | h 10 cm | r 3 cm]]",
         "c": "The two half spheres take up 3 cm at each end."
        },
        {
         "w": "Cylinder length $16 - 2(3) = 10$ cm",
         "r": "Remove the two half spheres from the length.",
         "m": "M1"
        },
        {
         "w": "$\\pi (9)(10) + \\dfrac43 \\pi (27)$",
         "r": "Add the cylinder and one whole sphere.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$r = 3$ and length $10$"
          ],
          [
           "Sphere volume",
           "$V = \\dfrac43\\pi r^3$",
           "$r = 3$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$.\nA sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
        },
        {
         "w": "$126\\pi$ cm³",
         "r": "Work out the sum.",
         "m": "A1"
        },
        {
         "k": "The cylinder gives $90\\pi$ and the ends give $36\\pi$."
        }
       ],
       "ans": "$126\\pi$ cm³"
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
   "title": "Similar solids",
   "skills": "Surface areas and volumes of similar solids",
   "topic": "Similarity",
   "uses": [
    3,
    "e2.7"
   ],
   "goal": "For similar solids, areas scale by $k^2$ and volumes by $k^3$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e8-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two similar solids have a length ratio of $2 : 3$. The ratio of their volumes is\n\n[[solid cone 1.6 4 | h 2 | cone 2.4 6 | h 3]]",
     "opts": [
      {
       "t": "$8 : 27$",
       "fb": "Cube the length ratio.",
       "ok": true
      },
      {
       "t": "$4 : 9$",
       "fb": "That is the ratio of surface areas.",
       "ok": false,
       "y": "Squared the ratio, which is for areas."
      },
      {
       "t": "$6 : 9$",
       "fb": "Cube each number, do not triple it.",
       "ok": false,
       "y": "Multiplied each number by $3$ in place of cubing."
      },
      {
       "t": "$2 : 3$",
       "fb": "That is the ratio of lengths.",
       "ok": false,
       "y": "Treated volume as changing in step with length."
      }
     ],
     "sol": [
      {
       "p": "Volume is built from three lengths, so the length ratio is used three times."
      },
      {
       "w": "$2^3 : 3^3 = 8 : 27$",
       "r": "Cube the ratio.",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "the scale factor is $\\dfrac32$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "k": "Going from $8$ to $27$ multiplies by $3.375$, which is $1.5^3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p4-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Two cylinders are similar when",
     "opts": [
      {
       "t": "they have equal radii",
       "fb": "The heights must match in ratio too.",
       "ok": false,
       "y": "Matched one length and ignored the others."
      },
      {
       "t": "they have equal volumes",
       "fb": "Different shapes can hold the same amount.",
       "ok": false,
       "y": "Judged by how much they hold, not by their shape."
      },
      {
       "t": "both are cylinders",
       "fb": "Cylinders can be tall or flat.",
       "ok": false,
       "y": "Took the same type of solid to mean the same shape."
      },
      {
       "t": "their radii and heights are in the same ratio",
       "fb": "All matching lengths must be proportional.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Similar means one shape at two sizes, so every matching length must scale alike."
      },
      {
       "f": "[[solid cyl 2 3 | r r₁ = 2 | h h₁ = 3 | cyl 4 6 | r r₂ = 4 | h h₂ = 6]]",
       "c": "An example: both the radius and the height are multiplied by 2."
      },
      {
       "w": "$\\dfrac{r_1}{r_2} = \\dfrac{h_1}{h_2}$",
       "r": "Let $r_1$ and $h_1$ be the small radius and height, and $r_2$ and $h_2$ the large.",
       "rules": [
        [
         "Similar solids",
         "all matching lengths are multiplied by one scale factor $k$",
         "radius and height share one factor"
        ]
       ],
       "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
      },
      {
       "k": "In the example both fractions equal $\\dfrac12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A small statue is $\\dfrac14$ the height of a large one made of the same material. A student says it has $\\dfrac14$ of the mass. What is it?",
     "opts": [
      {
       "t": "$\\dfrac{1}{12}$",
       "fb": "Cube the factor, do not multiply by $3$.",
       "ok": false,
       "y": "Multiplied the factor by $3$ instead of cubing it."
      },
      {
       "t": "$\\dfrac14$",
       "fb": "That is how lengths scale.",
       "ok": false,
       "y": "Let mass shrink by the same factor as height."
      },
      {
       "t": "$\\dfrac{1}{64}$",
       "fb": "Mass follows volume, which scales by $k^3$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{16}$",
       "fb": "That is how surface area scales.",
       "ok": false,
       "y": "Used the factor that applies to surface area."
      }
     ],
     "sol": [
      {
       "p": "With the same material, mass is in step with volume, not with height."
      },
      {
       "f": "[[solid box 1 1 1 | h 1 | box 4 4 4 | h 4]]",
       "c": "A cube with 4 times the height holds 4 × 4 × 4 = 64 of the small cubes."
      },
      {
       "w": "$\\left(\\dfrac14\\right)^3 = \\dfrac{1}{64}$",
       "r": "Cube the length ratio.",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "$k = \\dfrac14$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "k": "Sixty-four of the small statues would be needed to match the mass of the large one."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Similar or not",
     "stem": "Cylinder $A$ has radius $3$ cm and height $8$ cm. Cylinder $B$ has radius $6$ cm and height $16$ cm.\n\n[[solid cyl 3 8 | r 3 cm | h 8 cm | cap A | cyl 6 16 | r 6 cm | h 16 cm | cap B]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Are they similar? Explain.",
       "sol": [
        {
         "p": "Compare the radii, then the heights, and see whether the two ratios agree."
        },
        {
         "w": "$\\dfrac{3}{6} = \\dfrac12$ and $\\dfrac{8}{16} = \\dfrac12$",
         "r": "Compare both pairs of lengths.",
         "m": "M1",
         "rules": [
          [
           "Similar solids",
           "all matching lengths are multiplied by one scale factor $k$",
           "test the radius and the height"
          ]
         ],
         "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
        },
        {
         "w": "Similar",
         "r": "The two ratios are equal.",
         "m": "A1"
        },
        {
         "k": "Cylinder $B$ is cylinder $A$ with each length doubled."
        }
       ],
       "ans": "Similar"
      }
     ],
     "marks": 2
    },
    {
     "id": "e8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the larger volume",
     "stem": "Two similar prisms have heights $6$ ft and $9$ ft. The smaller has volume $200$ ft³.\n\n[[solid box 3 2.5 6 | h 6 ft | cap 200 ft³ | box 4.5 3.75 9 | h 9 ft | cap ?]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the volume of the larger one.",
       "sol": [
        {
         "p": "Get the length scale factor from the heights, then cube it for volume."
        },
        {
         "w": "Length ratio $\\dfrac{9}{6} = \\dfrac32$",
         "r": "Divide the matching lengths.",
         "m": "M1",
         "rules": [
          [
           "Similar solids",
           "all matching lengths are multiplied by one scale factor $k$",
           "the heights $6$ and $9$ match"
          ]
         ],
         "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
        },
        {
         "w": "Volume $= 200 \\times \\left(\\dfrac32\\right)^3$",
         "r": "Cube the ratio.",
         "m": "M1",
         "rules": [
          [
           "Volumes of similar solids",
           "$V_2 = V_1 \\times k^3$",
           "$V_1 = 200$, $k = \\dfrac32$"
          ]
         ],
         "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
        },
        {
         "w": "$675$ ft³",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "The answer is a bit more than three times $200$, matching $k^3 = 3.375$."
        }
       ],
       "ans": "$675$ ft³"
      }
     ],
     "marks": 3
    },
    {
     "id": "e8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From area to volume",
     "stem": "Two similar boxes have surface areas $90$ cm² and $250$ cm².\n\n[[solid box 4.5 3 3 | cap area 90 cm² | box 7.5 5 5 | cap area 250 cm²]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The smaller box has volume $54$ cm³. Find the volume of the larger.",
       "sol": [
        {
         "p": "You cannot go straight from area to volume. Go through length, because both are built from it.",
         "chain": [
          "Area = $\\times\\, k^2$",
          "square root",
          "Length = $\\times\\, k$",
          "cube",
          "Volume = $\\times\\, k^3$"
         ]
        },
        {
         "f": "[[solid box 4.5 3 3 | cap V₁ = 54 cm³ | box 7.5 5 5 | cap V₂ = ? (lengths × k)]]",
         "c": "Let $V_1$ and $V_2$ be the small and large volumes. Let $k$ be the number that turns a small length into the matching large one."
        },
        {
         "w": "$k^2 = \\dfrac{250}{90} = \\dfrac{25}{9}$",
         "r": "Use the two areas to find $k^2$, where $k$ is the length scale factor from small to large.",
         "m": "",
         "rules": [
          [
           "Areas of similar solids",
           "$\\dfrac{A_2}{A_1} = k^2$",
           "$A_1 = 90$, $A_2 = 250$"
          ]
         ],
         "y": "An area is a length times a length. Each length is multiplied by $k$, so the area is multiplied by $k \\times k = k^2$."
        },
        {
         "w": "$k = \\sqrt{\\dfrac{25}{9}} = \\dfrac53$",
         "r": "Take the square root to get back to length. A scale factor is positive.",
         "m": "M1"
        },
        {
         "w": "$V_2 = 54 \\times \\left(\\dfrac53\\right)^3$",
         "r": "Multiply the small volume by $k^3$.",
         "m": "M1",
         "rules": [
          [
           "Volumes of similar solids",
           "$V_2 = V_1 \\times k^3$",
           "$V_1 = 54$, $k = 5/3$"
          ]
         ],
         "y": "A volume is a length times a length times a length, so it is multiplied by $k \\times k \\times k = k^3$."
        },
        {
         "w": "$V_2 = 54 \\times \\dfrac{125}{27} = 250$ cm³",
         "r": "Cube the fraction, then multiply.",
         "m": "A1"
        },
        {
         "k": "Work back from the volumes: $\\sqrt[3]{\\tfrac{250}{54}} = \\sqrt[3]{\\tfrac{125}{27}} = \\tfrac53$, the same $k$ as the areas gave."
        },
        {
         "n": "$54 \\times \\tfrac{25}{9} = 150$ is the usual wrong answer. It scales a volume by the area factor."
        }
       ],
       "ans": "$250$ cm³"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Volumes of composite solids",
   "skills": "Volumes of composite solids",
   "topic": "Volume",
   "uses": [
    1,
    2,
    3
   ],
   "goal": "Split a solid into simple solids, then add their volumes, or take away the volume of a hole.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e8-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A solid is a cone sitting on top of a cylinder with the same radius. Its volume is\n\n[[solid cyl 3 4 | r r | h h | cone 3 3 | r r | h k]]",
     "opts": [
      {
       "t": "the volume of a cylinder with the total height",
       "fb": "A cone holds less than a cylinder.",
       "ok": false,
       "y": "Treated the pointed top as a full cylinder."
      },
      {
       "t": "the cylinder volume times the cone volume",
       "fb": "Volumes of parts are added.",
       "ok": false,
       "y": "Multiplied two volumes."
      },
      {
       "t": "the cylinder volume minus the cone volume",
       "fb": "The cone is added, not removed.",
       "ok": false,
       "y": "Subtracted a piece that adds space."
      },
      {
       "t": "the cylinder volume plus the cone volume",
       "fb": "The two parts fill separate space.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Picture the two parts and ask whether each adds space or removes it."
      },
      {
       "w": "Total $=$ cylinder $+$ cone",
       "r": "Add the parts, because they do not overlap.",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder and a cone"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "k": "The total must be larger than the cylinder alone."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p5-m2",
     "type": "mcq",
     "kind": "Silo",
     "stem": "A silo is a cylinder with radius $3$ m and height $10$ m with a half sphere of radius $3$ m on top. Its volume is\n\n[[solid cyl 3 10 | r 3 m | h 10 m | hemi 3 | r 3 m]]",
     "opts": [
      {
       "t": "$99\\pi$ m³",
       "fb": "A half sphere is $\\dfrac23 \\pi r^3$.",
       "ok": false,
       "y": "Used one third in place of two thirds for the dome."
      },
      {
       "t": "$126\\pi$ m³",
       "fb": "Only half a sphere sits on top.",
       "ok": false,
       "y": "Added a whole sphere instead of half."
      },
      {
       "t": "$72\\pi$ m³",
       "fb": "The dome adds space.",
       "ok": false,
       "y": "Subtracted the dome from the cylinder."
      },
      {
       "t": "$108\\pi$ m³",
       "fb": "$90\\pi + 18\\pi = 108\\pi$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the volume of each part, then add."
      },
      {
       "w": "$\\pi (3)^2 (10) = 90\\pi$",
       "r": "Find the volume of the cylinder.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 3$, $h = 10$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$\\dfrac23 \\pi (3)^3 = 18\\pi$",
       "r": "Find the volume of the half sphere.",
       "rules": [
        [
         "Hemisphere volume",
         "$V = \\dfrac23 \\pi r^3$",
         "$r = 3$"
        ]
       ],
       "y": "A half sphere is half of $\\dfrac43 \\pi r^3$."
      },
      {
       "w": "$90\\pi + 18\\pi = 108\\pi$ m³",
       "r": "Add the two parts.",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder and a half sphere"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "k": "The dome is much smaller than the cylinder, and $18\\pi$ is much smaller than $90\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A pipe is $20$ cm long, with outer radius $5$ cm and inner radius $4$ cm. The volume of the material is\n\n[[solid pipe 5 4 20 | R 5 cm | r 4 cm | h 20 cm]]",
     "opts": [
      {
       "t": "$180\\pi$ cm³",
       "fb": "$500\\pi - 320\\pi = 180\\pi$.",
       "ok": true
      },
      {
       "t": "$320\\pi$ cm³",
       "fb": "That is the hole.",
       "ok": false,
       "y": "Found the space inside, not the material."
      },
      {
       "t": "$20\\pi$ cm³",
       "fb": "Square each radius before subtracting.",
       "ok": false,
       "y": "Subtracted the radii first and then squared."
      },
      {
       "t": "$500\\pi$ cm³",
       "fb": "That includes the empty middle.",
       "ok": false,
       "y": "Found the whole cylinder and left the hole in."
      }
     ],
     "sol": [
      {
       "p": "The material is the large cylinder with the small cylinder taken out."
      },
      {
       "w": "$\\pi (5)^2 (20) = 500\\pi$",
       "r": "Find the volume of the outer cylinder.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 5$, $h = 20$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$\\pi (4)^2 (20) = 320\\pi$",
       "r": "Find the volume of the hole.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 4$, $h = 20$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$500\\pi - 320\\pi = 180\\pi$ cm³",
       "r": "Take the hole away.",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder with a hole"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "k": "The ring at the end has area $25\\pi - 16\\pi = 9\\pi$, and $9\\pi \\times 20 = 180\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A trophy base",
     "stem": "A trophy base is a box $8$ cm by $8$ cm by $3$ cm with a square pyramid on top. The pyramid has base side $8$ cm and height $6$ cm.\n\n[[solid box 8 8 3 | w 8 cm | d 8 cm | h 3 cm | pyr 8 6 | h 6 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the total volume.",
       "sol": [
        {
         "p": "The solid is two shapes stacked, so find each volume and add."
        },
        {
         "w": "$8 \\times 8 \\times 3 = 192$",
         "r": "Find the volume of the box.",
         "m": "M1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "$8$, $8$ and $3$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$\\dfrac13 (64)(6) = 128$",
         "r": "Find the volume of the pyramid.",
         "m": "M1",
         "rules": [
          [
           "Pyramid volume",
           "$V = \\dfrac13 \\times \\text{base area} \\times h$",
           "base area $64$, height $6$"
          ]
         ],
         "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
        },
        {
         "w": "$192 + 128 = 320$ cm³",
         "r": "Add the two parts.",
         "m": "A1",
         "rules": [
          [
           "Composite solid",
           "volume of the whole $=$ sum of its parts, with any hole taken away",
           "a box and a pyramid"
          ]
         ],
         "y": "Parts that do not overlap fill the space once each."
        },
        {
         "k": "A box $9$ cm tall would hold $576$ cm³, and the pointed solid holds less."
        }
       ],
       "ans": "$320$ cm³"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What fraction of the total volume is the pyramid?",
       "sol": [
        {
         "p": "A fraction of the total is the part divided by the whole."
        },
        {
         "w": "$\\dfrac{128}{320}$",
         "r": "Divide the pyramid volume by the total.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac25$",
         "r": "Divide top and bottom by $64$.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac25$ of $320$ is $128$."
        }
       ],
       "ans": "$\\dfrac25$"
      }
     ],
     "marks": 5
    },
    {
     "id": "e8-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A hollowed cylinder",
     "stem": "A cylinder has radius $6$ cm and height $9$ cm. A cone with the same radius and height is cut out of it.\n\n[[solid cyl 6 9 | r 6 cm | h 9 cm | cone 6 9 | r 6 cm | h 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the volume that is left. Give your answer in terms of $\\pi$.",
       "sol": [
        {
         "p": "Cutting out removes space, so subtract the cone from the cylinder."
        },
        {
         "w": "$\\pi (6)^2 (9) = 324\\pi$",
         "r": "Find the volume of the cylinder.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$r = 6$, $h = 9$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
        },
        {
         "w": "$\\dfrac13 \\pi (6)^2 (9) = 108\\pi$",
         "r": "Find the volume of the cone.",
         "m": "M1",
         "rules": [
          [
           "Cone volume",
           "$V = \\dfrac13 \\pi r^2 h$",
           "$r = 6$, $h = 9$"
          ]
         ],
         "y": "Three full cones of water exactly fill the cylinder with the same base and height."
        },
        {
         "w": "$324\\pi - 108\\pi = 216\\pi$ cm³",
         "r": "Subtract the cone.",
         "m": "A1",
         "rules": [
          [
           "Composite solid",
           "volume of the whole $=$ sum of its parts, with any hole taken away",
           "a cylinder with a cone removed"
          ]
         ],
         "y": "Parts that do not overlap fill the space once each."
        },
        {
         "k": "A cone is one third of its cylinder, so two thirds of $324\\pi$ stays."
        }
       ],
       "ans": "$216\\pi$ cm³"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the volume to the nearest cubic centimeter.",
       "sol": [
        {
         "p": "Use the calculator value of $\\pi$ and round once, at the end."
        },
        {
         "w": "$216\\pi = 678.58\\ldots \\approx 679$ cm³",
         "r": "Multiply and round.",
         "m": "A1"
        },
        {
         "k": "$216 \\times 3.14$ is about $678$."
        }
       ],
       "ans": "$679$ cm³"
      }
     ],
     "marks": 4
    },
    {
     "id": "e8-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A medicine capsule",
     "stem": "A capsule is a cylinder with a half sphere on each end. Its total length is $18$ mm and its radius is $3$ mm.\n\n[[solid caps 3 18 | r 3 mm | l 18 mm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its volume to the nearest tenth of a cubic millimeter.",
       "sol": [
        {
         "p": "The two ends make one whole sphere. The cylinder is shorter than the total length."
        },
        {
         "w": "$18 - 3 - 3 = 12$ mm",
         "r": "Take a radius off each end to find the height of the cylinder.",
         "m": "M1"
        },
        {
         "w": "$\\pi (3)^2 (12) + \\dfrac43 \\pi (3)^3 = 108\\pi + 36\\pi$",
         "r": "Add the cylinder to one whole sphere.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$r = 3$, $h = 12$"
          ],
          [
           "Sphere volume",
           "$V = \\dfrac43\\pi r^3$",
           "$r = 3$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$.\nA sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
        },
        {
         "w": "$144\\pi \\approx 452.4$ mm³",
         "r": "Add and round.",
         "m": "A1"
        },
        {
         "k": "A full cylinder $18$ mm long would hold $162\\pi$, a little more than $144\\pi$."
        }
       ],
       "ans": "$452.4$ mm³"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The radius is doubled and the total length stays $18$ mm. Find the new volume to the nearest tenth.",
       "sol": [
        {
         "p": "Doubling the radius also changes the length of the straight part."
        },
        {
         "f": "[[solid caps 6 18 | r 6 mm | l 18 mm]]",
         "c": "The half spheres now take $6 + 6 = 12$ mm of the length, so the cylinder is only $6$ mm long."
        },
        {
         "w": "$\\pi (6)^2 (6) + \\dfrac43 \\pi (6)^3 = 216\\pi + 288\\pi$",
         "r": "Use radius $6$ and cylinder height $18 - 12 = 6$.",
         "m": "M1",
         "rules": [
          [
           "Cylinder volume",
           "$V = \\pi r^2 h$",
           "$r = 6$, $h = 6$"
          ],
          [
           "Sphere volume",
           "$V = \\dfrac43\\pi r^3$",
           "$r = 6$"
          ]
         ],
         "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$.\nA sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
        },
        {
         "w": "$504\\pi \\approx 1583.4$ mm³",
         "r": "Add and round.",
         "m": "A1"
        },
        {
         "k": "It is $3.5$ times the old volume, not $2$ times, because the radius is squared and cubed."
        }
       ],
       "ans": "$1583.4$ mm³"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "e8-a-s-m1",
   "type": "mcq",
   "kind": "Volume",
   "stem": "A cylinder has diameter $14$ cm and height $5$ cm. Its volume is\n\n[[solid cyl 7 5 | d 14 cm | h 5 cm]]",
   "opts": [
    {
     "t": "$980\\pi$ cm³",
     "fb": "That uses the diameter in place of the radius.",
     "ok": false,
     "y": "Put the measurement across the circle into the radius place."
    },
    {
     "t": "$70\\pi$ cm³",
     "fb": "That is $2\\pi r h$, the area of the curved surface.",
     "ok": false,
     "y": "Found the area of the curved side, not the space inside."
    },
    {
     "t": "$245\\pi$ cm³",
     "fb": "The radius is $7$ cm, and $\\pi (7)^2 (5) = 245\\pi$.",
     "ok": true
    },
    {
     "t": "$35\\pi$ cm³",
     "fb": "The radius has to be squared.",
     "ok": false,
     "y": "Used the radius once where it must be squared."
    }
   ],
   "sol": [
    {
     "p": "The formula needs the radius, so halve the diameter first."
    },
    {
     "w": "Radius $= \\dfrac{14}{2} = 7$",
     "r": "Halve the diameter to get the radius.",
     "rules": [
      [
       "Diameter and radius",
       "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
       "$d = 14$"
      ]
     ],
     "y": "A diameter runs right across through the center, so it is two radii end to end."
    },
    {
     "w": "Volume $= \\pi (7)^2 (5)$",
     "r": "Substitute into the volume formula.",
     "rules": [
      [
       "Cylinder volume",
       "$V = \\pi r^2 h$",
       "$r = 7$ and $h = 5$"
      ]
     ],
     "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
    },
    {
     "w": "$245\\pi$ cm³",
     "r": "Multiply $49$ by $5$."
    },
    {
     "k": "The circle holds $49\\pi$ cm², and $5$ cm of it gives $245\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-m2",
   "type": "mcq",
   "kind": "Reasoning",
   "stem": "A cylinder and a cone have the same radius and the same volume. The height of the cylinder is $5$ cm. The height of the cone is\n\n[[solid cyl 3 3 | r r | h 5 cm | cone 3 9 | r r | h ?]]",
   "opts": [
    {
     "t": "$5$ cm",
     "fb": "With equal heights the cone holds only one third as much.",
     "ok": false,
     "y": "Assumed equal volumes need equal heights."
    },
    {
     "t": "$10$ cm",
     "fb": "The factor is $3$, not $2$.",
     "ok": false,
     "y": "Doubled, using the wrong factor between cone and cylinder."
    },
    {
     "t": "$\\dfrac53$ cm",
     "fb": "A cone needs to be taller than the cylinder, not shorter.",
     "ok": false,
     "y": "Divided by $3$, which makes the cone shorter instead of taller."
    },
    {
     "t": "$15$ cm",
     "fb": "A cone holds one third as much, so it must be three times as tall.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "For the same radius, a cone needs extra height to make up for being pointed."
    },
    {
     "h": "Method 1: Set the volumes equal"
    },
    {
     "f": "[[solid cyl 3 3 | r r | h 5 cm | cone 3 9 | r r | h h]]",
     "c": "Equal radius and equal volume. The cone has to be taller."
    },
    {
     "w": "$\\dfrac13 \\pi r^2 h = \\pi r^2 (5)$",
     "r": "Let $h$ be the cone's height, and set the two volumes equal.",
     "rules": [
      [
       "Cone volume",
       "$V = \\dfrac13 \\pi r^2 h$",
       "the cone's side"
      ],
      [
       "Cylinder volume",
       "$V = \\pi r^2 h$",
       "the cylinder's side, height $5$"
      ]
     ],
     "y": "Three full cones of water exactly fill the cylinder with the same base and height.\nA cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
    },
    {
     "w": "$\\dfrac13 h = 5$",
     "r": "Divide both sides by $\\pi r^2$."
    },
    {
     "w": "$h = 15$ cm",
     "r": "Multiply both sides by $3$."
    },
    {
     "h": "Method 2: Compare the formulas"
    },
    {
     "w": "Cone volume $= \\dfrac13 \\times$ (cylinder with the same base and height)",
     "r": "Recall how the two formulas are related.",
     "rules": [
      [
       "Cone volume",
       "$V = \\dfrac13 \\pi r^2 h$",
       "a third of $\\pi r^2 h$"
      ]
     ],
     "y": "Three full cones of water exactly fill the cylinder with the same base and height."
    },
    {
     "w": "$h = 3 \\times 5 = 15$ cm",
     "r": "Make the cone three times as tall to hold the same amount."
    },
    {
     "k": "A $15$ cm cylinder would hold three times as much, and a third of that is the original."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-m3",
   "type": "mcq",
   "kind": "Find the radius",
   "stem": "A sphere has a volume of $2304\\pi$ cm³. Its radius is\n\n[[solid sph 8 | r r]]",
   "opts": [
    {
     "t": "$12$ cm",
     "fb": "$\\dfrac43 \\pi (12)^3 = 2304\\pi$.",
     "ok": true
    },
    {
     "t": "$1728$ cm",
     "fb": "That is $r^3$. Take the cube root.",
     "ok": false,
     "y": "Stopped one step early, before the root."
    },
    {
     "t": "$24$ cm",
     "fb": "That is the diameter.",
     "ok": false,
     "y": "Doubled the radius and answered with the distance right across."
    },
    {
     "t": "$48$ cm",
     "fb": "Take the cube root of $r^3$, do not divide it by a number.",
     "ok": false,
     "y": "Divided $r^3$ by a number to get the radius."
    }
   ],
   "sol": [
    {
     "p": "Substitute the volume, isolate $r^3$, then undo the cube."
    },
    {
     "w": "$2304\\pi = \\dfrac43 \\pi r^3$",
     "r": "Substitute the volume into the sphere formula.",
     "rules": [
      [
       "Sphere volume",
       "$V = \\dfrac43\\pi r^3$",
       "the volume is $2304\\pi$"
      ]
     ],
     "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
    },
    {
     "w": "$r^3 = 2304 \\times \\dfrac34 = 1728$",
     "r": "Divide both sides by $\\pi$, then multiply by $\\dfrac34$."
    },
    {
     "w": "$r = \\sqrt[3]{1728} = 12$ cm",
     "r": "Take the cube root of both sides.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$12^3 = 1728$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "k": "Cubing $12$ gives $1728$, and putting that back gives the $2304\\pi$ we started with."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-m4",
   "type": "mcq",
   "kind": "Similar solids",
   "stem": "Two similar solids have heights $4$ m and $12$ m. The smaller solid has a surface area of $35$ m². The surface area of the larger solid is\n\n[[solid box 3 2 4 | h 4 m | cap 35 m² | box 9 6 12 | h 12 m | cap ?]]",
   "opts": [
    {
     "t": "$945$ m²",
     "fb": "That multiplies by $k^3 = 27$, which is for volumes.",
     "ok": false,
     "y": "Scaled the area as if it were a volume."
    },
    {
     "t": "$315$ m²",
     "fb": "Areas are multiplied by $k^2 = 9$.",
     "ok": true
    },
    {
     "t": "$43$ m²",
     "fb": "Similar solids are scaled by a factor, not by adding $8$.",
     "ok": false,
     "y": "Added the difference in height to the area."
    },
    {
     "t": "$105$ m²",
     "fb": "That multiplies by $k = 3$, which is for lengths.",
     "ok": false,
     "y": "Scaled the area by the factor that belongs to lengths."
    }
   ],
   "sol": [
    {
     "p": "Find how the heights compare, then use that factor twice, because area has two directions."
    },
    {
     "w": "Scale factor $= \\dfrac{12}{4} = 3$",
     "r": "Divide the matching heights to get the scale factor.",
     "rules": [
      [
       "Similar solids",
       "all matching lengths are multiplied by one scale factor $k$",
       "heights $4$ and $12$"
      ]
     ],
     "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
    },
    {
     "w": "Surface area $= 35 \\times 3^2$",
     "r": "Multiply the surface area by the square of the scale factor.",
     "rules": [
      [
       "Areas of similar solids",
       "$\\dfrac{A_2}{A_1} = k^2$",
       "$k = 3$"
      ]
     ],
     "y": "Every face is scaled by $k$ in two directions, so each area is multiplied by $k \\times k$."
    },
    {
     "w": "$315$ m²",
     "r": "Work out the product."
    },
    {
     "k": "Each small face becomes a face nine times as large."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-m5",
   "type": "mcq",
   "kind": "Cylinder and cone",
   "stem": "A solid is a cylinder with radius $4$ cm and height $5$ cm with a cone of radius $4$ cm and height $3$ cm on top. Its volume is\n\n[[solid cyl 4 5 | r 4 cm | h 5 cm | cone 4 3 | r 4 cm | h 3 cm]]",
   "opts": [
    {
     "t": "$104\\pi$ cm³",
     "fb": "A cone is one third, not one half.",
     "ok": false,
     "y": "Used one half for the cone."
    },
    {
     "t": "$128\\pi$ cm³",
     "fb": "The cone holds one third of a cylinder.",
     "ok": false,
     "y": "Treated the cone as a second cylinder."
    },
    {
     "t": "$64\\pi$ cm³",
     "fb": "The cone adds space.",
     "ok": false,
     "y": "Subtracted the cone from the cylinder."
    },
    {
     "t": "$96\\pi$ cm³",
     "fb": "$80\\pi + 16\\pi = 96\\pi$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Work out each part on its own, then add."
    },
    {
     "w": "$\\pi (4)^2 (5) = 80\\pi$",
     "r": "Find the volume of the cylinder.",
     "rules": [
      [
       "Cylinder volume",
       "$V = \\pi r^2 h$",
       "$r = 4$, $h = 5$"
      ]
     ],
     "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
    },
    {
     "w": "$\\dfrac13 \\pi (4)^2 (3) = 16\\pi$",
     "r": "Find the volume of the cone.",
     "rules": [
      [
       "Cone volume",
       "$V = \\dfrac13 \\pi r^2 h$",
       "$r = 4$, $h = 3$"
      ]
     ],
     "y": "Three full cones of water exactly fill the cylinder with the same base and height."
    },
    {
     "w": "$80\\pi + 16\\pi = 96\\pi$ cm³",
     "r": "Add the parts.",
     "rules": [
      [
       "Composite solid",
       "volume of the whole $=$ sum of its parts, with any hole taken away",
       "a cylinder and a cone"
      ]
     ],
     "y": "Parts that do not overlap fill the space once each."
    },
    {
     "k": "The cone as a cylinder would be $48\\pi$, and a third of that is $16\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Glasses of juice",
   "stem": "A glass is a cylinder with radius $3.5$ cm and height $12$ cm.\n\n[[solid cyl 3.5 12 | r 3.5 cm | h 12 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the glass. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "The glass is a cylinder with both measurements given."
      },
      {
       "w": "Volume $= \\pi (3.5)^2 (12)$",
       "r": "Substitute into the volume formula.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 3.5$ and $h = 12$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$147\\pi \\approx 461.8$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "With $\\pi$ near $3$, the glass holds about $3 \\times 12 \\times 12 = 432$ cm³."
      }
     ],
     "ans": "$461.8$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A jug holds $2000$ cm³ of juice. How many glasses can be filled completely?",
     "sol": [
      {
       "p": "See how many times one glassful fits into the jug, and count only full glasses."
      },
      {
       "h": "Method 1: Divide"
      },
      {
       "w": "$\\dfrac{2000}{147\\pi} \\approx 4.33$",
       "r": "Divide the juice by the volume of one glass.",
       "m": "M1"
      },
      {
       "w": "$4$ glasses",
       "r": "Round down, because the fifth glass is not full.",
       "m": "A1"
      },
      {
       "h": "Method 2: Count up"
      },
      {
       "w": "$4 \\times 461.8 = 1847.2$ and $5 \\times 461.8 = 2309.0$",
       "r": "Find the juice needed for $4$ and for $5$ glasses.",
       "m": "M1"
      },
      {
       "w": "$4$ glasses",
       "r": "Choose the largest number that needs no more than $2000$ cm³.",
       "m": "A1"
      },
      {
       "n": "Rounding $4.33$ up to $5$ is wrong, since there is not enough juice."
      },
      {
       "k": "After four glasses about $153$ cm³ is left, less than one glass."
      }
     ],
     "ans": "$4$ glasses"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A pile of sand",
   "stem": "A pile of sand is a cone $2.5$ m high. It contains $30$ m³ of sand.\n\n[[solid cone 3.4 2.5 | d d | h 2.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the diameter of the base. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "The volume and height are known. Find the radius first, then double it."
      },
      {
       "h": "Method 1: Substitute, then solve"
      },
      {
       "f": "[[solid cone 3.4 2.5 | r r | h 2.5 m]]",
       "c": "The radius of the base is half of the diameter d."
      },
      {
       "w": "$30 = \\dfrac13 \\pi r^2 (2.5)$",
       "r": "Let $r$ be the base radius, and substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "volume $30$ and height $2.5$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$r^2 = \\dfrac{90}{2.5\\pi} = \\dfrac{36}{\\pi}$",
       "r": "Multiply by $3$, then divide by $2.5\\pi$.",
       "m": "M1"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{36}{\\pi}} \\approx 3.385$",
       "r": "Take the positive square root.",
       "m": "A1"
      },
      {
       "w": "$d = 2r \\approx 6.8$ m",
       "r": "Double the radius.",
       "m": "A1",
       "rules": [
        [
         "Diameter and radius",
         "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
         "$d = 2r$"
        ]
       ],
       "y": "A diameter runs right across through the center, so it is two radii end to end."
      },
      {
       "h": "Method 2: Rearrange first"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{3 \\times \\text{volume}}{\\pi \\times \\text{height}}}$",
       "r": "Rearrange $V = \\dfrac13 \\pi r^2 h$ to make $r$ the subject.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "solved for $r$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$r = \\sqrt{\\dfrac{3(30)}{\\pi (2.5)}}$",
       "r": "Substitute the volume $30$ and the height $2.5$.",
       "m": "M1"
      },
      {
       "w": "$r \\approx 3.385$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$d = 2r \\approx 6.8$ m",
       "r": "Double the radius.",
       "m": "A1",
       "rules": [
        [
         "Diameter and radius",
         "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
         "again $d = 2r$"
        ]
       ],
       "y": "A diameter runs right across through the center, so it is two radii end to end."
      },
      {
       "k": "A cone of radius $3.4$ and height $2.5$ holds about $30$ m³."
      }
     ],
     "ans": "$6.8$ m"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A ball in a box",
   "stem": "A ball with diameter $22$ cm just fits inside a box shaped like a cube.\n\n[[solid box 22 22 22 | w 22 cm | sph 11 | d 22 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the ball. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "The diameter of the ball is given, so halve it before using the sphere formula."
      },
      {
       "w": "Volume $= \\dfrac43 \\pi (11)^3$",
       "r": "Halve the diameter to get the radius $11$, then substitute.",
       "m": "M1",
       "rules": [
        [
         "Sphere volume",
         "$V = \\dfrac43\\pi r^3$",
         "$r = 11$"
        ]
       ],
       "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
      },
      {
       "w": "$\\approx 5575.3$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The ball holds about half of the $10648$ cm³ box."
      }
     ],
     "ans": "$5575.3$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the box that is not taken up by the ball. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "The empty space is the whole cube with the ball taken away."
      },
      {
       "w": "$22^3 - 5575.28 = 10648 - 5575.28$",
       "r": "Subtract the volume of the ball from the volume of the cube.",
       "m": "M1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "a cube of edge $22$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "w": "$\\approx 5072.7$ cm³",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "k": "The ball and the empty space add back to $10648$ cm³."
      }
     ],
     "ans": "$5072.7$ cm³"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    1
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f4",
   "type": "frq",
   "level": "Advanced",
   "title": "Two similar cones",
   "stem": "Two similar cones have volumes $54\\pi$ cm³ and $250\\pi$ cm³. The smaller cone is $9$ cm high.\n\n[[solid cone 4.2 9 | h 9 cm | cap 54π cm³ | cone 7 15 | h ? | cap 250π cm³]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the height of the larger cone.",
     "sol": [
      {
       "p": "The volumes give the cube of the scale factor, and a cube root turns that into a length factor."
      },
      {
       "w": "$\\dfrac{250\\pi}{54\\pi} = \\dfrac{125}{27}$",
       "r": "Divide the volumes to get the cube of the scale factor.",
       "m": "M1",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "the volumes are $54\\pi$ and $250\\pi$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "w": "Scale factor $= \\sqrt[3]{\\dfrac{125}{27}} = \\dfrac53$",
       "r": "Take the cube root.",
       "m": "M1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$5^3 = 125$ and $3^3 = 27$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "Height $= 9 \\times \\dfrac53 = 15$ cm",
       "r": "Multiply the small height by the scale factor.",
       "m": "A1",
       "rules": [
        [
         "Similar solids",
         "all matching lengths are multiplied by one scale factor $k$",
         "heights share the factor $\\dfrac53$"
        ]
       ],
       "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
      },
      {
       "k": "The larger cone should be taller than $9$ cm, and it is."
      }
     ],
     "ans": "$15$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the ratio of the surface area of the smaller cone to that of the larger cone.",
     "sol": [
      {
       "p": "Areas compare as the squares of matching lengths."
      },
      {
       "w": "$\\left(\\dfrac35\\right)^2$",
       "r": "Square the ratio of the lengths, smaller to larger.",
       "m": "M1",
       "rules": [
        [
         "Areas of similar solids",
         "$\\dfrac{A_2}{A_1} = k^2$",
         "small to large is $\\dfrac35$"
        ]
       ],
       "y": "Every face is scaled by $k$ in two directions, so each area is multiplied by $k \\times k$."
      },
      {
       "w": "$9 : 25$",
       "r": "Write the ratio.",
       "m": "A1"
      },
      {
       "k": "The smaller cone's area is the smaller number, as it should be."
      }
     ],
     "ans": "$9 : 25$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A water tank",
   "stem": "A water tank is a cylinder with radius $2$ m and height $5$ m, with a half sphere of radius $2$ m underneath.\n\n[[solid cyl 2 5 | r 2 m | h 5 m | hemi 2 | r 2 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the volume of the tank to the nearest tenth of a cubic meter.",
     "sol": [
      {
       "p": "The tank is two solids joined, so add their volumes."
      },
      {
       "w": "$\\pi (2)^2 (5) = 20\\pi$",
       "r": "Find the volume of the cylinder.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 2$, $h = 5$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$\\dfrac23 \\pi (2)^3 = \\dfrac{16\\pi}{3}$",
       "r": "Find the volume of the half sphere.",
       "m": "M1",
       "rules": [
        [
         "Hemisphere volume",
         "$V = \\dfrac23 \\pi r^3$",
         "$r = 2$"
        ]
       ],
       "y": "A half sphere is half of $\\dfrac43 \\pi r^3$."
      },
      {
       "w": "$20\\pi + \\dfrac{16\\pi}{3} = \\dfrac{76\\pi}{3} \\approx 79.6$ m³",
       "r": "Add and round.",
       "m": "A1",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder and a half sphere"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "k": "A cylinder $6.33$ m tall with radius $2$ m holds the same amount."
      }
     ],
     "ans": "$79.6$ m³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "One cubic meter is $1000$ liters. How many liters does the tank hold, to the nearest thousand?",
     "sol": [
      {
       "p": "Each cubic meter is worth $1000$ liters, so multiply."
      },
      {
       "w": "$\\dfrac{76\\pi}{3} \\times 1000 \\approx 79\\,587$",
       "r": "Multiply the unrounded volume by $1000$.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac{1000 \\text{ L}}{1 \\text{ m}^3}$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$80\\,000$ L",
       "r": "Round to the nearest thousand.",
       "m": "A1"
      },
      {
       "k": "$80$ m³ would be $80\\,000$ L, and the tank is just under $80$ m³."
      }
     ],
     "ans": "$80\\,000$ L"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Popcorn",
   "stem": "A cinema sells popcorn in two containers, both filled level with the top. A cylinder tub with radius $8$ cm and height $15$ cm costs $120$ baht. A cone with radius $10$ cm and height $24$ cm costs $90$ baht.\n\n[[solid cyl 8 15 | r 8 cm | h 15 cm | cap 120 baht | cone 10 24 | tip down | r 10 cm | h 24 cm | cap 90 baht]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the cylinder tub in terms of $\\pi$.",
     "sol": [
      {
       "p": "The tub is a cylinder, so base area times height."
      },
      {
       "w": "Volume $= \\pi (8)^2 (15)$",
       "r": "Substitute into the cylinder formula.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 8$ and $h = 15$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$960\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The base area is about $200$ cm², and $15$ layers give about $3000$ cm³."
      }
     ],
     "ans": "$960\\pi$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the cone in terms of $\\pi$.",
     "sol": [
      {
       "p": "The second container is a cone, so the factor of one third is needed."
      },
      {
       "w": "Volume $= \\dfrac13 \\pi (10)^2 (24)$",
       "r": "Substitute into the cone formula.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "$r = 10$ and $h = 24$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$800\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "Without the $\\dfrac13$ this would be $2400\\pi$, the cylinder around the cone."
      }
     ],
     "ans": "$800\\pi$ cm³"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Which container gives more popcorn for each baht? Show how you know.",
     "sol": [
      {
       "p": "Compare on equal terms: either popcorn for one baht, or the price of one cubic centimeter."
      },
      {
       "h": "Method 1: Volume for each baht"
      },
      {
       "w": "$\\dfrac{960\\pi}{120} = 8\\pi \\approx 25.1$ cm³",
       "r": "Divide the volume of the tub by its price.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{800\\pi}{90} \\approx 27.9$ cm³",
       "r": "Divide the volume of the cone by its price.",
       "m": "M1"
      },
      {
       "w": "The cone",
       "r": "It gives more popcorn for each baht.",
       "m": "R1"
      },
      {
       "h": "Method 2: Price for each cm³"
      },
      {
       "w": "$\\dfrac{120}{960\\pi} \\approx 0.0398$ baht",
       "r": "Divide the price of the tub by its volume.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{90}{800\\pi} \\approx 0.0358$ baht",
       "r": "Divide the price of the cone by its volume.",
       "m": "M1"
      },
      {
       "w": "The cone",
       "r": "Each cubic centimeter of popcorn costs less in it.",
       "m": "R1"
      },
      {
       "k": "The bigger tub is not the better buy here."
      }
     ],
     "ans": "The cone"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Will it overflow?",
   "stem": "An ice cream cone has radius $3$ cm and height $11$ cm. A scoop of ice cream is a sphere with radius $3$ cm, and it sits on top of the cone.\n\n[[solid sph 3 | r 3 cm | cone 3 11 | tip down | r 3 cm | h 11 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the cone in terms of $\\pi$.",
     "sol": [
      {
       "p": "Use the cone formula with the radius and height of the ice cream cone."
      },
      {
       "w": "Volume $= \\dfrac13 \\pi (3)^2 (11)$",
       "r": "Substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "$r = 3$ and $h = 11$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$33\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The pointed shape holds much less than the $99\\pi$ cm³ of a cylinder around it."
      }
     ],
     "ans": "$33\\pi$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the scoop in terms of $\\pi$.",
     "sol": [
      {
       "p": "The scoop is a sphere of radius $3$ cm."
      },
      {
       "w": "Volume $= \\dfrac43 \\pi (3)^3$",
       "r": "Substitute into $V = \\dfrac43 \\pi r^3$.",
       "m": "M1",
       "rules": [
        [
         "Sphere volume",
         "$V = \\dfrac43\\pi r^3$",
         "$r = 3$"
        ]
       ],
       "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
      },
      {
       "w": "$36\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The scoop holds four times as much as a cone of radius $3$ cm and height $3$ cm."
      }
     ],
     "ans": "$36\\pi$ cm³"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "All of the ice cream melts into the empty cone. Does the cone overflow? If so, by how much, to the nearest tenth?",
     "sol": [
      {
       "p": "Melted ice cream keeps its volume, so compare it with what the cone can hold."
      },
      {
       "w": "$36\\pi - 33\\pi = 3\\pi$",
       "r": "Subtract the volume of the cone from the volume of ice cream.",
       "m": "M1"
      },
      {
       "w": "Yes, by $3\\pi \\approx 9.4$ cm³",
       "r": "The ice cream takes up more space than the cone has.",
       "m": "R1"
      },
      {
       "k": "The whole scoop must fit inside the cone here, not only the lower half of it."
      }
     ],
     "ans": "Yes, by $9.4$ cm³"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "e8-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Two cans of paint",
   "stem": "A small can of paint is a cylinder with radius $3$ cm and height $10$ cm. A large can is similar to it and has height $25$ cm.\n\n[[solid cyl 3 10 | r 3 cm | h 10 cm | cap small | cyl 7.5 25 | r ? | h 25 cm | cap large]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the radius of the large can.",
     "sol": [
      {
       "p": "Similar cans share one scale factor, found from the two heights."
      },
      {
       "w": "Scale factor $= \\dfrac{25}{10} = 2.5$",
       "r": "Divide the matching heights.",
       "m": "M1",
       "rules": [
        [
         "Similar solids",
         "all matching lengths are multiplied by one scale factor $k$",
         "heights $10$ and $25$"
        ]
       ],
       "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
      },
      {
       "w": "$3 \\times 2.5 = 7.5$ cm",
       "r": "Multiply the small radius by the scale factor.",
       "m": "A1"
      },
      {
       "k": "In both cans the height is $\\dfrac{10}{3}$ times the radius."
      }
     ],
     "ans": "$7.5$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the large can. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "With the large radius known, use the cylinder formula, or scale the small volume."
      },
      {
       "h": "Method 1: Use the formula"
      },
      {
       "w": "Volume $= \\pi (7.5)^2 (25)$",
       "r": "Substitute the large radius and height into $V = \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 7.5$ and $h = 25$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$1406.25\\pi \\approx 4417.9$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the scale factor"
      },
      {
       "w": "Volume $= \\pi (3)^2 (10) \\times 2.5^3$",
       "r": "Multiply the small volume by the cube of the scale factor.",
       "m": "M1",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "$k = 2.5$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "w": "$1406.25\\pi \\approx 4417.9$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The small can holds $90\\pi$ cm³, and $15.625$ times that is $1406.25\\pi$."
      }
     ],
     "ans": "$4417.9$ cm³"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The small can costs $40$ baht and the large can costs $500$ baht. Which can is the better value? Explain.",
     "sol": [
      {
       "p": "Find what the large can would cost at the small can's rate, or compare paint for each baht."
      },
      {
       "h": "Method 1: Scale the price"
      },
      {
       "w": "$40 \\times 2.5^3 = 625$ baht",
       "r": "Find the price of the large can if paint cost the same as in the small can.",
       "m": "M1",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "the paint grows by $2.5^3$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "w": "The large can",
       "r": "It costs $500$ baht, which is less than $625$ baht.",
       "m": "R1"
      },
      {
       "h": "Method 2: Volume for each baht"
      },
      {
       "w": "$\\dfrac{90\\pi}{40} \\approx 7.07$ and $\\dfrac{1406.25\\pi}{500} \\approx 8.84$",
       "r": "Divide each volume by its price.",
       "m": "M1"
      },
      {
       "w": "The large can",
       "r": "It gives more paint for each baht.",
       "m": "R1"
      },
      {
       "k": "The price grows $12.5$ times while the paint grows $15.625$ times."
      }
     ],
     "ans": "The large can"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    1
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "e8-b-s-m1",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "A cylinder is $6$ cm tall and has a volume of $384\\pi$ cm³. Its diameter is\n\n[[solid cyl 8 6 | d d | h 6 cm]]",
   "opts": [
    {
     "t": "$16$ cm",
     "fb": "$r^2 = 64$, so $r = 8$ and $d = 16$.",
     "ok": true
    },
    {
     "t": "$64$ cm",
     "fb": "That is $r^2$. Take the square root, then double.",
     "ok": false,
     "y": "Gave the value of $r^2$ as if it were the diameter."
    },
    {
     "t": "$32$ cm",
     "fb": "Take the square root of $64$ before you double.",
     "ok": false,
     "y": "Doubled before taking the square root."
    },
    {
     "t": "$8$ cm",
     "fb": "That is the radius.",
     "ok": false,
     "y": "Stopped at half of the answer: that is the radius."
    }
   ],
   "sol": [
    {
     "p": "Work back from the volume to the radius, then double it."
    },
    {
     "f": "[[solid cyl 8 6 | r r | h 6 cm]]",
     "c": "The radius r is half of the diameter that is asked for."
    },
    {
     "w": "$384\\pi = \\pi r^2 (6)$",
     "r": "Let $r$ be the radius, and substitute into $V = \\pi r^2 h$.",
     "rules": [
      [
       "Cylinder volume",
       "$V = \\pi r^2 h$",
       "volume $384\\pi$ and height $6$"
      ]
     ],
     "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
    },
    {
     "w": "$r^2 = 64$, so $r = 8$",
     "r": "Divide both sides by $6\\pi$, then take the square root."
    },
    {
     "w": "$d = 2 \\times 8 = 16$ cm",
     "r": "Double the radius.",
     "rules": [
      [
       "Diameter and radius",
       "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
       "$r = 8$"
      ]
     ],
     "y": "A diameter runs right across through the center, so it is two radii end to end."
    },
    {
     "k": "A circle of radius $8$ has area $64\\pi$, and six layers give $384\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-m2",
   "type": "mcq",
   "kind": "Compare solids",
   "stem": "A cone has a base area of $30$ cm² and a height of $7$ cm. Which solid has the same volume as the cone?\n\n[[solid cone 3 7 | h 7 cm | cap base 30 cm²]]",
   "opts": [
    {
     "t": "a pyramid with base area $30$ cm² and height $7$ cm",
     "fb": "A cone and a pyramid both hold $\\dfrac13 \\times$ base area $\\times$ height.",
     "ok": true
    },
    {
     "t": "a cylinder with base area $30$ cm² and height $7$ cm",
     "fb": "A cylinder holds three times as much as the cone.",
     "ok": false,
     "y": "Treated a round solid with flat ends as matching the cone."
    },
    {
     "t": "a pyramid with base area $30$ cm² and height $21$ cm",
     "fb": "That pyramid holds three times as much as the cone.",
     "ok": false,
     "y": "Tripled the height, which triples the volume."
    },
    {
     "t": "a cuboid with base area $30$ cm² and height $7$ cm",
     "fb": "A cuboid holds three times as much as the cone.",
     "ok": false,
     "y": "Kept the height and base but left out the one third."
    }
   ],
   "sol": [
    {
     "p": "Cones and pyramids share a formula, so look for the same base area and height."
    },
    {
     "w": "Cone: $\\dfrac13 (30)(7) = 70$ cm³",
     "r": "The base of a cone is a circle, here of area $30$ cm².",
     "rules": [
      [
       "Cone volume",
       "$V = \\dfrac13 \\pi r^2 h$",
       "base area $30$ and height $7$"
      ]
     ],
     "y": "Three full cones of water exactly fill the cylinder with the same base and height."
    },
    {
     "f": "[[solid pyr 5.48 7 | h 7 cm | cap base 30 cm²]]",
     "c": "A pyramid also holds one third of base area times height."
    },
    {
     "w": "Pyramid: $\\dfrac13 (30)(7) = 70$ cm³",
     "r": "The same base area and height give the same volume.",
     "rules": [
      [
       "Pyramid volume",
       "$V = \\dfrac13 \\times \\text{base area} \\times h$",
       "base area $30$ and height $7$"
      ]
     ],
     "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
    },
    {
     "k": "A cuboid or cylinder of these sizes would hold $210$ cm³."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-m3",
   "type": "mcq",
   "kind": "Which is greater",
   "stem": "A ball has a diameter of $10$ cm. A cube has edges of $8$ cm. Which has the greater volume?\n\n[[solid sph 5 | d 10 cm | box 8 8 8 | w 8 cm]]",
   "opts": [
    {
     "t": "The cube, by about $381$ cm³",
     "fb": "The sphere formula uses $\\dfrac43$, not $\\dfrac13$.",
     "ok": false,
     "y": "Used the cone's fraction for the ball."
    },
    {
     "t": "The ball, by about $12$ cm³",
     "fb": "The ball holds $523.6$ cm³ and the cube holds $512$ cm³.",
     "ok": true
    },
    {
     "t": "The ball, by about $3677$ cm³",
     "fb": "That uses the diameter as the radius.",
     "ok": false,
     "y": "Halved nothing and cubed $10$ as if it were the radius."
    },
    {
     "t": "The cube, by about $198$ cm³",
     "fb": "$4 \\pi r^2$ is the surface area of the ball, not its volume.",
     "ok": false,
     "y": "Found the area of the ball's surface and compared that."
    }
   ],
   "sol": [
    {
     "p": "Work out both volumes and subtract. Only the ball needs its diameter halved."
    },
    {
     "w": "$\\dfrac43 \\pi (5)^3 \\approx 523.6$ cm³",
     "r": "Halve the diameter, then substitute into the sphere formula.",
     "rules": [
      [
       "Sphere volume",
       "$V = \\dfrac43\\pi r^3$",
       "the ball has $r = 5$"
      ]
     ],
     "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
    },
    {
     "w": "$8^3 = 512$ cm³",
     "r": "Multiply the three edges of the cube.",
     "rules": [
      [
       "Box volume",
       "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
       "all edges are $8$"
      ]
     ],
     "y": "One layer of unit cubes covers the base, and the height counts the layers."
    },
    {
     "w": "$523.6 - 512 = 11.6$ cm³",
     "r": "Subtract the smaller volume from the larger. This is about $12$ cm³."
    },
    {
     "k": "Two solids of nearly the same size fit the small difference."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-m4",
   "type": "mcq",
   "kind": "Similar solids",
   "stem": "Two similar solids have surface areas of $18$ m² and $50$ m². The smaller solid is $6$ m tall. The height of the larger solid is\n\n[[solid box 3 3 6 | h 6 m | cap 18 m² | box 5 5 10 | h ? | cap 50 m²]]",
   "opts": [
    {
     "t": "$16\\dfrac23$ m",
     "fb": "That uses the ratio of the areas as the ratio of the heights.",
     "ok": false,
     "y": "Used the ratio of the areas as the ratio of the heights."
    },
    {
     "t": "$10$ m",
     "fb": "The lengths are in the ratio $3 : 5$.",
     "ok": true
    },
    {
     "t": "$38$ m",
     "fb": "Similar solids are scaled by a factor, not by adding $32$.",
     "ok": false,
     "y": "Added the difference of the areas to the height."
    },
    {
     "t": "$8.4$ m",
     "fb": "A cube root is for volumes. Areas need a square root.",
     "ok": false,
     "y": "Took a cube root, which belongs to volumes."
    }
   ],
   "sol": [
    {
     "p": "The areas give the square of the scale factor. A square root turns it into a length factor."
    },
    {
     "w": "$\\dfrac{50}{18} = \\dfrac{25}{9}$",
     "r": "Divide the surface areas to get the square of the scale factor.",
     "rules": [
      [
       "Areas of similar solids",
       "$\\dfrac{A_2}{A_1} = k^2$",
       "areas $18$ and $50$"
      ]
     ],
     "y": "Every face is scaled by $k$ in two directions, so each area is multiplied by $k \\times k$."
    },
    {
     "w": "Scale factor $= \\dfrac53$",
     "r": "Take the square root.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$5^2 = 25$ and $3^2 = 9$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "w": "Height $= 6 \\times \\dfrac53 = 10$ m",
     "r": "Multiply the small height by the scale factor.",
     "rules": [
      [
       "Similar solids",
       "all matching lengths are multiplied by one scale factor $k$",
       "heights grow by $\\dfrac53$"
      ]
     ],
     "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
    },
    {
     "k": "From $6$ to $10$ is a factor of $\\dfrac53$, and its square takes $18$ to $50$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-m5",
   "type": "mcq",
   "kind": "A drilled cube",
   "stem": "A cube with side $6$ cm has a round hole of radius $2$ cm drilled straight through it, from one face to the opposite face. The volume left, in cm³, is\n\n[[solid box 6 6 6 | w 6 cm | cyl 2 6 | r 2 cm | h 6 cm]]",
   "opts": [
    {
     "t": "$216 - 12\\pi$",
     "fb": "Square the radius in the hole's volume.",
     "ok": false,
     "y": "Used the radius once where it must be squared."
    },
    {
     "t": "$216 - 24\\pi$",
     "fb": "The cube holds $216$ and the hole takes $24\\pi$.",
     "ok": true
    },
    {
     "t": "$216 - 96\\pi$",
     "fb": "The radius is $2$, not $4$.",
     "ok": false,
     "y": "Used the diameter as the radius."
    },
    {
     "t": "$216 + 24\\pi$",
     "fb": "Drilling removes material.",
     "ok": false,
     "y": "Added the hole to the cube."
    }
   ],
   "sol": [
    {
     "p": "Find the cube, find the cylinder that was removed, and subtract."
    },
    {
     "w": "$6^3 = 216$",
     "r": "Find the volume of the cube.",
     "rules": [
      [
       "Box volume",
       "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
       "$6$, $6$ and $6$"
      ]
     ],
     "y": "One layer of unit cubes covers the base, and the height counts the layers."
    },
    {
     "w": "$\\pi (2)^2 (6) = 24\\pi$",
     "r": "Find the volume of the hole.",
     "rules": [
      [
       "Cylinder volume",
       "$V = \\pi r^2 h$",
       "$r = 2$, $h = 6$"
      ]
     ],
     "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
    },
    {
     "w": "$216 - 24\\pi$",
     "r": "Take the hole away.",
     "rules": [
      [
       "Composite solid",
       "volume of the whole $=$ sum of its parts, with any hole taken away",
       "a cube with a hole"
      ]
     ],
     "y": "Parts that do not overlap fill the space once each."
    },
    {
     "k": "$24\\pi$ is about $75$, so about $141$ cm³ is left, which is less than the cube."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Water in a vase",
   "stem": "A vase is a cylinder with radius $6$ cm and height $20$ cm. It contains $1500$ cm³ of water.\n\n[[solid cyl 6 20 | r 6 cm | h 20 cm | fill .66]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the height of the water. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "The water takes the shape of a cylinder with the vase's radius and an unknown height."
      },
      {
       "f": "[[solid cyl 6 20 | r 6 cm | cap water height h | fill .66]]",
       "c": "The water is a shorter cylinder inside the vase."
      },
      {
       "w": "$1500 = \\pi (6)^2 h$",
       "r": "Let $h$ be the height of the water, and substitute.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "volume $1500$ and $r = 6$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$h = \\dfrac{1500}{36\\pi} \\approx 13.3$ cm",
       "r": "Divide both sides by $36\\pi$.",
       "m": "A1"
      },
      {
       "k": "The water is below the top of the $20$ cm vase."
      }
     ],
     "ans": "$13.3$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Can another $1000$ cm³ of water be poured in without overflowing? Explain.",
     "sol": [
      {
       "p": "Compare the water there would be with what the vase can hold, as a volume or as a height."
      },
      {
       "h": "Method 1: Find the space left"
      },
      {
       "w": "$\\pi (6)^2 (20) - 1500 \\approx 2261.9 - 1500 = 761.9$ cm³",
       "r": "Subtract the water from the volume of the whole vase.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "the full vase has $h = 20$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "No",
       "r": "There is room for only $761.9$ cm³, which is less than $1000$ cm³.",
       "m": "R1"
      },
      {
       "h": "Method 2: Find the new height"
      },
      {
       "w": "$h = \\dfrac{2500}{36\\pi} \\approx 22.1$ cm",
       "r": "Find the height that all $2500$ cm³ of water would reach.",
       "m": "M1"
      },
      {
       "w": "No",
       "r": "The water would need to be $22.1$ cm high, but the vase is only $20$ cm high.",
       "m": "R1"
      },
      {
       "k": "About $238$ cm³ would spill."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A funnel on a shelf",
   "stem": "A funnel is a cone with a diameter of $12$ cm. It holds $300$ cm³. It has to stand on a shelf where there is $10$ cm of space above.\n\n[[solid cone 6 8 | d 12 cm | h h]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Is the funnel short enough to fit? Show how you know.",
     "sol": [
      {
       "p": "Find how tall a cone of this width and volume is, or how much a $10$ cm cone would hold."
      },
      {
       "h": "Method 1: Find the height of the funnel"
      },
      {
       "w": "Radius $= 6$ cm, and $300 = \\dfrac13 \\pi (6)^2 h$",
       "r": "Halve the diameter and substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "volume $300$ and radius $6$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$h = \\dfrac{900}{36\\pi}$",
       "r": "Multiply by $3$, then divide by $36\\pi$.",
       "m": "M1"
      },
      {
       "w": "$h \\approx 8.0$ cm",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "Yes, it fits",
       "r": "Its height is less than $10$ cm.",
       "m": "R1"
      },
      {
       "h": "Method 2: Find how much a 10 cm cone holds"
      },
      {
       "w": "Volume $= \\dfrac13 \\pi (6)^2 (10)$",
       "r": "The radius is $6$ cm. Take a cone of this width that is $10$ cm high.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "the test cone has $h = 10$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "Volume $= 120\\pi$",
       "r": "Work out the product.",
       "m": "M1"
      },
      {
       "w": "Volume $\\approx 377$ cm³",
       "r": "Write the value as a decimal.",
       "m": "A1"
      },
      {
       "w": "Yes, it fits",
       "r": "A $10$ cm cone would hold more than $300$ cm³, so the funnel is shorter than $10$ cm.",
       "m": "R1"
      },
      {
       "k": "There are about $2$ cm to spare above the funnel."
      }
     ],
     "ans": "Yes, it is about $8.0$ cm high"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Tennis balls",
   "stem": "A tube is a cylinder that just holds three tennis balls, one on top of another. Each ball has a diameter of $6.6$ cm.\n\n[[solid cyl 3.3 19.8 | d 6.6 cm | h h | sph 3.3 | d 6.6 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the total volume of the three balls. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "Find one ball's volume from its radius and take three of them."
      },
      {
       "w": "$3 \\times \\dfrac43 \\pi (3.3)^3$",
       "r": "Halve the diameter to get the radius $3.3$, then multiply one ball by $3$.",
       "m": "M1",
       "rules": [
        [
         "Sphere volume",
         "$V = \\dfrac43\\pi r^3$",
         "$r = 3.3$"
        ]
       ],
       "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
      },
      {
       "w": "$\\approx 451.6$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Three times four thirds is $4$, so the total is $4\\pi (3.3)^3$."
      }
     ],
     "ans": "$451.6$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What fraction of the tube do the balls fill?",
     "sol": [
      {
       "p": "The tube is as tall as the three balls stacked. Divide the balls' volume by the tube's."
      },
      {
       "w": "Tube: $\\pi (3.3)^2 (19.8) \\approx 677.4$ cm³",
       "r": "The height is $3 \\times 6.6 = 19.8$ cm.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 3.3$ and $h = 19.8$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$\\dfrac{451.6}{677.4} = \\dfrac23$",
       "r": "Divide the volume of the balls by the volume of the tube.",
       "m": "A1"
      },
      {
       "k": "A single ball in its own short cylinder also fills two thirds."
      }
     ],
     "ans": "$\\dfrac23$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    1
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f4",
   "type": "frq",
   "level": "Advanced",
   "title": "A model statue",
   "stem": "A model of a statue is $12$ cm tall and has a mass of $400$ g. The statue is similar to the model, is made of the same material and is $60$ cm tall.\n\n[[solid cone 4.5 12 | h 12 cm | cap 400 g | cone 22.5 60 | h 60 cm | cap ?]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mass of the statue in kilograms.",
     "sol": [
      {
       "p": "The heights give the scale factor. Mass goes with volume, so use the factor three times."
      },
      {
       "w": "Scale factor $= \\dfrac{60}{12} = 5$",
       "r": "Divide the matching heights.",
       "m": "M1",
       "rules": [
        [
         "Similar solids",
         "all matching lengths are multiplied by one scale factor $k$",
         "heights $12$ and $60$"
        ]
       ],
       "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
      },
      {
       "w": "$400 \\times 5^3 = 50\\,000$ g",
       "r": "Mass grows like volume, so multiply by the cube of the scale factor.",
       "m": "M1",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "$k = 5$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "w": "$50$ kg",
       "r": "Divide by $1000$.",
       "m": "A1"
      },
      {
       "k": "A factor of $125$ on $400$ g gives fifty thousand grams."
      }
     ],
     "ans": "$50$ kg"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Painting the model took $8$ mL of paint. How much paint does the statue need?",
     "sol": [
      {
       "p": "Paint covers the surface, so it goes with area."
      },
      {
       "w": "$8 \\times 5^2$",
       "r": "Paint covers the surface, so multiply by the square of the scale factor.",
       "m": "M1",
       "rules": [
        [
         "Areas of similar solids",
         "$\\dfrac{A_2}{A_1} = k^2$",
         "$k = 5$"
        ]
       ],
       "y": "Every face is scaled by $k$ in two directions, so each area is multiplied by $k \\times k$."
      },
      {
       "w": "$200$ mL",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The paint grows $25$ times, much less than the mass."
      }
     ],
     "ans": "$200$ mL"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A round tent",
   "stem": "A round tent is a cylinder with radius $3$ m and height $2$ m, with a cone of radius $3$ m and height $1.5$ m as its roof.\n\n[[solid cyl 3 2 | r 3 m | h 2 m | cone 3 1.5 | r 3 m | h 1.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the volume of air inside, to the nearest tenth of a cubic meter.",
     "sol": [
      {
       "p": "The walls and the roof are two solids, so add their volumes."
      },
      {
       "w": "$\\pi (3)^2 (2) = 18\\pi$",
       "r": "Find the volume of the cylinder.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 3$, $h = 2$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$\\dfrac13 \\pi (3)^2 (1.5) = 4.5\\pi$",
       "r": "Find the volume of the cone.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "$r = 3$, $h = 1.5$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$22.5\\pi \\approx 70.7$ m³",
       "r": "Add and round.",
       "m": "A1",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder and a cone"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "k": "$22.5 \\times 3.14$ is about $70.7$."
      }
     ],
     "ans": "$70.7$ m³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each person needs $8$ m³ of air. What is the greatest number of people the tent can take?",
     "sol": [
      {
       "p": "Divide the air by the share for one person, then keep only whole people."
      },
      {
       "w": "$70.7 \\div 8 = 8.8\\ldots$",
       "r": "Divide the volume by $8$.",
       "m": "M1"
      },
      {
       "w": "$8$ people",
       "r": "Round down, since a ninth person would not have enough.",
       "m": "A1"
      },
      {
       "k": "$8 \\times 8 = 64$ fits and $9 \\times 8 = 72$ does not."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Selling juice",
   "stem": "A jug is a cylinder with radius $6$ cm. It contains juice to a height of $15$ cm. A seller pours the juice into cone-shaped cups, each with radius $4$ cm and height $9$ cm.\n\n[[solid cyl 6 15 | r 6 cm | h 15 cm | cap jug | cone 4 9 | tip down | r 4 cm | h 9 cm | cap cup]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of juice in the jug in terms of $\\pi$.",
     "sol": [
      {
       "p": "The juice forms a cylinder of height $15$ cm."
      },
      {
       "w": "Volume $= \\pi (6)^2 (15)$",
       "r": "Substitute into $V = \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 6$ and $h = 15$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$540\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The juice comes to about $1700$ cm³, or $1.7$ liters."
      }
     ],
     "ans": "$540\\pi$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of one cup in terms of $\\pi$.",
     "sol": [
      {
       "p": "Each cup is a cone."
      },
      {
       "w": "Volume $= \\dfrac13 \\pi (4)^2 (9)$",
       "r": "Substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "$r = 4$ and $h = 9$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$48\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "Three of these cups would exactly fill a $9$ cm cylinder of radius $4$ cm."
      }
     ],
     "ans": "$48\\pi$ cm³"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The juice cost $180$ baht. Each full cup sells for $25$ baht. How much profit can the seller make?",
     "sol": [
      {
       "p": "Count the full cups first, then take the cost away from the money received."
      },
      {
       "w": "$\\dfrac{540\\pi}{48\\pi} = 11.25$",
       "r": "Divide the volume of juice by the volume of one cup.",
       "m": "M1"
      },
      {
       "w": "$11$ full cups",
       "r": "Round down, because the twelfth cup is not full.",
       "m": "A1"
      },
      {
       "w": "$11 \\times 25 - 180 = 95$ baht",
       "r": "Take the cost of the juice from the money for $11$ cups.",
       "m": "A1"
      },
      {
       "k": "The $11$ cups use $528\\pi$ cm³, leaving $12\\pi$ in the jug."
      }
     ],
     "ans": "$95$ baht"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Recasting metal",
   "stem": "A solid metal ball with radius $6$ cm is melted down. All of the metal is used to make small solid cones, each with radius $3$ cm and height $4$ cm.\n\n[[solid sph 6 | r 6 cm | cone 3 4 | r 3 cm | h 4 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the ball in terms of $\\pi$.",
     "sol": [
      {
       "p": "Use the sphere formula on the ball before it is melted."
      },
      {
       "w": "Volume $= \\dfrac43 \\pi (6)^3$",
       "r": "Substitute into $V = \\dfrac43 \\pi r^3$.",
       "m": "M1",
       "rules": [
        [
         "Sphere volume",
         "$V = \\dfrac43\\pi r^3$",
         "$r = 6$"
        ]
       ],
       "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
      },
      {
       "w": "$288\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "$216 \\div 3 = 72$, and four of those make $288$."
      }
     ],
     "ans": "$288\\pi$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of one cone in terms of $\\pi$.",
     "sol": [
      {
       "p": "One small cone needs the cone formula."
      },
      {
       "w": "Volume $= \\dfrac13 \\pi (3)^2 (4)$",
       "r": "Substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cone volume",
         "$V = \\dfrac13 \\pi r^2 h$",
         "$r = 3$ and $h = 4$"
        ]
       ],
       "y": "Three full cones of water exactly fill the cylinder with the same base and height."
      },
      {
       "w": "$12\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The matching cylinder would hold $36\\pi$ cm³, which is three of these cones."
      }
     ],
     "ans": "$12\\pi$ cm³"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many cones can be made?",
     "sol": [
      {
       "p": "No metal is lost, so the ball's volume is shared out among the cones."
      },
      {
       "w": "$\\dfrac{288\\pi}{12\\pi}$",
       "r": "Melting keeps the volume the same, so divide the ball by one cone.",
       "m": "M1"
      },
      {
       "w": "$24$ cones",
       "r": "Work out the quotient.",
       "m": "A1"
      },
      {
       "k": "$24$ cones of $12\\pi$ cm³ use all $288\\pi$ cm³."
      }
     ],
     "ans": "$24$"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Two water tanks",
   "stem": "A small water tank is a cylinder with radius $0.5$ m and height $1.2$ m. A large tank is similar to it and holds $8$ times as much water.\n\n[[solid cyl 0.5 1.2 | r 0.5 m | h 1.2 m | cap small | cyl 1 2.4 | r ? | h ? | cap large]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the height of the large tank.",
     "sol": [
      {
       "p": "The volume factor is given. Its cube root is the length factor."
      },
      {
       "w": "Scale factor $= \\sqrt[3]{8} = 2$",
       "r": "Take the cube root of the ratio of the volumes.",
       "m": "M1",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "$k^3 = 8$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "w": "Height $= 1.2 \\times 2 = 2.4$ m",
       "r": "Multiply the small height by the scale factor.",
       "m": "A1",
       "rules": [
        [
         "Similar solids",
         "all matching lengths are multiplied by one scale factor $k$",
         "each length doubles"
        ]
       ],
       "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
      },
      {
       "k": "Doubling every length gives $2 \\times 2 \\times 2 = 8$ times the water."
      }
     ],
     "ans": "$2.4$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the large tank. Round your answer to the nearest tenth.",
     "sol": [
      {
       "p": "Use the large measurements, or multiply the small volume by $8$."
      },
      {
       "h": "Method 1: Use the formula"
      },
      {
       "w": "Volume $= \\pi (1)^2 (2.4)$",
       "r": "The large radius is $2 \\times 0.5 = 1$ m. Substitute into $V = \\pi r^2 h$.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 1$ and $h = 2.4$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "Volume $\\approx 7.5$ m³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the small tank"
      },
      {
       "w": "Volume $= 8 \\times \\pi (0.5)^2 (1.2)$",
       "r": "Multiply the small volume by $8$.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "the small tank, $8$ times over"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "Volume $\\approx 7.5$ m³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The small tank holds about $0.94$ m³, and eight of those make $7.5$."
      }
     ],
     "ans": "$7.5$ m³"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The same hose takes $5$ minutes to fill the small tank. How long does it take to fill the large tank?",
     "sol": [
      {
       "p": "At a steady flow, filling time is in step with volume."
      },
      {
       "w": "$5 \\times 8$",
       "r": "The water flows at the same rate, so the time grows like the volume.",
       "m": "M1",
       "rules": [
        [
         "Similar solids",
         "all matching lengths are multiplied by one scale factor $k$",
         "the volume is $8$ times as large"
        ]
       ],
       "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
      },
      {
       "w": "$40$ minutes",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "It is longer than $10$ minutes, the answer that scaling by the height would give."
      }
     ],
     "ans": "$40$ minutes"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    1
   ],
   "calc": true
  }
 ]
};
