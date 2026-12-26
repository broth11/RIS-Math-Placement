---
name: animation-scripts
description: Write a batch of narration scripts for the site's skill animations, one family at a time, in the teacher's own style. Use for "write the next scripts", a family name such as "Solving equations", or edits to a draft script.
---

# Write a batch of animation scripts

This step makes scripts only: the words, the working shown on screen and the captions. Do not build pictures or record voices, and do not change `docs/`.

Ask for: `/animation-scripts <family> <how many>`. Without a number, write 5.

## Steps
1. Run `node animations/tools/drafts.js next "<family>" <n>`. It prints the next animations that have no script yet: key understanding, common mistake, and the pages that teach it. If it says the family is not ready, stop and say so.
2. Read `animations/scripts/variables-both-sides.json` once, as the model for voice and pace. Read `root-equations.json` too if a solution can be extraneous. Do not read other files of `animations/`.
3. For each animation, run `node animations/tools/drafts.js page <unit> <n>` for the first page listed. It prints only that page. Use its math, not its wording. Take the example from there, and the mistake from its "Common mistake" question. If the example cannot show the mistake, choose better numbers and set `"source": "new example"`. Never use a real test question: this repository is public.
4. Solve the example yourself, check the answer in the original problem, and write `animations/drafts/<skill>.json`.
5. Run `node animations/tools/drafts.js check`. Fix every error, and look at every warning. It also writes `animations/drafts/README.md`, the page the teacher reads.
6. Commit and push to a branch, never to `main`. Reply with the link to `animations/drafts/README.md` and a line for anything you were unsure of.

## The draft file
```json
{
 "plan": 3, "title": "Variables on both sides", "source": "u1 page 4, first example",
 "mistake": "How this example shows the common mistake",
 "scenes": [
  {"scene": "subtract 2x", "shows": ["5x - 10 = 2x + 11", "-2x \\text{ below both sides}", "3x - 10 = 11"], "caption": "Subtract $2x$ from both sides.",
   "say": ["Let's subtract two x from both sides of the equation.", "On the right, the two x cancels, and on the left, we have three x."]}
 ],
 "takeaways": ["Distribute to every term.", "Collect the variable terms on one side.", "Use inverse operations to isolate the variable."],
 "check": "x = 7: 5(7 - 2) = 25 and 2(7) + 11 = 25"
}
```
- `shows` is LaTeX, in the order it is written on the board. `caption` is words with `$math$`, under 45 characters.
- The last scene is named `takeaways`. It has no caption, and its `say` speaks the takeaways after "So remember."

## How the teacher talks
Natural speech, like a teacher writing on the board and explaining each move while making it.
- **Proper vocabulary, never slang.** "Numerator", not "top". "Substitute", not "plug in", "put it" or "insert". "Intersect", not "cross".
- **Name the property or theorem** when it is used: "The Zero Product Property says that one of these factors must be zero."
- **Say where an operation happens:** "Let's subtract two x from both sides of the equation."
- **Say "left-hand side" and "right-hand side"** when comparing the sides. A graph shows the two functions that represent them.
- **"x equals two is a solution"** or "is not a solution". Never "it works" or "looks good".
- **Give the full statement:** "at x equals negative one", not "at negative one".
- **State each step instead of asking a question:** "We are looking for two numbers that multiply to be negative two, and add to be negative one."
- **Use the language of reasoning:** "This verifies that...", "Therefore, ...". Say "x could equal two" while a solution is unchecked.
- **Result first, then its name:** "x equals negative one is not a solution. We call x equals negative one an extraneous solution."
- Connect the steps: "Now that we have our two possible solutions, we should check..."

## How the math is shown
- One step per line, equals signs in line. Add or subtract **below** the equation, on both sides.
- Wrap both sides in parentheses before multiplying both sides or raising them to a power.
- No graph during the working. At the end, graph the original left-hand and right-hand sides.
- When a solution may be extraneous, also check each one with algebra in the original equation.
- Takeaways are two or three short lines, general to the skill and not about this example. Name the key term.

## Writing for the voice
- Write math in words: "x squared minus x", "negative two", "the square root of x plus two". No digits, symbols or `$` in `say`.
- One idea to a line. A line that ends in a comma runs on into the next one.
- `*word*` gives a word stress. Use it rarely.
- Aim for 130 to 230 spoken words, up to about 330 when solutions must be checked. That is 1 to 2 minutes.
