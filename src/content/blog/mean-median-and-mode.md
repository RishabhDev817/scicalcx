---
title: "Mean, Median, and Mode: How to Calculate Each"
description: "Learn how to compute mean, median, and mode step by step, and see when outliers or skewed data make each average mislead."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Statistics"
readTime: "7 min read"
calculatorUrl: "/statistics"
calculatorLabel: "SciCalcX Statistics Suite"
related: ["standard-deviation", "what-is-a-z-score", "python-biomechanics"]
tags: ["Statistics", "Mean", "Median", "Mode", "Descriptive Statistics"]
---

Mean, median, and mode are three ways to summarize the center of a dataset: the mean is the arithmetic average, the median is the middle sorted value, and the mode is the most frequent value. Depending on outliers and skewness, one measure can describe the data well while another gives a distorted impression.

## What you need to know first

* **Sample size ($n$)**: Count how many numbers are in your dataset before dividing or finding the middle index.
* **Sorting**: Both the median and quick frequency checks require ordering numbers from smallest to largest.
* **Outliers**: An outlier is a value far higher or lower than the rest of the dataset.

## Formulas and step-by-step methods

### 1. Arithmetic Mean ($\bar{x}$)

Add every value in the dataset and divide by the count $n$:

$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$

### 2. Median

Sort the $n$ values in ascending order $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$:

* If $n$ is **odd**, the median is the single middle item at position $\frac{n + 1}{2}$.
* If $n$ is **even**, the median is the average of the two middle items at positions $\frac{n}{2}$ and $\frac{n}{2} + 1$.

### 3. Mode

Count how many times each distinct value appears. The value with the highest count is the mode. A dataset can have one mode (unimodal), more than one mode (multimodal), or no mode if every value appears equally often.

## Worked examples

### Example 1: Odd-sized dataset with a clear mode

Find the mean, median, and mode of: $6, 4, 8, 4, 3$.

1. **Sort**: $3, 4, 4, 6, 8$ ($n = 5$).
2. **Mean**: $\frac{3 + 4 + 4 + 6 + 8}{5} = \frac{25}{5} = 5$.
3. **Median**: Position $\frac{5 + 1}{2} = 3$, which is $4$.
4. **Mode**: $4$ appears twice while $3$, $6$, and $8$ appear once, so the mode is $4$.

<figure class="my-6 text-brand-text"><svg viewBox="0 0 400 170" class="w-full max-w-md mx-auto" role="img" aria-label="Dot plot of 3, 4, 4, 6 and 8 with the median and mode at 4 and the mean at 5"><line x1="15.0" y1="110.0" x2="385.0" y2="110.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><text x="20" y="130" text-anchor="middle" fill="currentColor" font-size="13">2</text><text x="71.4" y="130" text-anchor="middle" fill="currentColor" font-size="13">3</text><text x="122.8" y="130" text-anchor="middle" fill="currentColor" font-size="13">4</text><text x="174.2" y="130" text-anchor="middle" fill="currentColor" font-size="13">5</text><text x="225.6" y="130" text-anchor="middle" fill="currentColor" font-size="13">6</text><text x="277" y="130" text-anchor="middle" fill="currentColor" font-size="13">7</text><text x="328.4" y="130" text-anchor="middle" fill="currentColor" font-size="13">8</text><text x="379.8" y="130" text-anchor="middle" fill="currentColor" font-size="13">9</text><circle cx="71.4" cy="97.0" r="8" fill="var(--color-brand-blue)"/><circle cx="122.8" cy="97.0" r="8" fill="var(--color-brand-blue)"/><circle cx="122.8" cy="77.0" r="8" fill="var(--color-brand-blue)"/><circle cx="225.6" cy="97.0" r="8" fill="var(--color-brand-blue)"/><circle cx="328.4" cy="97.0" r="8" fill="var(--color-brand-blue)"/><line x1="122.8" y1="60.0" x2="122.8" y2="36.0" stroke="var(--color-brand-blue)" stroke-width="2"/><text x="122.8" y="28" text-anchor="middle" fill="var(--color-brand-blue)" font-size="12">median = mode = 4</text><line x1="174.2" y1="110.0" x2="174.2" y2="62.0" stroke="var(--color-brand-orange)" stroke-width="2" stroke-dasharray="4 4"/><text x="180.2" y="58" text-anchor="start" fill="var(--color-brand-orange)" font-size="12">mean = 5</text><text x="200" y="155" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="12">value</text></svg><figcaption class="mt-2 text-center text-xs text-brand-text-muted">The high value 8 pulls the mean to the right of the median and mode.</figcaption></figure>

### Example 2: Even-sized dataset with no unique mode

Find the mean, median, and mode of: $10, 14, 18, 22, 26, 30$.

1. **Sort**: Already sorted ($n = 6$).
2. **Mean**: $\frac{10 + 14 + 18 + 22 + 26 + 30}{6} = \frac{120}{6} = 20$.
3. **Median**: Average positions $3$ and $4$: $\frac{18 + 22}{2} = 20$.
4. **Mode**: Every value appears once, so there is no mode.

Notice that for a symmetric dataset like this, the mean and median are identical.

### Example 3: How an outlier pulls the mean

Suppose five quiz scores are $72, 74, 75, 76, 78$, and a sixth student scores $15$.

1. **Sort**: $15, 72, 74, 75, 76, 78$ ($n = 6$).
2. **Mean**: $\frac{15 + 72 + 74 + 75 + 76 + 78}{6} = \frac{390}{6} = 65$.
3. **Median**: Average the 3rd and 4th sorted scores: $\frac{74 + 75}{2} = 74.5$.
4. **Mode**: None (all values are distinct).

Five out of six students scored $72$ or higher, yet the mean dropped to $65$ because of the single low score of $15$. The median ($74.5$) reflects the typical score much more accurately here.

### Example 4: Weighted mean from a frequency table

Sometimes values are grouped with counts (frequencies) rather than listed one by one. Suppose quiz scores are recorded as: score $7$ (2 students), score $8$ (5 students), and score $10$ (3 students).

* **Total count**: $n = 2 + 5 + 3 = 10$.
* **Weighted sum**: $7(2) + 8(5) + 10(3) = 14 + 40 + 30 = 84$.
* **Mean**: $\frac{84}{10} = 8.4$.
* **Median**: With $10$ ordered scores, the 5th and 6th scores both fall in the score-$8$ group, so the median is $8$.
* **Mode**: Score $8$ occurs $5$ times, making $8$ the mode.

Averaging the three distinct scores $(7 + 8 + 10)/3 \approx 8.33$ without weighting by frequency would give the wrong mean.

## Choosing the right summary for your data

When data is roughly symmetric with no extreme outliers—such as repeated measurements of a rod in a physics lab—the **mean** uses every observation and pairs naturally with standard deviation. When the distribution has a long tail or isolated extreme values, report the **median** alongside the interquartile range (IQR). When data consists of discrete categories or counts, report the **mode**.

## How adding or multiplying every value changes the center

If you add a constant $c$ to every number in a dataset (for example, adding $5$ bonus points to every test), the mean, median, and mode all shift up by exactly $c$. Likewise, if you multiply every value by a positive constant $k$ (such as converting metres to centimetres with $k = 100$), the mean, median, and mode all multiply by $k$.

Notice that spread behaves differently: adding a constant does not change the standard deviation or interquartile range, because every point shifts together. Only multiplying by $k$ scales the spread. Keeping center and spread rules straight helps you check unit conversions in lab reports without recomputing from scratch.

## When each measure misleads

* **When the mean misleads**: Skewed distributions (such as household incomes or house prices) or datasets with extreme outliers pull the mean toward the tail, making "average" look higher or lower than most actual items.
* **When the median misleads**: If a dataset has two distinct clusters—say half the items near $10$ and half near $90$—the median sits around $50$, a value that almost no data point actually takes.
* **When the mode misleads**: In small continuous datasets (such as heights measured to two decimals), a single repeated value like $171.42$ can become the "mode" by pure coincidence even though it sits far from the center.

## Common mistakes

* **Finding the median before sorting**: Taking the middle number of $6, 4, 8, 4, 3$ without sorting gives $8$ instead of $4$.
* **Averaging the wrong pair for even $n$**: For $n = 6$, average the 3rd and 4th values, not the 2nd and 3rd (remember 0-based vs 1-based indexing).
* **Dividing by the count of unique values instead of $n$**: In $4, 4, 6, 8$, divide by $n = 4$, not $3$.
* **Reporting $0$ when there is no mode**: "No mode" is not the same as a mode equal to $0$.

## Practice problems

Compute the mean, median, and mode for each dataset:

1. $5, 7, 7, 9, 12$
2. $2, 8, 10, 14$
3. $3, 3, 5, 8, 8, 9$
4. $10, 12, 11, 13, 104$

**Answers:**
1. Mean $8$, Median $7$, Mode $7$
2. Mean $8.5$, Median $9$, Mode none
3. Mean $6$, Median $6.5$, Modes $3$ and $8$
4. Mean $30$, Median $12$, Mode none

## Try it in SciCalcX

Paste any comma- or space-separated numbers into the [SciCalcX Statistics Calculator](/statistics/). It immediately reports the mean, median, mode, quartiles, range, and both sample and population standard deviations.

## Frequently asked questions

**Why are house prices usually reported with the median instead of the mean?**
A small number of ultra-expensive homes pull the mean upward, whereas the median shows the price where half of homes cost less and half cost more.

**Can a dataset have two modes?**
Yes. A dataset with two tied highest-frequency values is called bimodal (for example, $3$ and $8$ in Practice Problem 3).

**When is the mode the only usable average?**
For categorical data like shirt sizes or favorite colors, you cannot add or sort categories numerically, so the mode is the only meaningful measure of center.

## References and further reading

* **OpenStax Introductory Statistics** — [Measures of the Center of the Data (Section 2.5)](https://openstax.org/books/introductory-statistics/pages/2-5-measures-of-the-center-of-the-data): Textbook treatment with exercises.
* **NIST/SEMATECH e-Handbook of Statistical Methods** — [Measures of Location](https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm): How the mean and median behave for different data.
* **Wolfram MathWorld** — [Mode](https://mathworld.wolfram.com/Mode.html): Definition of the mode.

**Related links:** [What Is a Z-Score?](/blog/what-is-a-z-score/) · [How to Calculate Standard Deviation](/blog/standard-deviation/)
