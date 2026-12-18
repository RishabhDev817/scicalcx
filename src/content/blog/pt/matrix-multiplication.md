---
title: "Multiplicação de Matrizes: Regras, Passo a Passo e Exemplos Resolvidos"
seoTitle: "Multiplicação de Matrizes: Regras e Exemplos"
description: "Aprenda a multiplicar matrizes passo a passo. Entenda a condição de existência do produto, o cálculo linha por coluna, exemplos 2x2 e 3x3 e por que AB é diferente de BA."
pubDate: 2026-12-18
author: "SciCalcX"
category: "Álgebra Linear"
readTime: "10 min de leitura"
calculatorUrl: "/matrix"
calculatorLabel: "Calculadora de Matrizes SciCalcX"
related: ["standard-deviation", "time-complexity"]
tags: ["Matrizes", "Álgebra Linear", "Multiplicação de Matrizes", "Matemática", "Vetores"]
---

Quando os estudantes encontram a multiplicação de matrizes pela primeira vez, o instinto natural é multiplicar os elementos que estão na mesma posição, exatamente como na soma de matrizes. Mas a multiplicação de matrizes funciona de um jeito completamente diferente: ela calcula uma sequência de **produtos escalares linha por coluna**.

Essa definição não é arbitrária. Na álgebra linear, uma matriz representa uma transformação linear do espaço, como uma rotação, um cisalhamento ou uma mudança de escala. Multiplicar duas matrizes equivale a aplicar uma transformação logo depois da outra. Entender esse mecanismo linha por coluna abre caminho para computação gráfica 3D, simulações físicas, redes neurais e sistemas de equações lineares.

---

## 1. A Regra de Compatibilidade das Dimensões

Antes de fazer qualquer conta, verifique as **dimensões** (a ordem) das duas matrizes. Uma matriz é descrita como **Linhas × Colunas** ($m \times n$).

> **A regra de ouro da multiplicação de matrizes:**  
> Duas matrizes $A$ e $B$ podem ser multiplicadas para formar o produto $AB$ **se e somente se** o número de colunas da primeira matriz ($A$) for igual ao número de linhas da segunda matriz ($B$).

Se a matriz $A$ tem dimensões $m \times k$ e a matriz $B$ tem dimensões $k \times n$:

$$\underset{(m \times \mathbf{k})}{A} \times \underset{(\mathbf{k} \times n)}{B} = \underset{(m \times n)}{C}$$

* As **dimensões internas** precisam ser iguais ($k = k$).
* As **dimensões externas** definem o tamanho da matriz produto ($m \times n$).

### Exemplos de Compatibilidade

| Dimensões de $A$ | Dimensões de $B$ | Internas iguais? | Produto $AB$ existe? | Dimensões do resultado |
| :---: | :---: | :---: | :---: | :---: |
| $2 \times 3$ | $3 \times 2$ | Sim ($3 = 3$) | **Sim** | $2 \times 2$ |
| $3 \times 2$ | $2 \times 4$ | Sim ($2 = 2$) | **Sim** | $3 \times 4$ |
| $2 \times 2$ | $3 \times 2$ | Não ($2 \neq 3$) | **Não (indefinido)** | Indefinido |
| $1 \times 4$ | $4 \times 1$ | Sim ($4 = 4$) | **Sim** | $1 \times 1$ (escalar) |

---

## 2. A Fórmula Geral

Para duas matrizes compatíveis $A_{m \times k}$ e $B_{k \times n}$, cada elemento $C_{ij}$ da matriz resultante $C_{m \times n}$ é o produto escalar entre a **linha $i$ de $A$** e a **coluna $j$ de $B$**:

$$C_{ij} = \sum_{p=1}^{k} A_{ip} B_{pj} = A_{i1}B_{1j} + A_{i2}B_{2j} + \dots + A_{ik}B_{kj}$$

Onde:
* $C_{ij}$ = elemento na linha $i$ e coluna $j$ da matriz resultante $C$
* $A_{ip}$ = elemento na linha $i$ e coluna $p$ da matriz da esquerda $A$
* $B_{pj}$ = elemento na linha $p$ e coluna $j$ da matriz da direita $B$
* $k$ = dimensão interna comum (colunas de $A$ / linhas de $B$)
* $i$ = índice da linha no produto ($1 \le i \le m$)
* $j$ = índice da coluna no produto ($1 \le j \le n$)
* $\sum_{p=1}^k$ = soma dos produtos dos $k$ elementos correspondentes

---

## 3. Exemplo Resolvido: Multiplicação de Matrizes 2×2

Vamos multiplicar duas matrizes $2 \times 2$, $A$ e $B$:

$$A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}, \quad B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$$

Como as duas matrizes são $2 \times 2$, as dimensões internas são iguais ($2 = 2$) e o resultado $C = AB$ também será $2 \times 2$:

$$C = \begin{pmatrix} C_{11} & C_{12} \\ C_{21} & C_{22} \end{pmatrix}$$

### Passo 1: Calcular $C_{11}$ (Linha 1 de $A$ $\cdot$ Coluna 1 de $B$)

Multiplique a linha 1 de $A$ $[2, 3]$ pela coluna 1 de $B$ $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$:

$$C_{11} = (2 \times 5) + (3 \times 7) = 10 + 21 = 31$$

### Passo 2: Calcular $C_{12}$ (Linha 1 de $A$ $\cdot$ Coluna 2 de $B$)

Multiplique a linha 1 de $A$ $[2, 3]$ pela coluna 2 de $B$ $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$:

$$C_{12} = (2 \times 6) + (3 \times 8) = 12 + 24 = 36$$

### Passo 3: Calcular $C_{21}$ (Linha 2 de $A$ $\cdot$ Coluna 1 de $B$)

Multiplique a linha 2 de $A$ $[1, 4]$ pela coluna 1 de $B$ $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$:

$$C_{21} = (1 \times 5) + (4 \times 7) = 5 + 28 = 33$$

### Passo 4: Calcular $C_{22}$ (Linha 2 de $A$ $\cdot$ Coluna 2 de $B$)

Multiplique a linha 2 de $A$ $[1, 4]$ pela coluna 2 de $B$ $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$:

$$C_{22} = (1 \times 6) + (4 \times 8) = 6 + 32 = 38$$

### Resultado Final 2×2

$$C = AB = \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix}$$

---

## 4. Exemplo Resolvido: Matriz 3×3 por um Vetor Coluna 3×1

Em física e engenharia, multiplicar uma matriz de transformação $3 \times 3$ por um vetor posição $3 \times 1$ dá as coordenadas depois de uma rotação ou cisalhamento:

$$M = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}, \quad v = \begin{pmatrix} 3 \\ 1 \\ 2 \end{pmatrix}$$

Aqui, $M$ é $3 \times 3$ e $v$ é $3 \times 1$. As dimensões internas são iguais ($3 = 3$), então o resultado é um vetor $3 \times 1$:

$$\text{Linha 1:} \quad (1 \times 3) + (0 \times 1) + (2 \times 2) = 3 + 0 + 4 = 7$$

$$\text{Linha 2:} \quad (-1 \times 3) + (3 \times 1) + (1 \times 2) = -3 + 3 + 2 = 2$$

$$\text{Linha 3:} \quad (0 \times 3) + (2 \times 1) + (4 \times 2) = 0 + 2 + 8 = 10$$

$$Mv = \begin{pmatrix} 7 \\ 2 \\ 10 \end{pmatrix}$$

---

## 5. Propriedades Importantes da Multiplicação de Matrizes

A multiplicação de matrizes segue regras diferentes da multiplicação de números:

### 1. Não é comutativa: $AB \neq BA$ (em geral)
Com números, $2 \times 3 = 3 \times 2$. Com matrizes, **a ordem importa**. Mesmo quando $AB$ e $BA$ existem e têm as mesmas dimensões, os produtos quase nunca são iguais.

Usando as matrizes $A$ e $B$ do exemplo:

$$BA = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix} = \begin{pmatrix} 16 & 39 \\ 22 & 53 \end{pmatrix} \neq \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix} = AB$$

### 2. Propriedade associativa: $A(BC) = (AB)C$
Você pode agrupar as multiplicações como quiser, desde que mantenha a ordem das matrizes da esquerda para a direita.

### 3. Propriedade distributiva: $A(B + C) = AB + AC$
A multiplicação de matrizes é distributiva em relação à soma.

### 4. Matriz identidade: $AI = IA = A$
Para qualquer matriz quadrada $A_{n \times n}$, multiplicar pela matriz identidade $I_n$ (uns na diagonal principal, zeros no resto) não altera a matriz:

$$I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad \begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$$

---

## 6. Erros Comuns

1. **Multiplicar elemento por elemento (produto de Hadamard):**  
   Um erro frequente é calcular $C_{ij} = A_{ij} \times B_{ij}$. A multiplicação elemento a elemento existe em bibliotecas de programação (como `a * b` no NumPy), mas é o produto de Hadamard, não a multiplicação de matrizes usual.
2. **Trocar linhas e colunas:**  
   Sempre use as **linhas (horizontais) da matriz da esquerda** e as **colunas (verticais) da matriz da direita**. Multiplicar colunas por linhas dá um resultado errado.
3. **Erros de sinal e de conta:**  
   Cada elemento exige várias multiplicações e somas, então um único sinal negativo errado estraga a matriz inteira. Use parênteses nos passos intermediários.
4. **Ignorar a verificação das dimensões:**  
   Multiplicar matrizes cujas dimensões internas não coincidem é uma operação indefinida.

---

## 7. Perguntas Frequentes

### Se $AB = 0$, então $A = 0$ ou $B = 0$?
Não! Com números, $ab = 0$ implica $a = 0$ ou $b = 0$ (a lei do anulamento do produto). Com matrizes, duas matrizes não nulas podem ter produto igual à matriz nula. Por exemplo:

$$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$$

### Dá para multiplicar uma matriz por ela mesma?
Só se ela for **quadrada** ($n \times n$). Se a matriz tem dimensões $m \times n$ com $m \neq n$, o produto $A \times A$ é indefinido, porque o número de colunas ($n$) não é igual ao número de linhas ($m$).

### Qual a relação entre multiplicação de matrizes e determinantes?
Para duas matrizes quadradas $A$ e $B$ do mesmo tamanho:

$$\det(AB) = \det(A) \times \det(B)$$

O determinante do produto é igual ao produto dos determinantes.

---

## Resolva Matrizes na Hora com o SciCalcX

Com matrizes 3×3, 4×4 ou retangulares, calcular os produtos escalares à mão leva tempo. Use a **[Calculadora de Matrizes SciCalcX](/pt/matrix/)** para:
* Calcular produtos ($A \times B$), somas ($A + B$) e multiplicação por escalar na hora.
* Obter determinantes ($\det A$), matrizes inversas ($A^{-1}$) e transpostas ($A^T$).
* Resolver sistemas de equações lineares passo a passo.

---

## Referências

* **Gilbert Strang (MIT OpenCourseWare 18.06)** — [Multiplication and Inverse Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/): curso clássico sobre álgebra de matrizes, espaço coluna e interpretação geométrica do produto (em inglês).
* **Wolfram MathWorld** — [Matrix Multiplication](https://mathworld.wolfram.com/MatrixMultiplication.html): definição formal e condições de dimensão (em inglês).
* **OpenStax College Algebra 2e** — [Systems of Linear Equations: Matrices (Section 9.6)](https://openstax.org/books/college-algebra-2e/pages/9-6-solving-systems-with-gaussian-elimination): exemplos de operações com linhas e eliminação de Gauss (em inglês).
