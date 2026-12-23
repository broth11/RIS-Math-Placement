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
