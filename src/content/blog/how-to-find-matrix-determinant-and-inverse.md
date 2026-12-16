---
title: "How to Find Matrix Determinant and Inverse (2x2 and 3x3 Worked Guide)"
description: "Learn how to compute 2x2 and 3x3 determinants by hand, check when a matrix is singular (det = 0), and find the inverse with a complete 3x3 example."
pubDate: 2026-12-16
author: "SciCalcX"
category: "Linear Algebra"
readTime: "6 min read"
calculatorUrl: "/matrix/"
calculatorLabel: "Open Matrix Algebra Calculator"
related: ["matrix-multiplication", "how-to-differentiate-polynomials", "quadratic-formula"]
tags: ["Linear Algebra", "Matrices", "Determinant", "Matrix Inverse", "How To"]
---

To find a matrix inverse, first compute its determinant $\det(A)$: if $\det(A) = 0$, the matrix is singular and has no inverse; if $\det(A) \neq 0$, divide the adjugate matrix by $\det(A)$. Knowing how to compute $2\times 2$ and $3\times 3$ determinants by hand lets you tell immediately whether a linear system has a unique solution.

---

## 1. The $2 \times 2$ Determinant and Inverse

For a $2 \times 2$ matrix:

$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$$

The determinant is the product of the main diagonal minus the product of the anti-diagonal:

$$\det(A) = ad - bc$$

When $ad - bc \neq 0$, swap $a$ and $d$, negate $b$ and $c$, and divide by $\det(A)$:

$$A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$

For example, if $B = \begin{pmatrix} 4 & 7 \\ 2 & 6 \end{pmatrix}$, then $\det(B) = (4)(6) - (7)(2) = 24 - 14 = 10$, and:

$$B^{-1} = \frac{1}{10} \begin{pmatrix} 6 & -7 \\ -2 & 4 \end{pmatrix} = \begin{pmatrix} 0.6 & -0.7 \\ -0.2 & 0.4 \end{pmatrix}$$

---

## 2. When Does a Matrix Have No Inverse? ($\det = 0$)

A square matrix has an inverse **if and only if** $\det(A) \neq 0$. When $\det(A) = 0$:

* Geometrically, the linear transformation squashes area ($2\times 2$) or volume ($3\times 3$) down to zero, so information is lost and cannot be reversed.
* Algebraically, one row (or column) is a linear combination of the others, and dividing by $\det(A) = 0$ is impossible.

Such a matrix is called **singular** (or non-invertible).

---

## 3. The $3 \times 3$ Determinant by Hand

For a $3 \times 3$ matrix:

$$A = \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix}$$

Expand along the first row with alternating signs ($+$, $-$, $+$):

$$\det(A) = a(ei - fh) - b(di - fg) + c(dh - eg)$$

Each $2 \times 2$ sub-determinant inside the parentheses is obtained by crossing out the row and column of that top-row entry.

---

## 4. Complete $3 \times 3$ Worked Example

Find the determinant and inverse of:

$$A = \begin{pmatrix} 2 & 1 & 3 \\ 0 & 4 & 1 \\ 1 & 2 & 2 \end{pmatrix}$$

### Step 1: Compute $\det(A)$

Expand along row 1:

$$\det(A) = 2\det\begin{pmatrix} 4 & 1 \\ 2 & 2 \end{pmatrix} - 1\det\begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix} + 3\det\begin{pmatrix} 0 & 4 \\ 1 & 2 \end{pmatrix}$$

Compute each $2 \times 2$ determinant:

* $2\big((4)(2) - (1)(2)\big) = 2(8 - 2) = 2(6) = 12$
* $-1\big((0)(2) - (1)(1)\big) = -1(0 - 1) = -1(-1) = +1$
* $+3\big((0)(2) - (4)(1)\big) = 3(0 - 4) = 3(-4) = -12$

Sum the three terms:

$$\det(A) = 12 + 1 - 12 = 1$$

Because $\det(A) = 1 \neq 0$, the inverse $A^{-1}$ exists.

### Step 2: Build the Cofactor Matrix

For each entry $(i, j)$, compute the cofactor $C_{ij} = (-1)^{i+j} M_{ij}$, where $M_{ij}$ is the $2 \times 2$ determinant left after removing row $i$ and column $j$:

* **Row 1:**
  * $C_{11} = +(4\cdot 2 - 1\cdot 2) = 6$
  * $C_{12} = -(0\cdot 2 - 1\cdot 1) = 1$
  * $C_{13} = +(0\cdot 2 - 4\cdot 1) = -4$
* **Row 2:**
  * $C_{21} = -(1\cdot 2 - 3\cdot 2) = -(2 - 6) = 4$
  * $C_{22} = +(2\cdot 2 - 3\cdot 1) = 4 - 3 = 1$
  * $C_{23} = -(2\cdot 2 - 1\cdot 1) = -(4 - 1) = -3$
* **Row 3:**
  * $C_{31} = +(1\cdot 1 - 3\cdot 4) = 1 - 12 = -11$
  * $C_{32} = -(2\cdot 1 - 3\cdot 0) = -2$
  * $C_{33} = +(2\cdot 4 - 1\cdot 0) = 8$

### Step 3: Transpose and Divide by $\det(A)$

The adjugate $\operatorname{adj}(A)$ is the transpose of the cofactor matrix (swap rows and columns). Since $\det(A) = 1$:

$$A^{-1} = \frac{1}{1}\operatorname{adj}(A) = \begin{pmatrix} 6 & 4 & -11 \\ 1 & 1 & -2 \\ -4 & -3 & 8 \end{pmatrix}$$

You can verify the result by multiplying $A \cdot A^{-1}$: row 1 gives $(12 + 1 - 12,\; 8 + 1 - 9,\; -22 - 2 + 24) = (1, 0, 0)$, confirming the identity matrix $I_3$.

---

## Common Mistakes to Avoid

* **Forgetting the minus sign on the middle term.** In both $3\times 3$ row expansion ($+ - +$) and the $3\times 3$ checkerboard of cofactors, the sign alternates; dropping a negative flips the whole determinant.
* **Skipping the transpose step.** Dividing the cofactor matrix by $\det(A)$ without transposing it produces $(A^{-1})^T$, not $A^{-1}$.

---

## Try It Yourself

Enter this $3 \times 3$ matrix into the Matrix Calculator to compute its determinant, transpose, and inverse automatically:

<a href="/matrix/" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-blue text-white font-mono text-xs font-bold hover:opacity-90 transition-opacity no-underline">Open the Matrix Calculator →</a>
