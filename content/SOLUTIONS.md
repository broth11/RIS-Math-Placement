# How to write a worked solution

A solution here does two jobs: it marks the student's work, and it teaches a student who could not start. Write it as an IB markscheme would, with the working an examiner needs to see, and with words that say what each step does. The rules below come from a close reading of IB AA and AI markschemes, SL and HL.

## Rules

1. **Write the formula first.** Give it in general form, such as $x = -\dfrac{b}{2a}$, then show the numbers going in, then the result. The line with the numbers in it is what earns a method mark.
2. **Show every algebraic move.** One move on each line. A student should never have to work out how one line became the next.
3. **Say what to do, then do it.** An IB markscheme writes "attempt to substitute $x = 4$ into $f(x)$" and puts the working under it. Do the same. The words come first on the page, so write them as an instruction: "Subtract $5$ from both sides." The build refuses reasons such as "Solve", "Simplify" and "Evaluate".
4. **Show each method a student might reasonably choose.** Give each one a name and write it out in full. Never put two methods in one line. If there is only one sensible method, give one.
5. **If a calculator is allowed, show the working as well as the calculator method** when both are realistic. For the calculator, write the function or values entered, the command (Casio fx-CG50 names), and the unrounded value as well as the rounded one: $x = 4.65 \; (4.6457\ldots)$.
6. **Finish the job.** Reject impossible values and say why. Give units. Answer the question that was asked.
7. **"Show that" questions** start from what is given, show every step, and end with the given result, marked AG.
8. **Add a note where marks are often lost.** Name the common error, or an equivalent answer that is also correct.
9. **Add a diagram where a picture explains the step,** above all for geometry and graphs. A "sketch" or "draw" question always ends with the finished drawing. See [DIAGRAMS.md](DIAGRAMS.md).
10. **Multiple choice** solutions show the working that leads to the right option, without mark codes.

## Teach the thinking

This is the standard for every solution, set by Ben on 24 December 2026. The solution should show how to think, not only what to write. Use these parts, and keep each one short.

| Part | When | What it says |
|---|---|---|
| **Answer** | First and last in every solution, once for each part of an FRQ | The final answer. The first one lets a student check at once. The last one ends the working. Write it once in the content file; the page shows it in both places. |
| **Plan** | Straight after the first answer, once for each part of an FRQ | One or two sentences: what to notice in the question, and why that suggests the method. Do not give the answer or list the steps. |
| **Rule** | On **every** step that uses a formula or rule, even if an earlier step used the same one | The rule's name, its general form, and "Here:" with the value of each letter. It goes between the instruction and the working. |
| **Check** | At the end of the working | A quick test of the answer, by a different route if there is one: multiply back, substitute the point, count another way. |
| **Why this works** | Hidden until clicked, on **every** rule box | Why the rule is true, in one to three sentences, often with a small number example. The page takes it from [rules.txt](rules.txt). |
| **What the wrong options show** | Hidden until clicked, after the answer of a multiple choice question | One line for each wrong option: the mistake that leads to it, and the correct idea. |

- Each part of an FRQ opens with a heading row: "Part (b)" on the left and its answer on the right. The last answer is a green row that names its part: "Answer to (b)". A gray band across both columns separates one part from the next, so two answers never touch.
- An answer that is a value stays pinned beside the question part while the working scrolls, until the green row reaches it. An answer in words does not stay. The page decides: a value has a number or maths and at most three words.
- The page adds the headings, the second answer and the pinning by itself, so do not write them in a content file.
- The key to the mark letters (M, A, R, AG) is behind an (i) button to the left of "Hide solution". There is no row of column headings above the parts.
- **Every new letter is explained, and labelled on a diagram.** A letter that is not in the question, such as $h$ for a height or $a$ for a distance, is introduced in words ("Let $a$ be the distance to car A"). If the question or the solution has a figure, redraw it straight after the plan with the new letter on it. Mark any angle that was moved, such as an angle of depression copied down to the car, and say why.
- A step reads in this order: instruction, rule, working, then "Why this works".
- A step that is only arithmetic needs no rule.
- A plan can include a small chain when the route is the hard part, such as area ($\times k^2$), square root, length ($\times k$), cube, volume ($\times k^3$).
- Put a diagram that explains the plan straight after the plan.
- Notes (`!>`) are still for the place where marks are often lost. Do not repeat the check or the plan in one.
- For multiple choice, give the value with the letter: "D, $5$".

Example, for "Simplify $\dfrac{5^{7/4}}{5^{3/4}}$":

> **Answer:** D, $5$
>
> **Plan:** The top and bottom have the same base, $5$. So keep the base and work only with the exponents.
>
> Subtract the bottom exponent from the top exponent.
> **Quotient rule:** $\dfrac{a^m}{a^n} = a^{m-n}$. Here: $a = 5$, $m = 7/4$, $n = 3/4$.
> $\dfrac{5^{7/4}}{5^{3/4}} = 5^{7/4 - 3/4}$
> *Why this works:* Dividing cancels matching factors: $\dfrac{5^3}{5^2} = \dfrac{5 \cdot 5 \cdot 5}{5 \cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule.
>
> The denominators match, so subtract the numerators.
> $5^{7/4 - 3/4} = 5^{4/4} = 5^1$
>
> Write the power as a number.
> **Power of one:** $a^1 = a$.
> $5^1 = 5$
>
> **Check:** Multiply back: $5^1 \cdot 5^{3/4} = 5^{1 + 3/4} = 5^{7/4}$, which is the top of the fraction.
>
> **Answer:** D, $5$
>
> *What the wrong options show:* A ($1^1$) divided the bases too. B ($5^{5/2}$) added the exponents, which is the rule for multiplying. C ($5^{7/3}$) divided the exponents.

### How to write one well

1. **Solve the question yourself first,** before you read the old solution. Fix the old working if it is wrong or skips a line.
2. **Write the plan for this question.** Name the clue in the question and what it suggests. If the same plan would fit any question on the page, it is too general.
3. **Name the rule where a student would ask "why can you do that?"** Plain arithmetic, and adding the same number to both sides, need no rule.
4. **Make the check a real one.** Substitute, multiply back, count another way, estimate, or compare with the graph. Never repeat the same working.
5. **Let the rule box explain the rule.** Write a `~why` line only when this step needs its own reason. It replaces the usual one.
6. **For a wrong option, work out what the student did.** Name that step, then the correct idea. Do not repeat the feedback, which must not give the answer away.
7. **Read it again as a student who could not start.** Cut any sentence that does not help that student.

If a part does not fit, leave it out and say why with a `~skip` line. A one-word definition question may have no rule, and a "show that" question may need no check.

## Mark codes

| Code | Given for |
|---|---|
| M1 | A correct method: a formula with values substituted, an equation set up, a valid algebraic move |
| A1 | A correct value or expression that follows from the method |
| R1 | A clear reason or conclusion |
| AG | The answer was given in the question, so it earns nothing |

Every method must earn all the marks for its part. The build checks this.

## Format

```
(a) [2] Find the coordinates of the lowest point of the graph of $f(x) = x^2 - 8x + 10$.
~plan The coefficient of $x^2$ is positive, so the parabola opens up and its lowest point is the vertex.
# Method 1: Axis of symmetry
>> $x = -\dfrac{-8}{2(1)} = 4$ || The vertex is on the axis of symmetry, so find that line first. || M1
~rule Axis of symmetry | $a = 1$, $b = -8$
~why A parabola is symmetric, so its vertex is halfway between any two points at the same height.
>> $f(4) = 4^2 - 8(4) + 10 = 16 - 32 + 10 = -6$ || Substitute $x = 4$ into $f(x)$ to find the $y$-coordinate.
>> Lowest point $(4, -6)$ || Write both coordinates. || A1
# Method 2: Complete the square
>> $f(x) = x^2 - 8x + 16 - 16 + 10$ || Halve $-8$ and square it: $(-4)^2 = 16$. Add and subtract $16$. || M1
>> $f(x) = (x - 4)^2 - 6$ || Write the first three terms as a square.
>> Lowest point $(4, -6)$ || Read the vertex. || A1
~rule Vertex form | $h = 4$, $k = -6$
~check The points on each side are higher: $f(3) = -5$ and $f(5) = -5$.
!> The sign inside the bracket changes: $(x - 4)^2$ gives $x = 4$, not $x = -4$.
= $(4, -6)$
```

| Line | Meaning |
|---|---|
| `~plan text` | The plan. It is the first line of the solution. |
| `~chain A > link > B > link > C` | A small chain under the plan. Write `Area = $\times k^2$` to give a box a second line. |
| `>> working \|\| instruction \|\| marks` | One step. The page shows the instruction above the working. |
| `~rule Name \| values` | A rule used by the step above it. The name and its general form come from [rules.txt](rules.txt), so a rule looks the same everywhere. Add a new rule there first, with its reason. The values can be left out. |
| `~why text` | "Why this works" for the step above it, in place of the usual reason of its rule |
| `~check text` | The check, after the last step |
| `~skip check: reason` | Leaves out a `check`, a `rule` or the `wrong` option texts on purpose. Students do not see it. |
| `- option :: feedback ::: what it shows` | A wrong option. The feedback appears when a student picks it. The text after `:::` is listed in the solution. |
| `!> text` | A note |

Lines before the first `#` belong to every method. `# Then` goes back to shared lines after the methods, as IB does with EITHER, OR and THEN. An older solution without these lines still works, but it counts as not finished.

## Checking

Run these after editing, with the content folder's name or the unit's id from `tools/build.py`:

1. `python3 tools/build.py` stops on a broken line, an unknown rule, or marks that do not add up.
2. `python3 tools/check_teaching.py m10r-unit2 --against main` lists missing or long parts, new letters that nothing explains or labels, plans that give the answer away, text copied between questions, and any question, option, answer or mark that changed. It also counts what is finished.
3. `python3 tools/check_steps.py m10r-unit2` tests the working, the plans, the reasons and the checks line by line.
4. `python3 tools/shoot_solutions.py t2 out/` opens each finished solution on a wide screen and a phone, checks the layout, and saves a picture.

Then read every picture. The tools cannot tell if the teaching is good. Record the reading in [TEACHING-LOG.md](TEACHING-LOG.md).
