# When and how to add a diagram

Include a supporting diagram wherever it helps, in the question and in the solution. This matters most for geometry and graphs, but it also applies to number lines, probability, data and word problems about real objects.

## In the question

1. **Draw what the question describes.** Solids, triangles, angles, bearings, graphs being read, shaded regions, Venn diagrams, box plots and distances between places all get a diagram.
2. **Leave it out when drawing it is part of the task.** "Sketch the graph", "Draw a tree diagram" and "Represent this on a number line" get empty axes at most. The finished drawing goes in the solution.
3. **Do not give the answer away.** Label only what the question gives. Mark an unknown with its letter or `?`. If choosing the right side, formula, graph type or quadrant is the skill, do not show it. For example, a question that asks which angle is the angle of depression should not mark it.
4. **Leave it out when it adds nothing.** Most pure algebra and arithmetic does not need one.
5. **The words must still be enough.** Give every value in the text too, for students who use a screen reader.

## In the solution

1. **Show the step that a picture explains.** Good places are the right triangle inside a solid, the intercepts on a graph, the shaded area under a normal curve, the overlap of two inequalities, or two similar shapes side by side.
2. **Add what was found.** Do not repeat the question's diagram unless something new is marked on it.
3. **For "sketch" or "draw" questions, always show the finished drawing,** with the features that earn marks labeled.
4. **Put it where it is used.** It goes just before the first step that reads from it, or last only if it confirms the answer. Draw each addition (a cut line, a right triangle, a diagonal, a length just found) at the step that uses it, so a two-stage solution may have two diagrams. Say in the caption what was added and why.
5. **Give it a caption only if the caption says something the steps do not.**

## Accuracy

- The numbers in the diagram must match the question and the answer. Draw shapes in proportion. If you cannot, add "Not to scale".
- If the question gives a domain, draw the graph only on that domain: `fn x^2 ; 0 4`. Draw more of the curve only when the question is about what lies outside the domain. Then make that part dashed (`fd`) and say so in the caption.
- Choose a window that shows every feature the question asks about: intercepts, turning points, asymptotes, points of intersection.
- A model must make sense across its whole domain. Drawing the graph is a good way to find a question that does not.

## Style

The drawing tool (`docs/js/figures.js`) sets the look, so a diagram never needs its own colors or fonts. It follows the look of Ben's IB past paper site and his diagram library: serif labels, italic variables, thin dark outlines, arrowheads on axes, dashed hidden edges, right-angle squares, and measuring lines with arrows for lengths. It draws in light and dark. Draw every new diagram here from the numbers in the question. Do not copy pictures from past papers or books, because this repository is public.

## Where it goes in the text

In a question, put the diagram on its own line with an empty line before it:

```
A cone has radius $3$ cm and height $4$ cm.

[[solid cone 3 4 | r 3 cm | h 4 cm]]
```

In a solution, put it on its own step. The caption after `||` can be left out, and the diagram earns no marks:

```
>> [[geo auto | poly 0,0 3,0 0,4 | rt 0,0 3,0 0,4 | side 0,0 3,0 3 | side 0,4 0,0 4 | side 3,0 0,4 l]] || The slant height is the hypotenuse.
```

To give a drawing marks, as in a "sketch" question, write it as an ordinary step with a reason and codes: `>> [[plot ...]] || Join the points with a smooth curve. || A1`. Do not put a diagram in the middle of a sentence. Only a number line can go there.

## What the tool can draw

**Solids:** `[[solid NAME sizes | labels]]`

| Name | Sizes |
|---|---|
| `cyl` `cone` | radius, height |
| `sph` `hemi` | radius |
| `caps` | radius, whole length |
| `pipe` | outer radius, inner radius, height |
| `box` | width, depth, height |
| `pyr` | base, height |

Labels are a letter and its text: `r` radius, `d` diameter, `h` height, `s` slant height, `R` outer radius, `l` whole length of a `caps`. On a `box`, `w` is the width, `d` the depth, `bd` the base diagonal and `sd` the space diagonal. `cap` writes under the solid. Name a second solid after the first to draw them side by side on the same scale: `[[solid box 4 2 2 | w 4 | box 8 4 4 | w 8]]`.

**Shapes, angles and bearings:** `[[geo auto | items]]`. `auto` fits the window to the points. `auto 200 220` sets the largest width and height, and four numbers set the window by hand.

| Item | Draws |
|---|---|
| `poly` `plain` `part` then points | A shaded shape, an outline, a highlighted region |
| `seg` `dash` `bold` `arr` then points | A line: thin, dashed, highlighted, with an arrow |
| `circ c r`, `dot c` | A circle, a point |
| `side a b text` | A label on the left as you go from `a` to `b`. Go counterclockwise with `b a` to put it outside. |
| `dim a b text` | The same, with a measuring line |
| `rt v a b`, `arc v a b`, `ang v a b 35°` | At `v`: a right angle, an angle mark, an angle mark with its size |
| `tick a b 2`, `para a b` | Equal-length marks, a parallel arrow |
| `north p len`, `bear p 62 062°` | A north line, a bearing measured clockwise |
| `tag p dir text`, `pt p dir text`, `name p text` | A label beside a point, the same with a dot, a label at a point |

Directions are `n ne e se s sw w nw`.

**Graphs:** `[[plot left right bottom top | items]]`

| Item | Draws |
|---|---|
| `1,-2,-3` | A polynomial from its coefficients. A second one is dashed. |
| `fn EXPR ; lo hi`, `fd EXPR ; lo hi` | Any curve in `x`, solid or dashed. The ends are optional. For growth write `2^x`. Functions: `sqrt abs cbrt sin cos tan asin acos atan ln log`. |
| `line m,b` `dash m,b` `vl c` `vd c` | Lines, solid or dashed |
| `abs a,h,k` `root a,h,k,n` `rat a,h,k` | Absolute value, root and rational graphs. `rat` includes its asymptotes. |
| `seg a b oc`, `open p`, `dots p p p` | A segment with open or closed ends, an open circle, data points |
| `va c` `ha c` | Asymptotes |
| `pix N` | Mark the x-axis every π/N, with the labels written as multiples of π. |
| `polar EXPR ; lo hi`, `polard ...` | A polar curve: `x` is the angle in radians and EXPR is `r`. Make the window 4 wide for every 3 high so that circles stay round. |
| `under EXPR ; a b`, `half m,b >=`, `halfx c <` | Shading under a curve or on one side of a line |
| `@ p p`, `pt p dir text`, `tag p dir text`, `name p text` | Points labeled with their coordinates, a point with your label, a label only |
| `guide a b`, `slope a b`, `arr a b` | Dashed guide lines, a rise and run triangle, an arrow |
| `poly` `image` | A shape and its image, for transformations |
| `grid`, `bare`, `step sx sy`, `noxt`, `noyt`, `xl text`, `yl text` | A grid, no axes, tick steps, no tick numbers, axis titles |

**Number lines, data and probability**

| Line | Draws |
|---|---|
| `[[nl -5 5 1 \| [-3,2) U (4,oo)]]` | A number line. The third number is the tick step. |
| `[[bars 3 5 2 \| A B C \| xl Type \| yl Frequency]]` | A bar chart. `hl 2,3` highlights bars and `vals` writes the values. |
| `[[boxplot 0 20 2 \| 3 5 8 12 18 \| xl Time (min)]]` | A box plot: the scale and tick step, then the five values |
| `[[normal 150 12 \| 160 oo \| in 20.2%]]` | A normal curve with a shaded interval. `lab a b` labels values, `xl` titles the axis. |
| `[[venn A B \| 16 \| 11 \| 15 \| 8]]` | First only, both, second only, neither |
| `[[tree B 5/9 > B 4/8, G 4/8 \| G 4/9 > B 5/8, G 3/8]]` | A tree with two stages |
| `[[map 1 2 3 \| 4 5 \| 1>4 2>5 3>5 \| Input ; Output]]` | A mapping diagram |
| `[[area x 4 \| x 4 \| x² 4x ; 4x 16]]` | An area model for multiplying or factoring |

To see a real example of any of these, search `content/` for its name, such as `[[boxplot`.

## Before you publish

1. Run `python3 tools/build.py`.
2. Run `python3 tools/check_figures.py m8r-unit8 out` with your unit's folder. It lists labels that are cut off or on top of something, and saves pictures of every diagram in light and dark.
3. Look at every picture beside its question. Check the numbers, and check that the question's diagram does not show the answer.
