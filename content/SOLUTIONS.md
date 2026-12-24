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

Approved by Ben on 24 December 2026. The solution should show how to think, not only what to write. Use these parts, and keep each one short.

| Part | When | What it says |
|---|---|---|
| **Answer** | First and last in every solution, once for each part of an FRQ | The final answer. The first one lets a student check at once. The last one ends the working. Write it once in the content file; the page shows it in both places. |
| **Plan** | Straight after the first answer, once for each part of an FRQ | One or two sentences: what to notice in the question, and why that suggests the method. Do not give the answer or list the steps. |
| **Rule** | On **every** step that uses a formula or rule, even if an earlier step used the same one | The rule's name, its general form, and "Here:" with the value of each letter. It goes between the instruction and the working. |
| **Check** | At the end of the working | A quick test of the answer, by a different route if there is one: multiply back, substitute the point, count another way. |
| **Why this works** | Hidden until clicked, the first time a rule is used, if the reason is short | Why the rule is true, in one to three sentences, often with a small number example. |
| **What the wrong options show** | Hidden until clicked, after the answer of a multiple choice question | One line for each wrong option: the mistake that leads to it, and the correct idea. |

- Each part of an FRQ opens with a heading row: "Part (b)" on the left and its answer on the right. The last answer is a green row that names its part: "Answer to (b)". A gray band across both columns separates one part from the next, so two answers never touch. The page adds all of this, so do not write it in a content file.
- The key to the mark letters (M, A, R, AG) is behind an (i) button to the left of "Hide solution". There is no row of column headings above the parts.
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

**Not built yet:** the format below and `tools/build.py` have no lines for these parts, the page shows the answer only at the end, and the solutions already on the site do not have the new parts. Do not invent a line type for them in a content file. Until they are added, put the rule and its values in the step's words and working.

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
# Method 1: Axis of symmetry
>> $x = -\dfrac{b}{2a} = -\dfrac{-8}{2(1)} = 4$ || The vertex is on the axis of symmetry. Substitute $a = 1$ and $b = -8$. || M1
>> $f(4) = 4^2 - 8(4) + 10 = 16 - 32 + 10 = -6$ || Substitute $x = 4$ into $f(x)$ to find the $y$-coordinate.
>> Lowest point $(4, -6)$ || Write both coordinates. || A1
# Method 2: Complete the square
>> $f(x) = x^2 - 8x + 16 - 16 + 10$ || Halve $-8$ and square it: $(-4)^2 = 16$. Add and subtract $16$. || M1
>> $f(x) = (x - 4)^2 - 6$ || Write the first three terms as a square.
>> Lowest point $(4, -6)$ || The vertex of $y = a(x - h)^2 + k$ is $(h, k)$. || A1
!> The sign inside the bracket changes: $(x - 4)^2$ gives $x = 4$, not $x = -4$.
= $(4, -6)$
```

The build shows the words above the working. Lines before the first `#` belong to every method. `# Then` goes back to shared lines after the methods, as IB does with EITHER, OR and THEN. A line that starts with `!>` is a note. After editing, run the build, then `python3 tools/check_steps.py`, which tests the working line by line.
