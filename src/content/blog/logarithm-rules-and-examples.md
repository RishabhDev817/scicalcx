---
title: "Logarithm Rules with Worked Examples"
description: "Learn the product, quotient, power, and change-of-base logarithm rules with clear proofs, worked examples, and practice problems."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Algebra"
readTime: "7 min read"
calculatorUrl: "/"
calculatorLabel: "SciCalcX Scientific Calculator"
related: ["completing-the-square", "degrees-and-radians", "chain-rule-explained"]
tags: ["Algebra", "Logarithms", "Exponents", "Change of Base"]
---

A logarithm answers the question: what exponent turns a base $b$ into a target number $x$? By definition, $\log_b(x) = y$ means $b^y = x$ for $b > 0$, $b \neq 1$, and $x > 0$. Because logarithms are exponents, every logarithm rule mirrors an exponent rule.

## What you need to know first

* **Exponent laws**: $b^m \cdot b^n = b^{m+n}$, $\frac{b^m}{b^n} = b^{m-n}$, and $(b^m)^k = b^{mk}$.
* **Domain restriction**: You can only take the real logarithm of a strictly positive number ($x > 0$).
* **Common vs natural log**: $\log(x)$ usually means base $10$ ($\log_{10}$), while $\ln(x)$ means base $e \approx 2.71828$.

## The core logarithm rules

For positive numbers $M, N > 0$, base $b > 0$ ($b \neq 1$), and any real exponent $k$:

* **Product rule**: $\log_b(M \cdot N) = \log_b(M) + \log_b(N)$
* **Quotient rule**: $\log_b\!\left(\frac{M}{N}\right) = \log_b(M) - \log_b(N)$
* **Power rule**: $\log_b(M^k) = k \cdot \log_b(M)$
* **Identity & zero rules**: $\log_b(b) = 1$ and $\log_b(1) = 0$
* **Change-of-base formula**:

$$\log_b(x) = \frac{\log(x)}{\log(b)} = \frac{\ln(x)}{\ln(b)}$$

## Worked examples

### Example 1: Expanding with product and power rules

Simplify $\log_2(8 \cdot 16)$.

1. Split the product: $\log_2(8) + \log_2(16)$.
2. Rewrite as powers of $2$: $8 = 2^3$ and $16 = 2^4$.
3. Evaluate: $3 + 4 = 7$.

As a direct check, $8 \cdot 16 = 128 = 2^7$, so $\log_2(128) = 7$.

### Example 2: Condensing with quotient and power rules

Write $2\log(5) + \log(4) - \log(1)$ as a single logarithm and evaluate.

1. Apply the power rule backwards: $2\log(5) = \log(5^2) = \log(25)$.
2. Note $\log(1) = 0$.
3. Combine with the product rule: $\log(25 \cdot 4) = \log(100) = 2$.

### Example 3: Evaluating any base with change of base

Compute $\log_3(81)$ and $\log_5(200)$ using a standard calculator’s $\ln$ or $\log$ key.

* For $\log_3(81)$: $\frac{\ln(81)}{\ln(3)} = 4$, because $3^4 = 81$.
* For $\log_5(200)$:

$$\log_5(200) = \frac{\ln(200)}{\ln(5)} \approx \frac{5.298317}{1.609438} \approx 3.292029674$$

### Example 4: Solving an exponential equation

Solve $2^x = 20$ for $x$.

1. Take the natural logarithm of both sides: $\ln(2^x) = \ln(20)$.
2. Bring down $x$ with the power rule: $x \ln(2) = \ln(20)$.
3. Divide by $\ln(2)$:

$$x = \frac{\ln(20)}{\ln(2)} \approx 4.321928095$$

Check: $2^{4.321928095} \approx 20$.

### Example 5: Solving a logarithmic equation with domain checking

Solve $\log_{10}(x) + \log_{10}(x - 3) = 1$.

1. Combine the sum on the left using the product rule:

$$\log_{10}\big(x(x - 3)\big) = 1$$

2. Rewrite in exponential form ($10^1 = 10$):

$$x^2 - 3x = 10 \implies x^2 - 3x - 10 = 0$$

3. Factor: $(x - 5)(x + 2) = 0$, giving candidates $x = 5$ and $x = -2$.
4. Check the original domain: $x > 0$ and $x - 3 > 0$, so $x > 3$. Discard $x = -2$ as extraneous and keep $x = 5$.

Verify: $\log_{10}(5) + \log_{10}(2) = \log_{10}(10) = 1$.

## Why logarithm rules mirror exponent laws

Write $M = b^u$ and $N = b^v$, so $u = \log_b(M)$ and $v = \log_b(N)$. Multiplying $M$ and $N$ gives $MN = b^u \cdot b^v = b^{u + v}$. Taking $\log_b$ of both sides recovers $\log_b(MN) = u + v = \log_b(M) + \log_b(N)$.

Similarly, dividing gives $M/N = b^{u - v}$, which yields the quotient rule $\log_b(M/N) = u - v$. Raising $M$ to a power gives $M^k = (b^u)^k = b^{ku}$, which yields the power rule $\log_b(M^k) = k u$. Seeing logarithms as exponents makes every rule easy to reconstruct if you forget it during an exam.

## Compound growth and half-life intuition

Because logarithms invert exponentials, they isolate time $t$ whenever a quantity grows or decays by a fixed percentage per step. In $A = A_0 (1 + r)^t$, dividing by $A_0$ and taking $\ln$ gives $t = \frac{\ln(A / A_0)}{\ln(1 + r)}$, turning multiplicative growth into a single ratio of logarithms.

### Example 6: Doubling time with natural logs

Suppose a quantity doubles every period according to $2 = (1.08)^t$, where $r = 0.08$ is an 8% growth rate per step. Solve for $t$:

1. Take the natural logarithm of both sides: $\ln(2) = \ln(1.08^t)$.
2. Bring $t$ down with the power rule: $\ln(2) = t \ln(1.08)$.
3. Divide:

$$t = \frac{\ln(2)}{\ln(1.08)} \approx \frac{0.693147}{0.076961} \approx 9.006468\text{ periods}$$

Even without a $\log_{1.08}$ button on a calculator, the change-of-base idea solves any exponential equation cleanly.

## Reading logarithmic scales

When values span many orders of magnitude—such as sound intensity in decibels, earthquake magnitudes, or pH acidity—plotting on a linear axis squashes small values against zero. A base-10 logarithmic scale spaces powers of $10$ ($1, 10, 100, 1000$) evenly: each step of $+1$ on a $\log_{10}$ axis represents multiplying the underlying quantity by $10$.

This also explains why negative numbers and $0$ never appear on a logarithmic axis: moving left by $1$ unit divides by $10$, approaching $0$ without ever reaching or crossing it. When comparing two values on a base-10 log scale—such as $3$ and $5$—the larger value is not $2$ units larger in raw terms; it is $10^{5-3} = 10^2 = 100$ times larger.

Keeping that multiplicative meaning in mind prevents misreading scientific plots, sound-level charts, and earthquake scales. Checking whether a small change in log units corresponds to doubling or a tenfold jump is a quick sanity check before writing conclusions.

In chemistry, for instance, a solution with pH $4$ is ten times more acidic than pH $5$ and one hundred times more acidic than pH $6$, because pH is defined as $-\log_{10}[\text{H}^+]$. Recognizing that logarithmic steps represent multiplication rather than addition makes scientific tables far easier to interpret, especially when plotting experimental data over wide ranges or comparing orders of magnitude across physics, acoustics, and chemistry problems.

## Common mistakes

* **Splitting a sum inside a log**: $\log_b(M + N)$ is **not** equal to $\log_b(M) + \log_b(N)$. The product rule only splits multiplication inside the logarithm.
* **Dividing two logs instead of subtracting**: $\log_b(M/N)$ equals $\log_b(M) - \log_b(N)$, not $\frac{\log_b(M)}{\log_b(N)}$.
* **Pulling an exponent out of the whole log**: $(\log(x))^2$ is not $2\log(x)$. The power rule applies only when the exponent sits inside the argument, as in $\log(x^2)$.
* **Forgetting domain checks in equations**: When solving $\log(x) + \log(x - 3) = 1$, reject any candidate root that makes an original log argument $\le 0$.

## Practice problems

1. Evaluate $\log_2(32) + \log_2(4)$.
2. Simplify $\log_{10}(500) - \log_{10}(5)$.
3. Compute $\log_4(64)$.
4. Solve $5^x = 125$ for $x$.

**Answers:**
1. $7$
2. $2$
3. $3$
4. $3$

## Try it in SciCalcX

Open the [SciCalcX Scientific Calculator](/) to compute `log(100)` (base 10), `ln(e)` (base $e$), or any custom base using `ln(200)/ln(5)`. You can also explore logarithmic derivatives on the [Calculus Calculator](/calculus/).

## Frequently asked questions

**Why is $\log_b(1)$ always equal to $0$?**
Because any non-zero base raised to the power $0$ equals $1$ ($b^0 = 1$).

**Does change of base give the same answer with $\log$ and $\ln$?**
Yes. Both $\frac{\log(x)}{\log(b)}$ and $\frac{\ln(x)}{\ln(b)}$ produce the exact same value for $\log_b(x)$.

**Why is $\log(0)$ undefined?**
There is no real exponent $y$ such that $10^y = 0$, since positive bases raised to any real power remain strictly positive.

## References and further reading

* **OpenStax College Algebra 2e** — [Logarithmic Properties (Section 6.5)](https://openstax.org/books/college-algebra-2e/pages/6-5-logarithmic-properties): Product, quotient, power and change-of-base rules.
* **NIST Digital Library of Mathematical Functions** — [Identities (Section 4.8)](https://dlmf.nist.gov/4.8): Reference identities for logarithms and exponentials.
* **Wolfram MathWorld** — [Logarithm](https://mathworld.wolfram.com/Logarithm.html): Definition and properties.

**Related links:** [Scientific Calculator](/) · [Completing the Square](/blog/completing-the-square/) · [Chain Rule Explained](/blog/chain-rule-explained/)
