# How to write a worked solution

A solution here does two jobs: it marks the student's work, and it teaches a student who could not start. Write it as an IB markscheme would, with the working an examiner needs to see, and then add the reason for each step.

## Rules

1. **Write the formula first.** Give it in general form, such as $x = -\dfrac{b}{2a}$, then show the numbers going in, then the result. The line with the numbers in it is what earns a method mark.
2. **Show every algebraic move.** One move on each line. A student should never have to work out how one line became the next.
3. **Say what was done.** The reason names the move and its purpose: "Subtract $5$ from both sides", not "Simplify". The build refuses reasons such as "Solve", "Simplify" and "Evaluate".
4. **Show each method a student might reasonably choose.** Give each one a name and write it out in full. Never put two methods in one line. If there is only one sensible method, give one.
5. **If a calculator is allowed, show the working as well as the calculator method** when both are realistic. For the calculator, write the function or values entered, the command (Casio fx-CG50 names), and the unrounded value before the rounded one: $4.6457\ldots \approx 4.65$.
6. **Finish the job.** Reject impossible values and say why. Give units. Answer the question that was asked.
7. **"Show that" questions** start from what is given, show every step, and end with the given result, marked AG.
8. **Multiple choice** solutions show the working that leads to the right option, without mark codes.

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
# Method 1: Complete the square
>> $f(x) = x^2 - 8x + 16 - 16 + 10$ || Half of $-8$ is $-4$, and $(-4)^2 = 16$. Add and subtract $16$. || M1
>> $f(x) = (x - 4)^2 - 6$ || The first three terms are a perfect square.
>> Vertex $(4, -6)$ || In $a(x - h)^2 + k$ the vertex is $(h, k)$. || A1
# Method 2: Axis of symmetry
>> $x = -\dfrac{b}{2a} = -\dfrac{-8}{2(1)} = 4$ || The vertex is on the axis of symmetry. Here $a = 1$ and $b = -8$. || M1
>> $f(4) = 4^2 - 8(4) + 10 = -6$ || Substitute $x = 4$ to find the $y$-coordinate.
>> Vertex $(4, -6)$ || Write both coordinates. || A1
= $(4, -6)$
```

Lines before the first `#` belong to every method. `# Then` goes back to shared lines after the methods. After editing, run the build, then `python3 tools/check_steps.py`, which tests the working line by line.
