# RIS Math Placement Practice

Practice for students preparing for an RIS math placement test. Students pick the class they want to enter, then a unit, then a skill. The two Applied classes have no placement test: their sets are summer practice.

| Class to enter | Units so far | What each skill has |
|---|---|---|
| Math 9 Applied | Math 8 Regular (Units 1 to 10), as summer practice that keeps students on level | Practice only |
| Math 10 Applied | Math 9 Applied (Units 1 to 10), as summer practice that keeps students on level | Practice only |
| Math 9 Regular | Math 8 Regular (Units 1 to 10) | Practice only |
| Math 9 Accelerated | Math 8 Accelerated (Units 1 to 11; its data unit is left out) | Practice only |
| Math 10 Regular | Math 9 Regular, Semester 1 (Units 1 to 6) | Practice only |
| Math 10 Accelerated | Math 9 Accelerated, Units 1 and 2 | A lesson, then practice |
| AP Precalculus, IB MAI SL, IB MAA SL | Math 10 Regular, Semester 1 (Units 1 to 4) | Practice only |
| IB MAA HL | Math 10 Accelerated (Units 1 to 6) | Practice only |
| IB MAI HL | The skills in Math 10 Accelerated Units 1 to 4 and 6 that its placement test or the course itself uses, including all the probability distributions and complex numbers, and from Math 10 Regular: Inverse of a rational function, and the laws of sines and cosines with the area of a triangle (Unit 6) | Practice only |
| AP Calculus AB or BC | AP Precalculus Units 1 to 3 (polynomial and rational functions, 17 skills; exponential and logarithmic functions, 15 skills; trigonometric and polar functions, 15 skills) and 5 more placement-test skills (laws of sines and cosines, vectors, partial fractions, complex division, difference quotient). Units 5 and 6 are one Math 10 Regular skill each, used for limits: factoring sums and differences of cubes, and simplifying radicals | Practice only: 5 multiple choice and at least 4 written questions a skill |
| AP Statistics | Statistics & Data Science, the course that follows Math Medic's Intro to Statistics Units 1 to 6 (39 skills; every question is original) | Practice only: 5 multiple choice and 4 written questions a skill |

Which units each class sees is set in `COURSES` at the top of `docs/js/app.js`.

The course lists and course pages fit one screen on laptops and tablets: `fitScreen` in `docs/js/app.js` tightens the spacing only as far as needed. Phones scroll.

The first screen has a second view, **Course taught** (`#taught`), that lists the same units by the course that teaches them, such as everything on the site from Math 10 Regular. It is set in the `taught-...` courses below `COURSES`. Unit 0 and the extra AP Calculus placement-test topics belong to no single course, so they are only in the first view.

**Using the Casio fx-CG50** (`#casio`) is a calculator course with one unit for each menu or use. `content/casio-unit1/` to `casio-unit14/` hold it. `@@plan n | title | topic` lists a skill that has no page yet. `[[gdc id]]` puts a key-by-key guide in a lesson, `[[lcd name]]` shows one screen, and `{{F5}}` draws a key in text. Screens are real captures from the emulator, in `docs/img/gdc/` (3 times the size of the calculator screen). `tools/build_gdc.py` works out the same screens, to give the text for screen readers and a drawn screen where there is no capture yet.

**Draft:** the questions are new and have not all been checked by a teacher. None of them come from an RIS test. Never add real test questions here, because this repository is public.

- **The site** is the `docs/` folder. GitHub Pages serves it: Settings, Pages, Deploy from a branch, `main`, `/docs`.
- **To change a lesson or a question,** edit the text files in the unit's folder in `content/`, then run `python3 tools/build.py`. The format is explained in [content/README.md](content/README.md).
- **To write a worked solution,** follow [content/SOLUTIONS.md](content/SOLUTIONS.md): the formula, the substitution, each line of algebra, and every method a student might reasonably use, set out like an IB markscheme. The build stops on a solution that is too thin or whose method and answer codes do not add up to the marks.
- **To add a diagram,** follow [content/DIAGRAMS.md](content/DIAGRAMS.md). Every question and solution gets one where it helps, except in a question that asks the student to draw it. `python3 tools/check_figures.py` lists diagrams with a label that is cut off or covered.
- **To check the working by computer,** run `python3 tools/check_steps.py` with the unit's folder name, such as `unit2`. It tests each equals sign and lists the lines to read by eye.
- **To check the teaching in the solutions,** run `python3 tools/check_teaching.py`. It counts the solutions that meet the current standard and lists problems. `python3 tools/shoot_solutions.py` opens them on the site and saves pictures. Progress and readings are in [content/TEACHING-LOG.md](content/TEACHING-LOG.md).
- **To check answers by computer,** run `python3 tools/check_answers.py` and `python3 tools/check_unit2.py` (Math 9 Accelerated Units 1 and 2), and `python3 tools/check_m10a.py` (Math 10 Accelerated, Math 10 Regular, Math 9 Regular and Math 8). They need sympy, and the last one also needs scipy.
- **The Desmos key** is in `docs/js/config.js`. Lessons still work without it, but the graphs show a message.
- **Animations** are single pages in `docs/animations/`, each with a storyboard. Add `?theme=dark` or `?theme=light`. New skill animations, with their scripts and voices, are stored in [animations/](animations/README.md) until they go on the site.
- **Student data:** progress stays in the student's own browser. Nothing is sent anywhere.
