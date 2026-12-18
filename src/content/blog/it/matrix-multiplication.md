---
title: "Prodotto tra Matrici: Regole, Procedimento Passo per Passo ed Esempi Svolti"
seoTitle: "Prodotto tra Matrici: Regole ed Esempi Svolti"
description: "Impara a moltiplicare le matrici passo per passo. Condizione di compatibilità delle dimensioni, prodotto righe per colonne, esempi 2x2 e 3x3 e perché AB è diverso da BA."
pubDate: 2026-12-18
author: "SciCalcX"
category: "Algebra Lineare"
readTime: "10 min di lettura"
calculatorUrl: "/matrix"
calculatorLabel: "Calcolatrice Matrici SciCalcX"
related: ["standard-deviation", "time-complexity"]
tags: ["Matrici", "Algebra Lineare", "Prodotto tra Matrici", "Matematica", "Vettori"]
---

Quando gli studenti incontrano per la prima volta il prodotto tra matrici, l'istinto è moltiplicare gli elementi nella stessa posizione, proprio come nella somma tra matrici. Ma il prodotto tra matrici funziona in modo completamente diverso: si calcola una serie di **prodotti scalari righe per colonne**.

Questa definizione non è arbitraria. In algebra lineare una matrice rappresenta una trasformazione lineare dello spazio, come una rotazione, una deformazione o un cambio di scala. Moltiplicare due matrici significa applicare una trasformazione subito dopo l'altra. Capire il meccanismo righe per colonne apre la strada alla grafica 3D, alle simulazioni fisiche, alle reti neurali e ai sistemi di equazioni lineari.

---

## 1. La Regola di Compatibilità delle Dimensioni

Prima di fare qualsiasi calcolo, controlla le **dimensioni** (l'ordine) delle due matrici. Una matrice si descrive come **Righe × Colonne** ($m \times n$).

> **La regola d'oro del prodotto tra matrici:**  
> Due matrici $A$ e $B$ si possono moltiplicare per ottenere il prodotto $AB$ **se e solo se** il numero di colonne della prima matrice ($A$) è uguale al numero di righe della seconda ($B$).

Se la matrice $A$ ha dimensioni $m \times k$ e la matrice $B$ ha dimensioni $k \times n$:

$$\underset{(m \times \mathbf{k})}{A} \times \underset{(\mathbf{k} \times n)}{B} = \underset{(m \times n)}{C}$$

* Le **dimensioni interne** devono coincidere ($k = k$).
* Le **dimensioni esterne** determinano le dimensioni della matrice prodotto ($m \times n$).

### Esempi di Compatibilità

| Dimensioni di $A$ | Dimensioni di $B$ | Interne uguali? | Prodotto $AB$ possibile? | Dimensioni del risultato |
| :---: | :---: | :---: | :---: | :---: |
| $2 \times 3$ | $3 \times 2$ | Sì ($3 = 3$) | **Sì** | $2 \times 2$ |
| $3 \times 2$ | $2 \times 4$ | Sì ($2 = 2$) | **Sì** | $3 \times 4$ |
| $2 \times 2$ | $3 \times 2$ | No ($2 \neq 3$) | **No (non definito)** | Non definito |
| $1 \times 4$ | $4 \times 1$ | Sì ($4 = 4$) | **Sì** | $1 \times 1$ (scalare) |

---

## 2. La Formula Generale

Per due matrici compatibili $A_{m \times k}$ e $B_{k \times n}$, ogni elemento $C_{ij}$ della matrice risultato $C_{m \times n}$ è il prodotto scalare tra la **riga $i$ di $A$** e la **colonna $j$ di $B$**:

$$C_{ij} = \sum_{p=1}^{k} A_{ip} B_{pj} = A_{i1}B_{1j} + A_{i2}B_{2j} + \dots + A_{ik}B_{kj}$$

Dove:
* $C_{ij}$ = elemento nella riga $i$ e colonna $j$ della matrice risultato $C$
* $A_{ip}$ = elemento nella riga $i$ e colonna $p$ della matrice di sinistra $A$
* $B_{pj}$ = elemento nella riga $p$ e colonna $j$ della matrice di destra $B$
* $k$ = dimensione interna comune (colonne di $A$ / righe di $B$)
* $i$ = indice di riga del prodotto ($1 \le i \le m$)
* $j$ = indice di colonna del prodotto ($1 \le j \le n$)
* $\sum_{p=1}^k$ = somma dei prodotti dei $k$ elementi corrispondenti

---

## 3. Esempio Svolto: Prodotto di Matrici 2×2

Moltiplichiamo due matrici $2 \times 2$, $A$ e $B$:

$$A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}, \quad B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$$

Poiché entrambe sono $2 \times 2$, le dimensioni interne coincidono ($2 = 2$) e il risultato $C = AB$ sarà anch'esso $2 \times 2$:

$$C = \begin{pmatrix} C_{11} & C_{12} \\ C_{21} & C_{22} \end{pmatrix}$$

### Passo 1: Calcolare $C_{11}$ (Riga 1 di $A$ $\cdot$ Colonna 1 di $B$)

Moltiplica la riga 1 di $A$ $[2, 3]$ per la colonna 1 di $B$ $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$:

$$C_{11} = (2 \times 5) + (3 \times 7) = 10 + 21 = 31$$

### Passo 2: Calcolare $C_{12}$ (Riga 1 di $A$ $\cdot$ Colonna 2 di $B$)

Moltiplica la riga 1 di $A$ $[2, 3]$ per la colonna 2 di $B$ $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$:

$$C_{12} = (2 \times 6) + (3 \times 8) = 12 + 24 = 36$$

### Passo 3: Calcolare $C_{21}$ (Riga 2 di $A$ $\cdot$ Colonna 1 di $B$)

Moltiplica la riga 2 di $A$ $[1, 4]$ per la colonna 1 di $B$ $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$:

$$C_{21} = (1 \times 5) + (4 \times 7) = 5 + 28 = 33$$

### Passo 4: Calcolare $C_{22}$ (Riga 2 di $A$ $\cdot$ Colonna 2 di $B$)

Moltiplica la riga 2 di $A$ $[1, 4]$ per la colonna 2 di $B$ $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$:

$$C_{22} = (1 \times 6) + (4 \times 8) = 6 + 32 = 38$$

### Risultato Finale 2×2

$$C = AB = \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix}$$

---

## 4. Esempio Svolto: Matrice 3×3 per un Vettore Colonna 3×1

In fisica e ingegneria, moltiplicare una matrice di trasformazione $3 \times 3$ per un vettore posizione $3 \times 1$ fornisce le coordinate dopo una rotazione o una deformazione:

$$M = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}, \quad v = \begin{pmatrix} 3 \\ 1 \\ 2 \end{pmatrix}$$

Qui $M$ è $3 \times 3$ e $v$ è $3 \times 1$. Le dimensioni interne coincidono ($3 = 3$), quindi il risultato è un vettore $3 \times 1$:

$$\text{Riga 1:} \quad (1 \times 3) + (0 \times 1) + (2 \times 2) = 3 + 0 + 4 = 7$$

$$\text{Riga 2:} \quad (-1 \times 3) + (3 \times 1) + (1 \times 2) = -3 + 3 + 2 = 2$$

$$\text{Riga 3:} \quad (0 \times 3) + (2 \times 1) + (4 \times 2) = 0 + 2 + 8 = 10$$

$$Mv = \begin{pmatrix} 7 \\ 2 \\ 10 \end{pmatrix}$$

---

## 5. Proprietà Fondamentali del Prodotto tra Matrici

Il prodotto tra matrici segue regole diverse dalla moltiplicazione tra numeri:

### 1. Non è commutativo: $AB \neq BA$ (in generale)
Con i numeri, $2 \times 3 = 3 \times 2$. Con le matrici **l'ordine conta**. Anche quando $AB$ e $BA$ sono entrambi definiti e hanno le stesse dimensioni, i due prodotti quasi mai coincidono.

Con le matrici $A$ e $B$ dell'esempio:

$$BA = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix} = \begin{pmatrix} 16 & 39 \\ 22 & 53 \end{pmatrix} \neq \begin{pmatrix} 31 & 36 \\ 33 & 38 \end{pmatrix} = AB$$

### 2. Proprietà associativa: $A(BC) = (AB)C$
Puoi raggruppare le moltiplicazioni come vuoi, purché l'ordine delle matrici da sinistra a destra resti lo stesso.

### 3. Proprietà distributiva: $A(B + C) = AB + AC$
Il prodotto tra matrici è distributivo rispetto alla somma.

### 4. Matrice identità: $AI = IA = A$
Per ogni matrice quadrata $A_{n \times n}$, moltiplicare per la matrice identità $I_n$ (uno sulla diagonale principale, zero altrove) lascia la matrice invariata:

$$I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad \begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$$

---

## 6. Errori Comuni da Evitare

1. **Moltiplicare elemento per elemento (prodotto di Hadamard):**  
   Un errore frequente è calcolare $C_{ij} = A_{ij} \times B_{ij}$. Il prodotto elemento per elemento esiste nelle librerie di programmazione (come `a * b` in NumPy), ma è il prodotto di Hadamard, non il prodotto righe per colonne.
2. **Scambiare righe e colonne:**  
   Prendi sempre le **righe (orizzontali) della matrice di sinistra** e le **colonne (verticali) della matrice di destra**. Moltiplicare colonne per righe dà un risultato sbagliato.
3. **Errori di segno e di calcolo:**  
   Ogni elemento richiede più moltiplicazioni e somme, quindi un solo segno meno sbagliato rovina l'intera matrice. Usa le parentesi nei passaggi intermedi.
4. **Saltare il controllo delle dimensioni:**  
   Moltiplicare matrici le cui dimensioni interne non coincidono è un'operazione non definita.

---

## 7. Domande Frequenti

### Se $AB = 0$, allora $A = 0$ oppure $B = 0$?
No! Con i numeri, $ab = 0$ implica $a = 0$ oppure $b = 0$ (legge di annullamento del prodotto). Con le matrici, due matrici non nulle possono avere come prodotto la matrice nulla. Per esempio:

$$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$$

### Si può moltiplicare una matrice per se stessa?
Solo se è **quadrata** ($n \times n$). Se la matrice ha dimensioni $m \times n$ con $m \neq n$, il prodotto $A \times A$ non è definito perché il numero di colonne ($n$) è diverso dal numero di righe ($m$).

### Che relazione c'è tra prodotto di matrici e determinante?
Per due matrici quadrate $A$ e $B$ della stessa dimensione:

$$\det(AB) = \det(A) \times \det(B)$$

Il determinante del prodotto è uguale al prodotto dei determinanti.

---

## Calcola le Matrici in un Attimo con SciCalcX

Con matrici 3×3, 4×4 o rettangolari, calcolare i prodotti scalari a mano richiede tempo. Usa la **[Calcolatrice Matrici SciCalcX](/it/matrix/)** per:
* Calcolare prodotti ($A \times B$), somme ($A + B$) e prodotti per uno scalare all'istante.
* Ottenere determinanti ($\det A$), matrici inverse ($A^{-1}$) e trasposte ($A^T$).
* Risolvere sistemi di equazioni lineari passo per passo.

---

## Riferimenti

* **Gilbert Strang (MIT OpenCourseWare 18.06)** — [Multiplication and Inverse Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/): corso classico su algebra delle matrici, spazio delle colonne e interpretazione geometrica del prodotto (in inglese).
* **Wolfram MathWorld** — [Matrix Multiplication](https://mathworld.wolfram.com/MatrixMultiplication.html): definizione formale e condizioni sulle dimensioni (in inglese).
* **OpenStax College Algebra 2e** — [Systems of Linear Equations: Matrices (Section 9.6)](https://openstax.org/books/college-algebra-2e/pages/9-6-solving-systems-with-gaussian-elimination): esempi di operazioni sulle righe ed eliminazione di Gauss (in inglese).
