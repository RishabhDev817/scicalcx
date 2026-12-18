---
title: "Como Calcular o Desvio Padrão: Fórmulas, Variância e Exemplos Passo a Passo"
seoTitle: "Como Calcular o Desvio Padrão: Passo a Passo"
description: "Entenda desvio padrão e variância. Veja a diferença entre as fórmulas da população e da amostra, calcule passo a passo com um exemplo resolvido e interprete a dispersão dos dados."
pubDate: 2026-12-18
author: "SciCalcX"
category: "Estatística e Probabilidade"
readTime: "9 min de leitura"
calculatorUrl: "/statistics"
calculatorLabel: "Calculadora Estatística SciCalcX"
related: ["matrix-multiplication", "time-complexity"]
tags: ["Estatística", "Desvio Padrão", "Variância", "Análise de Dados", "Matemática"]
---

Imagine que duas turmas façam a mesma prova de física e as duas terminem com média 70 de 100. Olhando só para a média, o desempenho parece igual. Mas veja as notas individuais: na turma A, todos tiraram entre 68 e 72. Na turma B, as notas foram de 40 a 98.

A média aritmética mostra onde fica o centro dos dados, mas não diz nada sobre o quanto os valores se espalham em torno desse centro. O desvio padrão mede justamente esse **espalhamento**. Como ele é calculado na **mesma unidade** dos dados originais (pontos, segundos, metros), dá uma ideia intuitiva de quanto uma medida típica se afasta da média.

---

## 1. O Que o Desvio Padrão Mede?

O desvio padrão ($\sigma$ ou $s$) expressa a distância média entre cada observação de um conjunto de dados e a sua média aritmética.

* **Desvio padrão baixo:** os dados ficam concentrados perto da média. As medidas são consistentes ou precisas. Na indústria, um desvio padrão baixo indica um bom controle de qualidade.
* **Desvio padrão alto:** os dados se espalham por uma faixa ampla. As medidas variam muito. No mercado financeiro, um desvio padrão alto indica volatilidade elevada.
* **Desvio padrão zero:** todos os números do conjunto são iguais. Não há nenhuma dispersão.

### Desvio Padrão x Variância

A variância é a média dos quadrados dos desvios em relação à média:

$$\text{Variância} = \frac{\sum_{i=1}^n (x_i - \bar{x})^2}{n}$$

Onde:
* $x_i$ = valor de cada observação
* $\bar{x}$ = média aritmética do conjunto
* $n$ = número total de observações
* $\sum$ = soma dos quadrados das diferenças de todas as observações

Como a variância eleva cada desvio ao quadrado, a unidade dela é o **quadrado da unidade original** (pontos ao quadrado, reais ao quadrado, segundos ao quadrado). Isso dificulta a interpretação direta.

**O desvio padrão é simplesmente a raiz quadrada positiva da variância:**

$$\text{Desvio Padrão} = \sqrt{\text{Variância}}$$

A raiz quadrada devolve a unidade original, o que permite comparar o resultado diretamente com a média.

---

## 2. População ou Amostra: Qual Fórmula Usar?

Antes de calcular, você precisa saber se os seus dados representam uma **população** inteira ou um subconjunto retirado como **amostra**.

| Característica | Desvio padrão populacional ($\sigma$) | Desvio padrão amostral ($s$) |
| :--- | :--- | :--- |
| **Abrangência** | Inclui todos os membros de um grupo definido (por exemplo, os 500 alunos de uma escola). | Inclui um subconjunto escolhido para estimar o grupo maior (por exemplo, 40 medições de laboratório aleatórias). |
| **Símbolo da média** | $\mu$ (letra grega mi) | $\bar{x}$ (x-barra) |
| **Denominador** | $N$ (tamanho da população) | $n - 1$ (graus de liberdade) |
| **Correção de Bessel** | Não se aplica | Aplica-se ($n - 1$) para evitar a subestimação |

### Fórmula do Desvio Padrão Populacional

$$\sigma = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \mu)^2}$$

Onde:
* $\sigma$ = desvio padrão populacional
* $N$ = número total de observações da população
* $x_i$ = valor da $i$-ésima observação
* $\mu$ = média da população ($\mu = \frac{1}{N} \sum x_i$)
* $\sum$ = soma sobre todas as observações

### Fórmula do Desvio Padrão Amostral

$$s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}$$

Onde:
* $s$ = desvio padrão amostral
* $n$ = tamanho da amostra
* $x_i$ = valor da $i$-ésima observação da amostra
* $\bar{x}$ = média da amostra ($\bar{x} = \frac{1}{n} \sum x_i$)
* $n - 1$ = graus de liberdade

> **Por que dividir por $n - 1$ (correção de Bessel)?**  
> Os valores de uma amostra ficam naturalmente mais próximos da média da amostra $\bar{x}$ do que da média verdadeira e desconhecida da população $\mu$. Dividir por $n$ gera um estimador viesado, que subestima a variância real da população. Dividir por $n - 1$ corrige esse viés e dá uma estimativa não viesada.

---

## 3. Exemplo Resolvido Passo a Passo

Vamos calcular o **desvio padrão amostral** ($s$) das notas de um grupo de laboratório de física:

$$\{12, 16, 18, 20, 24\}$$

O tamanho da amostra é $n = 5$.

### Passo 1: Calcular a média da amostra ($\bar{x}$)

Some todos os valores e divida pela quantidade:

$$\bar{x} = \frac{12 + 16 + 18 + 20 + 24}{5} = \frac{90}{5} = 18$$

### Passo 2: Calcular os desvios em relação à média ($x_i - \bar{x}$)

Subtraia a média ($\bar{x} = 18$) de cada observação:

* $12 - 18 = -6$
* $16 - 18 = -2$
* $18 - 18 = 0$
* $20 - 18 = +2$
* $24 - 18 = +6$

*(Repare: a soma dos desvios é sempre zero: $-6 - 2 + 0 + 2 + 6 = 0$. Por isso os desvios precisam ser elevados ao quadrado.)*

### Passo 3: Elevar cada desvio ao quadrado ($(x_i - \bar{x})^2$)

* $(-6)^2 = 36$
* $(-2)^2 = 4$
* $(0)^2 = 0$
* $(+2)^2 = 4$
* $(+6)^2 = 36$

### Passo 4: Somar os quadrados dos desvios (soma dos quadrados)

$$\sum_{i=1}^{5} (x_i - \bar{x})^2 = 36 + 4 + 0 + 4 + 36 = 80$$

### Passo 5: Dividir pelos graus de liberdade ($n - 1$) para obter a variância amostral ($s^2$)

Como $n = 5$, os graus de liberdade são $n - 1 = 4$:

$$s^2 = \frac{80}{5 - 1} = \frac{80}{4} = 20$$

A variância amostral é $20$.

### Passo 6: Tirar a raiz quadrada para obter o desvio padrão ($s$)

$$s = \sqrt{20} \approx 4{,}4721$$

Arredondando para duas casas decimais, o desvio padrão amostral é **$4{,}47$**.

---

## 4. Tabela-Resumo do Cálculo

Organizar as contas em uma tabela evita erros de sinal e facilita a conferência:

| Observação ($x_i$) | Média ($\bar{x}$) | Desvio ($x_i - \bar{x}$) | Desvio ao quadrado ($(x_i - \bar{x})^2$) |
| :---: | :---: | :---: | :---: |
| $12$ | $18$ | $-6$ | $36$ |
| $16$ | $18$ | $-2$ | $4$ |
| $18$ | $18$ | $0$ | $0$ |
| $20$ | $18$ | $+2$ | $4$ |
| $24$ | $18$ | $+6$ | $36$ |
| **Soma ($\sum$)** | — | **$0$** | **$80$** |

* Variância amostral: $s^2 = \frac{80}{4} = 20$
* Desvio padrão amostral: $s = \sqrt{20} \approx 4{,}47$
* Desvio padrão populacional (se estes dados fossem a população inteira): $\sigma = \sqrt{\frac{80}{5}} = \sqrt{16} = 4{,}00$

---

## 5. Interpretando o Resultado: a Regra 68–95–99,7

Em dados que seguem uma **distribuição normal** (em forma de sino), o desvio padrão define faixas de probabilidade conhecidas como **regra empírica**:

* **$68{,}27\%$ das observações** ficam a até $\pm 1$ desvio padrão da média ($\mu \pm 1\sigma$).
* **$95{,}45\%$ das observações** ficam a até $\pm 2$ desvios padrão da média ($\mu \pm 2\sigma$).
* **$99{,}73\%$ das observações** ficam a até $\pm 3$ desvios padrão da média ($\mu \pm 3\sigma$).

Uma observação a mais de $3$ desvios padrão da média é considerada um valor extremo, ou **outlier**.

---

## 6. Erros Comuns

1. **Confundir amostra ($n-1$) com população ($N$):**  
   Usar $N$ em dados amostrais de um experimento subestima a incerteza real. A menos que você tenha dados de todos os elementos existentes, use a fórmula amostral ($n - 1$).
2. **Esquecer a raiz quadrada:**  
   Parar no passo 5 dá a variância ($s^2$), não o desvio padrão ($s$). Se o resultado final está em unidades ao quadrado, a conta ainda não acabou.
3. **Achar que o desvio padrão funciona bem para dados assimétricos:**  
   O desvio padrão depende da média, então é sensível a valores extremos. Em distribuições muito assimétricas (como renda ou preço de imóveis), a **amplitude interquartil (IQR)** e a mediana medem melhor a dispersão.
4. **Arredondar valores intermediários:**  
   Arredondar desvios ou somas no meio do caminho acumula erros. Mantenha a precisão total até a raiz quadrada final.

---

## 7. Perguntas Frequentes

### O desvio padrão pode ser negativo?
Não. Os desvios são elevados ao quadrado antes de serem somados, então o numerador nunca é negativo. Como se usa a raiz quadrada positiva, o desvio padrão é sempre $\ge 0$.

### Quando o desvio padrão é igual a zero?
Somente quando todos os valores do conjunto são iguais (por exemplo, $\{7, 7, 7, 7\}$). A média é $7$, todos os desvios são $0$ e, portanto, $s = 0$.

### O que acontece com o desvio padrão ao somar ou multiplicar uma constante?
* **Somar uma constante $c$ a todos os valores:** o desvio padrão **não muda**. A distribuição inteira se desloca na reta, mas a distância entre os valores continua a mesma.
* **Multiplicar todos os valores por uma constante $c$:** o desvio padrão é **multiplicado por $|c|$**.

---

## Calcule Estatísticas na Hora com o SciCalcX

Calcular grandes conjuntos de dados à mão é cansativo e sujeito a erros. Use a **[Calculadora Estatística SciCalcX](/pt/statistics/)** para obter:
* Desvio padrão amostral e populacional
* Variância e desvio médio absoluto
* Mediana, moda, quartis e amplitude interquartil (IQR)
* Histogramas e resumo dos cinco números

---

## Referências

* **OpenStax Introductory Statistics** — [Measures of the Spread of the Data](https://openstax.org/books/introductory-statistics/pages/2-7-measures-of-the-spread-of-the-data): explicações de desvio padrão, variância e fórmulas de amostra e população (em inglês).
* **NIST/SEMATECH e-Handbook of Statistical Methods** — [Measures of Dispersion (Section 1.3.5.6)](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm): definições de dispersão, variância amostral e correção de Bessel (em inglês).
* **Wolfram MathWorld** — [Standard Deviation](https://mathworld.wolfram.com/StandardDeviation.html): definição matemática do desvio padrão e propriedades da distribuição normal (em inglês).
