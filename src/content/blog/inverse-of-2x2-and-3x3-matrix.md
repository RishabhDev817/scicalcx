---
title: "How to Find the Inverse of a 2x2 and 3x3 Matrix"
description: "Invert 2x2 matrices by formula and 3x3 matrices by Gauss-Jordan or the adjugate method, with worked examples, checks and practice problems."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Linear Algebra"
readTime: "8 min read"
calculatorUrl: "/matrix"
calculatorLabel: "SciCalcX Matrix Algebra"
related: ["determinant-of-3x3-matrix", "matrix-multiplication", "system-of-two-equations"]
tags: ["Linear Algebra", "Matrix Inverse", "Gauss-Jordan", "2x2 Matrix", "3x3 Matrix"]
---

The inverse of a square matrix $A$, written $A^{-1}$, is the matrix that satisfies $A \cdot A^{-1} = I$, where $I$ is the identity matrix with $1$s on the main diagonal and $0$s elsewhere. A matrix has an inverse if and only if its determinant is non-zero; otherwise it is singular and cannot be inverted.

## What you need to know first

* **Identity matrix**: In $2 \times 2$, $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$; in $3 \times 3$, $I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.
* **Matrix multiplication**: You need to multiply $A \cdot A^{-1}$ to confirm every entry of the identity matrix.
* **Determinants**: Computing $\det(A)$ first tells you immediately whether $A^{-1}$ exists.
* **Elementary row operations**: Swapping two rows, multiplying a row by a non-zero scalar, and adding a multiple of one row to another.

## Method 1: The $2 \times 2$ inverse formula

For a $2 \times 2$ matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ with $\det(A) = ad - bc \neq 0$, the inverse is:

$$A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$

Follow three quick steps:

1. Compute the determinant $\det(A) = ad - bc$. Stop if it equals $0$.
2. Swap the main diagonal entries $a$ and $d$, and negate the off-diagonal entries $b$ and $c$.
3. Divide every entry in that new matrix by $\det(A)$.

## Method 2: The $3 \times 3$ Gauss-Jordan row-reduction method

For $3 \times 3$ matrices, row reduction is cleaner and less error-prone than computing nine cofactors by hand:

1. Form the augmented matrix $\big[\,A \mid I_3\,\big]$ by placing the $3 \times 3$ identity matrix next to $A$.
2. Use elementary row operations to turn the left half ($A$) into $I_3$, working column by column from left to right.
3. Make each pivot equal to $1$, then eliminate all entries above and below that pivot to $0$.
4. Once the left side becomes $I_3$, the right side is $A^{-1}$.

## Method 3: The $3 \times 3$ adjugate method

When the determinant is a small whole number, the adjugate method avoids fractions until the last step:

1. Compute $\det(A)$. Stop if it equals $0$.
2. Find all nine cofactors $C_{ij} = (-1)^{i+j} M_{ij}$, where $M_{ij}$ is the $2 \times 2$ determinant left after deleting row $i$ and column $j$.
3. Transpose the cofactor matrix to get the adjugate, $\operatorname{adj}(A)$.
4. Divide every entry by $\det(A)$: $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$.

## Worked examples

### Example 1: Clean $2 \times 2$ inverse

Invert $A = \begin{pmatrix} 4 & 7 \\ 2 & 6 \end{pmatrix}$.

* **Determinant**: $\det(A) = 4(6) - 7(2) = 24 - 14 = 10$. Since $10 \neq 0$, $A^{-1}$ exists.
* **Swap and negate**: $\begin{pmatrix} 6 & -7 \\ -2 & 4 \end{pmatrix}$.
* **Scale by $1/10$**:

$$A^{-1} = \begin{pmatrix} 0.6 & -0.7 \\ -0.2 & 0.4 \end{pmatrix}$$

Check the top-left entry of $A A^{-1}$: $4(0.6) + 7(-0.2) = 2.4 - 1.4 = 1$.

### Example 2: $2 \times 2$ matrix with negative entries

Invert $B = \begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix}$.

* **Determinant**: $\det(B) = 3(2) - (-5)(-1) = 6 - 5 = 1$.
* **Swap and negate**: Swap $3$ and $2$, negate $-5$ to $5$, and negate $-1$ to $1$:

$$B^{-1} = \frac{1}{1}\begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix} = \begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix}$$

Notice that when $\det(B) = 1$ and entries are integers, $B^{-1}$ also consists purely of integers. Check row 2 times column 1: $(-1)(2) + 2(1) = 0$.

### Example 3: $3 \times 3$ inverse by Gauss-Jordan elimination

Invert $C = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 2 \end{pmatrix}$.

Set up $\big[\,C \mid I_3\,\big]$:

$$\left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 3 & 0 & 1 & 0 \\ 0 & 0 & 2 & 0 & 0 & 1 \end{array}\right)$$

* **Step 1**: Scale Row 3 by $\frac{1}{2}$ so the bottom-right pivot becomes $1$:
  Row 3 becomes $(0, 0, 1 \mid 0, 0, 0.5)$.
* **Step 2**: Clear the $3$ above the pivot in Row 2 using $R_2 \leftarrow R_2 - 3R_3$:
  Row 2 becomes $(0, 1, 0 \mid 0, 1, -1.5)$.
* **Step 3**: Clear the $1$ in Row 1 column 3 using $R_1 \leftarrow R_1 - R_3$:
  Row 1 becomes $(1, 2, 0 \mid 1, 0, -0.5)$.
* **Step 4**: Clear the $2$ in Row 1 column 2 using $R_1 \leftarrow R_1 - 2R_2$:
  Row 1 becomes $(1, 0, 0 \mid 1, -2, 2.5)$.

Reading the right half gives the inverse:

$$C^{-1} = \begin{pmatrix} 1 & -2 & 2.5 \\ 0 & 1 & -1.5 \\ 0 & 0 & 0.5 \end{pmatrix}$$

Verify row 1 of $C$ dotted with column 3 of $C^{-1}$: $1(2.5) + 2(-1.5) + 1(0.5) = 2.5 - 3 + 0.5 = 0$.

### Example 4: Detecting a singular $2 \times 2$ matrix

Check whether $D = \begin{pmatrix} 6 & 3 \\ 4 & 2 \end{pmatrix}$ has an inverse.

Compute $\det(D) = 6(2) - 3(4) = 12 - 12 = 0$. Because dividing by $0$ is undefined, $D^{-1}$ does not exist. Column 1 is exactly double column 2, so the matrix collapses 2D space onto a single line.

### Example 5: $3 \times 3$ inverse by the adjugate method

Invert $E = \begin{pmatrix} 2 & 1 & 3 \\ 0 & 4 & 1 \\ 1 & 2 & 2 \end{pmatrix}$.

* **Determinant**: $2(8 - 2) - 1(0 - 1) + 3(0 - 4) = 12 + 1 - 12 = 1$.
* **Cofactors, row 1**: $+(8 - 2) = 6$, $-(0 - 1) = 1$, $+(0 - 4) = -4$.
* **Cofactors, row 2**: $-(2 - 6) = 4$, $+(4 - 3) = 1$, $-(4 - 1) = -3$.
* **Cofactors, row 3**: $+(1 - 12) = -11$, $-(2 - 0) = -2$, $+(8 - 0) = 8$.

Transpose the cofactors and divide by $\det(E) = 1$:

$$E^{-1} = \begin{pmatrix} 6 & 4 & -11 \\ 1 & 1 & -2 \\ -4 & -3 & 8 \end{pmatrix}$$

Check row 1 of $E$ against column 1 of $E^{-1}$: $2(6) + 1(1) + 3(-4) = 1$.

## Common mistakes

* **Skipping the transpose in the adjugate method**: Dividing the cofactor matrix by $\det(A)$ without transposing it gives $(A^{-1})^T$, not $A^{-1}$.
* **Negating the main diagonal instead of the off-diagonal**: In a $2 \times 2$ inverse, swap $a$ and $d$ without changing their signs, and negate $b$ and $c$ without swapping their positions.
* **Forgetting to apply row operations to the right half**: Every operation in Gauss-Jordan elimination must act across all six columns of $\big[\,A \mid I\,\big]$.
* **Dividing before checking $\det(A) \neq 0$**: Always evaluate the determinant first so you do not waste time reducing a singular matrix.
* **Skipping the verification product**: Multiplying one or two rows of $A$ by columns of your candidate $A^{-1}$ catches arithmetic slips in seconds.

## Practice problems

Find the inverse of each matrix, or state that it is singular:

1. $\begin{pmatrix} 5 & 2 \\ 7 & 3 \end{pmatrix}$
2. $\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$
3. $\begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$
4. $\begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 4 \end{pmatrix}$

**Answers:**
1. $\begin{pmatrix} 3 & -2 \\ -7 & 5 \end{pmatrix}$
2. Singular (no inverse, $\det = 0$)
3. $\begin{pmatrix} 1 & 0 & -2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$
4. $\begin{pmatrix} 0.5 & -0.25 & 0 \\ 0 & 0.5 & 0 \\ 0 & 0 & 0.25 \end{pmatrix}$

## Try it in SciCalcX

Enter your matrix into Grid A on the [SciCalcX Matrix Calculator](/matrix/) and click `A⁻¹`. The calculator verifies $\det(A) \neq 0$, outputs $A^{-1}$ formatted with KaTeX, and lets you multiply `A × B` afterward to confirm $A \cdot A^{-1} = I$.

## Frequently asked questions

**Why does a matrix with $\det(A) = 0$ have no inverse?**
A zero determinant means at least one row is a linear combination of the others, so different input vectors map to the same output vector and the mapping cannot be uniquely reversed.

**Is $(AB)^{-1}$ equal to $A^{-1} B^{-1}$?**
No. Reversing two steps requires undoing the second step first, so $(AB)^{-1} = B^{-1} A^{-1}$.

**Which method is faster for $4 \times 4$ matrices?**
Gauss-Jordan row reduction scales much faster than cofactor adjugates for $4 \times 4$ and $5 \times 5$ matrices.

## References and further reading

* **OpenStax College Algebra 2e** — [Solving Systems with Inverses (Section 7.7)](https://openstax.org/books/college-algebra-2e/pages/7-7-solving-systems-with-inverses): Finds inverses and uses them to solve systems.
* **Wolfram MathWorld** — [Matrix Inverse](https://mathworld.wolfram.com/MatrixInverse.html): Formulas for 2×2 and 3×3 inverses.
* **MIT OpenCourseWare 18.06SC** — [Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/): Full free course with lectures and problem sets.

**Related links:** [Determinant of a 3x3 Matrix](/blog/determinant-of-3x3-matrix/) · [How to Solve a System of Two Equations](/blog/system-of-two-equations/) · [Matrix Multiplication](/blog/matrix-multiplication/)
