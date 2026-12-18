export type ToolId =
  | 'scientific'
  | 'calculus'
  | 'graphing'
  | 'matrix'
  | 'statistics'
  | 'programming'
  | 'converter'
  | 'compiler';

export interface ToolExample {
  tool: ToolId;
  title: string;
  input: string;
  steps: string[];
  expectedAnswer: string;
  explanation: string;
  verifiable: 'expr' | 'units' | 'hand';
  angleMode?: 'DEG' | 'RAD';
  unitMeta?: { value: number; from: string; to: string; category: string };
}

export const TOOL_EXAMPLES: ToolExample[] = [
  // Scientific Calculator
  {
    tool: 'scientific',
    title: 'Order of operations with exponents',
    input: '2 + 3 * 4^2',
    steps: [
      'Evaluate the exponent first: 4^2 = 16.',
      'Multiply before adding: 3 * 16 = 48.',
      'Add the remaining term: 2 + 48 = 50.',
    ],
    expectedAnswer: '50',
    explanation: 'Exponentiation binds tighter than multiplication, which binds tighter than addition.',
    verifiable: 'expr',
    angleMode: 'DEG',
  },
  {
    tool: 'scientific',
    title: 'Trigonometry in degree mode',
    input: 'sin(30) + cos(60)',
    steps: [
      'Ensure the angle toggle is set to DEG.',
      'sin(30°) = 0.5 and cos(60°) = 0.5.',
      'Add the two values: 0.5 + 0.5 = 1.',
    ],
    expectedAnswer: '1',
    explanation: 'Because 30° and 60° are complementary angles, sin(30°) equals cos(60°).',
    verifiable: 'expr',
    angleMode: 'DEG',
  },
  {
    tool: 'scientific',
    title: 'Square roots and base-10 logarithms',
    input: 'sqrt(144) + log(1000)',
    steps: [
      'Compute the square root: sqrt(144) = 12.',
      'Compute the base-10 logarithm: log(1000) = 3 because 10^3 = 1000.',
      'Add the results: 12 + 3 = 15.',
    ],
    expectedAnswer: '15',
    explanation: 'Standard log() on SciCalcX uses base 10, while ln() uses base e.',
    verifiable: 'expr',
    angleMode: 'DEG',
  },

  // Calculus (verified by hand / numerical check since symbolic.ts is inline in CalculusView.astro)
  {
    tool: 'calculus',
    title: 'Polynomial derivative term by term',
    input: '4*x^3 - 5*x^2 + 2*x - 7',
    steps: [
      'Apply the power rule d/dx(c*x^n) = c*n*x^(n-1) to each term.',
      'd/dx(4*x^3) = 12x^2, d/dx(-5*x^2) = -10x, d/dx(2*x) = 2.',
      'The derivative of the constant -7 is 0.',
    ],
    expectedAnswer: '12x^2 - 10x + 2',
    explanation: 'Differentiation is linear, so each term in a sum or difference is differentiated independently.',
    verifiable: 'hand',
  },
  {
    tool: 'calculus',
    title: 'Combining powers and trigonometric terms',
    input: '3x^2 + 2sin(x)',
    steps: [
      'Differentiate 3x^2 using the power rule to get 6x.',
      'Differentiate 2sin(x) using d/dx(sin(x)) = cos(x) to get 2cos(x).',
      'Combine the terms: 6x + 2cos(x).',
    ],
    expectedAnswer: '6x + 2cos(x)',
    explanation: 'Constant multipliers stay in front of each differentiated term.',
    verifiable: 'hand',
  },
  {
    tool: 'calculus',
    title: 'Indefinite integral of a quadratic',
    input: '3*x^2 + 2*x - 1',
    steps: [
      'Apply the reverse power rule to 3*x^2: 3 * (x^3 / 3) = x^3.',
      'Integrate 2*x: 2 * (x^2 / 2) = x^2.',
      'Integrate -1 to get -x, then append the constant + C.',
    ],
    expectedAnswer: 'x^3 + x^2 - x + C',
    explanation: 'Every antiderivative represents a family of functions differing by a constant C.',
    verifiable: 'hand',
  },

  // Graphing (curve geometry verified by hand)
  {
    tool: 'graphing',
    title: 'Parabola roots and vertex',
    input: 'x^2 - 4',
    steps: [
      'Set y = 0 to find x-intercepts: x^2 - 4 = 0 gives x = -2 and x = 2.',
      'Evaluate at x = 0 to find the y-intercept and vertex: (0, -4).',
      'The parabola opens upward because the leading coefficient is positive.',
    ],
    expectedAnswer: 'Roots at x = -2, 2; vertex (0, -4)',
    explanation: 'Subtracting 4 shifts the standard parabola y = x^2 down by 4 units.',
    verifiable: 'hand',
  },
  {
    tool: 'graphing',
    title: 'Linear slope and intercepts',
    input: '2*x + 1',
    steps: [
      'Read the slope m = 2 and y-intercept b = 1 directly from y = mx + b.',
      'Set 2*x + 1 = 0 to find the x-intercept at x = -0.5.',
      'Plot (0, 1) and (-0.5, 0) to trace the line.',
    ],
    expectedAnswer: 'Slope 2, y-intercept (0, 1), x-intercept (-0.5, 0)',
    explanation: 'Every increase of 1 in x raises y by 2 units.',
    verifiable: 'hand',
  },
  {
    tool: 'graphing',
    title: 'Periodic sine wave',
    input: 'sin(x)',
    steps: [
      'Graphing uses radians on the x-axis, so one full cycle spans 2π ≈ 6.283.',
      'The curve oscillates between -1 and 1, passing through (0, 0).',
      'Peaks occur at π/2 ≈ 1.571 and troughs at 3π/2 ≈ 4.712.',
    ],
    expectedAnswer: 'Period 2π, range [-1, 1], origin (0, 0)',
    explanation: 'Zooming out shows repeating oscillations across the entire real line.',
    verifiable: 'hand',
  },

  // Matrix (verified by hand)
  {
    tool: 'matrix',
    title: '2x2 matrix determinant',
    input: '[[3, 2], [1, 4]]',
    steps: [
      'Use det([[a, b], [c, d]]) = a*d - b*c.',
      'Multiply main diagonal: 3 * 4 = 12.',
      'Subtract off-diagonal product: 12 - (2 * 1) = 10.',
    ],
    expectedAnswer: '10',
    explanation: 'Because the determinant is non-zero, this 2x2 matrix has an inverse.',
    verifiable: 'hand',
  },
  {
    tool: 'matrix',
    title: '2x2 matrix multiplication',
    input: '[[1, 2], [3, 4]] * [[2, 0], [1, 2]]',
    steps: [
      'Row 1 dot Col 1: 1*2 + 2*1 = 4; Row 1 dot Col 2: 1*0 + 2*2 = 4.',
      'Row 2 dot Col 1: 3*2 + 4*1 = 10; Row 2 dot Col 2: 3*0 + 4*2 = 8.',
      'Assemble the 2x2 product matrix.',
    ],
    expectedAnswer: '[[4, 4], [10, 8]]',
    explanation: 'Each entry (i, j) is the dot product of row i from A and column j from B.',
    verifiable: 'hand',
  },
  {
    tool: 'matrix',
    title: '3x3 determinant by cofactor expansion',
    input: '[[1, 2, 3], [0, 4, 5], [1, 0, 6]]',
    steps: [
      'Expand along the first row: 1*det([[4,5],[0,6]]) - 2*det([[0,5],[1,6]]) + 3*det([[0,4],[1,0]]).',
      'Compute minors: 4*6 - 5*0 = 24; 0*6 - 5*1 = -5; 0*0 - 4*1 = -4.',
      'Combine: 1*(24) - 2*(-5) + 3*(-4) = 24 + 10 - 12 = 22.',
    ],
    expectedAnswer: '22',
    explanation: 'Alternating signs (+, -, +) apply across the first row during expansion.',
    verifiable: 'hand',
  },

  // Statistics (verified by hand)
  {
    tool: 'statistics',
    title: 'Mean and sample standard deviation',
    input: '4, 8, 6, 5, 3, 7',
    steps: [
      'Sum the 6 numbers: 4 + 8 + 6 + 5 + 3 + 7 = 33, so the mean is 33 / 6 = 5.5.',
      'Sum squared deviations from 5.5: 2.25 + 6.25 + 0.25 + 0.25 + 6.25 + 2.25 = 17.5.',
      'Divide by n - 1 = 5 for sample variance (3.5) and take the square root: sqrt(3.5) ≈ 1.8708.',
    ],
    expectedAnswer: 'Mean 5.5, Sample SD 1.8708',
    explanation: 'Sample standard deviation divides by n - 1 (Bessel correction) instead of n.',
    verifiable: 'hand',
  },
  {
    tool: 'statistics',
    title: 'Median of an odd-sized dataset',
    input: '12, 3, 7, 9, 15',
    steps: [
      'Sort the values in ascending order: 3, 7, 9, 12, 15.',
      'With 5 values, pick the middle element at position (5 + 1) / 2 = 3.',
      'The 3rd sorted value is 9.',
    ],
    expectedAnswer: '9',
    explanation: 'Sorting first is essential; taking the middle of unsorted input gives the wrong result.',
    verifiable: 'hand',
  },
  {
    tool: 'statistics',
    title: 'Population variance',
    input: '2, 4, 4, 4, 5, 5, 7, 9',
    steps: [
      'Compute the mean: (2 + 4 + 4 + 4 + 5 + 5 + 7 + 9) / 8 = 40 / 8 = 5.',
      'Sum squared deviations from 5: 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32.',
      'Divide by n = 8 for population variance: 32 / 8 = 4.',
    ],
    expectedAnswer: '4',
    explanation: 'Population variance divides by n when the dataset represents the entire group.',
    verifiable: 'hand',
  },

  // Programmer (verified by hand)
  {
    tool: 'programming',
    title: 'Decimal to binary and hexadecimal',
    input: '42 (DEC)',
    steps: [
      'Write 42 as a sum of powers of 2: 32 + 8 + 2 = 2^5 + 2^3 + 2^1.',
      'In binary, bits 5, 3, and 1 are 1: 101010.',
      'Group into 4-bit nibbles (0010 1010) to read hexadecimal: 0x2A.',
    ],
    expectedAnswer: 'BIN 101010, HEX 0x2A',
    explanation: 'Each hexadecimal digit corresponds directly to four binary bits.',
    verifiable: 'hand',
  },
  {
    tool: 'programming',
    title: 'Bitwise AND on two integers',
    input: '12 & 10',
    steps: [
      'Convert both operands to 4-bit binary: 12 = 1100 and 10 = 1010.',
      'Compare bit by bit: only the 8s bit (position 3) is 1 in both numbers.',
      'Result is 1000 in binary, which is 8 in decimal.',
    ],
    expectedAnswer: '8',
    explanation: 'Bitwise AND keeps a bit as 1 only when both inputs have 1 in that position.',
    verifiable: 'hand',
  },
  {
    tool: 'programming',
    title: 'Left bit shift',
    input: '5 << 3',
    steps: [
      'Write 5 in binary: 00000101.',
      'Shift all bits 3 places to the left, filling zeros on the right: 00101000.',
      'Convert 00101000 back to decimal: 32 + 8 = 40.',
    ],
    expectedAnswer: '40',
    explanation: 'Shifting left by k bits multiplies an unsigned integer by 2^k (5 * 8 = 40).',
    verifiable: 'hand',
  },

  // Converter (verified against src/lib/units.ts)
  {
    tool: 'converter',
    title: 'Miles to kilometres',
    input: '5 mi to km',
    steps: [
      '1 international mile equals exactly 1609.344 metres.',
      'Multiply 5 * 1609.344 = 8046.72 metres.',
      'Divide by 1000 to convert metres to kilometres: 8.04672 km.',
    ],
    expectedAnswer: '8.04672',
    explanation: 'The converter routes through metres as the base unit for all length conversions.',
    verifiable: 'units',
    unitMeta: { value: 5, from: 'mi', to: 'km', category: 'length' },
  },
  {
    tool: 'converter',
    title: 'Celsius to Fahrenheit boiling point',
    input: '100 C to F',
    steps: [
      'Convert Celsius to Kelvin: 100 + 273.15 = 373.15 K.',
      'Convert Kelvin to Fahrenheit: (373.15 - 273.15) * 9/5 + 32 = 180 + 32 = 212.',
      'Result is 212 °F.',
    ],
    expectedAnswer: '212',
    explanation: 'Temperature uses an affine offset formula rather than a simple scale factor.',
    verifiable: 'units',
    unitMeta: { value: 100, from: 'C', to: 'F', category: 'temperature' },
  },
  {
    tool: 'converter',
    title: 'Gibibytes (binary) to Megabytes (decimal)',
    input: '2 GiB to MB',
    steps: [
      '1 GiB = 1,073,741,824 bytes (1024^3).',
      '2 GiB = 2,147,483,648 bytes.',
      'Divide by 1,000,000 (decimal MB): 2147.483648 MB.',
    ],
    expectedAnswer: '2147.483648',
    explanation: 'Binary IEC units (KiB, MiB, GiB) use powers of 1024 while SI units (KB, MB, GB) use powers of 1000.',
    verifiable: 'units',
    unitMeta: { value: 2, from: 'GiB', to: 'MB', category: 'data' },
  },

  // Compiler / Code Tutor (verified by hand)
  {
    tool: 'compiler',
    title: 'Summing integers with a Python loop',
    input: 'print(sum(range(1, 6)))',
    steps: [
      'range(1, 6) generates the integers 1, 2, 3, 4, 5 (the stop bound 6 is excluded).',
      'sum() accumulates 1 + 2 + 3 + 4 + 5.',
      'print() writes 15 to standard output.',
    ],
    expectedAnswer: '15',
    explanation: 'Python range(a, b) always includes a and stops before b.',
    verifiable: 'hand',
  },
  {
    tool: 'compiler',
    title: 'C++ integer vs floating-point division',
    input: 'cout << 7 / 2 << " " << 7.0 / 2;',
    steps: [
      'In C++, 7 / 2 divides two ints, truncating toward zero to produce 3.',
      '7.0 / 2 promotes 2 to double, producing 3.5.',
      'Output prints "3 3.5".',
    ],
    expectedAnswer: '3 3.5',
    explanation: 'Make at least one operand a floating-point value when you need decimal division in C or C++.',
    verifiable: 'hand',
  },
  {
    tool: 'compiler',
    title: 'Checking if a number is prime',
    input: 'n = 29',
    steps: [
      'Numbers less than 2 are not prime; 29 >= 2.',
      'Test divisors from 2 up to floor(sqrt(29)) = 5: 2, 3, 4, 5.',
      'None divide 29 evenly, so print YES.',
    ],
    expectedAnswer: 'YES',
    explanation: 'Testing divisors only up to sqrt(n) keeps the check fast even for larger inputs.',
    verifiable: 'hand',
  },
];

