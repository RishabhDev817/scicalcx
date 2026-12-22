---
title: "What Is a Z-Score? Calculation and Meaning"
description: "Learn how to calculate a z-score, what positive and negative values mean, and how to compare scores across different distributions."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Statistics"
readTime: "7 min read"
calculatorUrl: "/statistics"
calculatorLabel: "SciCalcX Statistics Suite"
related: ["standard-deviation", "mean-median-and-mode", "python-biomechanics"]
tags: ["Statistics", "Z-Score", "Standard Deviation", "Normal Distribution"]
---

A z-score measures how many standard deviations a single data value lies above or below the mean. Subtract the mean from the value and divide by the standard deviation to put measurements from completely different scales onto one common ruler.

## What you need to know first

* **Mean ($\mu$)**: The arithmetic center of the distribution.
* **Standard deviation ($\sigma$)**: A measure of how spread out the values are around the mean (must be greater than $0$).
* **Signed distance**: A positive z-score sits above the mean, zero sits exactly at the mean, and a negative z-score sits below the mean.

## The z-score formula

For a population with mean $\mu$ and standard deviation $\sigma$:

$$z = \frac{x - \mu}{\sigma}$$

When working with a sample mean $\bar{x}$ and sample standard deviation $s$, replace $\mu$ and $\sigma$ with $\bar{x}$ and $s$.

Follow these three steps:

1. Find the difference $x - \mu$ (keep the sign—do not take an absolute value).
2. Divide that difference by $\sigma$.
3. Interpret the sign and magnitude: values with $|z| > 2$ are noticeably far from the center, and values with $|z| > 3$ are often flagged as potential outliers.

## Worked examples

### Example 1: Score above the mean

A class exam has mean $\mu = 70$ and standard deviation $\sigma = 8$. What is the z-score for a student who scored $86$?

1. Subtract the mean: $86 - 70 = 16$.
2. Divide by $\sigma$: $z = \frac{16}{8} = 2$.

A score of $86$ is exactly $2$ standard deviations above the class average.

### Example 2: Score below the mean

Using the same exam ($\mu = 70$, $\sigma = 8$), find the z-score for a score of $58$.

1. Subtract the mean: $58 - 70 = -12$.
2. Divide by $\sigma$: $z = \frac{-12}{8} = -1.5$.

The negative sign shows the score is $1.5$ standard deviations below the mean.

<figure class="my-6 text-brand-text"><svg viewBox="0 0 400 212" class="w-full max-w-md mx-auto" role="img" aria-label="Bell curve with mean 70 and standard deviation 8, marking a score of 58 at z equals minus 1.5 and a score of 86 at z equals 2"><polyline fill="none" stroke="var(--color-brand-blue)" stroke-width="2.5" points="11.0,169.7 16.4,169.6 21.8,169.4 27.2,169.2 32.6,168.9 38.0,168.6 43.4,168.1 48.8,167.4 54.2,166.6 59.6,165.6 65.0,164.3 70.4,162.7 75.8,160.8 81.2,158.4 86.6,155.7 92.0,152.4 97.4,148.6 102.8,144.3 108.2,139.4 113.6,133.9 119.0,127.8 124.4,121.2 129.8,114.2 135.2,106.7 140.6,99.0 146.0,91.2 151.4,83.3 156.8,75.6 162.2,68.2 167.6,61.4 173.0,55.3 178.4,50.0 183.8,45.7 189.2,42.6 194.6,40.6 200.0,40.0 205.4,40.6 210.8,42.6 216.2,45.7 221.6,50.0 227.0,55.3 232.4,61.4 237.8,68.2 243.2,75.6 248.6,83.3 254.0,91.2 259.4,99.0 264.8,106.7 270.2,114.2 275.6,121.2 281.0,127.8 286.4,133.9 291.8,139.4 297.2,144.3 302.6,148.6 308.0,152.4 313.4,155.7 318.8,158.4 324.2,160.8 329.6,162.7 335.0,164.3 340.4,165.6 345.8,166.6 351.2,167.4 356.6,168.1 362.0,168.6 367.4,168.9 372.8,169.2 378.2,169.4 383.6,169.6 389.0,169.7"/><line x1="10.0" y1="170.0" x2="390.0" y2="170.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="200.0" y1="170.0" x2="200.0" y2="40.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5" stroke-dasharray="4 4"/><line x1="119.0" y1="170.0" x2="119.0" y2="113.8" stroke="var(--color-brand-orange)" stroke-width="2"/><text x="115" y="93.7952" text-anchor="end" fill="var(--color-brand-orange)" font-size="13">58</text><text x="115" y="108.795" text-anchor="end" fill="var(--color-brand-orange)" font-size="12">z = −1.5</text><line x1="308.0" y1="170.0" x2="308.0" y2="138.4" stroke="var(--color-brand-blue)" stroke-width="2"/><text x="308" y="118.406" text-anchor="middle" fill="var(--color-brand-blue)" font-size="13">86</text><text x="308" y="133.406" text-anchor="middle" fill="var(--color-brand-blue)" font-size="12">z = 2</text><text x="38" y="187" text-anchor="middle" fill="currentColor" font-size="12">46</text><text x="92" y="187" text-anchor="middle" fill="currentColor" font-size="12">54</text><text x="146" y="187" text-anchor="middle" fill="currentColor" font-size="12">62</text><text x="200" y="187" text-anchor="middle" fill="currentColor" font-size="12">70</text><text x="254" y="187" text-anchor="middle" fill="currentColor" font-size="12">78</text><text x="308" y="187" text-anchor="middle" fill="currentColor" font-size="12">86</text><text x="362" y="187" text-anchor="middle" fill="currentColor" font-size="12">94</text><text x="200" y="206" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="12">exam score</text></svg><figcaption class="mt-2 text-center text-xs text-brand-text-muted">Both exam scores on the same scale (mean 70, standard deviation 8), drawn as a normal curve.</figcaption></figure>

### Example 3: Comparing two different tests

Suppose Maya scored $82$ on a Biology test ($\mu = 74$, $\sigma = 4$) and $68$ on a Chemistry test ($\mu = 56$, $\sigma = 10$). On which test did she perform better relative to her peers?

* **Biology**: $z_B = \frac{82 - 74}{4} = \frac{8}{4} = 2.0$.
* **Chemistry**: $z_C = \frac{68 - 56}{10} = \frac{12}{10} = 1.2$.

Even though $68$ and $82$ come from different score distributions, converting both to z-scores shows her Biology score ($z = 2.0$) stands further above the class average than her Chemistry score ($z = 1.2$).

### Example 4: Solving backwards for the raw value $x$

If a measurement has $z = -0.75$ in a distribution with $\mu = 120$ and $\sigma = 16$, recover the original value $x$:

$$x = \mu + z\sigma = 120 + (-0.75)(16) = 120 - 12 = 108$$

### Example 5: How shifting or scaling data affects z-scores

Suppose a teacher adds $5$ bonus points to every score in a class where $\mu = 70$ and $\sigma = 8$. The new mean becomes $\mu_{\text{new}} = 75$, while the spread $\sigma = 8$ stays the same. A student who originally scored $86$ now has $91$:

$$z_{\text{new}} = \frac{91 - 75}{8} = \frac{16}{8} = 2$$

The z-score does not change at all! Adding a constant shifts both $x$ and $\mu$ equally, and multiplying every value by a positive constant $k$ scales both $(x - \mu)$ and $\sigma$ by $k$, cancelling out. Standardizing to z-scores is invariant under positive linear transformations.

## The empirical rule on bell-shaped curves

When data follows an approximately normal (bell-shaped) distribution, z-scores connect directly to percentages:

* About **68%** of observations lie between $z = -1$ and $z = +1$.
* About **95%** of observations lie between $z = -2$ and $z = +2$.
* About **99.7%** of observations lie between $z = -3$ and $z = +3$.

This is why quality-control checks and grading curves often flag observations outside $[-2, 2]$ as unusual and outside $[-3, 3]$ as rare extremes.

## Sample vs population z-scores in practice

In introductory problems where the textbook gives you the population mean $\mu$ and population standard deviation $\sigma$, plug them directly into $\frac{x - \mu}{\sigma}$. When you compute summary statistics yourself from a small sample (such as $n = 12$ lab trials), use the sample mean $\bar{x}$ and sample standard deviation $s$.

Keep in mind that a small sample has more uncertainty in $\bar{x}$ and $s$ than a full population. Even so, the z-score remains the fastest way to spot which individual measurement sits furthest from your sample average before running formal hypothesis tests. Reporting both the raw value and its z-score gives readers immediate context on both the original units and the relative standing.

## How to interpret z-scores

* **$z = 0$**: The value equals the mean.
* **$-1 \le z \le 1$**: In a bell-shaped (normal) distribution, roughly 68% of values fall within one standard deviation of the mean.
* **$-2 \le z \le 2$**: Roughly 95% of values in a normal distribution fall within two standard deviations.
* **$|z| > 3$**: Very rare in a normal distribution (less than 0.3% of observations).

Z-scores themselves are dimensionless—even if $x$ is measured in kilograms or seconds, the units cancel when dividing $(x - \mu)$ by $\sigma$.

## Common mistakes

* **Reversing the subtraction order**: Writing $\frac{\mu - x}{\sigma}$ flips the sign, making high scores look negative and low scores look positive. Always put the data point $x$ first.
* **Dropping parentheses in a calculator**: Typing `86 - 70 / 8` divides $70$ by $8$ first, giving $77.25$ instead of $2$. Wrap the numerator as `(86 - 70) / 8`.
* **Assuming a z-score automatically implies a normal curve**: You can compute $z = \frac{x - \mu}{\sigma}$ for any dataset, but the 68% / 95% normal probability percentages apply only when the underlying data is approximately bell-shaped.
* **Dividing by variance instead of standard deviation**: Always take the square root of variance ($\sigma = \sqrt{\sigma^2}$) before computing $z$.

## Practice problems

1. Find $z$ when $x = 95$, $\mu = 80$, and $\sigma = 5$.
2. Find $z$ when $x = 41$, $\mu = 50$, and $\sigma = 6$.
3. Find the raw score $x$ when $z = 2.5$, $\mu = 60$, and $\sigma = 4$.
4. Compare Test A ($x = 45, \mu = 35, \sigma = 5$) and Test B ($x = 78, \mu = 70, \sigma = 8$). Which has the higher z-score?

**Answers:**
1. $3$
2. $-1.5$
3. $70$
4. Test A ($z = 2$ vs $z = 1$)

## Try it in SciCalcX

Paste your raw dataset into the [SciCalcX Statistics Calculator](/statistics/) to get the exact mean and sample/population standard deviation, then compute $(x - \mu)/\sigma$ on the [Scientific Calculator](/).

## Frequently asked questions

**Can a z-score be negative?**
Yes. Any value smaller than the mean has a negative z-score.

**What if the standard deviation is zero?**
If every value in the dataset is identical, $\sigma = 0$ and the z-score is undefined because division by zero is not possible.

**Do z-scores have units?**
No. Because both the numerator and denominator share the same unit, the units cancel out completely.

## References and further reading

* **OpenStax Introductory Statistics** — [The Standard Normal Distribution (Section 6.1)](https://openstax.org/books/introductory-statistics/pages/6-1-the-standard-normal-distribution): Z-scores with worked examples.
* **NIST/SEMATECH e-Handbook of Statistical Methods** — [Detection of Outliers](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm): Z-scores and modified z-scores for finding outliers.
* **Wolfram MathWorld** — [z-Score](https://mathworld.wolfram.com/z-Score.html): Definition.

**Related links:** [Mean, Median, and Mode](/blog/mean-median-and-mode/) · [How to Calculate Standard Deviation](/blog/standard-deviation/)
