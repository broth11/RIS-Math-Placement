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
     "ok": false
    },
    {
     "t": "$32$ cm",
     "fb": "Take the square root of $64$ before you double.",
     "ok": false
    },
    {
     "t": "$8$ cm",
     "fb": "That is the radius.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$384\\pi = \\pi r^2 (6)$",
     "r": "Substitute the volume and height into $V = \\pi r^2 h$."
    },
    {
     "w": "$r^2 = 64$, so $r = 8$",
     "r": "Divide both sides by $6\\pi$, then take the square root."
    },
    {
     "w": "$d = 2 \\times 8 = 16$ cm",
     "r": "Double the radius."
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
     "ok": false
    },
    {
     "t": "a pyramid with base area $30$ cm² and height $21$ cm",
     "fb": "That pyramid holds three times as much as the cone.",
     "ok": false
    },
    {
     "t": "a cuboid with base area $30$ cm² and height $7$ cm",
     "fb": "A cuboid holds three times as much as the cone.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Cone: $V = \\dfrac13 B h = \\dfrac13 (30)(7) = 70$ cm³",
     "r": "The base of a cone is a circle of area $B$."
    },
    {
     "f": "[[solid pyr 5.48 7 | h 7 cm | cap base 30 cm²]]",
     "c": "A pyramid also holds one third of base area times height."
    },
    {
     "w": "Pyramid: $V = \\dfrac13 B h = \\dfrac13 (30)(7) = 70$ cm³",
     "r": "The same base area and height give the same volume."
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
     "ok": false
    },
    {
     "t": "The ball, by about $12$ cm³",
     "fb": "The ball holds $523.6$ cm³ and the cube holds $512$ cm³.",
     "ok": true
    },
    {
     "t": "The ball, by about $3677$ cm³",
     "fb": "That uses the diameter as the radius.",
     "ok": false
    },
    {
     "t": "The cube, by about $198$ cm³",
     "fb": "$4 \\pi r^2$ is the surface area of the ball, not its volume.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Ball: $V = \\dfrac43 \\pi (5)^3 \\approx 523.6$ cm³",
     "r": "Halve the diameter, then substitute into the sphere formula."
    },
    {
     "w": "Cube: $V = 8^3 = 512$ cm³",
     "r": "Multiply the three edges."
    },
    {
     "w": "$523.6 - 512 = 11.6$ cm³",
     "r": "Subtract the smaller volume from the larger. This is about $12$ cm³."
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
     "ok": false
    },
    {
     "t": "$10$ m",
     "fb": "The lengths are in the ratio $3 : 5$.",
     "ok": true
    },
    {
     "t": "$38$ m",
     "fb": "Similar solids are scaled by a factor, not by adding $32$.",
     "ok": false
    },
    {
     "t": "$8.4$ m",
     "fb": "A cube root is for volumes. Areas need a square root.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$k^2 = \\dfrac{50}{18} = \\dfrac{25}{9}$",
     "r": "Divide the surface areas to get the square of the scale factor."
    },
    {
     "w": "$k = \\dfrac53$",
     "r": "Take the square root."
    },
    {
     "w": "$h = 6 \\times \\dfrac53 = 10$ m",
     "r": "Multiply the small height by the scale factor."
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
   "title": "Water in a vase",
   "stem": "A vase is a cylinder with radius $6$ cm and height $20$ cm. It contains $1500$ cm³ of water.\n\n[[solid cyl 6 20 | r 6 cm | h 20 cm | fill .66]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the height of the water. Round your answer to the nearest tenth.",
     "sol": [
      {
       "w": "$1500 = \\pi (6)^2 h$",
       "r": "Substitute the volume of water into $V = \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$h = \\dfrac{1500}{36\\pi} \\approx 13.3$ cm",
       "r": "Divide both sides by $36\\pi$.",
       "m": "A1"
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
       "h": "Method 1: Find the space left"
      },
      {
       "w": "$\\pi (6)^2 (20) - 1500 \\approx 2261.9 - 1500 = 761.9$ cm³",
       "r": "Subtract the water from the volume of the whole vase.",
       "m": "M1"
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
       "h": "Method 1: Find the height of the funnel"
      },
      {
       "w": "$r = 12 \\div 2 = 6$ and $300 = \\dfrac13 \\pi (6)^2 h$",
       "r": "Halve the diameter and substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1"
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
       "w": "$r = 12 \\div 2 = 6$ and $V = \\dfrac13 \\pi (6)^2 (10)$",
       "r": "Find the volume of a cone of the same width that is $10$ cm high.",
       "m": "M1"
      },
      {
       "w": "$V = 120\\pi$",
       "r": "Work out the product.",
       "m": "M1"
      },
      {
       "w": "$V \\approx 377$ cm³",
       "r": "Write the value as a decimal.",
       "m": "A1"
      },
      {
       "w": "Yes, it fits",
       "r": "A $10$ cm cone would hold more than $300$ cm³, so the funnel is shorter than $10$ cm.",
       "m": "R1"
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
       "w": "$3 \\times \\dfrac43 \\pi (3.3)^3$",
       "r": "Halve the diameter to get $r = 3.3$, then multiply the volume of one ball by $3$.",
       "m": "M1"
      },
      {
       "w": "$\\approx 451.6$ cm³",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "Tube: $\\pi (3.3)^2 (19.8) \\approx 677.4$ cm³",
       "r": "The tube is as tall as three balls, so $h = 3 \\times 6.6 = 19.8$ cm. Substitute into $V = \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{451.6}{677.4} = \\dfrac23$",
       "r": "Divide the volume of the balls by the volume of the tube.",
       "m": "A1"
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
       "w": "$k = \\dfrac{60}{12} = 5$",
       "r": "Divide the matching heights to get the scale factor.",
       "m": "M1"
      },
      {
       "w": "$400 \\times 5^3 = 50\\,000$ g",
       "r": "Mass grows like volume, so multiply by the cube of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$50$ kg",
       "r": "Divide by $1000$.",
       "m": "A1"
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
       "w": "$8 \\times 5^2$",
       "r": "Paint covers the surface, so multiply by the square of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$200$ mL",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$V = \\pi (6)^2 (15)$",
       "r": "Substitute into $V = \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$540\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$V = \\dfrac13 \\pi (4)^2 (9)$",
       "r": "Substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$48\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
   "id": "e8-b-s-f6",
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
       "w": "$V = \\dfrac43 \\pi (6)^3$",
       "r": "Substitute into $V = \\dfrac43 \\pi r^3$.",
       "m": "M1"
      },
      {
       "w": "$288\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$V = \\dfrac13 \\pi (3)^2 (4)$",
       "r": "Substitute into $V = \\dfrac13 \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$12\\pi$ cm³",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$\\dfrac{288\\pi}{12\\pi}$",
       "r": "Melting keeps the volume the same, so divide the volume of the ball by the volume of one cone.",
       "m": "M1"
      },
      {
       "w": "$24$ cones",
       "r": "Work out the quotient.",
       "m": "A1"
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
   "id": "e8-b-s-f7",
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
       "w": "$k = \\sqrt[3]{8} = 2$",
       "r": "Take the cube root of the ratio of the volumes.",
       "m": "M1"
      },
      {
       "w": "$h = 1.2 \\times 2 = 2.4$ m",
       "r": "Multiply the small height by the scale factor.",
       "m": "A1"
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
       "h": "Method 1: Use the formula"
      },
      {
       "w": "$V = \\pi (1)^2 (2.4)$",
       "r": "The large radius is $2 \\times 0.5 = 1$ m. Substitute into $V = \\pi r^2 h$.",
       "m": "M1"
      },
      {
       "w": "$V \\approx 7.5$ m³",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the small tank"
      },
      {
       "w": "$V = 8 \\times \\pi (0.5)^2 (1.2)$",
       "r": "Multiply the small volume by $8$.",
       "m": "M1"
      },
      {
       "w": "$V \\approx 7.5$ m³",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "$5 \\times 8$",
       "r": "The water flows at the same rate, so the time grows like the volume.",
       "m": "M1"
      },
      {
       "w": "$40$ minutes",
       "r": "Work out the product.",
       "m": "A1"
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
