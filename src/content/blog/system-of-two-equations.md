---
title: "How to Solve a System of Two Equations"
description: "Learn substitution and elimination to solve two-variable linear systems step by step, handle no-solution cases, and check answers."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Algebra"
readTime: "7 min read"
calculatorUrl: "/matrix"
calculatorLabel: "SciCalcX Matrix Algebra"
related: ["inverse-of-2x2-and-3x3-matrix", "determinant-of-3x3-matrix", "completing-the-square"]
tags: ["Algebra", "Linear Systems", "Substitution", "Elimination"]
---

A system of two linear equations in $x$ and $y$ asks for the pair $(x, y)$ where two straight lines intersect. You can find that point algebraically by **substitution** (solving one equation for a variable and plugging it into the other) or by **elimination** (adding or subtracting scaled equations to cancel one variable).

## What you need to know first

* **Linear equations in two variables**: Standard form is $ax + by = c$.
* **Slope-intercept intuition**: Two lines on a plane either cross at one point (one solution), run parallel (no solution), or overlap completely (infinitely many solutions).
* **Distributive property**: Remember to multiply every term inside parentheses when substituting an expression.

## Method 1: Substitution

Use substitution when one variable already has a coefficient of $1$ or $-1$:

1. Solve one equation for $x$ or $y$ in terms of the other variable.
2. Substitute that expression into the **other** equation to get a single-variable equation.
3. Solve for the remaining variable, then plug back in to find the first variable.

## Method 2: Elimination

Use elimination when coefficients align or neither variable is isolated:

1. Align both equations in standard form $ax + by = c$.
2. Multiply one or both equations by constants so the coefficients of $x$ (or $y$) become opposites.
3. Add the equations together to cancel that variable, solve for the other, and substitute back.

## Worked examples

### Example 1: Substitution with an isolated variable

Solve:
$$\begin{cases} y = 2x - 1 \\ 3x + y = 14 \end{cases}$$

1. Substitute $y = 2x - 1$ into the second equation:

$$3x + (2x - 1) = 14 \implies 5x - 1 = 14 \implies 5x = 15 \implies x = 3$$

2. Plug $x = 3$ back into $y = 2x - 1$: $y = 2(3) - 1 = 5$.
3. Check both equations: $5 = 2(3) - 1$ and $3(3) + 5 = 14$. Solution: $(3, 5)$.

<figure class="my-6 text-brand-text"><svg viewBox="0 0 400 250" class="w-full max-w-md mx-auto" role="img" aria-label="Lines y equals 2x minus 1 and 3x plus y equals 14 crossing at the point (3, 5)"><line x1="20.0" y1="210.0" x2="390.0" y2="210.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="60.0" y1="10.0" x2="60.0" y2="235.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><text x="116" y="226" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="11">1</text><text x="172" y="226" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="11">2</text><text x="228" y="226" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="11">3</text><text x="284" y="226" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="11">4</text><text x="340" y="226" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="11">5</text><text x="52" y="166" text-anchor="end" fill="var(--color-brand-text-dim)" font-size="11">2</text><text x="52" y="118" text-anchor="end" fill="var(--color-brand-text-dim)" font-size="11">4</text><text x="52" y="70" text-anchor="end" fill="var(--color-brand-text-dim)" font-size="11">6</text><text x="52" y="22" text-anchor="end" fill="var(--color-brand-text-dim)" font-size="11">8</text><line x1="60.0" y1="234.0" x2="312.0" y2="18.0" stroke="var(--color-brand-blue)" stroke-width="2.5"/><line x1="172.0" y1="18.0" x2="340.0" y2="234.0" stroke="var(--color-brand-orange)" stroke-width="2.5"/><circle cx="228.0" cy="90.0" r="5" fill="currentColor"/><text x="240" y="94" text-anchor="start" fill="currentColor" font-size="13">(3, 5)</text><text x="318" y="22" text-anchor="start" fill="var(--color-brand-blue)" font-size="12">y = 2x − 1</text><text x="166" y="22" text-anchor="end" fill="var(--color-brand-orange)" font-size="12">3x + y = 14</text></svg><figcaption class="mt-2 text-center text-xs text-brand-text-muted">The solution (3, 5) is the point where both lines cross.</figcaption></figure>

### Example 2: Elimination by scaling both equations

Solve:
$$\begin{cases} 2x + 3y = 13 \\ 5x - 2y = 4 \end{cases}$$

1. Eliminate $y$ by multiplying the first equation by $2$ and the second by $3$:

$$\begin{cases} 4x + 6y = 26 \\ 15x - 6y = 12 \end{cases}$$

2. Add the two equations vertically so $+6y$ and $-6y$ cancel:

$$19x = 38 \implies x = 2$$

3. Substitute $x = 2$ into $2x + 3y = 13$: $4 + 3y = 13 \implies 3y = 9 \implies y = 3$.
4. Check in equation 2: $5(2) - 2(3) = 10 - 6 = 4$. Solution: $(2, 3)$.

### Example 3: Parallel lines (no solution)

Solve:
$$\begin{cases} 2x - y = 4 \\ 4x - 2y = 5 \end{cases}$$

Multiply the first equation by $-2$ to get $-4x + 2y = -8$, then add to $4x - 2y = 5$:

$$0 = -3$$

A false statement like $0 = -3$ means the lines are parallel with different intercepts, so **no solution** exists. (If you instead obtain a true statement like $0 = 0$, the two equations represent the exact same line and have infinitely many solutions.)

### Example 4: Solving a system with fractions or decimals

Solve:
$$\begin{cases} \frac{1}{2}x + \frac{1}{3}y = 4 \\ 0.5x - y = -2 \end{cases}$$

Clear fractions and decimals first so the arithmetic stays clean:

1. Multiply the first equation by $6$: $3x + 2y = 24$.
2. Multiply the second equation by $2$: $x - 2y = -4$.
3. Add the two equations directly—$+2y$ and $-2y$ cancel at once:

$$4x = 20 \implies x = 5$$

4. Substitute $x = 5$ into $x - 2y = -4$: $5 - 2y = -4 \implies -2y = -9 \implies y = 4.5$.

Check equation 1: $\frac{1}{2}(5) + \frac{1}{3}(4.5) = 2.5 + 1.5 = 4$. Solution: $(5, 4.5)$.

## Checking your answer with matrices

Any $2 \times 2$ system $\begin{cases} ax + by = e \\ cx + dy = f \end{cases}$ can be written as $A\mathbf{x} = \mathbf{b}$ where $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} e \\ f \end{pmatrix}$. Whenever $\det(A) = ad - bc \neq 0$, the system has a unique solution $\mathbf{x} = A^{-1}\mathbf{b}$. When $\det(A) = 0$, the lines are either parallel (no solution) or identical (infinitely many solutions).

## Word-problem setup checklist

Many algebra problems describe a system in sentences rather than equations—for example, "Two notebooks and three pens cost 13 dollars, while five notebooks minus two pens equal 4." To translate cleanly:

1. Name both unknowns explicitly with units (let $x$ be the price of one notebook, $y$ the price of one pen).
2. Write one equation per sentence or constraint, keeping coefficients and signs consistent.
3. Solve by substitution or elimination, then verify your pair $(x, y)$ satisfies the original wording—not just your algebraic equations. For instance, check that neither quantity is negative when the problem asks for counts, lengths, or prices, and confirm that fractions make sense in context. Writing units beside every number during the final check prevents swapping $x$ and $y$ in your sentence answer.

## Common mistakes

* **Substituting back into the same equation**: Plugging $y = 2x - 1$ into the first equation produces $2x - 1 = 2x - 1$, an unhelpful identity. Always substitute into the *other* equation.
* **Multiplying only the left side when scaling**: When scaling $2x + 3y = 13$ by $2$, multiply the right side ($13 \to 26$) as well.
* **Sign errors when subtracting equations**: Instead of subtracting equation 2 directly, multiply equation 2 by $-1$ and add so you do not miss a negative sign on the constant term.
* **Reporting only $x$**: A two-variable system needs both coordinates $(x, y)$.

## Practice problems

1. Solve $\begin{cases} x = y + 2 \\ 2x + y = 13 \end{cases}$
2. Solve $\begin{cases} x + y = 9 \\ x - y = 3 \end{cases}$
3. Solve $\begin{cases} 3x + 2y = 16 \\ 2x - y = 6 \end{cases}$
4. Solve $\begin{cases} 3x - 6y = 12 \\ x - 2y = 5 \end{cases}$

**Answers:**
1. $(5, 3)$
2. $(6, 3)$
3. $(4, 2)$
4. No solution

## Try it in SciCalcX

You can also write any $2 \times 2$ system $Ax = b$ in matrix form! Enter the coefficient matrix $A$ on the [SciCalcX Matrix Calculator](/matrix/) (set to `2×2`), check `det(A)` (if $0$, the lines are parallel or identical), and invert `A⁻¹` to multiply by $b$. Or verify your arithmetic quickly on the [Scientific Calculator](/).

## Frequently asked questions

**Which method is better: substitution or elimination?**
Both give the exact same answer. Substitution is fastest when one variable already has coefficient $1$; elimination is cleaner when all coefficients are non-unit integers.

**How do matrices solve a system of two equations?**
Writing $Ax = b$ lets you compute $x = A^{-1} b$ whenever $\det(A) \neq 0$.

**Can I check a system graphically?**
Yes. Rewrite both equations as $y = mx + b$ and plot them on the [Graphing Calculator](/graphing/) to see where the lines cross.

## References and further reading

* **OpenStax College Algebra 2e** — [Systems of Linear Equations: Two Variables (Section 7.1)](https://openstax.org/books/college-algebra-2e/pages/7-1-systems-of-linear-equations-two-variables): Graphing, substitution and elimination.
* **Wolfram MathWorld** — [Cramer's Rule](https://mathworld.wolfram.com/CramersRule.html): A determinant-based alternative.

**Related links:** [Inverse of a 2x2 and 3x3 Matrix](/blog/inverse-of-2x2-and-3x3-matrix/) · [Determinant of a 3x3 Matrix](/blog/determinant-of-3x3-matrix/) · [Completing the Square](/blog/completing-the-square/)
