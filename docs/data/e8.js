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
   "id": "e8-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A cone and a cylinder have the same radius and height. The cone's volume is\n\n[[solid cyl 3 5 | r r | h h | cone 3 5 | r r | h h]]",
   "opts": [
    {
     "t": "half of the cylinder's",
     "fb": "The factor is $\\tfrac13$.",
     "ok": false
    },
    {
     "t": "three times the cylinder's",
     "fb": "The cone is the smaller one.",
     "ok": false
    },
    {
     "t": "one third of the cylinder's",
     "fb": "The formula has a factor $\\tfrac13$.",
     "ok": true
    },
    {
     "t": "the same",
     "fb": "A cone narrows to a point.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$V = \\dfrac13 \\pi r^2 h$",
     "r": "Compare the two formulas."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "e8-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student finds the volume of a sphere of radius $6$ with $\\dfrac43 \\pi \\cdot 6^2$. What is wrong?\n\n[[solid sph 6 | r 6]]",
   "opts": [
    {
     "t": "The diameter is needed",
     "fb": "The formula uses the radius.",
     "ok": false
    },
    {
     "t": "The radius must be cubed",
     "fb": "Volume uses three lengths.",
     "ok": true
    },
    {
     "t": "The fraction should be $\\tfrac13$",
     "fb": "A sphere uses $\\tfrac43$.",
     "ok": false
    },
    {
     "t": "Nothing is wrong",
     "fb": "$6^2$ gives an area.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac43 \\pi \\cdot 6^3 = 288\\pi$",
     "r": "Cube the radius."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e8-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A tank",
   "stem": "A cylinder has radius $5$ cm and height $12$ cm. A cone has the same base and height.\n\n[[solid cyl 5 12 | r 5 cm | h 12 cm | cone 5 12 | r 5 cm | h 12 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the cylinder in terms of $\\pi$.",
     "sol": [
      {
       "w": "$V = \\pi (25)(12)$",
       "r": "Put the values into the formula.",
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
     "text": "Find the volume of the cone.",
     "sol": [
      {
       "w": "$\\dfrac13 (300\\pi)$",
       "r": "Take one third of the cylinder.",
       "m": "M1"
      },
      {
       "w": "$100\\pi$ cm³",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$100\\pi$ cm³"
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
   "id": "e8-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Half ball",
   "stem": "A bowl is half of a sphere with radius $9$ cm.\n\n[[solid hemi 9 | r 9 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find how much it holds, in terms of $\\pi$.",
     "sol": [
      {
       "w": "$\\dfrac43 \\pi (729)$",
       "r": "Find the volume of the whole sphere.",
       "m": "M1"
      },
      {
       "w": "$972\\pi$",
       "r": "Work out the product.",
       "m": "M1"
      },
      {
       "w": "$486\\pi$ cm³",
       "r": "Take half of the sphere.",
       "m": "A1"
      }
     ],
     "ans": "$486\\pi$ cm³"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e8-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "Two boxes",
   "stem": "Two similar solids have heights $4$ cm and $10$ cm. The smaller has surface area $80$ cm² and volume $48$ cm³.\n\n[[solid cone 2 4 | h 4 cm | cone 5 10 | h 10 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the surface area of the larger solid.",
     "sol": [
      {
       "w": "$k = \\dfrac{10}{4} = \\dfrac52$, so areas use $\\dfrac{25}{4}$",
       "r": "Square the scale factor.",
       "m": "M1"
      },
      {
       "w": "$500$ cm²",
       "r": "Multiply the small area.",
       "m": "A1"
      }
     ],
     "ans": "$500$ cm²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its volume.",
     "sol": [
      {
       "w": "$48 \\cdot \\dfrac{125}{8}$",
       "r": "Cube the scale factor.",
       "m": "M1"
      },
      {
       "w": "$750$ cm³",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$750$ cm³"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  }
 ]
};
