---
title: "行列の積（行列の掛け算）をわかりやすく解説：計算ルール・手順・例題"
description: "行列の掛け算のやり方を基礎から解説。積が定義できる型の条件、行と列の内積による計算手順、2×2と3×3の例題、交換法則が成り立たない理由までまとめました。"
pubDate: 2026-12-18
author: "SciCalcX"
category: "線形代数"
readTime: "10分で読める"
calculatorUrl: "/matrix"
calculatorLabel: "SciCalcX 行列計算機"
related: ["standard-deviation", "time-complexity"]
tags: ["行列", "線形代数", "行列の積", "数学", "ベクトル"]
---

行列の掛け算を初めて学ぶと、多くの人が行列の足し算と同じように「同じ位置の成分どうしを掛ければよい」と考えがちです。しかし行列の積はまったく別の仕組みで計算します。**行と列の内積**を順番に求めていくのです。

この定義には理由があります。線形代数では、行列は回転・せん断・拡大縮小といった空間の線形変換を表します。2つの行列を掛けることは、1つ目の変換のあとに2つ目の変換を続けて行うことに対応します。この「行×列」の仕組みを理解すると、3DCG、物理シミュレーション、ニューラルネットワーク、連立一次方程式などの理解が一気に進みます。

---

## 1. 積が定義できる条件（型のルール）

計算を始める前に、まず2つの行列の**型**（サイズ）を確認します。行列の型は **行数 × 列数**（$m \times n$）で表します。

> **行列の積の基本ルール：**  
> 行列 $A$ と $B$ の積 $AB$ が定義できるのは、**1つ目の行列 $A$ の列数と、2つ目の行列 $B$ の行数が等しいときだけ**です。

$A$ が $m \times k$ 型、$B$ が $k \times n$ 型のとき：

$$\underset{(m \times \mathbf{k})}{A} \times \underset{(\mathbf{k} \times n)}{B} = \underset{(m \times n)}{C}$$

* **内側の数**が一致している必要があります（$k = k$）。
* **外側の数**が積の型を決めます（$m \times n$）。

### 型の組み合わせの例

| $A$ の型 | $B$ の型 | 内側は一致？ | 積 $AB$ は計算できる？ | 積の型 |
| :---: | :---: | :---: | :---: | :---: |
| $2 \times 3$ | $3 \times 2$ | はい（$3 = 3$） | **できる** | $2 \times 2$ |
| $3 \times 2$ | $2 \times 4$ | はい（$2 = 2$） | **できる** | $3 \times 4$ |
| $2 \times 2$ | $3 \times 2$ | いいえ（$2 \neq 3$） | **できない（定義されない）** | なし |
| $1 \times 4$ | $4 \times 1$ | はい（$4 = 4$） | **できる** | $1 \times 1$（スカラー） |

---

## 2. 行列の積の一般式

型の条件を満たす $A_{m \times k}$ と $B_{k \times n}$ について、積 $C_{m \times n}$ の各成分 $C_{ij}$ は、**$A$ の第 $i$ 行**と **$B$ の第 $j$ 列**の内積として求めます。

$$C_{ij} = \sum_{p=1}^{k} A_{ip} B_{pj} = A_{i1}B_{1j} + A_{i2}B_{2j} + \dots + A_{ik}B_{kj}$$

記号の意味：
* $C_{ij}$ ＝ 積 $C$ の第 $i$ 行・第 $j$ 列の成分
* $A_{ip}$ ＝ 左の行列 $A$ の第 $i$ 行・第 $p$ 列の成分
* $B_{pj}$ ＝ 右の行列 $B$ の第 $p$ 行・第 $j$ 列の成分
* $k$ ＝ 共通する内側の数（$A$ の列数 ＝ $B$ の行数）
* $i$ ＝ 積の行番号（$1 \le i \le m$）
* $j$ ＝ 積の列番号（$1 \le j \le n$）
* $\sum_{p=1}^k$ ＝ 対応する $k$ 個の積の総和

---

## 3. 例題：2×2行列どうしの積

次の2つの $2 \times 2$ 行列 $A$ と $B$ を掛けてみましょう。

$$A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}, \quad B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$$

どちらも $2 \times 2$ 型なので内側の数が一致し（$2 = 2$）、積 $C = AB$ も $2 \times 2$ 型になります。

$$C = \begin{pmatrix} C_{11} & C_{12} \\ C_{21} & C_{22} \end{pmatrix}$$

### 手順1：$C_{11}$ を求める（$A$ の第1行 $\cdot$ $B$ の第1列）

$A$ の第1行 $[2, 3]$ と $B$ の第1列 $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$ を掛けて足します。

$$C_{11} = (2 \times 5) + (3 \times 7) = 10 + 21 = 31$$

### 手順2：$C_{12}$ を求める（$A$ の第1行 $\cdot$ $B$ の第2列）

$A$ の第1行 $[2, 3]$ と $B$ の第2列 $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$：

$$C_{12} = (2 \times 6) + (3 \times 8) = 12 + 24 = 36$$

### 手順3：$C_{21}$ を求める（$A$ の第2行 $\cdot$ $B$ の第1列）

$A$ の第2行 $[1, 4]$ と $B$ の第1列 $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$：

$$C_{21} = (1 \times 5) + (4 \times 7) = 5 + 28 = 33$$

### 手順4：$C_{22}$ を求める（$A$ の第2行 $\cdot$ $B$ の第2列）

$A$ の第2行 $[1, 4]$ と $B$ の第2列 $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$：

$$C_{22} = (1 \times 6) + (4 \times 8) = 6 + 32 = 38$$

### 2×2の計算結果

$$C = AB = \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix}$$

---

## 4. 例題：3×3行列と3×1列ベクトルの積

物理や工学では、$3 \times 3$ の変換行列に $3 \times 1$ の位置ベクトルを掛けて、回転やせん断のあとの座標を求めます。

$$M = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}, \quad v = \begin{pmatrix} 3 \\ 1 \\ 2 \end{pmatrix}$$

$M$ は $3 \times 3$ 型、$v$ は $3 \times 1$ 型です。内側の数が一致する（$3 = 3$）ので、結果は $3 \times 1$ のベクトルになります。

$$\text{第1行:} \quad (1 \times 3) + (0 \times 1) + (2 \times 2) = 3 + 0 + 4 = 7$$

$$\text{第2行:} \quad (-1 \times 3) + (3 \times 1) + (1 \times 2) = -3 + 3 + 2 = 2$$

$$\text{第3行:} \quad (0 \times 3) + (2 \times 1) + (4 \times 2) = 0 + 2 + 8 = 10$$

$$Mv = \begin{pmatrix} 7 \\ 2 \\ 10 \end{pmatrix}$$

---

## 5. 行列の積の重要な性質

行列の積は、ふつうの数の掛け算とは異なる法則に従います。

### 1. 交換法則は成り立たない：一般に $AB \neq BA$
数なら $2 \times 3 = 3 \times 2$ ですが、行列では**掛ける順番が重要**です。$AB$ と $BA$ がどちらも定義でき、同じ型の正方行列になる場合でも、ほとんどの場合結果は異なります。

先ほどの $A$ と $B$ で確かめると：

$$BA = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix} = \begin{pmatrix} 16 & 39 \\ 22 & 53 \end{pmatrix} \neq \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix} = AB$$

### 2. 結合法則：$A(BC) = (AB)C$
左から右への並び順さえ変えなければ、どこから先に計算してもかまいません。

### 3. 分配法則：$A(B + C) = AB + AC$
行列の積は行列の和に対して分配できます。

### 4. 単位行列：$AI = IA = A$
任意の正方行列 $A_{n \times n}$ に単位行列 $I_n$（対角成分が1、それ以外が0）を掛けても、行列は変わりません。

$$I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad \begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$$

---

## 6. よくある間違い

1. **成分どうしを掛けてしまう（アダマール積）：**  
   $C_{ij} = A_{ij} \times B_{ij}$ と計算してしまうミスです。成分ごとの積はプログラミングのライブラリ（NumPy の `a * b` など）にも存在しますが、それはアダマール積であり、通常の行列の積ではありません。
2. **行と列を取り違える：**  
   必ず**左の行列からは横の「行」**、**右の行列からは縦の「列」**を取り出します。列×行で計算すると、まったく違う結果になります。
3. **符号や計算のミス：**  
   1つの成分を求めるのに何回も掛け算と足し算をするため、マイナス記号を1つ間違えるだけで結果全体が崩れます。途中式ではかっこを使って整理しましょう。
4. **型の確認を忘れる：**  
   内側の数が一致しない行列どうしの積は、数学的に定義されません。

---

## 7. よくある質問

### $AB = 0$ なら $A = 0$ または $B = 0$ と言える？
言えません。数の世界では $ab = 0$ なら $a = 0$ または $b = 0$ です（零積の法則）。しかし行列では、どちらも零行列でない2つの行列の積が零行列になることがあります。例：

$$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$$

### 行列を自分自身と掛けることはできる？
できるのは**正方行列**（$n \times n$）だけです。$m \neq n$ である $m \times n$ 行列では、列数 $n$ と行数 $m$ が一致しないため $A \times A$ は定義されません。

### 行列の積と行列式にはどんな関係がある？
同じサイズの正方行列 $A$ と $B$ について、次の関係が成り立ちます。

$$\det(AB) = \det(A) \times \det(B)$$

積の行列式は、それぞれの行列式の積に等しくなります。

---

## SciCalcX で行列計算をすぐに

3×3や4×4、長方形の行列では、内積を手計算するのは大変です。**[SciCalcX 行列計算機](/ja/matrix/)** を使えば：
* 積（$A \times B$）、和（$A + B$）、スカラー倍をすぐに計算できます。
* 行列式（$\det A$）、逆行列（$A^{-1}$）、転置行列（$A^T$）を求められます。
* 連立一次方程式を手順を追って解けます。

---

## 参考文献

* **Gilbert Strang（MIT OpenCourseWare 18.06）** — [Multiplication and Inverse Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)：行列の積と逆行列、列空間、幾何的な意味を扱う定番の講義（英語）。
* **Wolfram MathWorld** — [Matrix Multiplication](https://mathworld.wolfram.com/MatrixMultiplication.html)：行列の積の形式的な定義と型の条件（英語）。
* **OpenStax College Algebra 2e** — [Systems of Linear Equations: Matrices (Section 9.6)](https://openstax.org/books/college-algebra-2e/pages/9-6-solving-systems-with-gaussian-elimination)：行基本変形とガウスの消去法の例題（英語）。
