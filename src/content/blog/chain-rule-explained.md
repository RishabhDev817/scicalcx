---
title: "How to Use the Chain Rule with 5 Worked Examples"
description: "Learn how to differentiate composite functions using the chain rule. Follow five worked examples, avoid common mistakes, and test your skills with practice."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Calculus"
readTime: "7 min read"
calculatorUrl: "/calculus"
calculatorLabel: "SciCalcX Calculus Engine"
related: ["derivative-rules", "how-to-differentiate-polynomials", "integration-by-parts"]
tags: ["Calculus", "Chain Rule", "Derivatives", "Composite Functions"]
---

The chain rule lets you differentiate a function nested inside another function, such as $(3x + 1)^4$ or $\sin(x^2)$. You differentiate the outer function while keeping the inner expression unchanged, then multiply by the derivative of the inner expression.

## What you need to know first

* **Power rule**: The derivative of $x^n$ is $n x^{n-1}$ for any real number $n$.
* **Basic trigonometric derivatives**: Know that $\frac{d}{dx}\sin(x) = \cos(x)$ and $\frac{d}{dx}\cos(x) = -\sin(x)$.
* **Exponential and log rules**: Remember $\frac{d}{dx}e^x = e^x$ and $\frac{d}{dx}\ln(x) = \frac{1}{x}$.
* **Function composition**: Be able to spot an inside expression $g(x)$ inside an outside wrapper $f(u)$.

## How the chain rule works

Suppose $y = f(g(x))$ where $u = g(x)$ is the inner function and $f(u)$ is the outer function. In Leibniz notation, the rate of change of $y$ with respect to $x$ equals the product of two simpler rates:

$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$$

Written in prime notation, the formula reads:

$$\frac{d}{dx}\big[f(g(x))\big] = f'(g(x)) \cdot g'(x)$$

Follow these three steps on every composite expression:

1. Identify the outer shell $f(u)$ and the inner expression $u = g(x)$.
2. Differentiate the outer shell $f'(u)$ while leaving $g(x)$ untouched inside it.
3. Multiply that result by $g'(x)$, then simplify algebraic factors.

## 5 worked examples

### Example 1: Power of a linear expression

Differentiate $y = (3x + 1)^4$.

* **Outer function**: $f(u) = u^4$, whose derivative is $f'(u) = 4u^3$.
* **Inner function**: $u = 3x + 1$, whose derivative is $u' = 3$.
* **Multiply**:

$$\frac{dy}{dx} = 4(3x + 1)^3 \cdot 3 = 12(3x + 1)^3$$

At $x = 1$, the slope is $12(3(1) + 1)^3 = 12 \cdot 64 = 768$.

### Example 2: Trigonometric function of a quadratic

Differentiate $y = \sin(x^2 + 5)$.

* **Outer function**: $\sin(u)$ differentiates to $\cos(u)$.
* **Inner function**: $u = x^2 + 5$ differentiates to $2x$.
* **Multiply**:

$$\frac{dy}{dx} = \cos(x^2 + 5) \cdot 2x = 2x\cos(x^2 + 5)$$

Notice that the $2x$ factor multiplies the entire cosine term, never the angle inside $\cos(\cdot)$.

### Example 3: Exponential with a linear exponent

Differentiate $y = e^{4x - 3}$.

* **Outer function**: $e^u$ differentiates to $e^u$.
* **Inner function**: $u = 4x - 3$ differentiates to $4$.
* **Multiply**:

$$\frac{dy}{dx} = e^{4x - 3} \cdot 4 = 4e^{4x - 3}$$

At $x = 1$, this evaluates to $4e^1 \approx 10.873127314$.

### Example 4: Square root of a polynomial

Differentiate $y = \sqrt{2x^2 + 9} = (2x^2 + 9)^{1/2}$.

* **Outer function**: $u^{1/2}$ differentiates to $\frac{1}{2}u^{-1/2} = \frac{1}{2\sqrt{u}}$.
* **Inner function**: $u = 2x^2 + 9$ differentiates to $4x$.
* **Multiply and cancel**:

$$\frac{dy}{dx} = \frac{1}{2\sqrt{2x^2 + 9}} \cdot 4x = \frac{2x}{\sqrt{2x^2 + 9}}$$

At $x = 2$, the denominator is $\sqrt{8 + 9} = \sqrt{17}$ and the numerator is $4$, giving $\frac{4}{\sqrt{17}}$.

### Example 5: Nested three-layer composition

Differentiate $y = \ln(\cos(3x))$.

Here three layers sit inside one another: $\ln(\cdot)$ on the outside, $\cos(\cdot)$ in the middle, and $3x$ on the inside. Work from outside to inside:

1. Derivative of $\ln(u)$ is $\frac{1}{u}$, keeping $\cos(3x)$ inside: $\frac{1}{\cos(3x)}$.
2. Multiply by the derivative of $\cos(3x)$, which itself needs the chain rule: $-\sin(3x) \cdot 3$.
3. Simplify using $\frac{\sin(3x)}{\cos(3x)} = \tan(3x)$:

$$\frac{dy}{dx} = \frac{-\sin(3x) \cdot 3}{\cos(3x)} = -3\tan(3x)$$

## Why the chain rule works (rate-of-change intuition)

Imagine two linked bicycle gears: when the input crank $x$ turns by a small amount $\Delta x$, the middle gear $u = g(x)$ turns by $\Delta u \approx g'(x)\,\Delta x$. That middle gear then drives the output wheel $y = f(u)$ by $\Delta y \approx f'(u)\,\Delta u$.

Substituting $\Delta u$ into $\Delta y$ gives $\Delta y \approx f'(g(x)) \cdot g'(x)\,\Delta x$. Dividing both sides by $\Delta x$ and taking the limit as $\Delta x \to 0$ produces the chain rule formula. The rates multiply because the output responds through the intermediate variable $u$.

## Differentiating quotients with a negative exponent

You can also avoid the quotient rule on fractions with a constant numerator—such as $y = \frac{5}{(2x + 1)^3}$—by rewriting the denominator as a negative power:

$$y = 5(2x + 1)^{-3}$$

Now apply the power rule on the outside and multiply by the inner derivative of $2x + 1$ (which is $2$):

$$\frac{dy}{dx} = 5 \cdot (-3)(2x + 1)^{-4} \cdot 2 = \frac{-30}{(2x + 1)^4}$$

Rewriting constant-numerator fractions this way is faster and less error-prone than setting up a full quotient-rule fraction.

## Combining the chain rule with the product rule

Many exam problems mix multiplication and composition in the same expression, such as $y = x^2 \sin(3x)$. Start with the product rule $(fg)' = f'g + fg'$, where $f(x) = x^2$ and $g(x) = \sin(3x)$:

1. Differentiate the first factor: $f'(x) = 2x$.
2. Differentiate the second factor using the chain rule: $g'(x) = 3\cos(3x)$.
3. Combine both terms:

$$\frac{dy}{dx} = 2x\sin(3x) + 3x^2\cos(3x)$$

Factoring out $x$ gives $x\big(2\sin(3x) + 3x\cos(3x)\big)$, which makes setting the derivative equal to zero much easier when locating horizontal tangents.

## Checking a chain-rule derivative numerically

If you want to double-check a derivative like $\frac{d}{dx}\sin(x^2 + 5) = 2x\cos(x^2 + 5)$ at $x = 1$, compare the exact formula $2(1)\cos(6) \approx 1.92034$ against a tiny finite difference $\frac{\sin((1.0001)^2 + 5) - \sin(1^2 + 5)}{0.0001}$. Matching to four or five decimal places confirms you kept every inner factor intact. Notice also that setting an outer derivative to zero without checking where the inner derivative is zero can miss critical points, so keep both factors in factored form until you finish analyzing the slope.

## Common mistakes

* **Differentiating the inside too early**: Replacing $g(x)$ with $g'(x)$ inside $f'$ produces $f'(g'(x))$, which is wrong. Keep $g(x)$ intact inside $f'$ and multiply by $g'(x)$ afterward.
* **Forgetting the inner derivative**: Writing $\frac{d}{dx}\sin(5x) = \cos(5x)$ drops the factor of $5$. Always check whether the inside expression has a derivative other than $1$.
* **Stopping after two layers**: Expressions like $\sin^2(4x) = (\sin(4x))^2$ have three layers (square, sine, $4x$) and need two chain-rule multiplications.
* **Multiplying into the argument**: In $2x\cos(x^2)$, do not combine $2x$ and $x^2$ into $\cos(2x^3)$.

## Practice problems

Find $\frac{dy}{dx}$ for each function below:

1. $y = (5x - 2)^3$
2. $y = \cos(4x)$
3. $y = e^{x^2}$
4. $y = \sqrt{7x + 2}$

**Answers:**
1. $15(5x - 2)^2$
2. $-4\sin(4x)$
3. $2x e^{x^2}$
4. $\frac{7}{2\sqrt{7x + 2}}$

## Try it in SciCalcX

You can test numeric slopes and verify simple term-by-term derivatives on the [SciCalcX Calculus page](/calculus/). The step-by-step derivative tool handles sums of elementary terms like $3x^2 + 2\sin(x)$, while Definite Integration and the [Graphing Calculator](/graphing/) let you inspect composite curves such as $\sin(x^2)$ numerically.

## Frequently asked questions

**How do I tell whether to use the product rule or the chain rule?**
Use the product rule when two separate functions of $x$ multiply each other, like $x \cdot \sin(x)$. Use the chain rule when one function is plugged inside another, like $\sin(x^2)$.

**Can the chain rule be combined with the product rule?**
Yes. For a product where one factor is composite, such as $x \cdot e^{3x}$, start with the product rule and apply the chain rule when differentiating $e^{3x}$.

**Why does $\frac{d}{dx}(e^{kx})$ equal $k e^{kx}$?**
Because $e^u$ is its own derivative, the outer derivative leaves $e^{kx}$ unchanged and the inner derivative of $kx$ contributes the constant factor $k$.

## References and further reading

* **OpenStax Calculus Volume 1** — [The Chain Rule (Section 3.6)](https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule): Textbook treatment with exercises.
* **NIST Digital Library of Mathematical Functions** — [Calculus of One Variable (Section 1.4)](https://dlmf.nist.gov/1.4): Formal statement of the chain rule.
* **Wolfram MathWorld** — [Chain Rule](https://mathworld.wolfram.com/ChainRule.html): Definition and related forms.

**Related links:** [Derivative Rules Guide](/blog/derivative-rules/) · [How to Differentiate Polynomials](/blog/how-to-differentiate-polynomials/) · [Integration by Parts](/blog/integration-by-parts/)
