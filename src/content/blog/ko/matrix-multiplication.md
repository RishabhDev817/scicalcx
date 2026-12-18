---
title: "행렬의 곱셈 완벽 정리: 곱셈 규칙, 계산 방법, 예제 풀이"
description: "행렬 곱셈 방법을 처음부터 설명합니다. 곱이 정의되는 크기 조건, 행과 열의 내적으로 계산하는 순서, 2×2와 3×3 예제, 교환법칙이 성립하지 않는 이유까지 정리했습니다."
pubDate: 2026-12-18
author: "SciCalcX"
category: "선형대수"
readTime: "10분 소요"
calculatorUrl: "/matrix"
calculatorLabel: "SciCalcX 행렬 계산기"
related: ["standard-deviation", "time-complexity"]
tags: ["행렬", "선형대수", "행렬의 곱셈", "수학", "벡터"]
---

행렬의 곱셈을 처음 배우면 많은 학생이 행렬의 덧셈처럼 "같은 위치의 성분끼리 곱하면 된다"고 생각합니다. 하지만 행렬의 곱셈은 완전히 다른 방식으로 계산합니다. **행과 열의 내적**을 차례대로 구하는 것입니다.

이 정의에는 이유가 있습니다. 선형대수에서 행렬은 회전, 전단, 확대·축소 같은 공간의 선형 변환을 나타냅니다. 두 행렬을 곱하는 것은 한 변환을 적용한 뒤 다른 변환을 이어서 적용하는 것과 같습니다. 이 "행 × 열" 원리를 이해하면 3D 그래픽, 물리 시뮬레이션, 신경망, 연립일차방정식을 훨씬 쉽게 이해할 수 있습니다.

---

## 1. 곱셈이 가능한 조건 (크기 규칙)

계산을 시작하기 전에 두 행렬의 **크기**(차원)를 먼저 확인해야 합니다. 행렬의 크기는 **행의 수 × 열의 수**($m \times n$)로 씁니다.

> **행렬 곱셈의 기본 규칙:**  
> 두 행렬 $A$와 $B$의 곱 $AB$는 **첫 번째 행렬 $A$의 열의 수와 두 번째 행렬 $B$의 행의 수가 같을 때만** 정의됩니다.

$A$가 $m \times k$ 행렬이고 $B$가 $k \times n$ 행렬이면:

$$\underset{(m \times \mathbf{k})}{A} \times \underset{(\mathbf{k} \times n)}{B} = \underset{(m \times n)}{C}$$

* **안쪽 숫자**가 같아야 합니다($k = k$).
* **바깥쪽 숫자**가 결과 행렬의 크기를 결정합니다($m \times n$).

### 크기 조합 예시

| $A$의 크기 | $B$의 크기 | 안쪽 숫자 일치? | 곱 $AB$ 가능? | 결과 크기 |
| :---: | :---: | :---: | :---: | :---: |
| $2 \times 3$ | $3 \times 2$ | 예 ($3 = 3$) | **가능** | $2 \times 2$ |
| $3 \times 2$ | $2 \times 4$ | 예 ($2 = 2$) | **가능** | $3 \times 4$ |
| $2 \times 2$ | $3 \times 2$ | 아니오 ($2 \neq 3$) | **불가능 (정의되지 않음)** | 없음 |
| $1 \times 4$ | $4 \times 1$ | 예 ($4 = 4$) | **가능** | $1 \times 1$ (스칼라) |

---

## 2. 행렬 곱셈의 일반 공식

크기 조건을 만족하는 $A_{m \times k}$와 $B_{k \times n}$에 대해, 결과 행렬 $C_{m \times n}$의 각 성분 $C_{ij}$는 **$A$의 $i$번째 행**과 **$B$의 $j$번째 열**의 내적입니다.

$$C_{ij} = \sum_{p=1}^{k} A_{ip} B_{pj} = A_{i1}B_{1j} + A_{i2}B_{2j} + \dots + A_{ik}B_{kj}$$

기호의 의미:
* $C_{ij}$ = 결과 행렬 $C$의 $i$행 $j$열 성분
* $A_{ip}$ = 왼쪽 행렬 $A$의 $i$행 $p$열 성분
* $B_{pj}$ = 오른쪽 행렬 $B$의 $p$행 $j$열 성분
* $k$ = 공통된 안쪽 크기 ($A$의 열의 수 = $B$의 행의 수)
* $i$ = 결과 행렬의 행 번호 ($1 \le i \le m$)
* $j$ = 결과 행렬의 열 번호 ($1 \le j \le n$)
* $\sum_{p=1}^k$ = 대응하는 $k$개 곱의 합

---

## 3. 예제: 2×2 행렬의 곱셈

두 $2 \times 2$ 행렬 $A$와 $B$를 곱해 봅시다.

$$A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}, \quad B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$$

두 행렬 모두 $2 \times 2$이므로 안쪽 숫자가 같고($2 = 2$), 결과 $C = AB$도 $2 \times 2$ 행렬입니다.

$$C = \begin{pmatrix} C_{11} & C_{12} \\ C_{21} & C_{22} \end{pmatrix}$$

### 1단계: $C_{11}$ 구하기 ($A$의 1행 $\cdot$ $B$의 1열)

$A$의 1행 $[2, 3]$과 $B$의 1열 $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$을 곱해서 더합니다.

$$C_{11} = (2 \times 5) + (3 \times 7) = 10 + 21 = 31$$

### 2단계: $C_{12}$ 구하기 ($A$의 1행 $\cdot$ $B$의 2열)

$A$의 1행 $[2, 3]$과 $B$의 2열 $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$:

$$C_{12} = (2 \times 6) + (3 \times 8) = 12 + 24 = 36$$

### 3단계: $C_{21}$ 구하기 ($A$의 2행 $\cdot$ $B$의 1열)

$A$의 2행 $[1, 4]$와 $B$의 1열 $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$:

$$C_{21} = (1 \times 5) + (4 \times 7) = 5 + 28 = 33$$

### 4단계: $C_{22}$ 구하기 ($A$의 2행 $\cdot$ $B$의 2열)

$A$의 2행 $[1, 4]$와 $B$의 2열 $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$:

$$C_{22} = (1 \times 6) + (4 \times 8) = 6 + 32 = 38$$

### 2×2 계산 결과

$$C = AB = \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix}$$

---

## 4. 예제: 3×3 행렬과 3×1 열벡터의 곱

물리학과 공학에서는 $3 \times 3$ 변환 행렬에 $3 \times 1$ 위치 벡터를 곱해 회전이나 전단 후의 좌표를 구합니다.

$$M = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}, \quad v = \begin{pmatrix} 3 \\ 1 \\ 2 \end{pmatrix}$$

$M$은 $3 \times 3$, $v$는 $3 \times 1$입니다. 안쪽 숫자가 같으므로($3 = 3$) 결과는 $3 \times 1$ 벡터입니다.

$$\text{1행:} \quad (1 \times 3) + (0 \times 1) + (2 \times 2) = 3 + 0 + 4 = 7$$

$$\text{2행:} \quad (-1 \times 3) + (3 \times 1) + (1 \times 2) = -3 + 3 + 2 = 2$$

$$\text{3행:} \quad (0 \times 3) + (2 \times 1) + (4 \times 2) = 0 + 2 + 8 = 10$$

$$Mv = \begin{pmatrix} 7 \\ 2 \\ 10 \end{pmatrix}$$

---

## 5. 행렬 곱셈의 중요한 성질

행렬의 곱셈은 일반적인 수의 곱셈과 다른 법칙을 따릅니다.

### 1. 교환법칙 불성립: 일반적으로 $AB \neq BA$
수에서는 $2 \times 3 = 3 \times 2$이지만, 행렬에서는 **곱하는 순서가 중요**합니다. $AB$와 $BA$가 모두 정의되고 같은 크기의 정사각행렬이 되더라도, 두 결과는 대부분 다릅니다.

앞의 $A$와 $B$로 확인하면:

$$BA = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix} = \begin{pmatrix} 16 & 39 \\ 22 & 53 \end{pmatrix} \neq \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix} = AB$$

### 2. 결합법칙: $A(BC) = (AB)C$
왼쪽에서 오른쪽으로의 순서만 유지하면 어느 곱을 먼저 계산해도 됩니다.

### 3. 분배법칙: $A(B + C) = AB + AC$
행렬의 곱셈은 행렬의 덧셈에 대해 분배됩니다.

### 4. 단위행렬: $AI = IA = A$
정사각행렬 $A_{n \times n}$에 단위행렬 $I_n$(주대각선이 1이고 나머지는 0)을 곱해도 행렬은 변하지 않습니다.

$$I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad \begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$$

---

## 6. 자주 하는 실수

1. **성분끼리 곱하기 (아다마르 곱):**  
   $C_{ij} = A_{ij} \times B_{ij}$로 계산하는 실수입니다. 성분별 곱셈은 프로그래밍 라이브러리(NumPy의 `a * b` 등)에도 있지만, 이는 아다마르 곱이지 일반적인 행렬의 곱셈이 아닙니다.
2. **행과 열을 바꿔 쓰기:**  
   항상 **왼쪽 행렬에서는 가로 "행"**, **오른쪽 행렬에서는 세로 "열"**을 가져옵니다. 열 × 행으로 계산하면 완전히 틀린 결과가 나옵니다.
3. **부호와 계산 실수:**  
   성분 하나를 구할 때 곱셈과 덧셈을 여러 번 하므로, 음수 부호 하나만 틀려도 결과 전체가 틀어집니다. 중간 계산에서는 괄호를 써서 정리하세요.
4. **크기 확인 생략:**  
   안쪽 숫자가 맞지 않는 행렬끼리의 곱은 수학적으로 정의되지 않습니다.

---

## 7. 자주 묻는 질문

### $AB = 0$이면 $A = 0$ 또는 $B = 0$인가요?
아닙니다. 수에서는 $ab = 0$이면 $a = 0$ 또는 $b = 0$입니다(영인자 법칙). 하지만 행렬에서는 영행렬이 아닌 두 행렬의 곱이 영행렬이 될 수 있습니다. 예:

$$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$$

### 행렬을 자기 자신과 곱할 수 있나요?
**정사각행렬**($n \times n$)만 가능합니다. $m \neq n$인 $m \times n$ 행렬은 열의 수 $n$과 행의 수 $m$이 다르므로 $A \times A$가 정의되지 않습니다.

### 행렬의 곱셈과 행렬식은 어떤 관계가 있나요?
같은 크기의 정사각행렬 $A$와 $B$에 대해 다음이 성립합니다.

$$\det(AB) = \det(A) \times \det(B)$$

곱의 행렬식은 각 행렬식의 곱과 같습니다.

---

## SciCalcX로 행렬을 바로 계산하기

3×3, 4×4 또는 직사각행렬은 내적을 손으로 계산하기에 시간이 오래 걸립니다. **[SciCalcX 행렬 계산기](/ko/matrix/)**를 사용하면:
* 곱($A \times B$), 합($A + B$), 스칼라 곱을 바로 계산할 수 있습니다.
* 행렬식($\det A$), 역행렬($A^{-1}$), 전치행렬($A^T$)을 구할 수 있습니다.
* 연립일차방정식을 단계별로 풀 수 있습니다.

---

## 참고 자료

* **Gilbert Strang (MIT OpenCourseWare 18.06)** — [Multiplication and Inverse Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/): 행렬의 곱과 역행렬, 열공간, 기하학적 의미를 다루는 대표 강의 (영어).
* **Wolfram MathWorld** — [Matrix Multiplication](https://mathworld.wolfram.com/MatrixMultiplication.html): 행렬 곱셈의 형식적 정의와 크기 조건 (영어).
* **OpenStax College Algebra 2e** — [Systems of Linear Equations: Matrices (Section 9.6)](https://openstax.org/books/college-algebra-2e/pages/9-6-solving-systems-with-gaussian-elimination): 행 연산과 가우스 소거법 예제 (영어).
