---
title: "Come Calcolare la Deviazione Standard: Formule, Varianza ed Esempi Passo per Passo"
seoTitle: "Come Calcolare la Deviazione Standard: Esempi"
description: "Capire deviazione standard e varianza. Differenza tra formula della popolazione e del campione, calcolo passo per passo con un esempio svolto e interpretazione della dispersione dei dati."
pubDate: 2026-12-18
author: "SciCalcX"
category: "Statistica e Probabilità"
readTime: "9 min di lettura"
calculatorUrl: "/statistics"
calculatorLabel: "Calcolatrice Statistica SciCalcX"
related: ["matrix-multiplication", "time-complexity"]
tags: ["Statistica", "Deviazione Standard", "Varianza", "Analisi dei Dati", "Matematica"]
---

Immagina che due classi sostengano lo stesso compito di fisica ed entrambe ottengano una media di 70 su 100. Guardando solo la media, i risultati sembrano identici. Ma guarda i voti dei singoli studenti: nella classe A tutti hanno preso tra 68 e 72. Nella classe B i voti vanno da 40 a 98.

La media aritmetica indica dove si trova il centro dei dati, ma non dice nulla su quanto i valori si disperdono intorno a quel centro. La deviazione standard misura proprio questa **dispersione**. Poiché si esprime nella **stessa unità di misura** dei dati originali (punti, secondi, metri), dà un'idea intuitiva di quanto una misura tipica si allontana dalla media.

---

## 1. Che Cosa Misura la Deviazione Standard?

La deviazione standard ($\sigma$ o $s$) esprime la distanza media tra le singole osservazioni di un insieme di dati e la loro media aritmetica.

* **Deviazione standard bassa:** i dati sono concentrati intorno alla media. Le misure sono coerenti o precise. Nella produzione industriale indica un buon controllo qualità.
* **Deviazione standard alta:** i dati sono sparsi su un intervallo ampio. Le misure variano molto. Nei mercati finanziari indica una volatilità elevata.
* **Deviazione standard zero:** tutti i valori dell'insieme sono uguali. Non c'è alcuna dispersione.

### Deviazione Standard e Varianza

La varianza è la media dei quadrati degli scarti dalla media:

$$\text{Varianza} = \frac{\sum_{i=1}^n (x_i - \bar{x})^2}{n}$$

Dove:
* $x_i$ = valore di ogni osservazione
* $\bar{x}$ = media aritmetica dell'insieme
* $n$ = numero totale di osservazioni
* $\sum$ = somma dei quadrati degli scarti di tutte le osservazioni

Poiché la varianza eleva al quadrato ogni scarto, la sua unità è il **quadrato dell'unità originale** (punti al quadrato, euro al quadrato, secondi al quadrato). Questo la rende difficile da interpretare direttamente.

**La deviazione standard è semplicemente la radice quadrata positiva della varianza:**

$$\text{Deviazione Standard} = \sqrt{\text{Varianza}}$$

La radice quadrata riporta il risultato all'unità di misura originale, così si può confrontare direttamente con la media.

---

## 2. Popolazione o Campione: Quale Formula Usare?

Prima di calcolare, devi stabilire se i tuoi dati rappresentano un'intera **popolazione** o un sottoinsieme estratto come **campione**.

| Caratteristica | Deviazione standard della popolazione ($\sigma$) | Deviazione standard campionaria ($s$) |
| :--- | :--- | :--- |
| **Ambito** | Comprende tutti i membri di un gruppo definito (per esempio, tutti i 500 studenti di una scuola). | Comprende un sottoinsieme scelto per stimare il gruppo più ampio (per esempio, 40 misure di laboratorio casuali). |
| **Simbolo della media** | $\mu$ (lettera greca mu) | $\bar{x}$ (x segnato) |
| **Denominatore** | $N$ (dimensione della popolazione) | $n - 1$ (gradi di libertà) |
| **Correzione di Bessel** | Non si applica | Si applica ($n - 1$) per evitare la sottostima |

### Formula della Deviazione Standard della Popolazione

$$\sigma = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \mu)^2}$$

Dove:
* $\sigma$ = deviazione standard della popolazione
* $N$ = numero totale di osservazioni della popolazione
* $x_i$ = valore della $i$-esima osservazione
* $\mu$ = media della popolazione ($\mu = \frac{1}{N} \sum x_i$)
* $\sum$ = somma su tutte le osservazioni

### Formula della Deviazione Standard Campionaria

$$s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}$$

Dove:
* $s$ = deviazione standard campionaria
* $n$ = dimensione del campione
* $x_i$ = valore della $i$-esima osservazione del campione
* $\bar{x}$ = media del campione ($\bar{x} = \frac{1}{n} \sum x_i$)
* $n - 1$ = gradi di libertà

> **Perché dividere per $n - 1$ (correzione di Bessel)?**  
> I valori di un campione sono naturalmente più vicini alla media campionaria $\bar{x}$ che alla vera media della popolazione $\mu$, che non conosciamo. Dividere per $n$ produce uno stimatore distorto, che sottostima sistematicamente la varianza reale. Dividere per $n - 1$ corregge questa distorsione e fornisce una stima corretta.

---

## 3. Esempio Svolto Passo per Passo

Calcoliamo la **deviazione standard campionaria** ($s$) dei voti di un gruppo di laboratorio di fisica:

$$\{12, 16, 18, 20, 24\}$$

La dimensione del campione è $n = 5$.

### Passo 1: Calcolare la media del campione ($\bar{x}$)

Somma tutti i valori e dividi per il loro numero:

$$\bar{x} = \frac{12 + 16 + 18 + 20 + 24}{5} = \frac{90}{5} = 18$$

### Passo 2: Calcolare gli scarti dalla media ($x_i - \bar{x}$)

Sottrai la media ($\bar{x} = 18$) da ogni osservazione:

* $12 - 18 = -6$
* $16 - 18 = -2$
* $18 - 18 = 0$
* $20 - 18 = +2$
* $24 - 18 = +6$

*(Nota: la somma degli scarti è sempre zero: $-6 - 2 + 0 + 2 + 6 = 0$. Per questo gli scarti vanno elevati al quadrato.)*

### Passo 3: Elevare al quadrato ogni scarto ($(x_i - \bar{x})^2$)

* $(-6)^2 = 36$
* $(-2)^2 = 4$
* $(0)^2 = 0$
* $(+2)^2 = 4$
* $(+6)^2 = 36$

### Passo 4: Sommare i quadrati degli scarti (somma dei quadrati)

$$\sum_{i=1}^{5} (x_i - \bar{x})^2 = 36 + 4 + 0 + 4 + 36 = 80$$

### Passo 5: Dividere per i gradi di libertà ($n - 1$) per ottenere la varianza campionaria ($s^2$)

Poiché $n = 5$, i gradi di libertà sono $n - 1 = 4$:

$$s^2 = \frac{80}{5 - 1} = \frac{80}{4} = 20$$

La varianza campionaria è $20$.

### Passo 6: Estrarre la radice quadrata per ottenere la deviazione standard ($s$)

$$s = \sqrt{20} \approx 4{,}4721$$

Arrotondando a due cifre decimali, la deviazione standard campionaria è **$4{,}47$**.

---

## 4. Tabella Riassuntiva del Calcolo

Organizzare i calcoli in una tabella evita errori di segno e rende semplice la verifica:

| Osservazione ($x_i$) | Media ($\bar{x}$) | Scarto ($x_i - \bar{x}$) | Scarto al quadrato ($(x_i - \bar{x})^2$) |
| :---: | :---: | :---: | :---: |
| $12$ | $18$ | $-6$ | $36$ |
| $16$ | $18$ | $-2$ | $4$ |
| $18$ | $18$ | $0$ | $0$ |
| $20$ | $18$ | $+2$ | $4$ |
| $24$ | $18$ | $+6$ | $36$ |
| **Somma ($\sum$)** | — | **$0$** | **$80$** |

* Varianza campionaria: $s^2 = \frac{80}{4} = 20$
* Deviazione standard campionaria: $s = \sqrt{20} \approx 4{,}47$
* Deviazione standard della popolazione (se questi dati fossero l'intera popolazione): $\sigma = \sqrt{\frac{80}{5}} = \sqrt{16} = 4{,}00$

---

## 5. Interpretare il Risultato: la Regola 68–95–99,7

Per i dati che seguono una **distribuzione normale** (a campana), la deviazione standard definisce intervalli di probabilità noti come **regola empirica**:

* **Il $68{,}27\%$ delle osservazioni** cade entro $\pm 1$ deviazione standard dalla media ($\mu \pm 1\sigma$).
* **Il $95{,}45\%$ delle osservazioni** cade entro $\pm 2$ deviazioni standard dalla media ($\mu \pm 2\sigma$).
* **Il $99{,}73\%$ delle osservazioni** cade entro $\pm 3$ deviazioni standard dalla media ($\mu \pm 3\sigma$).

Un'osservazione che dista più di $3$ deviazioni standard dalla media è considerata un valore estremo, o **outlier**.

---

## 6. Errori Comuni da Evitare

1. **Confondere campione ($n-1$) e popolazione ($N$):**  
   Usare $N$ con dati campionari di un esperimento sottostima l'incertezza reale. A meno che tu non abbia i dati di tutti gli elementi esistenti, usa la formula campionaria ($n - 1$).
2. **Dimenticare la radice quadrata:**  
   Fermarsi al passo 5 dà la varianza ($s^2$), non la deviazione standard ($s$). Se il risultato finale è in unità al quadrato, il calcolo non è finito.
3. **Pensare che la deviazione standard vada bene per dati asimmetrici:**  
   La deviazione standard si basa sulla media, quindi è sensibile ai valori estremi. Per distribuzioni molto asimmetriche (come i redditi o i prezzi delle case), lo **scarto interquartile (IQR)** e la mediana misurano meglio la dispersione.
4. **Arrotondare i valori intermedi:**  
   Arrotondare scarti o somme a metà calcolo accumula errori. Mantieni la precisione completa fino alla radice quadrata finale.

---

## 7. Domande Frequenti

### La deviazione standard può essere negativa?
No. Gli scarti vengono elevati al quadrato prima di essere sommati, quindi il numeratore non è mai negativo. Poiché si prende la radice quadrata positiva, la deviazione standard è sempre $\ge 0$.

### Quando la deviazione standard è uguale a zero?
Solo quando tutti i valori dell'insieme sono uguali (per esempio, $\{7, 7, 7, 7\}$). La media è $7$, tutti gli scarti sono $0$ e quindi $s = 0$.

### Cosa succede alla deviazione standard se aggiungo o moltiplico una costante?
* **Aggiungere una costante $c$ a tutti i valori:** la deviazione standard **non cambia**. L'intera distribuzione si sposta sulla retta, ma la distanza tra i valori resta la stessa.
* **Moltiplicare tutti i valori per una costante $c$:** la deviazione standard viene **moltiplicata per $|c|$**.

---

## Calcola le Statistiche in un Attimo con SciCalcX

Calcolare a mano grandi insiemi di dati è faticoso e facile da sbagliare. Usa la **[Calcolatrice Statistica SciCalcX](/it/statistics/)** per ottenere:
* Deviazione standard campionaria e della popolazione
* Varianza e scarto medio assoluto
* Mediana, moda, quartili e scarto interquartile (IQR)
* Istogrammi e riepilogo dei cinque numeri

---

## Riferimenti

* **OpenStax Introductory Statistics** — [Measures of the Spread of the Data](https://openstax.org/books/introductory-statistics/pages/2-7-measures-of-the-spread-of-the-data): spiegazioni di deviazione standard, varianza e formule di campione e popolazione (in inglese).
* **NIST/SEMATECH e-Handbook of Statistical Methods** — [Measures of Dispersion (Section 1.3.5.6)](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm): definizioni di dispersione, varianza campionaria e correzione di Bessel (in inglese).
* **Wolfram MathWorld** — [Standard Deviation](https://mathworld.wolfram.com/StandardDeviation.html): definizione matematica della deviazione standard e proprietà della distribuzione normale (in inglese).
