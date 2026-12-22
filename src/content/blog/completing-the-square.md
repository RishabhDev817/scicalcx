---
title: "Completing the Square, Step by Step"
description: "Learn how to complete the square to solve quadratic equations and rewrite parabolas in vertex form, with worked examples and practice."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Algebra"
readTime: "7 min read"
calculatorUrl: "/"
calculatorLabel: "SciCalcX Scientific Calculator"
related: ["quadratic-formula", "system-of-two-equations", "logarithm-rules-and-examples"]
tags: ["Algebra", "Completing the Square", "Quadratics", "Vertex Form"]
---

Completing the square rewrites a quadratic expression $ax^2 + bx + c$ into the shifted square form $a(x - h)^2 + k$. Once written as a single squared bracket, you can read off the parabola’s vertex $(h, k)$ immediately or solve $ax^2 + bx + c = 0$ by taking square roots.

## What you need to know first

* **Perfect square trinomial**: Expanding $(x + d)^2$ gives $x^2 + 2dx + d^2$.
* **Square root property**: If $u^2 = k$ with $k \ge 0$, then $u = \pm\sqrt{k}$.
* **Factoring out the leading coefficient**: Before completing the square on $ax^2 + bx$, divide or factor out $a$ when $a \neq 1$.

## The step-by-step method

Given $ax^2 + bx + c = 0$ with $a \neq 0$:

1. Move the constant term $c$ to the right side: $ax^2 + bx = -c$.
2. If $a \neq 1$, divide every term by $a$ so the coefficient of $x^2$ becomes $1$: $x^2 + px = q$.
3. Take half of the $x$-coefficient ($\frac{p}{2}$), square it ($\left(\frac{p}{2}\right)^2$), and **add that same number to both sides**.
4. Factor the left side as the perfect square $\left(x + \frac{p}{2}\right)^2$.
5. Take $\pm\sqrt{\cdot}$ of both sides and isolate $x$.

The algebraic identity behind step 3 is:

$$x^2 + px + \left(\frac{p}{2}\right)^2 = \left(x + \frac{p}{2}\right)^2$$

## Worked examples

### Example 1: Leading coefficient $a = 1$ with integer roots

Solve $x^2 + 6x - 7 = 0$.

1. Move $-7$ to the right: $x^2 + 6x = 7$.
2. Half of $6$ is $3$, and $3^2 = 9$. Add $9$ to both sides:

$$x^2 + 6x + 9 = 7 + 9 = 16$$

3. Factor the left side: $(x + 3)^2 = 16$.
4. Take square roots: $x + 3 = \pm 4$.
5. Solve both branches: $x = -3 + 4 = 1$ or $x = -3 - 4 = -7$.

<figure class="my-6 text-brand-text"><svg viewBox="0 0 400 220" class="w-full max-w-md mx-auto" role="img" aria-label="A square of area x squared with two strips of area 3x and a missing corner of area 9, together forming a square with side x plus 3"><rect x="110" y="30" width="110" height="110" fill="var(--color-brand-blue)" fill-opacity="0.18" stroke="var(--color-brand-blue)" stroke-width="1.5"/><text x="165" y="90" text-anchor="middle" fill="currentColor" font-size="13">x²</text><rect x="220" y="30" width="55" height="110" fill="var(--color-brand-blue)" fill-opacity="0.1" stroke="var(--color-brand-blue)" stroke-width="1.5"/><text x="247.5" y="90" text-anchor="middle" fill="currentColor" font-size="13">3x</text><rect x="110" y="140" width="110" height="55" fill="var(--color-brand-blue)" fill-opacity="0.1" stroke="var(--color-brand-blue)" stroke-width="1.5"/><text x="165" y="172.5" text-anchor="middle" fill="currentColor" font-size="13">3x</text><rect x="220" y="140" width="55" height="55" fill="var(--color-brand-orange)" fill-opacity="0.25" stroke="var(--color-brand-orange)" stroke-width="1.5" stroke-dasharray="4 4"/><text x="247.5" y="172.5" text-anchor="middle" fill="currentColor" font-size="13">9</text><text x="165" y="22" text-anchor="middle" fill="currentColor" font-size="13">x</text><text x="247.5" y="22" text-anchor="middle" fill="currentColor" font-size="13">3</text><text x="98" y="90" text-anchor="middle" fill="currentColor" font-size="13">x</text><text x="98" y="172" text-anchor="middle" fill="currentColor" font-size="13">3</text></svg><figcaption class="mt-2 text-center text-xs text-brand-text-muted">x² + 6x is a square with a corner missing. Adding 3² = 9 completes it to (x + 3)².</figcaption></figure>

### Example 2: Odd middle coefficient

Solve $x^2 - 5x + 4 = 0$.

1. Move $4$ to the right: $x^2 - 5x = -4$.
2. Half of $-5$ is $-\frac{5}{2}$, and $\left(-\frac{5}{2}\right)^2 = \frac{25}{4}$. Add $\frac{25}{4}$ to both sides:

$$x^2 - 5x + \frac{25}{4} = -4 + \frac{25}{4} = \frac{-16 + 25}{4} = \frac{9}{4}$$

3. Factor: $\left(x - \frac{5}{2}\right)^2 = \frac{9}{4}$.
4. Take square roots: $x - \frac{5}{2} = \pm\frac{3}{2}$.
5. Solve: $x = \frac{5 + 3}{2} = 4$ or $x = \frac{5 - 3}{2} = 1$.

### Example 3: Leading coefficient $a \neq 1$

Solve $2x^2 + 8x - 10 = 0$.

1. Move $-10$ to the right: $2x^2 + 8x = 10$.
2. Divide every term by $2$: $x^2 + 4x = 5$.
3. Half of $4$ is $2$, and $2^2 = 4$. Add $4$ to both sides:

$$x^2 + 4x + 4 = 5 + 4 = 9$$

4. Factor: $(x + 2)^2 = 9$, so $x + 2 = \pm 3$.
5. Solutions: $x = 1$ or $x = -5$.

### Example 4: Finding vertex form of a parabola

Rewrite $y = x^2 - 8x + 19$ in vertex form $y = (x - h)^2 + k$.

Keep everything on one side by adding and subtracting $\left(\frac{-8}{2}\right)^2 = 16$:

$$y = (x^2 - 8x + 16) - 16 + 19 = (x - 4)^2 + 3$$

The vertex is $(4, 3)$, which is the minimum point of the parabola because the squared term is never negative.

### Example 5: Irrational roots

Solve $x^2 - 4x - 1 = 0$ by completing the square.

1. Move $-1$ to the right: $x^2 - 4x = 1$.
2. Half of $-4$ is $-2$, and $(-2)^2 = 4$. Add $4$ to both sides:

$$x^2 - 4x + 4 = 1 + 4 = 5$$

3. Factor and take square roots: $(x - 2)^2 = 5 \implies x - 2 = \pm\sqrt{5}$.
4. Isolate $x$: $x = 2 + \sqrt{5} \approx 4.236068$ or $x = 2 - \sqrt{5} \approx -0.236068$.

## Why completing the square works geometrically

Picture $x^2 + 6x$ as a square of side $x$ joined to a rectangle of width $6$ and height $x$. Cut that rectangle in half into two strips of width $3$ and height $x$, and place one strip on the right edge and the other on the bottom edge of the $x \times x$ square.

The shape is now an $(x + 3) \times (x + 3)$ square missing one $3 \times 3$ corner. Adding $3^2 = 9$ literally fills in that missing corner to "complete the square." That geometric picture also explains why the added constant is always $\left(\frac{p}{2}\right)^2$ and never negative.

## Checking your vertex form against standard form

After rewriting $y = x^2 - 8x + 19$ as $y = (x - 4)^2 + 3$, expand $(x - 4)^2 + 3$ back out to confirm you did not drop a sign: $(x^2 - 8x + 16) + 3 = x^2 - 8x + 19$. You can also test a single point such as $x = 0$: both forms yield $19$, since $(-4)^2 + 3 = 16 + 3 = 19$. Checking $x = 0$ takes two seconds and catches almost every arithmetic slip.

## Common mistakes

* **Adding $\left(\frac{p}{2}\right)^2$ to only one side**: An equation stays balanced only when you add the constant to both sides (or add and subtract it on the same side when rewriting $y = \dots$).
* **Forgetting to divide by $a$ first**: Completing the square on $2x^2 + 8x$ without factoring or dividing out $2$ uses the wrong middle coefficient.
* **Dropping the $\pm$ sign**: Writing $x + 3 = 4$ from $(x + 3)^2 = 16$ loses the second root $x = -7$.
* **Sign error inside $(x + \frac{p}{2})^2$**: When $p$ is negative (like $x^2 - 8x + 16$), the factored bracket is $(x - 4)^2$, not $(x + 4)^2$.

## Practice problems

Solve each equation (or rewrite in vertex form for problem 4):

1. $x^2 + 10x + 21 = 0$
2. $x^2 - 4x - 5 = 0$
3. $3x^2 - 12x - 15 = 0$
4. Rewrite $y = x^2 + 6x + 2$ in vertex form and state its vertex.

**Answers:**
1. $x = -3$ and $x = -7$
2. $x = 5$ and $x = -1$
3. $x = 5$ and $x = -1$
4. $y = (x + 3)^2 - 7$, vertex $(-3, -7)$

## Try it in SciCalcX

Use the [SciCalcX Scientific Calculator](/) to check your arithmetic on fractional steps like `-4 + 25/4` or verify your roots by substituting them back into the original quadratic. You can also plot `x^2 - 8*x + 19` in the [Graphing Calculator](/graphing/) to see the vertex $(4, 3)$ on screen.

## Frequently asked questions

**How is completing the square related to the quadratic formula?**
Applying completing the square to the general equation $ax^2 + bx + c = 0$ derives the quadratic formula $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.

**What happens if the right side turns negative after completing the square?**
If $(x + 2)^2 = -5$, there are no real solutions because the square of any real number is non-negative; the solutions are complex numbers.

**Why use completing the square if factoring is faster?**
Factoring only works cleanly for rational roots, whereas completing the square works for every quadratic—including irrational roots and vertex-form conversions.

## References and further reading

* **OpenStax College Algebra 2e** — [Quadratic Equations (Section 2.5)](https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations): Compares the main methods for solving quadratics.
* **NIST Digital Library of Mathematical Functions** — [Zeros of Polynomials (Section 1.11)](https://dlmf.nist.gov/1.11): Reference formulas for quadratic equations.
* **Wolfram MathWorld** — [Completing the Square](https://mathworld.wolfram.com/CompletingtheSquare.html): The general identity.

**Related links:** [Quadratic Formula Guide](/blog/quadratic-formula/) · [Graphing Calculator](/graphing/) · [System of Two Equations](/blog/system-of-two-equations/)
