---
title: "How to Find the Determinant of a 3x3 Matrix"
description: "Learn cofactor expansion to compute 3x3 matrix determinants step by step, with three worked examples, sign rules, and practice problems."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Linear Algebra"
readTime: "6 min read"
calculatorUrl: "/matrix"
calculatorLabel: "SciCalcX Matrix Algebra"
related: ["inverse-of-2x2-and-3x3-matrix", "matrix-multiplication", "system-of-two-equations"]
tags: ["Linear Algebra", "Matrices", "Determinant", "3x3 Matrix"]
---

To find the determinant of a $3 \times 3$ matrix, expand along any row or column by multiplying each entry by its $2 \times 2$ minor determinant and applying an alternating checkerboard sign pattern. The resulting single number tells you whether the matrix is invertible and how it scales volume.

## What you need to know first

* **2×2 determinant**: For $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, the determinant is $ad - bc$.
* **Matrix indexing**: Entry $a_{ij}$ sits in row $i$ and column $j$.
* **Square matrices only**: Determinants are defined exclusively for $n \times n$ matrices.

## The cofactor expansion formula

For a $3 \times 3$ matrix

$$A = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}$$

expanding along the first row gives:

$$\det(A) = a_{11}\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} - a_{12}\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix} + a_{13}\begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix}$$

Follow these steps:

1. Pick a row or column (choose one with zeros if possible to save arithmetic).
2. For each entry in that row, cross out its row and column to leave a $2 \times 2$ minor.
3. Compute each $2 \times 2$ determinant $ad - bc$.
4. Apply the sign $(-1)^{i+j}$, which follows the checkerboard $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$, and sum the three terms.

## Worked examples

### Example 1: Upper-triangular matrix

Find $\det(A)$ for $A = \begin{pmatrix} 2 & 5 & -1 \\ 0 & 3 & 4 \\ 0 & 0 & 7 \end{pmatrix}$.

Expand along column 1 because it has two zeros:

$$\det(A) = 2\begin{vmatrix} 3 & 4 \\ 0 & 7 \end{vmatrix} - 0 + 0 = 2(3 \cdot 7 - 4 \cdot 0) = 2(21) = 42$$

Notice that for any triangular matrix, the determinant equals the product of its main diagonal entries ($2 \cdot 3 \cdot 7 = 42$).

### Example 2: General integer matrix

Find $\det(B)$ for $B = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 1 & 0 & 6 \end{pmatrix}$.

Expand along row 1:

* First term ($+$): $1(4 \cdot 6 - 5 \cdot 0) = 1(24) = 24$.
* Second term ($-$): $-2(0 \cdot 6 - 5 \cdot 1) = -2(-5) = 10$.
* Third term ($+$): $+3(0 \cdot 0 - 4 \cdot 1) = 3(-4) = -12$.

<figure class="my-6 text-brand-text"><svg viewBox="0 0 400 170" class="w-full max-w-md mx-auto" role="img" aria-label="The same 3 by 3 matrix shown three times, each highlighting one entry of row 1 and the 2 by 2 minor left after removing its row and column"><text x="28" y="34" text-anchor="middle" fill="var(--color-brand-orange)" font-size="15" font-weight="700">1</text><text x="60" y="34" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">2</text><text x="92" y="34" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">3</text><text x="28" y="64" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">0</text><rect x="45" y="45" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="60" y="64" text-anchor="middle" fill="currentColor" font-size="15">4</text><rect x="77" y="45" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="92" y="64" text-anchor="middle" fill="currentColor" font-size="15">5</text><text x="28" y="94" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">1</text><rect x="45" y="75" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="60" y="94" text-anchor="middle" fill="currentColor" font-size="15">0</text><rect x="77" y="75" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="92" y="94" text-anchor="middle" fill="currentColor" font-size="15">6</text><text x="168" y="34" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">1</text><text x="200" y="34" text-anchor="middle" fill="var(--color-brand-orange)" font-size="15" font-weight="700">2</text><text x="232" y="34" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">3</text><rect x="153" y="45" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="168" y="64" text-anchor="middle" fill="currentColor" font-size="15">0</text><text x="200" y="64" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">4</text><rect x="217" y="45" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="232" y="64" text-anchor="middle" fill="currentColor" font-size="15">5</text><rect x="153" y="75" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="168" y="94" text-anchor="middle" fill="currentColor" font-size="15">1</text><text x="200" y="94" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">0</text><rect x="217" y="75" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="232" y="94" text-anchor="middle" fill="currentColor" font-size="15">6</text><text x="308" y="34" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">1</text><text x="340" y="34" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">2</text><text x="372" y="34" text-anchor="middle" fill="var(--color-brand-orange)" font-size="15" font-weight="700">3</text><rect x="293" y="45" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="308" y="64" text-anchor="middle" fill="currentColor" font-size="15">0</text><rect x="325" y="45" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="340" y="64" text-anchor="middle" fill="currentColor" font-size="15">4</text><text x="372" y="64" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">5</text><rect x="293" y="75" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="308" y="94" text-anchor="middle" fill="currentColor" font-size="15">1</text><rect x="325" y="75" width="30" height="28" fill="var(--color-brand-blue)" fill-opacity="0.18"/><text x="340" y="94" text-anchor="middle" fill="currentColor" font-size="15">0</text><text x="372" y="94" text-anchor="middle" fill="var(--color-brand-text-dim)" font-size="15" opacity="0.6">6</text><text x="60" y="130" text-anchor="middle" fill="currentColor" font-size="13">+1 × (24)</text><text x="200" y="130" text-anchor="middle" fill="currentColor" font-size="13">−2 × (−5)</text><text x="340" y="130" text-anchor="middle" fill="currentColor" font-size="13">+3 × (−4)</text><text x="60" y="152" text-anchor="middle" fill="var(--color-brand-blue)" font-size="13">= 24</text><text x="200" y="152" text-anchor="middle" fill="var(--color-brand-blue)" font-size="13">= 10</text><text x="340" y="152" text-anchor="middle" fill="var(--color-brand-blue)" font-size="13">= −12</text></svg><figcaption class="mt-2 text-center text-xs text-brand-text-muted">Each row 1 entry (orange) multiplies the 2×2 minor left after removing its row and column (blue).</figcaption></figure>

Sum them: $\det(B) = 24 + 10 - 12 = 22$.

### Example 3: Singular matrix with negative entries

Find $\det(C)$ for $C = \begin{pmatrix} 2 & -1 & 3 \\ 4 & -2 & 6 \\ 1 & 5 & -2 \end{pmatrix}$.

Expand along row 1:

* $+2((-2)(-2) - 6 \cdot 5) = 2(4 - 30) = -52$.
* $-(-1)(4(-2) - 6 \cdot 1) = +1(-8 - 6) = -14$.
* $+3(4 \cdot 5 - (-2)(1)) = 3(20 + 2) = 66$.

Total: $\det(C) = -52 - 14 + 66 = 0$.

Because $\det(C) = 0$, row 2 is twice row 1, and $C$ has no inverse.

## How row operations affect a determinant

When a $3 \times 3$ matrix has few zeros, you can simplify it first using row operations before expanding:

* **Adding a multiple of one row to another** ($R_i \leftarrow R_i + k R_j$) leaves $\det(A)$ **completely unchanged**.
* **Swapping two rows** ($R_i \leftrightarrow R_j$) multiplies $\det(A)$ by **$-1$**.
* **Multiplying a single row by a constant $k$** multiplies $\det(A)$ by **$k$**.

For instance, in Example 2, subtracting Row 1 from Row 3 replaces $(1, 0, 6)$ with $(0, -2, 3)$, creating two zeros in Column 1 without changing the determinant:

$$\begin{vmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 0 & -2 & 3 \end{vmatrix} = 1(4 \cdot 3 - 5(-2)) = 1(12 + 10) = 22$$

## Geometric meaning in 3D space

If you treat the three columns (or rows) of a $3 \times 3$ matrix as three vectors in 3D space starting at the origin, they form the edges of a slanted box called a **parallelepiped**. The absolute value $|\det(A)|$ equals the volume of that box.

When $|\det(A)| = 22$, applying the matrix transformation stretches unit-cube volumes by a factor of $22$. If $\det(A)$ is negative, the transformation also flips orientation (like a mirror reflection). When $\det(A) = 0$, the box is flattened into a 2D plane or 1D line with zero volume, which explains why you cannot invert the matrix to recover 3D points uniquely.

## Checking the sign pattern without memorizing

Every entry at row $i$ and column $j$ carries the sign $(-1)^{i+j}$. Whenever $i + j$ is even (such as $(1,1)$, $(1,3)$, or $(2,2)$), the sign is $+1$. Whenever $i + j$ is odd (such as $(1,2)$ or $(2,3)$), the sign is $-1$.

As a result, the signs alternate across every row and down every column like a chessboard. If you expand along Row 2 instead of Row 1, start with a minus sign on $a_{21}$, plus on $a_{22}$, and minus on $a_{23}$. Expanding along a row with two zeros still gives the same answer with only a single $2 \times 2$ minor to evaluate.

## Common mistakes

* **Forgetting the minus sign on the middle term**: In row 1 expansion, $a_{12}$ always gets a negative cofactor sign.
* **Mixing up signs with negative entries**: If $a_{12} = -1$, then $-a_{12} = -(-1) = +1$. Write double negatives explicitly.
* **Using the wrong $2 \times 2$ minor**: Make sure you delete both the row and the column containing the entry.
* **Computing $bc - ad$ instead of $ad - bc$**: Always multiply top-left to bottom-right first.

## Practice problems

Compute the determinant of each $3 \times 3$ matrix:

1. $\begin{pmatrix} 1 & 0 & 2 \\ 3 & 4 & 0 \\ 0 & 5 & 6 \end{pmatrix}$
2. $\begin{pmatrix} 3 & -2 & 1 \\ 1 & 4 & -1 \\ 2 & 0 & 5 \end{pmatrix}$
3. $\begin{pmatrix} 5 & 2 & 1 \\ 0 & -3 & 4 \\ 0 & 0 & 2 \end{pmatrix}$
4. $\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$

**Answers:**
1. $54$
2. $66$
3. $-30$
4. $0$

## Try it in SciCalcX

Open the [SciCalcX Matrix Calculator](/matrix/), leave Matrix A at `3×3`, type the nine entries, and click `det(A)`. The tool prints the final determinant alongside the full cofactor expansion steps formatted in KaTeX.

## Frequently asked questions

**Does it matter which row or column I expand along?**
No. Every row and column yields the exact same determinant, so picking a row with zeros only reduces your arithmetic.

**What does a determinant of zero mean geometrically?**
It means the three column vectors lie on the same plane (or line), squashing 3D volume down to zero, so the transformation cannot be reversed.

**Can I find determinants for $4 \times 4$ or $5 \times 5$ matrices on SciCalcX?**
Yes. Switch Matrix A or B up to `5×5` on the [Matrix Calculator](/matrix/) to compute larger determinants directly.

## References and further reading

* **OpenStax College Algebra 2e** — [Solving Systems with Cramer's Rule (Section 7.8)](https://openstax.org/books/college-algebra-2e/pages/7-8-solving-systems-with-cramers-rule): Uses 2×2 and 3×3 determinants to solve systems.
* **Wolfram MathWorld** — [Determinant Expansion by Minors](https://mathworld.wolfram.com/DeterminantExpansionbyMinors.html): The general cofactor expansion.
* **MIT OpenCourseWare 18.06SC** — [Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/): Full free course with lectures and problem sets.

**Related links:** [Inverse of a 2x2 and 3x3 Matrix](/blog/inverse-of-2x2-and-3x3-matrix/) · [Matrix Multiplication](/blog/matrix-multiplication/) · [System of Two Equations](/blog/system-of-two-equations/)
