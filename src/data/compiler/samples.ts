import type { Problem } from './types';

export const SAMPLE_PROBLEMS: Problem[] = [
  {
    id: 'sample-prime-check',
    title: 'Prime Check',
    difficulty: 'easy',
    topic: 'Number Theory',
    statement:
      'Given a non-negative integer n, determine whether n is a prime number. Print YES if n is prime, or NO otherwise.',
    inputFormat: 'A single integer n (0 <= n <= 10^9).',
    outputFormat: 'Print YES if n is prime, otherwise print NO.',
    examples: [
      { input: '97', output: 'YES', note: '97 has no divisors other than 1 and 97.' },
      { input: '4', output: 'NO', note: '4 is divisible by 2.' },
      { input: '1', output: 'NO', note: '1 is not a prime number.' },
    ],
    hints: [
      'Numbers less than 2 (like 0 and 1) are never prime.',
      'You only need to check potential divisors from 2 up to sqrt(n).',
      'If n < 2 print NO; otherwise loop d from 2 while d * d <= n, and if n % d == 0 print NO and stop.',
    ],
    tests: [
      { stdin: '0\n', expected: 'NO' },
      { stdin: '1\n', expected: 'NO' },
      { stdin: '2\n', expected: 'YES' },
      { stdin: '3\n', expected: 'YES' },
      { stdin: '4\n', expected: 'NO' },
      { stdin: '97\n', expected: 'YES' },
      { stdin: '100\n', expected: 'NO', hidden: true },
      { stdin: '7919\n', expected: 'YES', hidden: true },
    ],
    starter: {
      python: `n = int(input().strip())\n# your code here\n`,
      c: `#include <stdio.h>\n\nint main() {\n    long long n;\n    if (scanf("%lld", &n) != 1) return 0;\n    // your code here\n\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n\nint main() {\n    long long n;\n    if (!(std::cin >> n)) return 0;\n    // your code here\n\n    return 0;\n}\n`,
    },
    solution: {
      python: `n = int(input().strip())
if n < 2:
    print("NO")
else:
    is_prime = True
    d = 2
    while d * d <= n:
        if n % d == 0:
            is_prime = False
            break
        d += 1
    print("YES" if is_prime else "NO")
`,
      c: `#include <stdio.h>

int main() {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    if (n < 2) {
        printf("NO\\n");
        return 0;
    }
    int is_prime = 1;
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            is_prime = 0;
            break;
        }
    }
    printf(is_prime ? "YES\\n" : "NO\\n");
    return 0;
}
`,
      cpp: `#include <iostream>

int main() {
    long long n;
    if (!(std::cin >> n)) return 0;
    if (n < 2) {
        std::cout << "NO\\n";
        return 0;
    }
    bool is_prime = true;
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            is_prime = false;
            break;
        }
    }
    std::cout << (is_prime ? "YES" : "NO") << "\\n";
    return 0;
}
`,
    },
    explanation:
      'A prime number is an integer greater than 1 with no positive divisors other than 1 and itself. Checking divisors d up to sqrt(n) (using d * d <= n) runs in O(sqrt(n)) time.',
  },
  {
    id: 'sample-palindrome-check',
    title: 'Palindrome Check',
    difficulty: 'easy',
    topic: 'Strings',
    statement:
      'Given a single word, determine whether it reads the same forwards and backwards. Comparison is case-sensitive (uppercase and lowercase letters are treated as different). Print YES or NO.',
    inputFormat: 'A single word (non-empty string without spaces).',
    outputFormat: 'Print YES if the word is a palindrome, otherwise print NO.',
    examples: [
      { input: 'racecar', output: 'YES' },
      { input: 'Racecar', output: 'NO', note: 'Case-sensitive: R != r.' },
    ],
    hints: [
      'A single-character word is always a palindrome.',
      'Compare characters from the front and back moving inward with two pointers, or compare the word to its reverse.',
      'In Python, check s == s[::-1]. In C/C++, compare s[i] with s[len - 1 - i] for i from 0 to len / 2.',
    ],
    tests: [
      { stdin: 'a\n', expected: 'YES' },
      { stdin: 'noon\n', expected: 'YES' },
      { stdin: 'racecar\n', expected: 'YES' },
      { stdin: 'hello\n', expected: 'NO' },
      { stdin: 'Racecar\n', expected: 'NO' },
      { stdin: 'Madam\n', expected: 'NO' },
      { stdin: 'abccba\n', expected: 'YES', hidden: true },
      { stdin: 'ab\n', expected: 'NO', hidden: true },
    ],
    starter: {
      python: `s = input().strip()\n# your code here\n`,
      c: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[1005];\n    if (scanf("%1000s", s) != 1) return 0;\n    // your code here\n\n    return 0;\n}\n`,
      cpp: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string s;\n    if (!(std::cin >> s)) return 0;\n    // your code here\n\n    return 0;\n}\n`,
    },
    solution: {
      python: `s = input().strip()
print("YES" if s == s[::-1] else "NO")
`,
      c: `#include <stdio.h>
#include <string.h>

int main() {
    char s[1005];
    if (scanf("%1000s", s) != 1) return 0;
    size_t n = strlen(s);
    int ok = 1;
    for (size_t i = 0; i < n / 2; i++) {
        if (s[i] != s[n - 1 - i]) {
            ok = 0;
            break;
        }
    }
    printf(ok ? "YES\\n" : "NO\\n");
    return 0;
}
`,
      cpp: `#include <iostream>
#include <string>

int main() {
    std::string s;
    if (!(std::cin >> s)) return 0;
    bool ok = true;
    for (size_t i = 0; i < s.size() / 2; i++) {
        if (s[i] != s[s.size() - 1 - i]) {
            ok = false;
            break;
        }
    }
    std::cout << (ok ? "YES" : "NO") << "\\n";
    return 0;
}
`,
    },
    explanation:
      'Use two pointers starting at the left and right ends of the string and step inward. If any pair of characters differs, it is not a palindrome.',
  },
];
