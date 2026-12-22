import type { Problem } from './types';

export const LEVEL09_ALGORITHMS: Problem[] = [
  {
    id: 'l9-factorial-recursion',
    title: 'Factorial by Recursion',
    difficulty: 'medium',
    topic: 'Recursion',
    statement:
      'Read a non-negative integer n and compute n! using a recursive function.',
    inputFormat: 'A single integer n (0 <= n <= 20).',
    outputFormat: 'A single integer equal to n!.',
    examples: [
      { input: '5', output: '120', note: '5! = 5 * 4! = 120.' },
    ],
    hints: [
      'Every recursive function needs a base case where it stops calling itself.',
      'For n <= 1, return 1; otherwise return n * fact(n - 1).',
      'def fact(n): return 1 if n <= 1 else n * fact(n - 1)',
    ],
    tests: [
      { stdin: '0\n', expected: '1' },
      { stdin: '1\n', expected: '1' },
      { stdin: '5\n', expected: '120' },
      { stdin: '10\n', expected: '3628800' },
      { stdin: '15\n', expected: '1307674368000', hidden: true },
      { stdin: '20\n', expected: '2432902008176640000', hidden: true },
    ],
    starter: {
      python: `# Read input with: n = int(input().strip())\n`,
      c: `#include <stdio.h>\n// Read input with: int n; scanf("%d", &n);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n// Read input with: int n; std::cin >> n;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nn = int(input().strip())\nprint(fact(n))\n`,
      c: `#include <stdio.h>\n\nlong long fact(int n) {\n    if (n <= 1) return 1;\n    return (long long)n * fact(n - 1);\n}\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    printf("%lld\\n", fact(n));\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n\nlong long fact(int n) {\n    if (n <= 1) return 1;\n    return static_cast<long long>(n) * fact(n - 1);\n}\n\nint main() {\n    int n;\n    if (!(std::cin >> n)) return 0;\n    std::cout << fact(n) << "\\n";\n    return 0;\n}\n`,
    },
    explanation: 'Base case n <= 1 returns 1; recursive step returns n * fact(n - 1).',
    breakdown: {
      python: 'With n <= 20, recursion depth is at most 20, well within Python\'s call stack limit.',
      c: 'Cast n to long long before multiplying so 20! does not overflow.',
      cpp: 'Returning long long from fact(int) handles all values up to 20!.',
    },
    analogy: 'Asking the person behind you how many people are in line, then adding 1 for yourself.',
  },
  {
    id: 'l9-fibonacci-recursion',
    title: 'Fibonacci by Recursion',
    difficulty: 'medium',
    topic: 'Recursion',
    statement:
      'Read a small non-negative integer n and compute the nth Fibonacci number using recursion, where fib(0) = 0 and fib(1) = 1.',
    inputFormat: 'A single integer n (0 <= n <= 25).',
    outputFormat: 'A single integer equal to fib(n).',
    examples: [
      { input: '6', output: '8', note: 'fib(6) = fib(5) + fib(4) = 5 + 3 = 8.' },
    ],
    hints: [
      'There are two base cases: n == 0 returns 0 and n == 1 returns 1.',
      'For n >= 2, return fib(n - 1) + fib(n - 2).',
      'if n <= 1: return n; return fib(n - 1) + fib(n - 2)',
    ],
    tests: [
      { stdin: '0\n', expected: '0' },
      { stdin: '1\n', expected: '1' },
      { stdin: '6\n', expected: '8' },
      { stdin: '10\n', expected: '55' },
      { stdin: '20\n', expected: '6765', hidden: true },
      { stdin: '25\n', expected: '75025', hidden: true },
    ],
    starter: {
      python: `# Read input with: n = int(input().strip())\n`,
      c: `#include <stdio.h>\n// Read input with: int n; scanf("%d", &n);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n// Read input with: int n; std::cin >> n;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nn = int(input().strip())\nprint(fib(n))\n`,
      c: `#include <stdio.h>\n\nlong long fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    printf("%lld\\n", fib(n));\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n\nlong long fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n\nint main() {\n    int n;\n    if (!(std::cin >> n)) return 0;\n    std::cout << fib(n) << "\\n";\n    return 0;\n}\n`,
    },
    explanation: 'Base cases return n for n <= 1; recursive step sums fib(n - 1) + fib(n - 2).',
    breakdown: {
      python: 'For n <= 25, plain recursion finishes quickly in Python; larger n would need memoization.',
      c: 'Two base cases (0 and 1) prevent infinite recursion into negative numbers.',
      cpp: 'Each call branches into two smaller subproblems down to 0 and 1.',
    },
    analogy: 'A family tree where each node asks its two parents for their totals and adds them.',
  },
  {
    id: 'l9-sum-digits-recursion',
    title: 'Sum of Digits by Recursion',
    difficulty: 'medium',
    topic: 'Recursion',
    statement:
      'Read a non-negative integer n and compute the sum of its digits using a recursive function.',
    inputFormat: 'A single integer n (0 <= n <= 10^12).',
    outputFormat: 'A single integer equal to the sum of digits of n.',
    examples: [
      { input: '492', output: '15', note: '(492 % 10) + sum_digits(49) = 2 + 13 = 15.' },
    ],
    hints: [
      'When n < 10, it has only one digit, so return n.',
      'Otherwise add the last digit (n % 10) to the recursive result of n // 10.',
      'return n if n < 10 else (n % 10) + sum_digits(n // 10)',
    ],
    tests: [
      { stdin: '0\n', expected: '0' },
      { stdin: '7\n', expected: '7' },
      { stdin: '492\n', expected: '15' },
      { stdin: '1000\n', expected: '1' },
      { stdin: '99999\n', expected: '45', hidden: true },
      { stdin: '123456789012\n', expected: '48', hidden: true },
    ],
    starter: {
      python: `# Read input with: n = int(input().strip())\n`,
      c: `#include <stdio.h>\n// Read input with: long long n; scanf("%lld", &n);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n// Read input with: long long n; std::cin >> n;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `def sum_digits(n):\n    if n < 10:\n        return n\n    return (n % 10) + sum_digits(n // 10)\n\nn = int(input().strip())\nprint(sum_digits(n))\n`,
      c: `#include <stdio.h>\n\nint sum_digits(long long n) {\n    if (n < 10) return (int)n;\n    return (int)(n % 10) + sum_digits(n / 10);\n}\n\nint main() {\n    long long n;\n    if (scanf("%lld", &n) != 1) return 0;\n    printf("%d\\n", sum_digits(n));\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n\nint sum_digits(long long n) {\n    if (n < 10) return static_cast<int>(n);\n    return static_cast<int>(n % 10) + sum_digits(n / 10);\n}\n\nint main() {\n    long long n;\n    if (!(std::cin >> n)) return 0;\n    std::cout << sum_digits(n) << "\\n";\n    return 0;\n}\n`,
    },
    explanation: 'Peel off the last digit with n % 10 and recurse on n / 10 until a single digit remains.',
    breakdown: {
      python: 'Integer division n // 10 shrinks the number by one digit per recursive call.',
      c: 'long long handles 12-digit inputs while recursion depth stays at most 12.',
      cpp: 'Base case n < 10 covers both 0 and single-digit numbers.',
    },
    analogy: 'Peeling the last page off a pad, noting its number, and handing the thinner pad to a helper.',
  },
  {
    id: 'l9-fast-power',
    title: 'Fast Power (Exponentiation by Squaring)',
    difficulty: 'medium',
    topic: 'Divide & Conquer',
    statement:
      'Given base a, exponent b, and modulus m, compute (a^b) mod m efficiently using exponentiation by squaring in O(log b) time.',
    inputFormat: 'Three space-separated integers a, b, m (0 <= a <= 10^9, 0 <= b <= 10^9, 1 <= m <= 10^9).',
    outputFormat: 'A single integer equal to (a^b) mod m.',
    examples: [
      { input: '2 10 1000', output: '24', note: '2^10 = 1024, and 1024 mod 1000 = 24.' },
    ],
    hints: [
      'If b is even, a^b = (a^(b/2))^2. If b is odd, a^b = a * a^(b - 1).',
      'Reduce modulo m at every multiplication so intermediate numbers never overflow 64-bit integers.',
      'half = mod_pow(a, b // 2, m); sq = (half * half) % m; return (sq * a) % m if b % 2 else sq',
    ],
    tests: [
      { stdin: '2 10 1000\n', expected: '24' },
      { stdin: '5 0 7\n', expected: '1' },
      { stdin: '0 5 7\n', expected: '0' },
      { stdin: '3 1 1\n', expected: '0' },
      { stdin: '2 1000000000 1000000007\n', expected: '140625001', hidden: true },
      { stdin: '123456789 987654321 1000000007\n', expected: '652541198', hidden: true },
    ],
    starter: {
      python: `# Read input with: a, b, m = map(int, input().split())\n`,
      c: `#include <stdio.h>\n// Read input with: long long a, b, m; scanf("%lld %lld %lld", &a, &b, &m);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n// Read input with: long long a, b, m; std::cin >> a >> b >> m;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `def mod_pow(a, b, m):\n    if m == 1:\n        return 0\n    res = 1\n    a %= m\n    while b > 0:\n        if b & 1:\n            res = (res * a) % m\n        a = (a * a) % m\n        b >>= 1\n    return res\n\na, b, m = map(int, input().split())\nprint(mod_pow(a, b, m))\n`,
      c: `#include <stdio.h>\n\nlong long mod_pow(long long a, long long b, long long m) {\n    if (m == 1) return 0;\n    long long res = 1;\n    a %= m;\n    while (b > 0) {\n        if (b & 1LL) res = (res * a) % m;\n        a = (a * a) % m;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main() {\n    long long a, b, m;\n    if (scanf("%lld %lld %lld", &a, &b, &m) != 3) return 0;\n    printf("%lld\\n", mod_pow(a, b, m));\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n\nlong long mod_pow(long long a, long long b, long long m) {\n    if (m == 1) return 0;\n    long long res = 1;\n    a %= m;\n    while (b > 0) {\n        if (b & 1LL) res = (res * a) % m;\n        a = (a * a) % m;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main() {\n    long long a, b, m;\n    if (!(std::cin >> a >> b >> m)) return 0;\n    std::cout << mod_pow(a, b, m) << "\\n";\n    return 0;\n}\n`,
    },
    explanation: 'Square the base and halve the exponent at each step, multiplying into res whenever the lowest bit of b is 1.',
    breakdown: {
      python: 'Handling m == 1 returns 0 immediately, and % m at each step keeps numbers small.',
      c: 'Because m <= 10^9, (a * a) <= 10^18 fits safely inside 64-bit signed long long.',
      cpp: 'Bitwise b & 1LL and b >>= 1 process b = 10^9 in at most 30 iterations.',
    },
    analogy: 'Doubling your folded paper thickness instead of adding one sheet at a time.',
  },
  {
    id: 'l9-binary-search',
    title: 'Binary Search',
    difficulty: 'medium',
    topic: 'Searching',
    statement:
      'Given a sorted list of n distinct integers in ascending order and a target integer, find the 0-based index of target using binary search, or print -1 if not found.',
    inputFormat: 'First line: n (0 <= n <= 1000) and target. Second line (if n > 0): n sorted integers.',
    outputFormat: 'A single integer: the 0-based index of target, or -1.',
    examples: [
      { input: '5 7\n1 3 5 7 9', output: '3', note: '7 is at index 3.' },
    ],
    hints: [
      'Maintain two bounds lo = 0 and hi = n - 1.',
      'Check mid = lo + (hi - lo) // 2: if arr[mid] == target return mid; if arr[mid] < target set lo = mid + 1; else hi = mid - 1.',
      'while lo <= hi: compare arr[mid] with target; return -1 after loop',
    ],
    tests: [
      { stdin: '5 7\n1 3 5 7 9\n', expected: '3' },
      { stdin: '5 4\n1 3 5 7 9\n', expected: '-1' },
      { stdin: '1 10\n10\n', expected: '0' },
      { stdin: '0 5\n', expected: '-1' },
      { stdin: '6 -5\n-10 -5 0 3 8 12\n', expected: '1', hidden: true },
      { stdin: '5 1\n1 2 3 4 5\n', expected: '0', hidden: true },
    ],
    starter: {
      python: `# Read input with: n, target = map(int, input().split()); arr = list(map(int, input().split())) if n > 0 else []\n`,
      c: `#include <stdio.h>\n// Read input with: int n; long long target; scanf("%d %lld", &n, &target);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n#include <vector>\n// Read input with: int n; long long target; std::cin >> n >> target;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        if arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nn, target = map(int, input().split())\narr = list(map(int, input().split())) if n > 0 else []\nprint(binary_search(arr, target))\n`,
      c: `#include <stdio.h>\n\nint binary_search(const long long *arr, int n, long long target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int n;\n    long long target;\n    if (scanf("%d %lld", &n, &target) != 2) return 0;\n    long long arr[1005];\n    for (int i = 0; i < n; i++) scanf("%lld", &arr[i]);\n    printf("%d\\n", binary_search(arr, n, target));\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n#include <vector>\n\nint binary_search(const std::vector<long long> &arr, long long target) {\n    int lo = 0, hi = static_cast<int>(arr.size()) - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int n;\n    long long target;\n    if (!(std::cin >> n >> target)) return 0;\n    std::vector<long long> arr(n);\n    for (int i = 0; i < n; i++) std::cin >> arr[i];\n    std::cout << binary_search(arr, target) << "\\n";\n    return 0;\n}\n`,
    },
    explanation: 'Halve the search interval [lo, hi] each step by comparing the middle element with target.',
    breakdown: {
      python: 'When n == 0, hi = -1 so lo <= hi is immediately false and returns -1.',
      c: 'lo + (hi - lo) / 2 avoids integer overflow when computing the midpoint.',
      cpp: 'Casting arr.size() to signed int ensures hi = -1 when the vector is empty.',
    },
    analogy: 'Opening a dictionary in the middle and discarding whichever half cannot contain the word.',
  },
  {
    id: 'l9-bubble-sort-swaps',
    title: 'Bubble Sort Swap Count',
    difficulty: 'medium',
    topic: 'Sorting',
    statement:
      'Read n integers and sort them in ascending order using Bubble Sort (comparing adjacent pairs and swapping if out of order). Print the total number of swaps performed.',
    inputFormat: 'First line: integer n (0 <= n <= 200). Second line (if n > 0): n space-separated integers.',
    outputFormat: 'A single integer, the total number of adjacent swaps.',
    examples: [
      { input: '4\n4 3 2 1', output: '6', note: 'Reverse-sorted 4 elements need 3 + 2 + 1 = 6 swaps.' },
    ],
    hints: [
      'Loop i from 0 to n - 2, and inner loop j from 0 to n - 2 - i.',
      'Whenever arr[j] > arr[j + 1], swap them and increment your swap counter.',
      'swaps = 0; for i: for j: if arr[j] > arr[j+1]: swap; swaps += 1',
    ],
    tests: [
      { stdin: '4\n4 3 2 1\n', expected: '6' },
      { stdin: '4\n1 2 3 4\n', expected: '0' },
      { stdin: '0\n', expected: '0' },
      { stdin: '1\n5\n', expected: '0' },
      { stdin: '5\n3 1 4 1 5\n', expected: '3', hidden: true },
      { stdin: '5\n5 1 4 2 8\n', expected: '4', hidden: true },
    ],
    starter: {
      python: `# Read input with: n = int(input().strip()); arr = list(map(int, input().split())) if n > 0 else []\n`,
      c: `#include <stdio.h>\n// Read input with: int n; scanf("%d", &n);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n#include <vector>\n// Read input with: int n; std::cin >> n;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `n = int(input().strip())\narr = list(map(int, input().split())) if n > 0 else []\nswaps = 0\nfor i in range(n):\n    for j in range(0, n - 1 - i):\n        if arr[j] > arr[j + 1]:\n            arr[j], arr[j + 1] = arr[j + 1], arr[j]\n            swaps += 1\nprint(swaps)\n`,
      c: `#include <stdio.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    long long arr[205];\n    for (int i = 0; i < n; i++) scanf("%lld", &arr[i]);\n    int swaps = 0;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (arr[j] > arr[j + 1]) {\n                long long tmp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = tmp;\n                swaps++;\n            }\n        }\n    }\n    printf("%d\\n", swaps);\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n#include <vector>\n\nint main() {\n    int n;\n    if (!(std::cin >> n)) return 0;\n    std::vector<long long> arr(n);\n    for (int i = 0; i < n; i++) std::cin >> arr[i];\n    int swaps = 0;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (arr[j] > arr[j + 1]) {\n                long long tmp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = tmp;\n                swaps++;\n            }\n        }\n    }\n    std::cout << swaps << "\\n";\n    return 0;\n}\n`,
    },
    explanation: 'Each pass bubbles the next largest value to the end; count every adjacent swap made.',
    breakdown: {
      python: 'Tuple swap arr[j], arr[j + 1] = arr[j + 1], arr[j] swaps two elements cleanly.',
      c: 'Note that equal elements (arr[j] == arr[j + 1]) are not swapped because of strict >.',
      cpp: 'For n <= 200, O(n^2) runs in microseconds.',
    },
    analogy: 'Counting how many times two neighbors trade seats to put a row of people in height order.',
  },
  {
    id: 'l9-merge-two-sorted',
    title: 'Merge Two Sorted Lists',
    difficulty: 'medium',
    topic: 'Two Pointers',
    statement:
      'Given two sorted lists of lengths n and m in ascending order, merge them into a single sorted list using the two-pointer merge step.',
    inputFormat:
      'Line 1: n and m (0 <= n, m <= 100). Line 2 (if n > 0): n sorted integers. Line 3 (if m > 0): m sorted integers.',
    outputFormat: 'The merged sorted list of n + m integers separated by spaces.',
    examples: [
      { input: '3 3\n1 4 7\n2 3 8', output: '1 2 3 4 7 8', note: 'Merged in ascending order.' },
    ],
    hints: [
      'Keep an index i into the first list and an index j into the second list.',
      'Compare a[i] and b[j], append the smaller one, and advance its index; then append leftovers.',
      'while i < n and j < m: pick min(a[i], b[j]); append remaining a[i:] and b[j:]',
    ],
    tests: [
      { stdin: '3 3\n1 4 7\n2 3 8\n', expected: '1 2 3 4 7 8' },
      { stdin: '0 3\n1 2 3\n', expected: '1 2 3' },
      { stdin: '2 0\n-5 5\n', expected: '-5 5' },
      { stdin: '0 0\n', expected: '' },
      { stdin: '4 4\n1 2 2 5\n2 3 4 5\n', expected: '1 2 2 2 3 4 5 5', hidden: true },
      { stdin: '2 3\n10 20\n1 2 3\n', expected: '1 2 3 10 20', hidden: true },
    ],
    starter: {
      python: `# Read input with: n, m = map(int, input().split())\n`,
      c: `#include <stdio.h>\n// Read input with: int n, m; scanf("%d %d", &n, &m);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n#include <vector>\n// Read input with: int n, m; std::cin >> n >> m;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `n, m = map(int, input().split())\na = list(map(int, input().split())) if n > 0 else []\nb = list(map(int, input().split())) if m > 0 else []\ni = j = 0\nout = []\nwhile i < n and j < m:\n    if a[i] <= b[j]:\n        out.append(a[i])\n        i += 1\n    else:\n        out.append(b[j])\n        j += 1\nout.extend(a[i:])\nout.extend(b[j:])\nif out:\n    print(*out)\n`,
      c: `#include <stdio.h>\n\nint main() {\n    int n, m;\n    if (scanf("%d %d", &n, &m) != 2) return 0;\n    long long a[105], b[105], out[210];\n    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);\n    for (int j = 0; j < m; j++) scanf("%lld", &b[j]);\n    int i = 0, j = 0, k = 0;\n    while (i < n && j < m) {\n        if (a[i] <= b[j]) out[k++] = a[i++];\n        else out[k++] = b[j++];\n    }\n    while (i < n) out[k++] = a[i++];\n    while (j < m) out[k++] = b[j++];\n    for (int p = 0; p < k; p++) {\n        if (p) printf(" ");\n        printf("%lld", out[p]);\n    }\n    if (k > 0) printf("\\n");\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n#include <vector>\n\nint main() {\n    int n, m;\n    if (!(std::cin >> n >> m)) return 0;\n    std::vector<long long> a(n), b(m), out;\n    for (int i = 0; i < n; i++) std::cin >> a[i];\n    for (int j = 0; j < m; j++) std::cin >> b[j];\n    out.reserve(n + m);\n    int i = 0, j = 0;\n    while (i < n && j < m) {\n        if (a[i] <= b[j]) out.push_back(a[i++]);\n        else out.push_back(b[j++]);\n    }\n    while (i < n) out.push_back(a[i++]);\n    while (j < m) out.push_back(b[j++]);\n    for (size_t p = 0; p < out.size(); p++) {\n        if (p) std::cout << " ";\n        std::cout << out[p];\n    }\n    if (!out.empty()) std::cout << "\\n";\n    return 0;\n}\n`,
    },
    explanation: 'Walk both sorted lists in lockstep, always taking the smaller front element in O(n + m) time.',
    breakdown: {
      python: 'Notice only reading lines when n > 0 or m > 0 prevents EOFError on empty lists.',
      c: 'scanf("%lld", ...) skips whitespace automatically even when one list is empty.',
      cpp: 'Reserving n + m capacity avoids repeated vector reallocations.',
    },
    analogy: 'Zipping two already-sorted decks of cards together by always picking the smaller top card.',
  },
  {
    id: 'l9-tower-of-hanoi',
    title: 'Tower of Hanoi',
    difficulty: 'medium',
    topic: 'Recursion',
    statement:
      'Given n disks on peg A, move all n disks to peg C using peg B as auxiliary, never placing a larger disk on a smaller one. Print the total number of moves on the first line, followed by each move as "X->Y".',
    inputFormat: 'A single integer n (1 <= n <= 4).',
    outputFormat: 'First line: total moves (2^n - 1). Next 2^n - 1 lines: moves in the form A->C.',
    examples: [
      { input: '2', output: '3\nA->B\nA->C\nB->C', note: '3 moves to transfer 2 disks from A to C.' },
    ],
    hints: [
      'To move n disks from src to dst via aux: move n-1 disks from src to aux, move disk n from src to dst, then move n-1 from aux to dst.',
      'Total moves for n disks is always (1 << n) - 1.',
      'hanoi(n, src, dst, aux): if n == 0 return; hanoi(n-1, src, aux, dst); print src->dst; hanoi(n-1, aux, dst, src)',
    ],
    tests: [
      { stdin: '1\n', expected: '1\nA->C' },
      { stdin: '2\n', expected: '3\nA->B\nA->C\nB->C' },
      { stdin: '3\n', expected: '7\nA->C\nA->B\nC->B\nA->C\nB->A\nB->C\nA->C' },
      {
        stdin: '4\n',
        expected: '15\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C',
        hidden: true,
      },
      { stdin: '1\n', expected: '1\nA->C', hidden: true },
      { stdin: '2\n', expected: '3\nA->B\nA->C\nB->C', hidden: true },
    ],
    starter: {
      python: `# Read input with: n = int(input().strip())\n`,
      c: `#include <stdio.h>\n// Read input with: int n; scanf("%d", &n);\nint main() {\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n// Read input with: int n; std::cin >> n;\nint main() {\n    return 0;\n}\n`,
    },
    solution: {
      python: `def hanoi(n, src, dst, aux):\n    if n == 0:\n        return\n    hanoi(n - 1, src, aux, dst)\n    print(f"{src}->{dst}")\n    hanoi(n - 1, aux, dst, src)\n\nn = int(input().strip())\nprint((1 << n) - 1)\nhanoi(n, "A", "C", "B")\n`,
      c: `#include <stdio.h>\n\nvoid hanoi(int n, char src, char dst, char aux) {\n    if (n == 0) return;\n    hanoi(n - 1, src, aux, dst);\n    printf("%c->%c\\n", src, dst);\n    hanoi(n - 1, aux, dst, src);\n}\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    printf("%d\\n", (1 << n) - 1);\n    hanoi(n, 'A', 'C', 'B');\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n\nvoid hanoi(int n, char src, char dst, char aux) {\n    if (n == 0) return;\n    hanoi(n - 1, src, aux, dst);\n    std::cout << src << "->" << dst << "\\n";\n    hanoi(n - 1, aux, dst, src);\n}\n\nint main() {\n    int n;\n    if (!(std::cin >> n)) return 0;\n    std::cout << ((1 << n) - 1) << "\\n";\n    hanoi(n, 'A', 'C', 'B');\n    return 0;\n}\n`,
    },
    explanation: 'Recursively move n - 1 disks out of the way to aux, move the bottom disk to dst, then move the n - 1 disks onto dst.',
    breakdown: {
      python: '(1 << n) - 1 computes 2^n - 1 cleanly before emitting the recursive moves.',
      c: 'Passing peg names as char parameters makes the recursive calls concise.',
      cpp: 'Each recursive call swaps the roles of dst and aux pegs.',
    },
    analogy: 'Moving a stack of plates by first shifting the top n-1 plates to a spare table.',
  },
];
