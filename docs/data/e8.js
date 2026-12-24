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
       "ok": false
      },
      {
       "t": "$\\pi r^2$",
       "fb": "That is the area of one base.",
       "ok": false
      },
      {
       "t": "$\\pi r^2 h$",
       "fb": "Base area times height.",
       "ok": true
      },
      {
       "t": "$2\\pi r h$",
       "fb": "That is the curved surface area.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$V = (\\text{base area}) \\times h = \\pi r^2 h$",
       "r": "Multiply the base area by the height."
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
       "ok": false
      },
      {
       "t": "$8$",
       "fb": "Only two lengths change.",
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "The radius is squared, so $2^2 = 4$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "The radius appears squared.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\pi (2r)^2 h = 4 \\pi r^2 h$",
       "r": "Replace $r$ with $2r$."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The formula uses the radius.",
       "ok": false
      },
      {
       "t": "The radius is $5$, not $10$",
       "fb": "Halve the diameter before squaring.",
       "ok": true
      },
      {
       "t": "The $\\pi$ should be left out",
       "fb": "A circle needs $\\pi$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[solid cyl 5 3 | r 5 cm | h 3 cm]]",
       "c": "The radius goes from the center to the edge, so it is half of the diameter."
      },
      {
       "w": "$r = 10 \\div 2 = 5$, so $V = 75\\pi$",
       "r": "Find the radius first."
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
         "w": "$V = \\pi (4)^2 (9)$",
         "r": "Substitute into $V = \\pi r^2 h$.",
         "m": "M1"
        },
        {
         "w": "$V = 144\\pi \\approx 452.4$ cm³",
         "r": "Work out the value.",
         "m": "A1"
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
         "w": "$500 = \\pi (4)^2 h$",
         "r": "Substitute into the volume formula.",
         "m": "M1"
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
         "w": "Outer: $\\pi (6)^2 (3) = 108\\pi$",
         "r": "Find the volume of the whole cylinder.",
         "m": "M1"
        },
        {
         "w": "Inner: $\\pi (2)^2 (3) = 12\\pi$",
         "r": "Find the volume of the hole.",
         "m": "M1"
        },
        {
         "w": "$96\\pi$ m³",
         "r": "Subtract.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$30$ cm³",
       "fb": "The factor is one third, not one half.",
       "ok": false
      },
      {
       "t": "$20$ cm³",
       "fb": "A cone is one third of the cylinder.",
       "ok": true
      },
      {
       "t": "$60$ cm³",
       "fb": "The cone tapers to a point.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac13 \\times 60 = 20$",
       "r": "Take one third."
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
       "ok": false
      },
      {
       "t": "double the radius",
       "fb": "The formula uses the radius.",
       "ok": false
      },
      {
       "t": "substitute into $V = \\dfrac13 \\pi r^2 h$",
       "fb": "Then solve the equation for $h$.",
       "ok": true
      },
      {
       "t": "take the square root of the volume",
       "fb": "There is no square root for $h$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$V = \\dfrac13 \\pi r^2 h$, then solve for $h$",
       "r": "Start from the formula."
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
       "ok": false
      },
      {
       "t": "The height should be squared",
       "fb": "Only the radius is squared.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "That is the cylinder.",
       "ok": false
      },
      {
       "t": "The factor $\\dfrac13$ is missing: $V = 15\\pi$",
       "fb": "$\\tfrac13 \\pi (9)(5) = 15\\pi$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac13 \\pi (3)^2 (5) = 15\\pi$",
       "r": "Include the one third."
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
         "w": "$V = \\dfrac13 \\pi (6)^2 (7)$",
         "r": "Substitute into the cone formula.",
         "m": "M1"
        },
        {
         "w": "$V = 84\\pi \\approx 263.9$ cm³",
         "r": "Work out the value.",
         "m": "A1"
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
         "w": "$50\\pi = \\dfrac13 \\pi (25) h$",
         "r": "Substitute into the cone formula.",
         "m": "M1"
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
         "f": "[[solid cone 4 12 | tip down | r 4 cm | h 12 cm | cyl 4 9 | r 4 cm | fill .4444]]",
         "c": "The same volume of water fills the cone and the bottom part of the cylinder."
        },
        {
         "w": "Cone: $\\dfrac13 \\pi (16)(12) = 64\\pi$ cm³",
         "r": "Find the volume of water.",
         "m": "M1"
        },
        {
         "w": "$64\\pi = \\pi (16) h$",
         "r": "Set it equal to the cylinder's volume.",
         "m": "M1"
        },
        {
         "w": "$h = 4$ cm",
         "r": "Divide by $16\\pi$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$4 \\pi r^2$",
       "fb": "That is the surface area.",
       "ok": false
      },
      {
       "t": "$\\dfrac43 \\pi r^3$",
       "fb": "The radius is cubed.",
       "ok": true
      },
      {
       "t": "$\\dfrac13 \\pi r^3$",
       "fb": "The factor is four thirds.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$V = \\dfrac43 \\pi r^3$",
       "r": "Recall the sphere formula."
      }
     ],
     "marks": 1
    },
    {
     "id": "e8-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A sphere has diameter $12$ cm. Before using the formula you should\n\n[[solid sph 6 | d 12 cm]]",
     "opts": [
      {
       "t": "cube the diameter",
       "fb": "That gives eight times too much.",
       "ok": false
      },
      {
       "t": "halve the diameter to get $r = 6$",
       "fb": "The formula needs the radius.",
       "ok": true
      },
      {
       "t": "double the diameter",
       "fb": "The radius is smaller than the diameter.",
       "ok": false
      },
      {
       "t": "use $\\pi = 12$",
       "fb": "$\\pi$ is a constant.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[solid sph 6 | r 6 cm]]",
       "c": ""
      },
      {
       "w": "$r = 12 \\div 2 = 6$",
       "r": "Find the radius."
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
       "ok": false
      },
      {
       "t": "$81$",
       "fb": "The radius is cubed, not raised to the fourth power.",
       "ok": false
      },
      {
       "t": "$9$",
       "fb": "That is how area grows.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(3r)^3 = 27 r^3$",
       "r": "Cube the new radius."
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
         "w": "$V = \\dfrac43 \\pi (6)^3$",
         "r": "Substitute into the sphere formula.",
         "m": "M1"
        },
        {
         "w": "$V = 288\\pi \\approx 904.8$ cm³",
         "r": "Work out the value.",
         "m": "A1"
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
         "w": "$972\\pi = \\dfrac43 \\pi r^3$",
         "r": "Substitute into the formula.",
         "m": "M1"
        },
        {
         "w": "$r^3 = 729$",
         "r": "Divide by $\\pi$ and multiply by $\\dfrac34$.",
         "m": "M1"
        },
        {
         "w": "$r = 9$ m",
         "r": "Take the cube root.",
         "m": "A1"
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
         "m": "M1"
        },
        {
         "w": "$126\\pi$ cm³",
         "r": "Work out the sum.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$6 : 9$",
       "fb": "Cube each number, do not triple it.",
       "ok": false
      },
      {
       "t": "$2 : 3$",
       "fb": "That is the ratio of lengths.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2^3 : 3^3 = 8 : 27$",
       "r": "Cube the ratio."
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
       "ok": false
      },
      {
       "t": "they have equal volumes",
       "fb": "Different shapes can hold the same amount.",
       "ok": false
      },
      {
       "t": "both are cylinders",
       "fb": "Cylinders can be tall or flat.",
       "ok": false
      },
      {
       "t": "their radii and heights are in the same ratio",
       "fb": "All matching lengths must be proportional.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[solid cyl 2 3 | r 2 | h 3 | cyl 4 6 | r 4 | h 6]]",
       "c": "An example: both the radius and the height are multiplied by 2."
      },
      {
       "w": "$\\dfrac{r_1}{r_2} = \\dfrac{h_1}{h_2}$",
       "r": "Compare matching lengths."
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
       "ok": false
      },
      {
       "t": "$\\dfrac14$",
       "fb": "That is how lengths scale.",
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{64}$",
       "fb": "Mass follows volume, which scales by $k^3$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{16}$",
       "fb": "That is how surface area scales.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[solid box 1 1 1 | h 1 | box 4 4 4 | h 4]]",
       "c": "A cube with 4 times the height holds 4 × 4 × 4 = 64 of the small cubes."
      },
      {
       "w": "$\\left(\\dfrac14\\right)^3 = \\dfrac{1}{64}$",
       "r": "Cube the length ratio."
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
         "w": "$\\dfrac{3}{6} = \\dfrac12$ and $\\dfrac{8}{16} = \\dfrac12$",
         "r": "Compare both pairs of lengths.",
         "m": "M1"
        },
        {
         "w": "Similar",
         "r": "The two ratios are equal.",
         "m": "A1"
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
         "w": "Length ratio $\\dfrac{9}{6} = \\dfrac32$",
         "r": "Divide the matching lengths.",
         "m": "M1"
        },
        {
         "w": "$V = 200 \\times \\left(\\dfrac32\\right)^3$",
         "r": "Cube the ratio.",
         "m": "M1"
        },
        {
         "w": "$675$ ft³",
         "r": "Work out the product.",
         "m": "A1"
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
         "w": "$\\dfrac{90}{250} = \\dfrac{9}{25}$, so the length ratio is $\\dfrac35$",
         "r": "Take the square root of the area ratio.",
         "m": "M1"
        },
        {
         "w": "$V = 54 \\times \\left(\\dfrac53\\right)^3$",
         "r": "Cube the length ratio.",
         "m": "M1"
        },
        {
         "w": "$250$ cm³",
         "r": "Work out the product.",
         "m": "A1"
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
     "ok": false
    },
    {
     "t": "$70\\pi$ cm³",
     "fb": "That is $2\\pi r h$, the area of the curved surface.",
     "ok": false
    },
    {
     "t": "$245\\pi$ cm³",
     "fb": "The radius is $7$ cm, and $\\pi (7)^2 (5) = 245\\pi$.",
     "ok": true
    },
    {
     "t": "$35\\pi$ cm³",
     "fb": "The radius has to be squared.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$r = \\dfrac{14}{2} = 7$",
     "r": "Halve the diameter to get the radius."
    },
    {
     "w": "$V = \\pi r^2 h = \\pi (7)^2 (5)$",
     "r": "Substitute into the volume formula."
    },
    {
     "w": "$V = 245\\pi$ cm³",
     "r": "Multiply $49$ by $5$."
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
     "ok": false
    },
    {
     "t": "$10$ cm",
     "fb": "The factor is $3$, not $2$.",
     "ok": false
    },
    {
     "t": "$\\dfrac53$ cm",
     "fb": "A cone needs to be taller than the cylinder, not shorter.",
     "ok": false
    },
    {
     "t": "$15$ cm",
     "fb": "A cone holds one third as much, so it must be three times as tall.",
     "ok": true
    }
   ],
   "sol": [
    {
     "h": "Method 1: Set the volumes equal"
    },
    {
     "w": "$\\dfrac13 \\pi r^2 h = \\pi r^2 (5)$",
     "r": "Write the cone volume equal to the cylinder volume."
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
     "r": "Recall how the two formulas are related."
    },
    {
     "w": "$h = 3 \\times 5 = 15$ cm",
     "r": "Make the cone three times as tall to hold the same amount."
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
     "ok": false
    },
    {
     "t": "$24$ cm",
     "fb": "That is the diameter.",
     "ok": false
    },
    {
     "t": "$48$ cm",
     "fb": "Take the cube root of $r^3$, do not divide it by a number.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2304\\pi = \\dfrac43 \\pi r^3$",
     "r": "Substitute the volume into the sphere formula."
    },
    {
     "w": "$r^3 = 2304 \\times \\dfrac34 = 1728$",
     "r": "Divide both sides by $\\pi$, then multiply by $\\dfrac34$."
    },
    {
     "w": "$r = \\sqrt[3]{1728} = 12$ cm",
     "r": "Take the cube root of both sides."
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
     "ok": false
    },
    {
     "t": "$315$ m²",
     "fb": "Areas are multiplied by $k^2 = 9$.",
     "ok": true
    },
    {
     "t": "$43$ m²",
     "fb": "Similar solids are scaled by a factor, not by adding $8$.",
     "ok": false
    },
    {
     "t": "$105$ m²",
     "fb": "That multiplies by $k = 3$, which is for lengths.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$k = \\dfrac{12}{4} = 3$",
     "r": "Divide the matching heights to get the scale factor."
    },
    {
     "w": "$S = 35 \\times 3^2$",
     "r": "Multiply the surface area by the square of the scale factor."
    },
    {
     "w": "$S = 315$ m²",
     "r": "Work out the product."
    }
   ],
   "marks": 1,
   "pages": [
    4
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
       "w": "$V = \\pi r^2 h = \\pi (3.5)^2 (12)$",
       "r": "Substitute into the volume formula.",
       "m": "M1"
      },
      {
       "w": "$V = 147\\pi \\approx 461.8$ cm³",
       "r": "Work out the value.",
       "m": "A1"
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
       "h": "Method 1: Substitute, then solve"
      },
      {
       "w": "$30 = \\dfrac13 \\pi r^2 (2.5)$",
       "r": "Substitute the volume and height into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1"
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
       "m": "A1"
      },
      {
       "h": "Method 2: Rearrange first"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{3V}{\\pi h}}$",
       "r": "Rearrange $V = \\dfrac13 \\pi r^2 h$ to make $r$ the subject.",
       "m": "M1"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{3(30)}{\\pi (2.5)}}$",
       "r": "Substitute $V = 30$ and $h = 2.5$.",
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
       "m": "A1"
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
       "w": "$V = \\dfrac43 \\pi r^3 = \\dfrac43 \\pi (11)^3$",
       "r": "Halve the diameter to get $r = 11$, then substitute.",
       "m": "M1"
      },
      {
       "w": "$V \\approx 5575.3$ cm³",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "$22^3 - 5575.28 = 10648 - 5575.28$",
       "r": "Subtract the volume of the ball from the volume of the cube.",
       "m": "M1"
      },
      {
       "w": "$\\approx 5072.7$ cm³",
       "r": "Work out the difference.",
       "m": "A1"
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
       "w": "$k^3 = \\dfrac{250\\pi}{54\\pi} = \\dfrac{125}{27}$",
       "r": "Divide the volumes to get the cube of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$k = \\sqrt[3]{\\dfrac{125}{27}} = \\dfrac53$",
       "r": "Take the cube root.",
       "m": "M1"
      },
      {
       "w": "$h = 9 \\times \\dfrac53 = 15$ cm",
       "r": "Multiply the small height by the scale factor.",
       "m": "A1"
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
       "w": "$\\left(\\dfrac35\\right)^2$",
       "r": "Square the ratio of the lengths, smaller to larger.",
       "m": "M1"
      },
      {
       "w": "$9 : 25$",
       "r": "Write the ratio.",
       "m": "A1"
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
       "w": "$V = \\pi r^2 h = \\pi (8)^2 (15)$",
       "r": "Substitute into the cylinder formula.",
       "m": "M1"
      },
      {
       "w": "$960\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$V = \\dfrac13 \\pi r^2 h = \\dfrac13 \\pi (10)^2 (24)$",
       "r": "Substitute into the cone formula.",
       "m": "M1"
      },
      {
       "w": "$800\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
   "id": "e8-a-s-f6",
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
       "w": "$V = \\dfrac13 \\pi (3)^2 (11)$",
       "r": "Substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$33\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$V = \\dfrac43 \\pi (3)^3$",
       "r": "Substitute into $V = \\dfrac43 \\pi r^3$.",
       "m": "M1"
      },
      {
       "w": "$36\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$36\\pi - 33\\pi = 3\\pi$",
       "r": "Subtract the volume of the cone from the volume of ice cream.",
       "m": "M1"
      },
      {
       "w": "Yes, by $3\\pi \\approx 9.4$ cm³",
       "r": "The ice cream takes up more space than the cone has.",
       "m": "R1"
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
   "id": "e8-a-s-f7",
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
       "w": "$k = \\dfrac{25}{10} = 2.5$",
       "r": "Divide the matching heights to get the scale factor.",
       "m": "M1"
      },
      {
       "w": "$r = 3 \\times 2.5 = 7.5$ cm",
       "r": "Multiply the small radius by the scale factor.",
       "m": "A1"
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
       "h": "Method 1: Use the formula"
      },
      {
       "w": "$V = \\pi (7.5)^2 (25)$",
       "r": "Substitute the large radius and height into $V = \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$V = 1406.25\\pi \\approx 4417.9$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the scale factor"
      },
      {
       "w": "$V = \\pi (3)^2 (10) \\times 2.5^3$",
       "r": "Multiply the small volume by the cube of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$V = 1406.25\\pi \\approx 4417.9$ cm³",
       "r": "Work out the value.",
       "m": "A1"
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
       "h": "Method 1: Scale the price"
      },
      {
       "w": "$40 \\times 2.5^3 = 625$ baht",
       "r": "Find the price of the large can if paint cost the same as in the small can.",
       "m": "M1"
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
   "kind": "Volume",
   "stem": "A cylinder has diameter $16$ cm and height $7$ cm. Its volume is\n\n[[solid cyl 8 7 | d 16 cm | h 7 cm]]",
   "opts": [
    {
     "t": "$448\\pi$ cm³",
     "fb": "The radius is $8$ cm, and $\\pi (8)^2 (7) = 448\\pi$.",
     "ok": true
    },
    {
     "t": "$112\\pi$ cm³",
     "fb": "That is $2\\pi r h$, the area of the curved surface.",
     "ok": false
    },
    {
     "t": "$56\\pi$ cm³",
     "fb": "The radius has to be squared.",
     "ok": false
    },
    {
     "t": "$1792\\pi$ cm³",
     "fb": "That uses the diameter in place of the radius.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$r = \\dfrac{16}{2} = 8$",
     "r": "Halve the diameter to get the radius."
    },
    {
     "w": "$V = \\pi r^2 h = \\pi (8)^2 (7)$",
     "r": "Substitute into the volume formula."
    },
    {
     "w": "$V = 448\\pi$ cm³",
     "r": "Multiply $64$ by $7$."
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
   "kind": "Reasoning",
   "stem": "A cone and a cylinder have the same radius and the same volume. The height of the cone is $21$ cm. The height of the cylinder is\n\n[[solid cone 3 9 | r r | h 21 cm | cyl 3 3 | r r | h ?]]",
   "opts": [
    {
     "t": "$7$ cm",
     "fb": "A cylinder holds three times as much, so it only needs one third of the height.",
     "ok": true
    },
    {
     "t": "$21$ cm",
     "fb": "With equal heights the cylinder holds three times as much.",
     "ok": false
    },
    {
     "t": "$14$ cm",
     "fb": "The factor is one third, not two thirds.",
     "ok": false
    },
    {
     "t": "$63$ cm",
     "fb": "A cylinder needs to be shorter than the cone, not taller.",
     "ok": false
    }
   ],
   "sol": [
    {
     "h": "Method 1: Set the volumes equal"
    },
    {
     "w": "$\\pi r^2 h = \\dfrac13 \\pi r^2 (21)$",
     "r": "Write the cylinder volume equal to the cone volume."
    },
    {
     "w": "$h = \\dfrac13 (21)$",
     "r": "Divide both sides by $\\pi r^2$."
    },
    {
     "w": "$h = 7$ cm",
     "r": "Work out one third of $21$."
    },
    {
     "h": "Method 2: Compare the formulas"
    },
    {
     "w": "Cylinder volume $= 3 \\times$ (cone with the same base and height)",
     "r": "Recall how the two formulas are related."
    },
    {
     "w": "$h = \\dfrac{21}{3} = 7$ cm",
     "r": "Make the cylinder one third as tall to hold the same amount."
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
   "kind": "Find the radius",
   "stem": "A sphere has a volume of $7776\\pi$ cm³. Its radius is\n\n[[solid sph 8 | r r]]",
   "opts": [
    {
     "t": "$324$ cm",
     "fb": "That is $r^2$ for this radius. The formula needs a cube root.",
     "ok": false
    },
    {
     "t": "$18$ cm",
     "fb": "$\\dfrac43 \\pi (18)^3 = 7776\\pi$.",
     "ok": true
    },
    {
     "t": "$36$ cm",
     "fb": "That is the diameter.",
     "ok": false
    },
    {
     "t": "$5832$ cm",
     "fb": "That is $r^3$. Take the cube root.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$7776\\pi = \\dfrac43 \\pi r^3$",
     "r": "Substitute the volume into the sphere formula."
    },
    {
     "w": "$r^3 = 7776 \\times \\dfrac34 = 5832$",
     "r": "Divide both sides by $\\pi$, then multiply by $\\dfrac34$."
    },
    {
     "w": "$r = \\sqrt[3]{5832} = 18$ cm",
     "r": "Take the cube root of both sides."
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
   "stem": "Two similar solids have heights $3$ m and $15$ m. The smaller solid has a surface area of $14$ m². The surface area of the larger solid is\n\n[[solid box 2 2 3 | h 3 m | cap 14 m² | box 10 10 15 | h 15 m | cap ?]]",
   "opts": [
    {
     "t": "$70$ m²",
     "fb": "That multiplies by $k = 5$, which is for lengths.",
     "ok": false
    },
    {
     "t": "$350$ m²",
     "fb": "Areas are multiplied by $k^2 = 25$.",
     "ok": true
    },
    {
     "t": "$1750$ m²",
     "fb": "That multiplies by $k^3 = 125$, which is for volumes.",
     "ok": false
    },
    {
     "t": "$26$ m²",
     "fb": "Similar solids are scaled by a factor, not by adding $12$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$k = \\dfrac{15}{3} = 5$",
     "r": "Divide the matching heights to get the scale factor."
    },
    {
     "w": "$S = 14 \\times 5^2$",
     "r": "Multiply the surface area by the square of the scale factor."
    },
    {
     "w": "$S = 350$ m²",
     "r": "Work out the product."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Mugs of soup",
   "stem": "A mug is a cylinder with radius $4.5$ cm and height $10$ cm.\n\n[[solid cyl 4.5 10 | r 4.5 cm | h 10 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the mug. Round your answer to the nearest tenth.",
     "sol": [
      {
       "w": "$V = \\pi r^2 h = \\pi (4.5)^2 (10)$",
       "r": "Substitute into the volume formula.",
       "m": "M1"
      },
      {
       "w": "$V = 202.5\\pi \\approx 636.2$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$636.2$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A pot holds $3000$ cm³ of soup. How many mugs can be filled completely?",
     "sol": [
      {
       "h": "Method 1: Divide"
      },
      {
       "w": "$\\dfrac{3000}{202.5\\pi} \\approx 4.72$",
       "r": "Divide the soup by the volume of one mug.",
       "m": "M1"
      },
      {
       "w": "$4$ mugs",
       "r": "Round down, because the fifth mug is not full.",
       "m": "A1"
      },
      {
       "h": "Method 2: Count up"
      },
      {
       "w": "$4 \\times 636.2 = 2544.8$ and $5 \\times 636.2 = 3181.0$",
       "r": "Find the soup needed for $4$ and for $5$ mugs.",
       "m": "M1"
      },
      {
       "w": "$4$ mugs",
       "r": "Choose the largest number that needs no more than $3000$ cm³.",
       "m": "A1"
      },
      {
       "n": "$4.72$ is close to $5$, but there is not enough soup to fill a fifth mug."
      }
     ],
     "ans": "$4$ mugs"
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
   "title": "A heap of grain",
   "stem": "A heap of grain is a cone $2.4$ m high. It contains $22$ m³ of grain.\n\n[[solid cone 3 2.4 | d d | h 2.4 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the diameter of the base. Round your answer to the nearest tenth.",
     "sol": [
      {
       "h": "Method 1: Substitute, then solve"
      },
      {
       "w": "$22 = \\dfrac13 \\pi r^2 (2.4)$",
       "r": "Substitute the volume and height into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$r^2 = \\dfrac{66}{2.4\\pi} = \\dfrac{27.5}{\\pi}$",
       "r": "Multiply by $3$, then divide by $2.4\\pi$.",
       "m": "M1"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{27.5}{\\pi}} \\approx 2.959$",
       "r": "Take the positive square root.",
       "m": "A1"
      },
      {
       "w": "$d = 2r \\approx 5.9$ m",
       "r": "Double the radius.",
       "m": "A1"
      },
      {
       "h": "Method 2: Rearrange first"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{3V}{\\pi h}}$",
       "r": "Rearrange $V = \\dfrac13 \\pi r^2 h$ to make $r$ the subject.",
       "m": "M1"
      },
      {
       "w": "$r = \\sqrt{\\dfrac{3(22)}{\\pi (2.4)}}$",
       "r": "Substitute $V = 22$ and $h = 2.4$.",
       "m": "M1"
      },
      {
       "w": "$r \\approx 2.959$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$d = 2r \\approx 5.9$ m",
       "r": "Double the radius.",
       "m": "A1"
      }
     ],
     "ans": "$5.9$ m"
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
   "title": "A globe in a box",
   "stem": "A globe with diameter $26$ cm just fits inside a box shaped like a cube.\n\n[[solid box 26 26 26 | w 26 cm | sph 13 | d 26 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the globe. Round your answer to the nearest tenth.",
     "sol": [
      {
       "w": "$V = \\dfrac43 \\pi r^3 = \\dfrac43 \\pi (13)^3$",
       "r": "Halve the diameter to get $r = 13$, then substitute.",
       "m": "M1"
      },
      {
       "w": "$V \\approx 9202.8$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$9202.8$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the box that is not taken up by the globe. Round your answer to the nearest tenth.",
     "sol": [
      {
       "w": "$26^3 - 9202.77 = 17576 - 9202.77$",
       "r": "Subtract the volume of the globe from the volume of the cube.",
       "m": "M1"
      },
      {
       "w": "$\\approx 8373.2$ cm³",
       "r": "Work out the difference.",
       "m": "A1"
      }
     ],
     "ans": "$8373.2$ cm³"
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
   "title": "Two similar candles",
   "stem": "Two similar cone-shaped candles have volumes $32\\pi$ cm³ and $108\\pi$ cm³. The smaller candle is $8$ cm high.\n\n[[solid cone 3.5 8 | h 8 cm | cap 32π cm³ | cone 5.2 12 | h ? | cap 108π cm³]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the height of the larger candle.",
     "sol": [
      {
       "w": "$k^3 = \\dfrac{108\\pi}{32\\pi} = \\dfrac{27}{8}$",
       "r": "Divide the volumes to get the cube of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$k = \\sqrt[3]{\\dfrac{27}{8}} = \\dfrac32$",
       "r": "Take the cube root.",
       "m": "M1"
      },
      {
       "w": "$h = 8 \\times \\dfrac32 = 12$ cm",
       "r": "Multiply the small height by the scale factor.",
       "m": "A1"
      }
     ],
     "ans": "$12$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the ratio of the surface area of the smaller candle to that of the larger candle.",
     "sol": [
      {
       "w": "$\\left(\\dfrac23\\right)^2$",
       "r": "Square the ratio of the lengths, smaller to larger.",
       "m": "M1"
      },
      {
       "w": "$4 : 9$",
       "r": "Write the ratio.",
       "m": "A1"
      }
     ],
     "ans": "$4 : 9$"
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
   "level": "Multistage",
   "title": "Juice cups",
   "stem": "A stall sells juice in two cups, both filled to the top. A cylinder cup with radius $5$ cm and height $12$ cm costs $60$ baht. A cone cup with radius $6$ cm and height $20$ cm costs $72$ baht.\n\n[[solid cyl 5 12 | r 5 cm | h 12 cm | cap 60 baht | cone 6 20 | tip down | r 6 cm | h 20 cm | cap 72 baht]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the cylinder cup in terms of $\\pi$.",
     "sol": [
      {
       "w": "$V = \\pi r^2 h = \\pi (5)^2 (12)$",
       "r": "Substitute into the cylinder formula.",
       "m": "M1"
      },
      {
       "w": "$300\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$300\\pi$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the cone cup in terms of $\\pi$.",
     "sol": [
      {
       "w": "$V = \\dfrac13 \\pi r^2 h = \\dfrac13 \\pi (6)^2 (20)$",
       "r": "Substitute into the cone formula.",
       "m": "M1"
      },
      {
       "w": "$240\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$240\\pi$ cm³"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Which cup gives more juice for each baht? Show how you know.",
     "sol": [
      {
       "h": "Method 1: Volume for each baht"
      },
      {
       "w": "$\\dfrac{300\\pi}{60} = 5\\pi \\approx 15.7$ cm³",
       "r": "Divide the volume of the cylinder cup by its price.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{240\\pi}{72} \\approx 10.5$ cm³",
       "r": "Divide the volume of the cone cup by its price.",
       "m": "M1"
      },
      {
       "w": "The cylinder cup",
       "r": "It gives more juice for each baht.",
       "m": "R1"
      },
      {
       "h": "Method 2: Price for each cm³"
      },
      {
       "w": "$\\dfrac{60}{300\\pi} \\approx 0.064$ baht",
       "r": "Divide the price of the cylinder cup by its volume.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{72}{240\\pi} \\approx 0.095$ baht",
       "r": "Divide the price of the cone cup by its volume.",
       "m": "M1"
      },
      {
       "w": "The cylinder cup",
       "r": "Each cubic centimeter of juice costs less in it.",
       "m": "R1"
      }
     ],
     "ans": "The cylinder cup"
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
   "id": "e8-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Will the cup overflow?",
   "stem": "A paper cup is a cone with radius $4$ cm and height $15$ cm. A scoop of shaved ice is a sphere with radius $4$ cm, and it sits on top of the cup.\n\n[[solid sph 4 | r 4 cm | cone 4 15 | tip down | r 4 cm | h 15 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the cup in terms of $\\pi$.",
     "sol": [
      {
       "w": "$V = \\dfrac13 \\pi (4)^2 (15)$",
       "r": "Substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$80\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$80\\pi$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the scoop in terms of $\\pi$.",
     "sol": [
      {
       "w": "$V = \\dfrac43 \\pi (4)^3$",
       "r": "Substitute into $V = \\dfrac43 \\pi r^3$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{256}{3}\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{256}{3}\\pi$ cm³"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "All of the ice melts into the empty cup, and takes up the same space as before. Does the cup overflow? If so, by how much, to the nearest tenth?",
     "sol": [
      {
       "w": "$\\dfrac{256}{3}\\pi - 80\\pi = \\dfrac{16}{3}\\pi$",
       "r": "Subtract the volume of the cup from the volume of the scoop.",
       "m": "M1"
      },
      {
       "w": "Yes, by $\\dfrac{16}{3}\\pi \\approx 16.8$ cm³",
       "r": "The scoop takes up more space than the cup has.",
       "m": "R1"
      }
     ],
     "ans": "Yes, by $16.8$ cm³"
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
   "id": "e8-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Two tins of soup",
   "stem": "A small tin of soup is a cylinder with radius $2$ cm and height $6$ cm. A large tin is similar to it and has height $15$ cm.\n\n[[solid cyl 2 6 | r 2 cm | h 6 cm | cap small | cyl 5 15 | r ? | h 15 cm | cap large]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the radius of the large tin.",
     "sol": [
      {
       "w": "$k = \\dfrac{15}{6} = 2.5$",
       "r": "Divide the matching heights to get the scale factor.",
       "m": "M1"
      },
      {
       "w": "$r = 2 \\times 2.5 = 5$ cm",
       "r": "Multiply the small radius by the scale factor.",
       "m": "A1"
      }
     ],
     "ans": "$5$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the volume of the large tin. Round your answer to the nearest tenth.",
     "sol": [
      {
       "h": "Method 1: Use the formula"
      },
      {
       "w": "$V = \\pi (5)^2 (15)$",
       "r": "Substitute the large radius and height into $V = \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$V = 375\\pi \\approx 1178.1$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the scale factor"
      },
      {
       "w": "$V = \\pi (2)^2 (6) \\times 2.5^3$",
       "r": "Multiply the small volume by the cube of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$V = 375\\pi \\approx 1178.1$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$1178.1$ cm³"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The small tin costs $30$ baht and the large tin costs $480$ baht. Which tin is the better value? Explain.",
     "sol": [
      {
       "h": "Method 1: Scale the price"
      },
      {
       "w": "$30 \\times 2.5^3 = 468.75$ baht",
       "r": "Find the price of the large tin if soup cost the same as in the small tin.",
       "m": "M1"
      },
      {
       "w": "The small tin",
       "r": "The large tin costs $480$ baht, which is more than $468.75$ baht.",
       "m": "R1"
      },
      {
       "h": "Method 2: Volume for each baht"
      },
      {
       "w": "$\\dfrac{24\\pi}{30} \\approx 2.51$ and $\\dfrac{375\\pi}{480} \\approx 2.45$",
       "r": "Divide each volume by its price.",
       "m": "M1"
      },
      {
       "w": "The small tin",
       "r": "It gives more soup for each baht.",
       "m": "R1"
      }
     ],
     "ans": "The small tin"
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
