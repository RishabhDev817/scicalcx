---
title: "How to Calculate Standard Deviation: Population vs Sample Step-by-Step"
description: "Learn how to calculate standard deviation by hand, understand n vs n-1 for population and sample datasets, and follow a complete worked example."
pubDate: 2026-12-16
author: "SciCalcX"
category: "Statistics & Probability"
readTime: "5 min read"
calculatorUrl: "/statistics/?data=4,8,6,5,3,7"
calculatorLabel: "Try This Dataset in Statistics Tool"
related: ["standard-deviation", "how-to-differentiate-polynomials", "matrix-multiplication"]
tags: ["Statistics", "Standard Deviation", "Variance", "Data Analysis", "How To"]
---

To calculate standard deviation, find the mean of your numbers, subtract the mean from each value, square those differences, average them to get the variance, and take the square root. You divide by $n$ when you have the entire population, and by $n - 1$ when your data is a sample from a larger group.

Standard deviation measures how spread out a dataset is around its average, in the same units as the original data.

---

## Population ($n$) vs Sample ($n - 1$)

Before you divide, decide which formula fits your data:

* **Population Standard Deviation ($\sigma$):** Use this when your dataset contains **every** member of the group you are studying (for example, all 6 quiz scores in a tiny seminar). Divide the sum of squared deviations by $n$:
  $$\sigma = \sqrt{\frac{\sum_{i=1}^{n}(x_i - \bar{x})^2}{n}}$$
* **Sample Standard Deviation ($s$):** Use this when your dataset is a **subset** drawn from a larger population (for example, 6 measurements taken from a production batch). Divide by $n - 1$ (Bessel's correction) because a small sample tends to slightly underestimate the true spread of the full population:
  $$s = \sqrt{\frac{\sum_{i=1}^{n}(x_i - \bar{x})^2}{n - 1}}$$

---

## Worked Example: Dataset $4, 8, 6, 5, 3, 7$

Let's compute both the population and sample standard deviation for the $n = 6$ numbers: $4, 8, 6, 5, 3, 7$.

### Step 1: Find the Mean ($\bar{x}$)

Add all values and divide by $n = 6$:

$$\bar{x} = \frac{4 + 8 + 6 + 5 + 3 + 7}{6} = \frac{33}{6} = 5.5$$

### Step 2: Subtract the Mean from Each Value

Compute $x_i - 5.5$ for every data point:

* $4 - 5.5 = -1.5$
* $8 - 5.5 = +2.5$
* $6 - 5.5 = +0.5$
* $5 - 5.5 = -0.5$
* $3 - 5.5 = -2.5$
* $7 - 5.5 = +1.5$

Notice that the deviations sum to $0$ ($-1.5 + 2.5 + 0.5 - 0.5 - 2.5 + 1.5 = 0$), which is a quick way to verify your arithmetic so far.

### Step 3: Square Each Deviation and Sum Them

Squaring removes negative signs so deviations below and above the mean do not cancel out:

* $(-1.5)^2 = 2.25$
* $(2.5)^2 = 6.25$
* $(0.5)^2 = 0.25$
* $(-0.5)^2 = 0.25$
* $(-2.5)^2 = 6.25$
* $(1.5)^2 = 2.25$

Add the six squared values:

$$\sum (x_i - \bar{x})^2 = 2.25 + 6.25 + 0.25 + 0.25 + 6.25 + 2.25 = 17.5$$

### Step 4: Divide to Get Variance, Then Take the Square Root

**If the 6 numbers are a Population ($n = 6$):**

$$\sigma^2 = \frac{17.5}{6} \approx 2.9167 \qquad \sigma = \sqrt{\frac{17.5}{6}} \approx 1.7078$$

**If the 6 numbers are a Sample ($n - 1 = 5$):**

$$s^2 = \frac{17.5}{5} = 3.5 \qquad s = \sqrt{3.5} \approx 1.8708$$

Notice that the sample standard deviation ($1.8708$) is slightly larger than the population standard deviation ($1.7078$) because dividing by $5$ instead of $6$ accounts for sampling uncertainty.

---

## Common Mistakes to Avoid

* **Stopping at variance.** Variance ($3.5$) is in squared units (such as $\text{cm}^2$ or $\text{points}^2$). Always take the square root at the end to return to the original units.
* **Forgetting to square negative deviations properly.** $(-2.5)^2$ is $+6.25$, never $-6.25$. Squared deviations are always zero or positive.
* **Using $n$ when the problem asks for sample standard deviation.** Most lab reports, statistics homework, and scientific experiments treat data as a sample and expect $n - 1$.

### Interpreting Your Result

In practical terms, a smaller standard deviation means your measurements cluster tightly around the mean, while a larger standard deviation indicates wider spread or outliers. For our dataset $4, 8, 6, 5, 3, 7$, the sample standard deviation $s \approx 1.8708$ tells you that a typical data point sits roughly $1.87$ units away from the mean of $5.5$. Checking whether your final number is smaller than the total range ($8 - 3 = 5$) is also a fast sanity check: standard deviation is always smaller than the full range when there are at least two distinct values.

---

## Try It Yourself

Open this exact dataset ($4, 8, 6, 5, 3, 7$) in the Statistics Calculator to see the mean, variance, population $\sigma$, and sample $s$ computed live:

<a href="/statistics/?data=4,8,6,5,3,7" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-blue text-white font-mono text-xs font-bold hover:opacity-90 transition-opacity no-underline">Load 4, 8, 6, 5, 3, 7 in Statistics Calculator →</a>
