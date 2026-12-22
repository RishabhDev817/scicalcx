---
title: "How to Differentiate Polynomials"
description: "Differentiate polynomial sums and powers of x step by step using the power rule, with three worked examples and common mistakes."
pubDate: 2026-12-16
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Calculus & Analysis"
readTime: "5 min read"
calculatorUrl: "/calculus/?d=3x%5E2%2B2x-1"
calculatorLabel: "Try Differentiation in Calculus Tool"
related: ["derivative-rules", "how-to-integrate-basic-functions", "quadratic-formula"]
tags: ["Calculus", "Derivatives", "Polynomials", "Power Rule", "How To"]
---

To differentiate a polynomial, apply the power rule $\frac{d}{dx}[x^n] = nx^{n-1}$ to each term separately, multiply by any constant coefficient, and drop standalone constants to zero. Because differentiation is linear, you can break any sum or difference of powers of $x$ into simple, one-line steps.

This guide walks through the exact procedure, solves three examples from start to finish, and highlights the mistakes that cost students the most points on exams.

---

## Step-by-Step Method

Every polynomial or power-term expression is a sum of terms of the form $a x^n$, where $a$ is a constant coefficient and $n$ is a real exponent. Follow these three steps in order:

1. **Rewrite roots and fractions as powers of $x$.** For example, rewrite $\frac{1}{x}$ as $x^{-1}$ and $\frac{1}{x^2}$ as $x^{-2}$ so the exponent is clearly visible.
2. **Apply the power rule to every term.** Bring the exponent $n$ down in front as a multiplier, then subtract $1$ from the exponent:
   $$\frac{d}{dx}\left[a x^n\right] = a \cdot n x^{n-1}$$
3. **Apply the linear and constant rules.** Keep $+ $ and $-$ signs between terms. If a term has $x^1$, its derivative is just the coefficient ($a \cdot 1 x^0 = a$). If a term is a pure constant $c$, its derivative is $0$.

---

## Worked Examples

### Example 1: Differentiate $f(x) = 3x^2 + 2x - 1$

Split the function into three separate derivatives:

$$f'(x) = \frac{d}{dx}[3x^2] + \frac{d}{dx}[2x] - \frac{d}{dx}[1]$$

Now differentiate each term one by one:

* **First term ($3x^2$):** Bring down the exponent $2$ and reduce the power from $2$ to $1$:
  $$3 \cdot 2x^{2-1} = 6x^1 = 6x$$
* **Second term ($2x$):** Treat $2x$ as $2x^1$. Bring down $1$ and reduce the power to $0$:
  $$2 \cdot 1x^{1-1} = 2x^0 = 2$$
* **Third term ($-1$):** A constant does not change as $x$ changes, so its rate of change is $0$:
  $$\frac{d}{dx}[1] = 0$$

Combine the results:

$$f'(x) = 6x + 2$$

---

### Example 2: Differentiate $f(x) = 4x^3 - 5x^2 + 2x - 7$

Differentiate term by term across all four terms:

* **Term 1 ($4x^3$):** $4 \cdot 3x^{3-1} = 12x^2$
* **Term 2 ($-5x^2$):** $-5 \cdot 2x^{2-1} = -10x$
* **Term 3 ($2x$):** $2 \cdot 1x^{1-1} = 2$
* **Term 4 ($-7$):** $0$

Putting everything together gives:

$$f'(x) = 12x^2 - 10x + 2$$

If you also want the slope of the curve at a specific point—say $x = 2$—substitute $2$ into $f'(x)$:

$$f'(2) = 12(2)^2 - 10(2) + 2 = 12(4) - 20 + 2 = 48 - 20 + 2 = 30$$

---

### Example 3: Differentiate $f(x) = x^{-2} + \frac{1}{x}$

Negative exponents follow the exact same rule, as long as you are careful when subtracting $1$ from a negative number.

First, rewrite $\frac{1}{x}$ as $x^{-1}$:

$$f(x) = x^{-2} + x^{-1}$$

Now apply the power rule to both terms:

* **First term ($x^{-2}$):** Bring down $-2$, and compute the new exponent $-2 - 1 = -3$:
  $$\frac{d}{dx}[x^{-2}] = -2x^{-3} = -\frac{2}{x^3}$$
* **Second term ($x^{-1}$):** Bring down $-1$, and compute $-1 - 1 = -2$:
  $$\frac{d}{dx}[x^{-1}] = -1x^{-2} = -\frac{1}{x^2}$$

Combine the two terms:

$$f'(x) = -2x^{-3} - x^{-2} = -\frac{2}{x^3} - \frac{1}{x^2}$$

---

## Common Mistakes to Avoid

* **Forgetting to lower the exponent by 1.** Writing $\frac{d}{dx}[3x^2] = 6x^2$ is one of the most frequent slips. Always check that every non-constant term lost $1$ from its power.
* **Moving a negative exponent in the wrong direction.** Subtracting $1$ from $-2$ gives $-3$, not $-1$. Think of a number line: stepping left from $-2$ lands on $-3$.
* **Leaving a standalone constant in the answer.** The derivative of $-7$ is $0$, not $-7$ and not $1$. Only a linear term like $7x$ differentiates to $7$.
* **Using the power rule on $\frac{1}{x}$ without rewriting it.** Differentiating the denominator directly (writing $\frac{1}{1}$) is invalid; rewrite $\frac{1}{x} = x^{-1}$ first.

### Quick Sanity Check After Differentiating

Before moving on to the next problem, scan your answer with two quick checks: first, the degree of every polynomial term must drop by exactly one ($x^3 \to x^2$, $x^2 \to x$, $x \to \text{constant}$); second, any standalone constant term in the original expression must disappear completely. These two checks catch most exam errors in seconds.

---

## Try It Yourself

Open the first worked example directly in the step-by-step derivative solver to inspect every rule and test your own polynomials:

<a href="/calculus/?d=3x%5E2%2B2x-1" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-orange text-brand-black font-mono text-xs font-bold hover:bg-brand-orange-hover transition-colors no-underline">Try 3x^2 + 2x - 1 in the Calculus Calculator →</a>

---

## References and further reading

* **OpenStax Calculus Volume 1** — [Differentiation Rules (Section 3.3)](https://openstax.org/books/calculus-volume-1/pages/3-3-differentiation-rules): Derives the power, sum and constant multiple rules.
* **Wolfram MathWorld** — [Power Rule](https://mathworld.wolfram.com/PowerRule.html): Statement of the rule.
