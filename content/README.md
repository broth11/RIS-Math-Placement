# How to edit the content

Each unit has a folder: `unit0/` is Unit 0 (accuracy, calculator use and notation), which the IB, AP and Math 10 Accelerated courses share (`UNIT0` in `docs/js/app.js` picks each course's pages; each skill has two MCQs, an On-level and an Advanced FRQ, and there is no unit set), `unit1/` to `unit4/` are Math 9 Accelerated, `m10a-unit1/` to `m10a-unit3/` are Math 10 Accelerated, `m9r-unit1/` to `m9r-unit6/` are Math 9 Regular, `m9p-unit1/` to `m9p-unit10/` are Math 9 Applied (stay-on-level summer practice for Math 10 Applied; many questions come from the Math 9 Regular units through `@@take`), `m10p-unit1/` to `m10p-unit9/` are Math 10 Applied (shown only under "Course taught"; nearly all their questions come from other units through `@@take`), `m10r-unit1/` to `m10r-unit8/` are Math 10 Regular, `m8r-unit1/` to `m8r-unit10/` are Math 8 Regular, and `m8a-unit1/` to `m8a-unit11/` are Math 8 Accelerated. `m7-unit1/` onwards are Grade 7, shared by the Math 8 Regular and Math 8 Accelerated classes (`REGULAR_ONLY` in `docs/js/app.js` lists the pages Accelerated leaves out). `aps-unit1/` to `aps-unit6/` are AP Statistics, in the unit order of the Statistics & Data Science course. Questions that both Math 8 courses use are in `m8-shared/` (see below). The Math 9 Regular units keep the skill numbers of the course's skill list, but its Unit 2 is split into Units 2 and 3 here to match the unit tests. Edit its `pages.txt` (lessons and skill practice) or `set.txt` (the unit set), then run `python3 tools/build.py`. It rebuilds the files in `docs/data/`, and stops if a question breaks a rule. In the "pages it uses" field, a plain number is a page of the same unit and `u1.4` is page 4 of Unit 1. To add a unit, make its folder, add it to `UNITS` in `tools/build.py`, add its data file to `docs/index.html`, and list it under a class in `COURSES` in `docs/js/app.js`.

The skills that a page or a set question uses appear on the site only when a student presses the (i) button beside its heading. Do not write those links out on the page.

A unit with a `setb.txt` as well as `set.txt` shows them as Test A and Test B: the same skills at the same level, with new numbers and contexts. Every unit has both. Test B matches Test A in skill, depth and marks, but it is not the same questions with new numbers: change the shape or context, the direction of the question, or the task. Math 8 Regular Unit 8 is the sample: in each test every skill has one MCQ and one FRQ, and three harder FRQs (`Multistage`) mix skills.

A skill with no `@@text` or `@@ex` blocks has no lesson, so its link opens the questions directly.

## Questions shared by two courses

A file in `m8-shared/` holds question banks. `@@bank key` starts a bank (three MCQs, a Basic FRQ and an On-level FRQ). A course page takes a whole bank with `@@shared key`, then adds its own Advanced FRQ, and can add one more MCQ. Editing a bank changes both courses. In `set.txt`, write `@@shared 1,2 | key` to put a bank into a unit set and name the pages it uses. Every page of a unit must be used by at least one question in its set.

### More written questions on a page

A page may have more written questions than its unit requires. Write the required ones first, in the usual order of levels, and add the extra ones at the end of the page. The build then sorts that page by level. Keep this order, because `@@take` counts questions as they are written here.

### Questions borrowed from another unit

`@@take m10a-unit4 3: m1 f2 f3=Advanced` brings questions of page 3 of another unit to this page: its first MCQ, its second FRQ, and its third FRQ under another level. In a test, `@@take 2,3 | m10a-unit4 a: m3 f1` takes them from that unit's Test A (`b` for Test B) and names the pages they use here. The question is stored once, so an edit in the first unit changes both.

| Line | Meaning |
|---|---|
| `@@page n \| title \| skills \| pages it uses \| topic` | Starts a page. The next line is its goal. Two more fields are optional: `C` or `NC` (calculator allowed or not), then `mai` if IB MAI HL expects the skill. |
| `@@text heading`, `@@ex title`, `@@trap title` | Teaching text, a worked example, a warning box |
| `@@graph id \| caption` | A Desmos graph. Put `[[desmos id]]` in the text where it should appear. |
| `@@mcq kind` | An MCQ. `*` marks the right option, `-` a wrong one, and `::` comes before its feedback, and `:::` before what a wrong option shows. The build shuffles the options. |
| `@@frq level \| title` | An FRQ. Each part starts `(a) [marks]`. |
| `>> working \|\| reason \|\| marks` | One solution step. In an FRQ the third field holds M1, A1 or R1 codes, which must add up to the marks for the part in every method. Read [SOLUTIONS.md](SOLUTIONS.md) before writing one: it also covers `# Method 1: Name`, `# Then`, `!> note`, and the teaching lines `~plan`, `~chain`, `~rule`, `~why`, `~check` and `~skip`. |
| `>> [[figure]] \|\| caption` | A diagram in a solution. The caption can be left out, and it earns no marks. Read [DIAGRAMS.md](DIAGRAMS.md) for when a question or solution needs a diagram, and for every kind the site can draw. The rows below are the most used. |
| `= answer` | The final answer |
| `%% sketch` | A hint label under the question: `sketch` (Sketch it first), `unknown` (Name the unknown), `units` (Check the units) or `estimate` (Estimate first). At most one on a question, and only where skipping the habit usually causes a mistake. Leave it out when the question already asks for that step ("Draw the graph"). Labels are hidden in a timed test. "Test your answers" is not set here: it sits in the top bar of the units listed in `SOLVING` in docs/js/app.js. |
| `?? expression` | An answer check. It must be true in Python, and `tools/check_m10a.py` runs it. Students never see it. |
| `[[plot -4 5 -8 6 \| 1,-1,-6 \| @ -2,0 3,0]]` | A graph: the window, then a polynomial's coefficients from the highest power, then labeled points. A second polynomial is dashed. `box left right height` and `tri x,y x,y x,y` add a shaded shape. |
| `[[plot -8 8 -6 6 \| grid \| line 2,-1 \| dash 1,3]]` | More items for a graph: `grid`; `bare` (a geometry diagram: no axes or grid); `line m,b` and `dash m,b`; vertical lines `vl c` and `vd c` (dashed); `abs a,h,k`; `par x;y;t0 t1` (a curve in `t`); `seg x,y x,y oc` (ends open or closed) and `segd` (the same, dashed); `name x,y text`; `half m,b >=` and `halfx c <` (shaded half-planes). |
| `[[plot -4 8 -3 7 \| root 2,-3,-1]]` | More graph items: `root a,h,k,n` draws `a` times the `n`th root of `(x - h)`, plus `k` (`n` is 2 if left out); `rat a,h,k` draws `a/(x - h) + k` with its asymptotes dashed. |
| `[[geo 0 10 0 6 \| poly 1,1 8,1 8,5 \| rt 8,1 1,1 8,5]]` | A drawing without axes. The window is left, right, bottom, top. Items: `poly`, `seg`, `dash`, `rt v a b` (right angle at `v`), `arc v a b` (angle mark at `v`), `name x,y text`. |
| `[[venn T C \| 16 \| 11 \| 15 \| 8]]` | A Venn diagram: names, first only, both, second only, neither |
| `[[tree B 5/9 > B 4/8, G 4/8 \| G 4/9 > B 5/8, G 3/8]]` | A tree diagram with two stages |
| `[[normal 150 12 \| 160 oo]]` | A normal curve: mean and standard deviation, then the shaded interval |
| `[[nl -5 5 \| [-3,2) U (4,oo)]]` | A number line. Name a row with `P: [-3,2)`. A third number after the ends sets the tick step. |

A graph or diagram inside a question part is shown with the question on the left, labeled with its part, and comes into view when the student reaches that part.

In `set.txt`, `@@mcq` and `@@frq` also begin with the pages the question uses, such as `@@frq 5,7 | On-level | title`.

Math goes between dollar signs, in LaTeX.

A table that belongs to a solution (for example a completed two-way table) goes after the part's `~plan` or `>>` lines, as rows that start with `|`. The build shows it in the solution, above the check. A table written before the first `~plan` line is part of the question.
