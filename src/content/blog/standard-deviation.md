---
title: "Standard Deviation Formulas & Examples"
seoTitle: "How to Calculate Standard Deviation: Step by Step"
description: "Understand sample vs. population standard deviation and variance with clear formulas, step-by-step calculations, and worked examples."
pubDate: 2026-07-25
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Statistics & Probability"
readTime: "9 min read"
calculatorUrl: "/statistics"
calculatorLabel: "SciCalcX Descriptive Statistics Engine"
related: ["mean-median-and-mode", "what-is-a-z-score", "python-biomechanics"]
tags: ["Statistics", "Standard Deviation", "Variance", "Data Analysis", "Mathematics"]
---

Suppose two groups of students take a physics exam. Both classes finish with an identical average score of 70 out of 100. Looking only at the mean, their performance seems identical. But look at individual scores: in Class A, every student scored between 68 and 72. In Class B, scores ranged from 40 to 98. 

The arithmetic mean identifies where the center of the data sits, but it reveals nothing about how widely numbers scatter around that center. Standard deviation quantifies that spread. Because it is calculated in the **exact same units** as your original data (such as points, seconds, or meters), it gives an intuitive measure of how far a typical measurement wanders from the average.

---

## 1. What Does Standard Deviation Measure?

Standard deviation ($\sigma$ or $s$) expresses the average distance between individual observations in a dataset and their arithmetic mean. 

* **Low Standard Deviation:** Data points cluster tightly around the mean. Measurements exhibit high consistency or precision. In manufacturing, a low standard deviation indicates tight quality control.
* **High Standard Deviation:** Data points spread widely across a broad range. Measurements exhibit high variability or dispersion. In financial markets, a high standard deviation signals elevated volatility.
* **Zero Standard Deviation:** Every single number in the dataset is identical. There is no spread whatsoever.

### Standard Deviation vs. Variance

Variance is the average of the squared deviations from the mean:

$$\text{Variance} = \frac{\sum_{i=1}^n (x_i - \bar{x})^2}{n}$$

Where:
* $x_i$ = individual observation value
* $\bar{x}$ = arithmetic mean of the dataset
* $n$ = total number of observations
* $\sum$ = sum of squared differences across all observations

Because variance squares each deviation, its resulting unit is the **square of the original units** (such as points squared, dollars squared, or seconds squared). This makes direct physical interpretation counterintuitive. 

**Standard deviation is simply the positive square root of variance:**

$$\text{Standard Deviation} = \sqrt{\text{Variance}}$$

Taking the square root restores the original units of measurement, allowing direct comparison with the mean.

---

## 2. Population vs. Sample: Choosing the Correct Formula

Before calculating standard deviation, you must determine whether your dataset represents an entire **population** or a subset drawn as a **sample**.

| Characteristic | Population Standard Deviation ($\sigma$) | Sample Standard Deviation ($s$) |
| :--- | :--- | :--- |
| **Scope** | Includes every single member of a defined group (e.g., all 500 students in a private academy). | Includes a subset selected to estimate the broader group (e.g., 40 random lab measurements). |
| **Mean Symbol** | $\mu$ (Greek letter mu) | $\bar{x}$ (x-bar) |
| **Denominator** | $N$ (Total population size) | $n - 1$ (Degrees of freedom) |
| **Bessel's Correction** | Not applied | Applied ($n - 1$) to eliminate systematic underestimation |

### Population Standard Deviation Formula

$$\sigma = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \mu)^2}$$

Where:
* $\sigma$ = Population standard deviation
* $N$ = Total number of observations in the population
* $x_i$ = The $i$-th observation value
* $\mu$ = Population arithmetic mean ($\mu = \frac{1}{N} \sum x_i$)
* $\sum$ = Summation operator across all observations

### Sample Standard Deviation Formula

$$s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}$$

Where:
* $s$ = Sample standard deviation
* $n$ = Sample size
* $x_i$ = The $i$-th sample value
* $\bar{x}$ = Sample mean ($\bar{x} = \frac{1}{n} \sum x_i$)
* $n - 1$ = Degrees of freedom

> **Why Divide by $n - 1$ (Bessel's Correction)?**  
> When calculating from a sample, the sample observations cluster naturally closer to the sample mean $\bar{x}$ than they would to the true, unknown population mean $\mu$. Dividing by $n$ produces a biased estimator that systematically underestimates true population variance. Dividing by $n - 1$ mathematically corrects this bias, providing an accurate, unbiased estimate.

---

## 3. Step-by-Step Worked Calculation Example

Let us calculate the **sample standard deviation** ($s$) for a dataset of test scores obtained from a physics laboratory group:

$$\{12, 16, 18, 20, 24\}$$

Here, the sample size is $n = 5$.

### Step 1: Calculate the Sample Mean ($\bar{x}$)

Sum all values and divide by the count:

$$\bar{x} = \frac{12 + 16 + 18 + 20 + 24}{5} = \frac{90}{5} = 18$$

### Step 2: Compute Deviations from the Mean ($x_i - \bar{x}$)

Subtract the mean ($\bar{x} = 18$) from each observation:

* $12 - 18 = -6$
* $16 - 18 = -2$
* $18 - 18 = 0$
* $20 - 18 = +2$
* $24 - 18 = +6$

*(Notice: The sum of raw deviations always equals zero: $-6 - 2 + 0 + 2 + 6 = 0$. This is why deviations must be squared.)*

### Step 3: Square Each Deviation ($(x_i - \bar{x})^2$)

* $(-6)^2 = 36$
* $(-2)^2 = 4$
* $(0)^2 = 0$
* $(+2)^2 = 4$
* $(+6)^2 = 36$

### Step 4: Sum the Squared Deviations (Sum of Squares)

$$\sum_{i=1}^{5} (x_i - \bar{x})^2 = 36 + 4 + 0 + 4 + 36 = 80$$

### Step 5: Divide by Degrees of Freedom ($n - 1$) to Get Sample Variance ($s^2$)

Since $n = 5$, our degrees of freedom are $n - 1 = 4$:

$$s^2 = \frac{80}{5 - 1} = \frac{80}{4} = 20$$

The sample variance is $20$.

### Step 6: Take the Square Root to Obtain Standard Deviation ($s$)

$$s = \sqrt{20} \approx 4.4721$$

Rounding to two decimal places, the sample standard deviation is **$4.47$**.

---

## 4. Summary Calculation Table

Organizing your calculations into a structured table prevents sign errors and makes verification straightforward:

| Observation ($x_i$) | Mean ($\bar{x}$) | Deviation ($x_i - \bar{x}$) | Squared Deviation ($(x_i - \bar{x})^2$) |
| :---: | :---: | :---: | :---: |
| $12$ | $18$ | $-6$ | $36$ |
| $16$ | $18$ | $-2$ | $4$ |
| $18$ | $18$ | $0$ | $0$ |
| $20$ | $18$ | $+2$ | $4$ |
| $24$ | $18$ | $+6$ | $36$ |
| **Sum ($\sum$)** | — | **$0$** | **$80$** |

* Sample Variance: $s^2 = \frac{80}{4} = 20$
* Sample Standard Deviation: $s = \sqrt{20} \approx 4.47$
* Population Standard Deviation (if this were an entire population): $\sigma = \sqrt{\frac{80}{5}} = \sqrt{16} = 4.00$

### Second Example: One Dataset, Both Formulas

Take the six values $4, 8, 6, 5, 3, 7$. The mean is $\frac{33}{6} = 5.5$, and the squared deviations are:

$$2.25 + 6.25 + 0.25 + 0.25 + 6.25 + 2.25 = 17.5$$

* **As a population** ($N = 6$): $\sigma = \sqrt{\frac{17.5}{6}} \approx 1.7078$
* **As a sample** ($n - 1 = 5$): $s = \sqrt{\frac{17.5}{5}} = \sqrt{3.5} \approx 1.8708$

The sample result is larger because the same sum is divided by $5$ instead of $6$. As a quick sanity check, neither value can exceed the range of the data, which is $8 - 3 = 5$.

You can [load this dataset in the Statistics Calculator](/statistics/?data=4,8,6,5,3,7) and compare both results.

---

## 5. Interpreting Results: The Empirical Rule (68–95–99.7)

For datasets that follow a bell-shaped **normal distribution**, the standard deviation provides exact probabilistic boundaries known as the **Empirical Rule**:

* **$68.27\%$ of all observations** fall within $\pm 1$ standard deviation of the mean ($\mu \pm 1\sigma$).
* **$95.45\%$ of all observations** fall within $\pm 2$ standard deviations of the mean ($\mu \pm 2\sigma$).
* **$99.73\%$ of all observations** fall within $\pm 3$ standard deviations of the mean ($\mu \pm 3\sigma$).

<figure class="my-6 text-brand-text"><svg viewBox="0 0 400 290" class="w-full max-w-md mx-auto" role="img" aria-label="Bell curve showing 68.27 percent of values within one standard deviation of the mean, 95.45 percent within two and 99.73 percent within three"><path d="M 38.0 170 L 38.0 168.6 L 46.1 167.8 L 54.2 166.6 L 62.3 165.0 L 70.4 162.7 L 78.5 159.7 L 86.6 155.7 L 94.7 150.6 L 102.8 144.3 L 110.9 136.7 L 119.0 127.8 L 127.1 117.7 L 135.2 106.7 L 143.3 95.1 L 151.4 83.3 L 159.5 71.9 L 167.6 61.4 L 175.7 52.5 L 183.8 45.7 L 191.9 41.5 L 200.0 40.0 L 208.1 41.5 L 216.2 45.7 L 224.3 52.5 L 232.4 61.4 L 240.5 71.9 L 248.6 83.3 L 256.7 95.1 L 264.8 106.7 L 272.9 117.7 L 281.0 127.8 L 289.1 136.7 L 297.2 144.3 L 305.3 150.6 L 313.4 155.7 L 321.5 159.7 L 329.6 162.7 L 337.7 165.0 L 345.8 166.6 L 353.9 167.8 L 362.0 168.6 L 362.0 170 Z" fill="var(--color-brand-blue)" fill-opacity="0.12"/><path d="M 92.0 170 L 92.0 152.4 L 97.4 148.6 L 102.8 144.3 L 108.2 139.4 L 113.6 133.9 L 119.0 127.8 L 124.4 121.2 L 129.8 114.2 L 135.2 106.7 L 140.6 99.0 L 146.0 91.2 L 151.4 83.3 L 156.8 75.6 L 162.2 68.2 L 167.6 61.4 L 173.0 55.3 L 178.4 50.0 L 183.8 45.7 L 189.2 42.6 L 194.6 40.6 L 200.0 40.0 L 205.4 40.6 L 210.8 42.6 L 216.2 45.7 L 221.6 50.0 L 227.0 55.3 L 232.4 61.4 L 237.8 68.2 L 243.2 75.6 L 248.6 83.3 L 254.0 91.2 L 259.4 99.0 L 264.8 106.7 L 270.2 114.2 L 275.6 121.2 L 281.0 127.8 L 286.4 133.9 L 291.8 139.4 L 297.2 144.3 L 302.6 148.6 L 308.0 152.4 L 308.0 170 Z" fill="var(--color-brand-blue)" fill-opacity="0.18"/><path d="M 146.0 170 L 146.0 91.2 L 148.7 87.2 L 151.4 83.3 L 154.1 79.4 L 156.8 75.6 L 159.5 71.9 L 162.2 68.2 L 164.9 64.8 L 167.6 61.4 L 170.3 58.2 L 173.0 55.3 L 175.7 52.5 L 178.4 50.0 L 181.1 47.7 L 183.8 45.7 L 186.5 44.0 L 189.2 42.6 L 191.9 41.5 L 194.6 40.6 L 197.3 40.2 L 200.0 40.0 L 202.7 40.2 L 205.4 40.6 L 208.1 41.5 L 210.8 42.6 L 213.5 44.0 L 216.2 45.7 L 218.9 47.7 L 221.6 50.0 L 224.3 52.5 L 227.0 55.3 L 229.7 58.2 L 232.4 61.4 L 235.1 64.8 L 237.8 68.2 L 240.5 71.9 L 243.2 75.6 L 245.9 79.4 L 248.6 83.3 L 251.3 87.2 L 254.0 91.2 L 254.0 170 Z" fill="var(--color-brand-blue)" fill-opacity="0.25"/><polyline fill="none" stroke="var(--color-brand-blue)" stroke-width="2.5" points="11.0,169.7 16.4,169.6 21.8,169.4 27.2,169.2 32.6,168.9 38.0,168.6 43.4,168.1 48.8,167.4 54.2,166.6 59.6,165.6 65.0,164.3 70.4,162.7 75.8,160.8 81.2,158.4 86.6,155.7 92.0,152.4 97.4,148.6 102.8,144.3 108.2,139.4 113.6,133.9 119.0,127.8 124.4,121.2 129.8,114.2 135.2,106.7 140.6,99.0 146.0,91.2 151.4,83.3 156.8,75.6 162.2,68.2 167.6,61.4 173.0,55.3 178.4,50.0 183.8,45.7 189.2,42.6 194.6,40.6 200.0,40.0 205.4,40.6 210.8,42.6 216.2,45.7 221.6,50.0 227.0,55.3 232.4,61.4 237.8,68.2 243.2,75.6 248.6,83.3 254.0,91.2 259.4,99.0 264.8,106.7 270.2,114.2 275.6,121.2 281.0,127.8 286.4,133.9 291.8,139.4 297.2,144.3 302.6,148.6 308.0,152.4 313.4,155.7 318.8,158.4 324.2,160.8 329.6,162.7 335.0,164.3 340.4,165.6 345.8,166.6 351.2,167.4 356.6,168.1 362.0,168.6 367.4,168.9 372.8,169.2 378.2,169.4 383.6,169.6 389.0,169.7"/><line x1="10.0" y1="170.0" x2="390.0" y2="170.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><text x="38" y="187" text-anchor="middle" fill="currentColor" font-size="12">μ−3σ</text><text x="92" y="187" text-anchor="middle" fill="currentColor" font-size="12">μ−2σ</text><text x="146" y="187" text-anchor="middle" fill="currentColor" font-size="12">μ−σ</text><text x="200" y="187" text-anchor="middle" fill="currentColor" font-size="12">μ</text><text x="254" y="187" text-anchor="middle" fill="currentColor" font-size="12">μ+σ</text><text x="308" y="187" text-anchor="middle" fill="currentColor" font-size="12">μ+2σ</text><text x="362" y="187" text-anchor="middle" fill="currentColor" font-size="12">μ+3σ</text><line x1="146.0" y1="205.0" x2="254.0" y2="205.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="146.0" y1="201.0" x2="146.0" y2="209.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="254.0" y1="201.0" x2="254.0" y2="209.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><text x="200" y="220" text-anchor="middle" fill="currentColor" font-size="12">68.27%</text><line x1="92.0" y1="234.0" x2="308.0" y2="234.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="92.0" y1="230.0" x2="92.0" y2="238.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="308.0" y1="230.0" x2="308.0" y2="238.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><text x="200" y="249" text-anchor="middle" fill="currentColor" font-size="12">95.45%</text><line x1="38.0" y1="263.0" x2="362.0" y2="263.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="38.0" y1="259.0" x2="38.0" y2="267.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><line x1="362.0" y1="259.0" x2="362.0" y2="267.0" stroke="var(--color-brand-text-dim)" stroke-width="1.5"/><text x="200" y="278" text-anchor="middle" fill="currentColor" font-size="12">99.73%</text></svg><figcaption class="mt-2 text-center text-xs text-brand-text-muted">The empirical rule on a normal distribution.</figcaption></figure>

Any observation lying more than $3$ standard deviations away from the mean is statistically categorized as an extreme value or **outlier**.

---

## 6. Common Mistakes to Avoid

1. **Confusing Sample ($n-1$) and Population ($N$):**  
   Using $N$ when analyzing experimental sample data leads to underestimating real-world uncertainty. Unless you have collected data from every unit in existence, always use the sample formula ($n - 1$).
2. **Forgetting to Take the Square Root:**  
   Stopping at Step 5 yields variance ($s^2$), not standard deviation ($s$). If your final number is in squared units, you have not finished the calculation.
3. **Assuming Standard Deviation Works Well for Skewed Data:**  
   Standard deviation relies on the mean, making it sensitive to extreme outliers. For heavily skewed distributions (such as personal income or real estate prices), the **Interquartile Range (IQR)** and median provide a more resilient measure of spread.
4. **Rounding Intermediate Numbers:**  
   Rounding intermediate deviations or sums introduces compound rounding errors. Keep full precision until your final square root.

---

## 7. Frequently Asked Questions

### Can standard deviation ever be negative?
No. Because deviations from the mean are squared before being summed, the numerator is always non-negative. Taking the principal (positive) square root ensures that standard deviation is always $\ge 0$.

### When is standard deviation equal to zero?
Standard deviation is zero if and only if all numbers in the dataset are identical (e.g., $\{7, 7, 7, 7\}$). The mean is $7$, every deviation is $0$, and therefore $s = 0$.

### How does multiplying or adding a constant affect standard deviation?
* **Adding a constant $c$ to every value:** The standard deviation remains **unchanged**. The entire distribution shifts along the number line, but the spread between values is preserved.
* **Multiplying every value by a constant $c$:** The standard deviation is **multiplied by $|c|$**.

---

## Compute Instant Descriptive Statistics on SciCalcX

Computing large datasets by hand is tedious and prone to arithmetic mistakes. Use the **[SciCalcX Descriptive Statistics Engine](/statistics/)** to compute:
* Sample and population standard deviations
* Variance and mean absolute deviation
* Median, mode, quartiles, and interquartile range (IQR)
* Real-time distribution histograms and five-number summaries

---

## References & Further Reading

* **OpenStax Introductory Statistics** — [Measures of the Spread of the Data](https://openstax.org/books/introductory-statistics/pages/2-7-measures-of-the-spread-of-the-data): Clear textbook explanations of standard deviation, variance, and sample vs. population formulas.
* **NIST/SEMATECH e-Handbook of Statistical Methods** — [Measures of Dispersion (Section 1.3.5.6)](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm): Authoritative standard for statistical dispersion definitions, sample variance, and Bessel's correction.
* **Wolfram MathWorld** — [Standard Deviation](https://mathworld.wolfram.com/StandardDeviation.html): Rigorous mathematical formulations, variance moments, and properties of normal distributions.
