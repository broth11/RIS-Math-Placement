# How to edit the content

Each unit has a folder, `unit1/` or `unit2/`. Edit its `pages.txt` (lessons and skill practice) or `set.txt` (the unit set), then run `python3 tools/build.py`. It rebuilds `docs/data/u1.js` and `u2.js`, and stops if a question breaks a rule. In the "pages it uses" field, a plain number is a page of the same unit and `u1.4` is page 4 of Unit 1. To add a unit, make its folder, add its title to `UNITS` in `tools/build.py`, and add its data file to `docs/index.html`.

| Line | Meaning |
|---|---|
| `@@page n \| title \| skills \| pages it uses \| topic` | Starts a page. The next line is its goal. |
| `@@text heading`, `@@ex title`, `@@trap title` | Teaching text, a worked example, a warning box |
| `@@graph id \| caption` | A Desmos graph. Put `[[desmos id]]` in the text where it should appear. |
| `@@mcq kind` | An MCQ. `*` marks the right option, `-` a wrong one, and `::` comes before its feedback. The build shuffles the options. |
| `@@frq level \| title` | An FRQ. Each part starts `(a) [marks]`. |
| `>> working \|\| reason \|\| marks` | One solution step. In an FRQ the step marks must add up to the marks for the part. |
| `= answer` | The final answer |
| `[[nl -5 5 \| [-3,2) U (4,oo)]]` | A number line. Name a row with `P: [-3,2)`. A third number after the ends sets the tick step. |

In `set.txt`, `@@mcq` and `@@frq` also begin with the pages the question uses, such as `@@frq 5,7 | On-level | title`.

Math goes between dollar signs, in LaTeX.
