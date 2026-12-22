---
title: "How to Integrate Basic Functions"
description: "Integrate powers of x, sin(x), cos(x), e^x, and 1/x with the +C constant using the reverse power rule and worked examples."
pubDate: 2026-12-16
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Calculus & Analysis"
readTime: "5 min read"
calculatorUrl: "/calculus/?i=3x%5E2%2B2x-1"
calculatorLabel: "Try Integration in Calculus Tool"
related: ["how-to-differentiate-polynomials", "derivative-rules", "quadratic-formula"]
tags: ["Calculus", "Integrals", "Antiderivatives", "Reverse Power Rule", "How To"]
---

To integrate a basic function, reverse the differentiation rules term by term: add $1$ to each power of $x$ and divide by the new exponent, apply standard antiderivatives for $\sin(x)$, $\cos(x)$, $e^x$, and $\frac{1}{x}$, and always add the constant $+C$. Integration is the inverse operation of differentiation, so you can check every answer by taking its derivative.

---

## Core Integration Rules

For any sum of basic terms, integrate one term at a time using these five formulas:

1. **Reverse Power Rule ($n \neq -1$):**
   $$\int x^n \, dx = \frac{x^{n+1}}{n+1} + C$$
2. **Reciprocal Rule ($n = -1$):**
   $$\int \frac{1}{x} \, dx = \ln|x| + C$$
3. **Sine and Cosine:**
   $$\int \sin(x) \, dx = -\cos(x) + C \qquad \int \cos(x) \, dx = \sin(x) + C$$
4. **Natural Exponential:**
   $$\int e^x \, dx = e^x + C$$
5. **Constant Term:**
   $$\int k \, dx = kx + C$$

---

## Worked Examples

### Example 1: Integrate $\int (3x^2 + 2x - 1)\,dx$

Split the integral into three terms and pull constant multipliers out in front:

$$\int (3x^2 + 2x - 1)\,dx = 3\int x^2\,dx + 2\int x^1\,dx - \int 1\,dx$$

Apply the reverse power rule to each term:

* **First term ($3x^2$):** Increase exponent from $2$ to $3$ and divide by $3$:
  $$3 \cdot \frac{x^{2+1}}{2+1} = 3 \cdot \frac{x^3}{3} = x^3$$
* **Second term ($2x$):** Increase exponent from $1$ to $2$ and divide by $2$:
  $$2 \cdot \frac{x^{1+1}}{1+1} = 2 \cdot \frac{x^2}{2} = x^2$$
* **Third term ($-1$):** Integrating $-1$ gives $-x$.

Add the constant of integration $+C$ at the end:

$$\int (3x^2 + 2x - 1)\,dx = x^3 + x^2 - x + C$$

Quick check: differentiating $x^3 + x^2 - x + C$ gives $3x^2 + 2x - 1$, which matches the original integrand.

---

### Example 2: Integrate $\int \left(2\cos(x) + \frac{1}{x}\right)\,dx$

Integrate each term using its matching standard rule:

* **First term ($2\cos(x)$):** The derivative of $\sin(x)$ is $\cos(x)$, so $\int 2\cos(x)\,dx = 2\sin(x)$.
* **Second term ($\frac{1}{x}$):** Because $x^{-1}$ would divide by zero in the reverse power rule ($-1 + 1 = 0$), use the logarithm rule instead: $\int \frac{1}{x}\,dx = \ln|x|$.

Combine both parts and include $+C$:

$$\int \left(2\cos(x) + \frac{1}{x}\right)\,dx = 2\sin(x) + \ln|x| + C$$

---

### Example 3: Integrate $\int (e^x + \sin(x) - 4x)\,dx$

Handle all three terms individually:

* **First term ($e^x$):** $e^x$ is its own antiderivative, giving $e^x$.
* **Second term ($\sin(x)$):** Careful with the sign! Because $\frac{d}{dx}[\cos(x)] = -\sin(x)$, we need a minus sign: $\int \sin(x)\,dx = -\cos(x)$.
* **Third term ($-4x$):** $-4 \cdot \frac{x^2}{2} = -2x^2$.

Putting it all together:

$$\int (e^x + \sin(x) - 4x)\,dx = e^x - \cos(x) - 2x^2 + C$$

---

## Why $+C$ Matters

When you differentiate $x^3 + 5$, $x^3 - 100$, or $x^3 + \pi$, the derivative is $3x^2$ in every case because the derivative of any constant is $0$. That means $\int 3x^2\,dx$ does not correspond to a single curve—it represents an entire vertical family of parallel curves $x^3 + C$.

Omitting $+C$ loses that entire family. In physics and engineering problems, $+C$ is how you match an initial condition (such as initial velocity or starting position $y(0) = y_0$) to pick the exact curve that fits the real-world system.

---

## Common Mistakes to Avoid

* **Swapping the signs of $\sin(x)$ and $\cos(x)$.** Remember: $\int \sin(x)\,dx = -\cos(x) + C$ (negative), whereas $\int \cos(x)\,dx = \sin(x) + C$ (positive). Always differentiate your answer to double-check the sign.
* **Applying the reverse power rule to $\frac{1}{x}$.** Writing $\frac{x^0}{0}$ is undefined; $\int \frac{1}{x}\,dx$ is always $\ln|x| + C$.
* **Forgetting $+C$ on indefinite integrals.** Definite integrals $\int_a^b f(x)\,dx$ cancel $C$ out, but indefinite integrals must always end with $+C$.

### How to Check Any Antiderivative in 10 Seconds

Because differentiation and integration undo each other, you never have to guess whether an indefinite integral is right. Take your finished answer, differentiate each term using the power, exponential, or trig rules, and verify that you land back on the original integrand inside the $\int (\dots)\,dx$ sign. If a sign or fraction is off, differentiating reveals it immediately.

---

## Try It Yourself

Load the first example directly into the step-by-step antiderivative solver and experiment with $\sin(x)$, $\cos(x)$, $e^x$, and $\frac{1}{x}$:

<a href="/calculus/?i=3x%5E2%2B2x-1" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-blue text-white font-mono text-xs font-bold hover:opacity-90 transition-opacity no-underline">Try 3x^2 + 2x - 1 in the Integral Solver →</a>

---

## References and further reading

* **OpenStax Calculus Volume 1** — [Antiderivatives (Section 4.10)](https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives): Explains indefinite integrals and the constant of integration.
* **Wolfram MathWorld** — [Indefinite Integral](https://mathworld.wolfram.com/IndefiniteIntegral.html): Definition and notation.
