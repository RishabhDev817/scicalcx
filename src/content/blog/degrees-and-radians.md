---
title: "Degrees and Radians: Converting and Calculators"
description: "Learn how to convert between degrees and radians, why calculus uses radians, and how DEG vs RAD mode changes calculator answers."
pubDate: 2026-12-18
updatedDate: 2026-12-22
author: "SciCalcX"
category: "Trigonometry"
readTime: "7 min read"
calculatorUrl: "/"
calculatorLabel: "SciCalcX Scientific Calculator"
related: ["logarithm-rules-and-examples", "chain-rule-explained", "completing-the-square"]
tags: ["Trigonometry", "Degrees", "Radians", "Calculators"]
---

Degrees split a full circle into $360$ equal parts, whereas radians measure an angle by the arc length it sweeps along a circle of radius $1$, making a full circle $2\pi$ radians. Because $180^\circ$ equals $\pi$ radians, you convert between them by multiplying by $\frac{\pi}{180}$ or $\frac{180}{\pi}$.

## What you need to know first

* **Circumference of a unit circle**: A circle with radius $r = 1$ has circumference $2\pi r = 2\pi$.
* **Right and straight angles**: A quarter turn is $90^\circ = \frac{\pi}{2}\text{ rad}$, and a half turn is $180^\circ = \pi\text{ rad}$.
* **Calculator angle mode**: Trigonometric functions (`sin`, `cos`, `tan`) read your input differently depending on whether the calculator is set to **DEG** or **RAD**.

<svg viewBox="0 0 260 150" class="w-full max-w-xs mx-auto my-4" role="img" aria-label="Unit circle showing 0, 90 degrees or pi/2, and 180 degrees or pi">
  <title>Degrees and radians on a half circle</title>
  <line x1="20" y1="120" x2="240" y2="120" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.5"/>
  <line x1="130" y1="15" x2="130" y2="135" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.5"/>
  <path d="M 50 120 A 80 80 0 0 1 210 120" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="130" y1="120" x2="186" y2="64" stroke="#6aa8f7" stroke-width="2"/>
  <text x="214" y="124" fill="currentColor" font-size="11">0° / 0</text>
  <text x="135" y="28" fill="currentColor" font-size="11">90° / π/2</text>
  <text x="6" y="124" fill="currentColor" font-size="11">180° / π</text>
  <text x="190" y="62" fill="#6aa8f7" font-size="11">45° / π/4</text>
</svg>

## Conversion formulas

Since $180^\circ = \pi\text{ radians}$:

* **Degrees to radians**:

$$\text{radians} = \text{degrees} \times \frac{\pi}{180}$$

* **Radians to degrees**:

$$\text{degrees} = \text{radians} \times \frac{180}{\pi}$$

### Quick reference table

| Degrees | Radians (exact) | Radians (decimal) |
| --- | --- | --- |
| $30^\circ$ | $\pi/6$ | $0.5236$ |
| $45^\circ$ | $\pi/4$ | $0.7854$ |
| $60^\circ$ | $\pi/3$ | $1.0472$ |
| $90^\circ$ | $\pi/2$ | $1.5708$ |
| $180^\circ$ | $\pi$ | $3.1416$ |

## Worked examples

### Example 1: Convert $60^\circ$ to radians

Multiply $60$ by $\frac{\pi}{180}$ and reduce the fraction:

$$60 \times \frac{\pi}{180} = \frac{60\pi}{180} = \frac{\pi}{3} \approx 1.047197551\text{ rad}$$

### Example 2: Convert $\frac{5\pi}{4}$ radians to degrees

Multiply by $\frac{180}{\pi}$ so $\pi$ cancels:

$$\frac{5\pi}{4} \times \frac{180}{\pi} = \frac{5 \times 180}{4} = 5 \times 45 = 225^\circ$$

### Example 3: Convert $2$ radians to degrees

Not every radian angle contains $\pi$. Multiply $2$ by $\frac{180}{\pi}$:

$$2 \times \frac{180}{\pi} = \frac{360}{\pi} \approx 114.591559026^\circ$$

### Example 4: Why DEG vs RAD mode matters in a calculator

Suppose you want $\sin(30^\circ)$:

* In **DEG** mode, `sin(30)` returns $0.5$.
* In **RAD** mode, `sin(30)` treats $30$ as $30\text{ radians}$ ($\approx 1718.87^\circ$) and returns $-0.988031624$.

Conversely, in calculus $\frac{d}{dx}\sin(x) = \cos(x)$ holds **only** when $x$ is measured in radians, because $\lim_{x \to 0}\frac{\sin(x)}{x} = 1$ requires radian units.

### Example 5: Arc length on a circle

A bicycle wheel has radius $r = 0.35\text{ m}$ and rotates through $\theta = 120^\circ$. How far does a point on the rim travel?

1. Convert $120^\circ$ to radians first (the arc-length formula $s = r\theta$ requires $\theta$ in radians):

$$\theta = 120 \times \frac{\pi}{180} = \frac{2\pi}{3} \approx 2.094395\text{ rad}$$

2. Multiply by the radius:

$$s = 0.35 \times \frac{2\pi}{3} \approx 0.733038\text{ m}$$

Plugging $120$ directly into $s = r\theta$ without converting would give $42\text{ m}$, which is off by a factor of $\frac{180}{\pi}$.

## Co-terminal angles and negative angles

Angles that differ by a full turn ($360^\circ$ or $2\pi\text{ rad}$) land at the exact same point on the unit circle. For example, $-45^\circ$ and $315^\circ$ have the same sine and cosine, just as $-\frac{\pi}{4}$ and $\frac{7\pi}{4}$ do. Adding or subtracting $360^\circ$ (in degrees) or $2\pi$ (in radians) brings any large or negative angle back into the standard $[0, 360^\circ)$ or $[0, 2\pi)$ range.

## How to tell which unit a problem expects

* Look for the degree symbol ($^\circ$): if it is present, use **DEG** mode.
* Look for $\pi$, `rad`, or pure real numbers in calculus derivatives, integrals, and graphing: use **RAD** mode.
* When an angle appears inside a physics formula like $s = r\theta$ or angular velocity $\omega = \frac{\Delta\theta}{\Delta t}$, radians are required so length and time units cancel cleanly.

## Special angles you will use repeatedly

Memorizing a few exact radian equivalents saves time in trigonometry and calculus because you will see them constantly in homework and exams:

* $30^\circ = \frac{\pi}{6}$, where $\sin(\pi/6) = \frac{1}{2}$ and $\cos(\pi/6) = \frac{\sqrt{3}}{2}$.
* $45^\circ = \frac{\pi}{4}$, where $\sin(\pi/4) = \cos(\pi/4) = \frac{\sqrt{2}}{2}$.
* $60^\circ = \frac{\pi}{3}$, where $\sin(\pi/3) = \frac{\sqrt{3}}{2}$ and $\cos(\pi/3) = \frac{1}{2}$.
* $90^\circ = \frac{\pi}{2}$, where $\sin(\pi/2) = 1$ and $\cos(\pi/2) = 0$.

Once you know the first-quadrant multiples of $\frac{\pi}{6}$ and $\frac{\pi}{4}$, every other quadrant is just a reflection with the appropriate positive or negative sign. For example, $150^\circ = 5 \times 30^\circ = \frac{5\pi}{6}$, and $225^\circ = 5 \times 45^\circ = \frac{5\pi}{4}$.

In programming and computer graphics, almost every math library (`Math.sin`, `std::sin`, Python `math.sin`) also expects radians by default. Converting user-entered degrees with `deg * Math.PI / 180` before calling trig functions prevents one of the most common bugs in game physics and rotation matrices.

Similarly, when displaying an angle returned by `atan2(y, x)` to a user, multiply the radian output by `180 / Math.PI` so compass bearings or slopes appear in familiar degrees rather than small decimals between $-3.14$ and $+3.14$. Always label angle variables with `_deg` or `_rad` in code so unit mismatches are caught immediately during review. Testing a known angle like $30^\circ$ ($\sin = 0.5$) right after writing a conversion helper guarantees your scaling factor is right-side up and catches inverted fractions immediately.

## Common mistakes

* **Flipping $\frac{\pi}{180}$ and $\frac{180}{\pi}$**: Remember that degrees are larger numbers ($180$) and radians are smaller numbers ($\pi \approx 3.14$). Converting to radians should shrink the number; converting to degrees should enlarge it.
* **Forgetting $\pi$ when entering radian fractions**: Typing `sin(1/6)` instead of `sin(pi/6)` computes sine of $1/6$ radian ($\approx 9.55^\circ$), not $30^\circ$.
* **Leaving a scientific calculator in RAD during geometry/physics**: Right-triangle problems usually give angles in degrees, so check the DEG/RAD toggle first.
* **Evaluating inverse trig without checking the output unit**: `asin(0.5)` returns $30$ in DEG mode and $0.523598776$ in RAD mode.

## Practice problems

1. Convert $135^\circ$ to exact radians.
2. Convert $\frac{7\pi}{6}$ radians to degrees.
3. Convert $3$ radians to degrees (round to 4 decimal places).
4. Evaluate $\cos(60^\circ)$ in DEG mode, and verify $\cos(\pi/3)$ in RAD mode.

**Answers:**
1. $\frac{3\pi}{4}$
2. $210^\circ$
3. $171.8873^\circ$
4. Both equal $0.5$

## Try it in SciCalcX

Use the **DEG / RAD** toggle at the top of the [SciCalcX Scientific Calculator](/) to test `sin(30)` in both modes and see how the answer flips. You can also plot `sin(x)` on the [Graphing Calculator](/graphing/), which uses radians along the horizontal axis.

## Frequently asked questions

**Why do mathematicians prefer radians over degrees?**
Radians tie angles directly to arc length ($s = r\theta$), which keeps calculus formulas like $\frac{d}{dx}\sin(x) = \cos(x)$ free of extra $\frac{\pi}{180}$ scaling factors.

**What is $1$ radian in degrees?**
$1\text{ radian} = \frac{180}{\pi} \approx 57.2957795^\circ$.

**Does the Unit Converter also convert angles?**
The [SciCalcX Converter](/converter/) focuses on length, mass, temperature, speed, area, volume, time, data, and currency; use `x * pi / 180` or `x * 180 / pi` on the [Scientific Calculator](/).

## References and further reading

* **OpenStax Precalculus 2e** — [Angles (Section 5.1)](https://openstax.org/books/precalculus-2e/pages/5-1-angles): Angle measure and conversion, with exercises.
* **NIST Guide to the SI** — [Chapter 4: SI Units and Prefixes](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes): The official status of the radian as an SI unit.
* **Wolfram MathWorld** — [Radian](https://mathworld.wolfram.com/Radian.html): Definition of the radian.

**Related links:** [Scientific Calculator](/) · [Graphing Calculator](/graphing/) · [Chain Rule Explained](/blog/chain-rule-explained/)
