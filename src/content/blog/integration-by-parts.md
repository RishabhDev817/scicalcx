---
title: "Integration by Parts: When and How to Use It"
description: "Learn the integration by parts formula, how to choose u and dv with LIATE, and solve four worked examples with practice problems."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Calculus"
readTime: "7 min read"
calculatorUrl: "/calculus"
calculatorLabel: "SciCalcX Calculus Engine"
related: ["how-to-integrate-basic-functions", "chain-rule-explained", "derivative-rules"]
tags: ["Calculus", "Integration by Parts", "Integrals", "Antiderivatives"]
---

Integration by parts turns an integral of a product, such as $\int x e^x\,dx$, into a simpler integral by reversing the product rule for derivatives. You split the integrand into one part to differentiate ($u$) and another part to integrate ($dv$).

## What you need to know first

* **Product rule**: Remember $\frac{d}{dx}[u v] = u'v + u v'$, which is where integration by parts comes from.
* **Basic antiderivatives**: You should know $\int x^n\,dx$, $\int e^x\,dx$, $\int \sin(x)\,dx$, and $\int \cos(x)\,dx$.
* **Constant of integration**: Indefinite integrals always include $+ C$ because any constant differentiates to zero.

## The formula and how to pick $u$ and $dv$

Rearranging the product rule and integrating both sides yields:

$$\int u\,dv = u v - \int v\,du$$

For definite integrals over $[a, b]$, evaluate $u v$ at the bounds:

$$\int_a^b u\,dv = \big[u v\big]_a^b - \int_a^b v\,du$$

Choosing $u$ well makes $\int v\,du$ easier than the original problem. A helpful priority order for $u$ (from top choice to last resort) is **LIATE**:

1. **L**ogarithmic ($\ln(x)$, $\log(x)$)
2. **I**nverse trigonometric ($\arcsin(x)$, $\arctan(x)$)
3. **A**lgebraic ($x$, $x^2$, polynomials)
4. **T**rigonometric ($\sin(x)$, $\cos(x)$)
5. **E**xponential ($e^x$, $2^x$)

Whatever remains after choosing $u$ becomes $dv$.

## Worked examples

### Example 1: Algebraic times exponential

Evaluate $\int x e^x\,dx$.

* Pick $u = x$ (algebraic) and $dv = e^x\,dx$ (exponential).
* Differentiate and integrate: $du = dx$ and $v = e^x$.
* Substitute into the formula:

$$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C$$

Checking at $[0, 1]$: $(1 \cdot e^1 - e^1) - (0 - e^0) = 1$.

### Example 2: Polynomial times trigonometric

Evaluate $\int x \cos(2x)\,dx$.

* Let $u = x$ so $du = dx$.
* Let $dv = \cos(2x)\,dx$ so $v = \frac{1}{2}\sin(2x)$.
* Apply the formula:

$$\int x \cos(2x)\,dx = \frac{x}{2}\sin(2x) - \int \frac{1}{2}\sin(2x)\,dx$$

Since $\int \sin(2x)\,dx = -\frac{1}{2}\cos(2x)$, the minus signs cancel:

$$\int x \cos(2x)\,dx = \frac{x}{2}\sin(2x) + \frac{1}{4}\cos(2x) + C$$

### Example 3: Logarithm alone

Evaluate $\int \ln(x)\,dx$.

Even though only one function appears, write it as $\ln(x) \cdot 1\,dx$.

* Let $u = \ln(x)$, giving $du = \frac{1}{x}\,dx$.
* Let $dv = 1\,dx$, giving $v = x$.
* Substitute:

$$\int \ln(x)\,dx = x\ln(x) - \int x \cdot \frac{1}{x}\,dx = x\ln(x) - \int 1\,dx = x\ln(x) - x + C$$

On $[1, e]$, this evaluates to $(e \cdot 1 - e) - (1 \cdot 0 - 1) = 1$.

### Example 4: Applying parts twice

Evaluate $\int x^2 e^x\,dx$.

* First pass: $u = x^2$, $dv = e^x\,dx$, so $du = 2x\,dx$, $v = e^x$:

$$\int x^2 e^x\,dx = x^2 e^x - 2\int x e^x\,dx$$

* Second pass: reuse Example 1 ($\int x e^x\,dx = x e^x - e^x$):

$$\int x^2 e^x\,dx = x^2 e^x - 2(x e^x - e^x) + C = (x^2 - 2x + 2)e^x + C$$

### Example 5: Looping back with $e^x \sin(x)$

Evaluate $I = \int e^x \sin(x)\,dx$.

Neither factor disappears when differentiated, so apply integration by parts twice:

1. **First pass**: Let $u = \sin(x)$, $dv = e^x\,dx$, so $du = \cos(x)\,dx$ and $v = e^x$:

$$I = e^x \sin(x) - \int e^x \cos(x)\,dx$$

2. **Second pass**: On $\int e^x \cos(x)\,dx$, let $u = \cos(x)$, $dv = e^x\,dx$, so $du = -\sin(x)\,dx$ and $v = e^x$:

$$\int e^x \cos(x)\,dx = e^x \cos(x) + \int e^x \sin(x)\,dx = e^x \cos(x) + I$$

3. **Solve for $I$**: Substitute back into step 1:

$$I = e^x \sin(x) - \big(e^x \cos(x) + I\big) \implies 2I = e^x(\sin(x) - \cos(x))$$

Dividing by $2$ and adding $+ C$ gives:

$$\int e^x \sin(x)\,dx = \frac{e^x}{2}(\sin(x) - \cos(x)) + C$$

## Why LIATE works as a guide

Logarithms and inverse trig functions sit at the top of LIATE because differentiating them removes the logarithm or inverse trig function completely (for instance, $\frac{d}{dx}\ln(x) = \frac{1}{x}$), leaving an algebraic expression behind. Polynomials sit in the middle because repeated differentiation lowers their degree until they vanish to $0$. Exponentials and sine/cosine sit at the bottom because they integrate easily without growing more complicated.

## The tabular shortcut for repeated parts

When an integral pairs a polynomial $x^n$ with $e^{kx}$, $\sin(kx)$, or $\cos(kx)$, you can organize repeated integration by parts into a two-column table instead of writing nested parentheses:

1. Put $u = x^2$ in the **D** (differentiate) column and differentiate down each row until you reach $0$: $x^2 \to 2x \to 2 \to 0$.
2. Put $dv = e^x$ in the **I** (integrate) column and integrate down the same number of rows: $e^x \to e^x \to e^x \to e^x$.
3. Multiply diagonally from each **D** row to the next **I** row down, alternating signs $+, -, +$:

$$+ x^2 e^x - 2x e^x + 2 e^x + C = (x^2 - 2x + 2)e^x + C$$

This produces the exact result of Example 4 in half the space and prevents sign-distribution mistakes when $n = 3$ or $n = 4$. Remember to stop differentiating as soon as the **D** column hits $0$; if neither column reaches $0$ (as in $e^x \sin(x)$), stop at the row whose diagonal product reproduces the original integrand and move that remaining integral to the left side. Finally, differentiate your finished antiderivative to verify it matches the original integrand. Applying the product rule to $\frac{1}{2}x e^{2x} - \frac{1}{4}e^{2x}$, for example, immediately recovers $x e^{2x}$.

## Common mistakes

* **Choosing $u$ and $dv$ backwards**: Putting $u = e^x$ and $dv = x\,dx$ turns $\int x e^x\,dx$ into $\frac{x^2}{2}e^x - \int \frac{x^2}{2}e^x\,dx$, raising the power of $x$ instead of lowering it.
* **Dropping the minus sign before $\int v\,du$**: When $v$ itself is negative (such as $v = -\cos(x)$), track both negative signs carefully.
* **Forgetting to distribute a coefficient**: In Example 4, the factor $-2$ multiplies both terms of $(x e^x - e^x)$.
* **Trying integration by parts when substitution works**: Integrals like $\int 2x e^{x^2}\,dx$ solve directly by $u$-substitution ($u = x^2$), which is faster.

## Practice problems

1. Evaluate $\int x e^{2x}\,dx$.
2. Evaluate $\int x \sin(x)\,dx$.
3. Evaluate $\int_1^2 \ln(x)\,dx$ (exact value in terms of $\ln(2)$).
4. Evaluate $\int x^2 \sin(x)\,dx$.

**Answers:**
1. $\frac{1}{2}x e^{2x} - \frac{1}{4}e^{2x} + C$
2. $-x\cos(x) + \sin(x) + C$
3. $2\ln(2) - 1$
4. $-x^2\cos(x) + 2x\sin(x) + 2\cos(x) + C$

## Try it in SciCalcX

Open the [SciCalcX Calculus tool](/calculus/) and scroll to **Definite Integration** to verify numeric values of product integrals such as `x*exp(x)` or `x*cos(2*x)` over any bounds $[a, b]$. The definite integrator uses Simpson’s 1/3 rule over 1,000 subintervals so you can cross-check your hand-computed antiderivative bounds.

## Frequently asked questions

**When should I use $u$-substitution instead of integration by parts?**
Use $u$-substitution when one factor is a constant multiple of the derivative of the inner expression, such as $x \cos(x^2)$. Use integration by parts when the factors are unrelated, like $x \cos(x)$.

**What happens if integration by parts loops back to the original integral?**
For integrals like $\int e^x \sin(x)\,dx$, applying parts twice reproduces $-\int e^x \sin(x)\,dx$. Move it to the left side, combine like integrals, and divide by $2$.

**Is $dx$ always part of $dv$?**
Yes. Every differential $dv$ includes $dx$ so that integrating $dv$ produces $v$.

## References and further reading

* **OpenStax Calculus Volume 2** — [Integration by Parts (Section 3.1)](https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts): Textbook treatment with exercises.
* **NIST Digital Library of Mathematical Functions** — [Calculus of One Variable (Section 1.4)](https://dlmf.nist.gov/1.4): Formal statement of integration by parts.
* **Wolfram MathWorld** — [Integration by Parts](https://mathworld.wolfram.com/IntegrationbyParts.html): Derivation and repeated application.

**Related links:** [How to Integrate Basic Functions](/blog/how-to-integrate-basic-functions/) · [Chain Rule Explained](/blog/chain-rule-explained/) · [Graphing Calculator](/graphing/)
