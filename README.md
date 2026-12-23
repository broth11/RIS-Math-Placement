# RIS Math Placement Practice

Practice for students preparing for an RIS math placement test: a short lesson for each skill, then questions with full solutions. This first draft covers Unit 1 of Math 9 Accelerated (solving equations and inequalities), for students who want to enter Math 10 Accelerated.

**Draft:** the questions are new and have not all been checked by a teacher. None of them come from an RIS test. Never add real test questions here, because this repository is public.

- **The site** is the `docs/` folder. GitHub Pages serves it: Settings, Pages, Deploy from a branch, `main`, `/docs`.
- **To change a lesson or a question,** edit the text files in `content/unit1/`, then run `python3 tools/build.py`. The format is explained in [content/README.md](content/README.md).
- **To check answers by computer,** run `python3 tools/check_answers.py` (it needs sympy).
- **The Desmos key** is in `docs/js/config.js`. Lessons still work without it, but the graphs show a message.
- **Animations** are single pages in `docs/animations/`, each with a storyboard. Add `?theme=dark` or `?theme=light`.
- **Student data:** progress stays in the student's own browser. Nothing is sent anywhere.
