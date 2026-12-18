import type { SupportedLanguage } from '../i18n/ui';
import type { ToolId } from './examples';

export interface ToolLearningContent {
  howItWorks: string[];
  limitations: string;
  commonMistakes: { title: string; detail: string }[];
  whenToUse: string[];
  faqs: { q: string; a: string }[];
}

/**
 * Original learning content per tool, keyed by language.
 * Non-English languages render only when a real translation is added here.
 */
export const TOOL_LEARNING: Record<ToolId, Partial<Record<SupportedLanguage, ToolLearningContent>>> = {
  scientific: {
    en: {
      howItWorks: [
        'When you type an expression, the calculator splits it into numbers, operators, constants, and function calls, then converts infix notation into Reverse Polish Notation (RPN) using the Shunting-Yard algorithm. That step guarantees exponentiation (^), multiplication/division, and addition/subtraction follow standard mathematical precedence rather than naive left-to-right evaluation.',
        'Evaluations run locally in IEEE-754 double-precision floating point and round tiny binary representation noise (such as 0.1 + 0.2) to clean decimal digits. Trigonometric functions respect your chosen DEG or RAD mode by scaling degree inputs by π/180 before computing sine, cosine, or tangent.',
      ],
      limitations:
        'This calculator evaluates numeric expressions only. It does not solve equations with unknown variables like x, compute symbolic integrals, or handle complex numbers (such as sqrt(-1)). For symbolic derivatives or graphing, use the Calculus or Graphing tools.',
      commonMistakes: [
        {
          title: 'Leaving the calculator in the wrong angle unit',
          detail: 'Computing sin(30) in RAD mode gives -0.988 instead of 0.5. Always check the DEG/RAD indicator before trigonometry problems.',
        },
        {
          title: 'Missing parentheses around negative bases',
          detail: 'Typing -3^2 evaluates -(3^2) = -9, whereas (-3)^2 evaluates (-3)*(-3) = 9. Wrap negative bases in parentheses.',
        },
        {
          title: 'Forgetting parentheses in denominators',
          detail: 'Writing 1/2*x means (1/2)*x, not 1/(2*x). Group multi-factor denominators inside parentheses.',
        },
        {
          title: 'Confusing log() and ln()',
          detail: 'On SciCalcX, log(x) computes base-10 logarithms and ln(x) computes natural logarithms (base e).',
        },
      ],
      whenToUse: [
        'Checking algebra and trigonometry homework steps with full bracket visibility.',
        'Computing physics or chemistry lab formulas involving scientific notation, roots, and logarithms.',
        'Sharing a pre-filled expression with a classmate using the Share link button.',
      ],
      faqs: [
        {
          q: 'Why does tan(90) in DEG mode show a Math Error?',
          a: 'Tangent is sin(x)/cos(x), and cos(90°) equals 0, so division by zero is undefined at 90° and 270°.',
        },
        {
          q: 'How does the S⇔D button work?',
          a: 'It converts terminating or simple repeating decimal results into exact simplified fractions or mixed numbers when possible.',
        },
        {
          q: 'Is my calculation history uploaded anywhere?',
          a: 'No. History and memory registers (M+, M-, MR) are stored only in your browser localStorage.',
        },
        {
          q: 'Can I use keyboard shortcuts instead of clicking buttons?',
          a: 'Yes. Numbers, operators, Enter (=), Backspace, and Escape (AC) work directly from your keyboard.',
        },
        {
          q: 'What is the maximum factorial the calculator accepts?',
          a: 'Factorials are supported for non-negative integers up to 170!, because 171! exceeds standard 64-bit floating-point range.',
        },
      ],
    },
  },
  calculus: {
    en: {
      howItWorks: [
        'The Calculus suite combines two methods. For derivatives and indefinite integrals, a symbolic term parser splits your expression at top-level + and - signs and applies exact differentiation or antiderivative rules term by term, showing each rule applied.',
        'For definite integrals ∫[a, b] f(x) dx, the evaluator runs composite Simpson’s 1/3 rule over N = 1000 subintervals: (h/3)[f(a) + 4Σf(odd) + 2Σf(even) + f(b)], where h = (b - a)/N. Root finding sweeps the interval for sign changes and refines each bracket with bisection.',
      ],
      limitations:
        'Step-by-step symbolic differentiation and integration only support sums and differences of basic terms (c*x^n, sin(x), cos(x), tan(x), e^x, ln(x), log(x)). Products like x*sin(x), quotients, and nested compositions like sin(x^2) are not handled symbolically; use Definite Integration or Graphing for those functions.',
      commonMistakes: [
        {
          title: 'Forgetting to lower the exponent when differentiating',
          detail: 'The derivative of 4x^3 is 12x^2, not 12x^3. Always subtract 1 from the power.',
        },
        {
          title: 'Omitting + C on indefinite integrals',
          detail: 'Any constant differentiates to 0, so an indefinite integral always includes an arbitrary constant + C.',
        },
        {
          title: 'Integrating 1/x with the power rule',
          detail: 'Using x^(n+1)/(n+1) on x^-1 divides by zero. The antiderivative of 1/x is ln|x| + C.',
        },
        {
          title: 'Swapping trig signs',
          detail: 'The derivative of cos(x) is -sin(x), while the integral of cos(x) is +sin(x). Double-check the negative sign.',
        },
      ],
      whenToUse: [
        'Verifying power-rule and basic trig derivatives while studying calculus.',
        'Checking definite integral areas between two numeric bounds without manual Simpson table arithmetic.',
        'Locating approximate real roots of a function across an interval.',
      ],
      faqs: [
        {
          q: 'Why does x*sin(x) say "Not supported for step-by-step"?',
          a: 'The symbolic engine handles linear combinations of elementary terms rather than product or chain rules. You can still integrate x*sin(x) numerically with Definite Integration.',
        },
        {
          q: 'Are trigonometric calculus functions evaluated in radians?',
          a: 'Yes. Calculus derivatives, integrals, and numerical quadrature always use radians so d/dx(sin(x)) = cos(x) holds.',
        },
        {
          q: 'How accurate is Definite Integration?',
          a: 'Composite Simpson’s rule with 1000 subintervals is accurate to many decimal places on smooth functions, though sharp cusps or vertical asymptotes inside [a, b] reduce accuracy.',
        },
        {
          q: 'What happens if an asymptote lies inside the definite integral bounds?',
          a: 'Evaluating at or near a singularity such as 1/x across 0 can produce huge values or NaN; split improper integrals around the discontinuity.',
        },
        {
          q: 'Does Root Finder return complex roots?',
          a: 'No. It scans the real interval [a, b] for sign changes and reports real roots only.',
        },
      ],
    },
  },
  graphing: {
    en: {
      howItWorks: [
        'The plotter samples f(x) and g(x) across the visible horizontal pixel columns of the HTML5 Canvas, mapping screen coordinates to mathematical (x, y) coordinates. Connecting adjacent valid samples draws smooth curves while skipping breaks across vertical asymptotes.',
        'To estimate x-intercepts and local extrema, the engine sweeps the current x-window in 400 steps, detects sign changes for roots (refined with bisection), and checks slope changes for local minima and maxima.',
      ],
      limitations:
        'Only explicit functions of x (y = f(x)) are plotted. Implicit relations such as x^2 + y^2 = 25, polar equations, and parametric curves are not supported. Very rapid oscillations (such as sin(100*x)) may alias when zoomed far out.',
      commonMistakes: [
        {
          title: 'Expecting degree scale on the x-axis',
          detail: 'sin(x) and cos(x) are plotted in radians so one period spans 2π ≈ 6.283 units.',
        },
        {
          title: 'Thinking a root is missing because it is off-screen',
          detail: 'Root and extrema analytics only inspect the currently visible x-range. Zoom out or pan to bring features into view.',
        },
        {
          title: 'Forgetting * in implicit multiplication edge cases',
          detail: 'Write 2*sin(x) or (x+1)*(x-1) explicitly if an expression does not plot as expected.',
        },
        {
          title: 'Misreading vertical asymptotes',
          detail: 'For 1/x or tan(x), steep jumps near discontinuities are asymptotes, not part of the continuous curve.',
        },
      ],
      whenToUse: [
        'Visualizing where two functions f(x) and g(x) intersect.',
        'Inspecting parabola vertices, asymptotes, and wave periods.',
        'Exporting a clean PNG graph image for a lab report or assignment.',
      ],
      faqs: [
        {
          q: 'How do I zoom and pan on the graph?',
          a: 'Drag on the canvas (or touch-drag on phones) to pan, and use the mouse wheel or zoom buttons to scale the axes.',
        },
        {
          q: 'Can I plot two functions at the same time?',
          a: 'Yes. Enter one expression in f(x) and a second in g(x) to compare both curves and their analytics side by side.',
        },
        {
          q: 'Why does sqrt(x) only appear for x >= 0?',
          a: 'Real-valued square roots are undefined for negative inputs, so points with x < 0 are skipped.',
        },
        {
          q: 'How does the PNG export work?',
          a: 'It renders the current canvas view directly in your browser and downloads a PNG file without uploading anything.',
        },
        {
          q: 'Why are some extrema not listed?',
          a: 'Analytics scan the visible viewport at finite step resolution; zooming in closer around a flat turning point improves detection.',
        },
      ],
    },
  },
  matrix: {
    en: {
      howItWorks: [
        'Matrix operations parse numeric grids into 2D arrays and compute sums, differences, scalar products, transposes, matrix multiplication (A × B), determinants, and inverses. Determinants use cofactor (Laplace) expansion or Gaussian elimination, and inverses use Gauss-Jordan elimination or adjugate scaling.',
        'Results are formatted with precision normalization and rendered using KaTeX alongside step-by-step intermediate calculations for determinants and inverses.',
      ],
      limitations:
        'Only square matrices of size 2×2 through 5×5 with real numeric entries are supported. Rectangular matrices (such as 2×3) and symbolic entries containing variables like x are not supported.',
      commonMistakes: [
        {
          title: 'Assuming A × B equals B × A',
          detail: 'Matrix multiplication is not commutative. Reversing the order usually produces a completely different matrix.',
        },
        {
          title: 'Trying to invert a singular matrix',
          detail: 'If det(A) = 0, the matrix has no inverse because its rows are linearly dependent.',
        },
        {
          title: 'Dropping alternating signs in 3x3 determinants',
          detail: 'Cofactor expansion across row 1 uses (+, -, +) signs; forgetting the minus on the middle term flips the answer.',
        },
        {
          title: 'Multiplying elements entry-by-entry instead of row-by-column',
          detail: 'Entry (i, j) of A × B is the dot product of row i of A and column j of B, not A[i][j] * B[i][j].',
        },
      ],
      whenToUse: [
        'Checking 3×3 or 4×4 determinants for linear algebra problem sets.',
        'Verifying matrix inverses before solving systems of linear equations Ax = b.',
        'Testing 2D/3D transformation matrices for computer graphics coursework.',
      ],
      faqs: [
        {
          q: 'What does "Matrix is singular" mean?',
          a: 'It means the determinant is 0, so the matrix cannot be inverted.',
        },
        {
          q: 'Can I multiply a 2×2 matrix A with a 3×3 matrix B?',
          a: 'No. Matrix multiplication requires the column count of A to match the row count of B.',
        },
        {
          q: 'Why do tiny decimals like 1e-16 sometimes appear as 0?',
          a: 'Floating-point elimination can leave 10^-16 rounding noise; SciCalcX normalizes values to 10 significant digits.',
        },
        {
          q: 'How do I swap Matrix A and Matrix B?',
          a: 'Use the Swap button between the two grids to exchange their dimensions and values without retyping.',
        },
        {
          q: 'Can I navigate matrix cells with the keyboard?',
          a: 'Yes. Arrow keys and Enter move between cells in the grid.',
        },
      ],
    },
  },
  statistics: {
    en: {
      howItWorks: [
        'The Statistics calculator parses comma- or space-separated numbers, sorts a copy for order statistics (minimum, Q1, median, Q3, maximum, IQR), and computes the arithmetic mean μ = (Σx)/n.',
        'Variance and standard deviation are reported for both sample (dividing squared deviations by n - 1, Bessel’s correction) and population (dividing by n), along with skewness and frequency counts for mode detection.',
      ],
      limitations:
        'Only one-variable (univariate) numeric datasets are supported. Two-variable linear regression, hypothesis tests (t-test, chi-square), and probability distributions are not included on this page.',
      commonMistakes: [
        {
          title: 'Mixing up sample (n - 1) and population (n) standard deviation',
          detail: 'Use sample SD when your numbers are a subset of a larger group, and population SD only when you have every data point.',
        },
        {
          title: 'Finding the median without sorting first',
          detail: 'The median is the middle value of the sorted list, not the middle value in input order.',
        },
        {
          title: 'Confusing mean and median on skewed data',
          detail: 'One large outlier pulls the mean strongly, whereas the median stays resistant to extreme values.',
        },
        {
          title: 'Ignoring units of variance vs standard deviation',
          detail: 'Variance is in squared units (e.g. cm^2), while standard deviation returns to the original data units (cm).',
        },
      ],
      whenToUse: [
        'Computing mean, median, and sample standard deviation for physics or biology lab measurements.',
        'Checking quartiles and IQR before drawing a box plot.',
        'Inspecting how an outlier changes mean versus median.',
      ],
      faqs: [
        {
          q: 'Why is sample standard deviation larger than population standard deviation?',
          a: 'Dividing by n - 1 instead of n corrects for the slight downward bias when estimating spread from a sample.',
        },
        {
          q: 'What if a dataset has no repeated numbers?',
          a: 'When every value appears once, the dataset has no unique mode.',
        },
        {
          q: 'How is the median calculated for an even number of values?',
          a: 'It averages the two middle values after sorting the dataset from smallest to largest.',
        },
        {
          q: 'Can I paste numbers separated by newlines or tabs?',
          a: 'Yes. Commas, spaces, tabs, and line breaks are all accepted as delimiters.',
        },
        {
          q: 'Does the calculator handle negative numbers and decimals?',
          a: 'Yes, any finite real numbers work.',
        },
      ],
    },
  },
  programming: {
    en: {
      howItWorks: [
        'The Programmer Bitboard stores a 32-bit signed two’s-complement integer and displays all 32 bits simultaneously alongside synchronized Decimal, Hexadecimal (base 16), Binary (base 2), and Octal (base 8) readouts.',
        'Clicking any bit flips that bit using XOR with (1 << position), and bitwise operators (AND, OR, XOR, NOT, <<, >>) operate directly on 32-bit integers using JavaScript’s bitwise semantics.',
      ],
      limitations:
        'Values are fixed to 32-bit signed two’s-complement integers (-2,147,483,648 to 2,147,483,647). 64-bit integers, arbitrary-precision BigInt, and IEEE-754 floating-point bit layouts are not represented.',
      commonMistakes: [
        {
          title: 'Confusing logical && with bitwise &',
          detail: 'Bitwise & compares each pair of bits independently; logical && returns only a boolean true/false.',
        },
        {
          title: 'Forgetting sign extension in two’s complement',
          detail: 'In 32-bit signed integers, setting bit 31 makes the decimal value negative.',
        },
        {
          title: 'Misreading hexadecimal prefixes',
          detail: '0x2A is hexadecimal (42 in decimal), whereas 2A without base context is invalid in decimal.',
        },
        {
          title: 'Expecting >> to fill with zeros on negative numbers',
          detail: 'Arithmetic right shift (>>) preserves the sign bit, while unsigned shift (>>>) fills with zeros.',
        },
      ],
      whenToUse: [
        'Debugging bitmasks, flags, and permissions in C, C++, or embedded systems.',
        'Converting IPv4 octets, RGB color channels, or memory addresses between hex and binary.',
        'Checking two’s-complement negative representations.',
      ],
      faqs: [
        {
          q: 'Why does toggling the leftmost bit (bit 31) turn the number negative?',
          a: 'In 32-bit signed two’s complement, bit 31 has weight -2^31 (-2,147,483,648).',
        },
        {
          q: 'What does NOT (~x) do?',
          a: 'It flips every bit (0 becomes 1, 1 becomes 0), which in two’s complement equals -(x + 1).',
        },
        {
          q: 'How do I read binary quickly in hex?',
          a: 'Group binary digits into blocks of 4 from right to left; each 4-bit nibble maps to one hex digit (0–F).',
        },
        {
          q: 'Are 64-bit integers supported?',
          a: 'No, the bitboard models 32-bit integers so all 32 bit switches fit clearly on screen.',
        },
        {
          q: 'Can I type hex or binary directly?',
          a: 'Yes. Select the input base (DEC, HEX, BIN, OCT) and enter digits valid for that base.',
        },
      ],
    },
  },
  converter: {
    en: {
      howItWorks: [
        'For Length, Mass, Speed, Area, Volume, Time, and Data, each unit is mapped to an exact conversion factor relative to a single base unit (metre, kilogram, m/s, m², litre, second, byte). Converting from A to B computes value * factor(A) / factor(B) and rounds to 10 significant digits.',
        'Temperature uses offset formulas through Kelvin (K = C + 273.15 and K = (F - 32) * 5/9 + 273.15). Currency conversions fetch daily public USD-based rates, cache them for 6 hours in localStorage, and compute amount / rate(from) * rate(to).',
      ],
      limitations:
        'Currency rates are daily reference rates rather than live millisecond trading quotes, and offline fallback uses a built-in 20-currency snapshot. Cryptocurrencies, historical exchange rates, and cooking weight-to-volume (such as grams of flour to cups) are not supported.',
      commonMistakes: [
        {
          title: 'Confusing KB/MB/GB (base 1000) with KiB/MiB/GiB (base 1024)',
          detail: 'Storage manufacturers quote GB in powers of 1000, while operating systems often report GiB in powers of 1024.',
        },
        {
          title: 'Applying a multiplicative factor to temperature',
          detail: '20 °C is not twice as hot in Fahrenheit as 10 °C because the two scales have different zero points.',
        },
        {
          title: 'Mixing US gallons with Imperial gallons',
          detail: 'SciCalcX uses the US liquid gallon (3.785411784 L), which differs from the UK Imperial gallon (4.54609 L).',
        },
        {
          title: 'Typing commas vs dots in the wrong locale',
          detail: 'Use your language’s standard decimal separator (for example 3,5 in German/French or 3.5 in English).',
        },
      ],
      whenToUse: [
        'Converting lab measurements between metric and imperial units.',
        'Checking file sizes and transfer speeds between bits/bytes and decimal/binary prefixes.',
        'Estimating travel costs or prices across currencies with offline-safe caching.',
      ],
      faqs: [
        {
          q: 'Where do currency exchange rates come from?',
          a: 'Public daily rates are fetched from ExchangeRate-API (with a static pages.dev fallback) only when you open the Currency tab.',
        },
        {
          q: 'Do unit conversions work offline?',
          a: 'Yes. All 8 physical unit categories run 100% locally in your browser without any network request.',
        },
        {
          q: 'Why does the converter use a text box instead of a number spinner?',
          a: 'HTML number inputs reject localized commas and native digits such as Japanese full-width or kanji numerals.',
        },
        {
          q: 'How many significant digits are shown?',
          a: 'Physical unit results round to 10 significant digits; currency results round to 2 decimal places (0 for JPY and KRW).',
        },
        {
          q: 'Can I swap the From and To units quickly?',
          a: 'Yes, click the swap button between the two panels to reverse the direction immediately.',
        },
      ],
    },
  },
  compiler: {
    en: {
      howItWorks: [
        'The Code Tutor runs a browser-based CodeMirror 6 editor paired with remote isolated execution containers (Judge0 CE primary, Wandbox fallback). When you click Run or Submit, your code and standard input are sent over HTTPS, compiled/executed in a temporary sandbox, and stdout, stderr, and execution time are returned.',
        'In Guided Path and Practice Playground problems, the grader runs up to 8 test cases against your program (with concurrency capped at 2) and compares outputs using exact, token, or floating-point tolerance modes.',
      ],
      limitations:
        'Because code executes in short-lived remote sandboxes, interactive GUI windows, network sockets, persistent file writes, and multi-file projects are not supported. Free public runners are rate-limited and enforce strict CPU/memory timeouts.',
      commonMistakes: [
        {
          title: 'Printing prompts like "Enter n:" in graded problems',
          detail: 'Automated tests compare stdout strictly against expected output. Print only the requested answer.',
        },
        {
          title: 'Using integer division when decimals are expected',
          detail: 'In C and C++, 5 / 2 evaluates to 2. Cast to double or divide by 2.0 when decimal output is needed.',
        },
        {
          title: 'Forgetting trailing newlines or extra spaces',
          detail: 'Token comparison ignores extra spaces, but exact-mode problems check line formatting carefully.',
        },
        {
          title: 'Writing infinite loops that hit the sandbox timeout',
          detail: 'Always ensure loop counters advance toward a reachable termination condition.',
        },
      ],
      whenToUse: [
        'Practicing Python, C, and C++ fundamentals without installing a local compiler.',
        'Testing small algorithms against automated visible and hidden test cases.',
        'Trying quick syntax snippets in the Scratchpad with custom stdin.',
      ],
      faqs: [
        {
          q: 'Is my code saved on a server?',
          a: 'No. Drafts and solved problem progress are stored only in your browser localStorage.',
        },
        {
          q: 'What does "The code runner is busy" mean?',
          a: 'Public Judge0/Wandbox endpoints are rate-limited. Wait a few seconds and run again; unavailable runs never mark your solution wrong.',
        },
        {
          q: 'Can I unlock later lessons without finishing earlier ones?',
          a: 'Yes. Open the level selector and click "Unlock all levels" at any time.',
        },
        {
          q: 'Which language standards are used?',
          a: 'Python 3, C (GCC), and C++ (GCC) via Judge0 CE and Wandbox.',
        },
        {
          q: 'What is the keyboard shortcut to run code?',
          a: 'Press Ctrl+Enter (Cmd+Enter on macOS) to run, or Ctrl+Shift+Enter to submit graded tests.',
        },
      ],
    },
  },
};

