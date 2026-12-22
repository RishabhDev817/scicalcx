export type AngleMode = 'DEG' | 'RAD';

type Token =
  | { type: 'num'; value: number }
  | { type: 'op'; value: string }
  | { type: 'fn'; value: string }
  | { type: 'paren'; value: '(' | ')' };

const FUNCTIONS = new Set([
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'sqrt',
  'abs',
  'ln',
  'log',
  'exp',
]);

const PRECEDENCE: Record<string, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  '%': 2,
  '^': 3,
  'u-': 4,
  '!': 5,
};

function tokenize(raw: string): Token[] | null {
  const s = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .trim();
  if (!s) return null;

  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dots = 0;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        if (s[i] === '.') dots++;
        if (dots > 1) return null;
        numStr += s[i++];
      }
      const val = Number(numStr);
      if (!Number.isFinite(val)) return null;
      // Implicit multiplication: 2(3) or 2pi
      const prev = tokens[tokens.length - 1];
      if (prev && (prev.type === 'paren' && prev.value === ')')) {
        tokens.push({ type: 'op', value: '*' });
      }
      tokens.push({ type: 'num', value: val });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let id = '';
      while (i < s.length && /[a-zA-Z]/.test(s[i])) {
        id += s[i++];
      }
      const lower = id.toLowerCase();
      const prev = tokens[tokens.length - 1];
      if (prev && (prev.type === 'num' || (prev.type === 'paren' && prev.value === ')'))) {
        tokens.push({ type: 'op', value: '*' });
      }
      if (lower === 'pi') {
        tokens.push({ type: 'num', value: Math.PI });
      } else if (lower === 'e') {
        tokens.push({ type: 'num', value: Math.E });
      } else if (FUNCTIONS.has(lower)) {
        tokens.push({ type: 'fn', value: lower });
      } else {
        return null;
      }
      continue;
    }
    if (ch === '(') {
      const prev = tokens[tokens.length - 1];
      if (prev && (prev.type === 'num' || (prev.type === 'paren' && prev.value === ')'))) {
        tokens.push({ type: 'op', value: '*' });
      }
      tokens.push({ type: 'paren', value: '(' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'paren', value: ')' });
      i++;
      continue;
    }
    if ('+-*/^%!'.includes(ch)) {
      const prev = tokens[tokens.length - 1];
      if (
        ch === '-' &&
        (!prev || (prev.type === 'op' && prev.value !== '!') || (prev.type === 'paren' && prev.value === '('))
      ) {
        tokens.push({ type: 'op', value: 'u-' });
      } else {
        tokens.push({ type: 'op', value: ch });
      }
      i++;
      continue;
    }
    return null;
  }
  return tokens.length > 0 ? tokens : null;
}

export function compile(expr: string): Token[] | null {
  const tokens = tokenize(expr);
  if (!tokens) return null;
  const output: Token[] = [];
  const stack: Token[] = [];

  for (const tok of tokens) {
    if (tok.type === 'num') {
      output.push(tok);
    } else if (tok.type === 'fn') {
      stack.push(tok);
    } else if (tok.type === 'op') {
      while (stack.length > 0) {
        const top = stack[stack.length - 1];
        if (
          top.type === 'op' &&
          ((tok.value !== '^' && tok.value !== 'u-' && PRECEDENCE[top.value] >= PRECEDENCE[tok.value]) ||
            ((tok.value === '^' || tok.value === 'u-') && PRECEDENCE[top.value] > PRECEDENCE[tok.value]))
        ) {
          output.push(stack.pop()!);
        } else {
          break;
        }
      }
      stack.push(tok);
    } else if (tok.type === 'paren' && tok.value === '(') {
      stack.push(tok);
    } else if (tok.type === 'paren' && tok.value === ')') {
      let matched = false;
      while (stack.length > 0) {
        const top = stack.pop()!;
        if (top.type === 'paren' && top.value === '(') {
          matched = true;
          break;
        }
        output.push(top);
      }
      if (!matched) return null;
      if (stack.length > 0 && stack[stack.length - 1].type === 'fn') {
        output.push(stack.pop()!);
      }
    }
  }

  while (stack.length > 0) {
    const top = stack.pop()!;
    if (top.type === 'paren') return null;
    output.push(top);
  }
  return output;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function evaluate(expr: string, mode: AngleMode = 'DEG'): number {
  const rpn = compile(expr);
  if (!rpn) return NaN;
  const st: number[] = [];

  for (const tok of rpn) {
    if (tok.type === 'num') {
      st.push(tok.value);
    } else if (tok.type === 'op') {
      if (tok.value === 'u-') {
        if (st.length < 1) return NaN;
        st.push(-st.pop()!);
      } else if (tok.value === '!') {
        if (st.length < 1) return NaN;
        st.push(factorial(st.pop()!));
      } else {
        if (st.length < 2) return NaN;
        const b = st.pop()!;
        const a = st.pop()!;
        if (tok.value === '+') st.push(a + b);
        else if (tok.value === '-') st.push(a - b);
        else if (tok.value === '*') st.push(a * b);
        else if (tok.value === '/') st.push(b === 0 ? NaN : a / b);
        else if (tok.value === '%') st.push(b === 0 ? NaN : a % b);
        else if (tok.value === '^') st.push(Math.pow(a, b));
      }
    } else if (tok.type === 'fn') {
      if (st.length < 1) return NaN;
      const x = st.pop()!;
      const rad = mode === 'DEG' ? (x * Math.PI) / 180 : x;
      if (tok.value === 'sin') st.push(Math.sin(rad));
      else if (tok.value === 'cos') st.push(Math.cos(rad));
      else if (tok.value === 'tan') {
        if (mode === 'DEG' && Math.abs(((x % 180) + 180) % 180 - 90) < 1e-12) return NaN;
        st.push(Math.tan(rad));
      } else if (tok.value === 'asin') {
        const v = Math.asin(x);
        st.push(mode === 'DEG' ? (v * 180) / Math.PI : v);
      } else if (tok.value === 'acos') {
        const v = Math.acos(x);
        st.push(mode === 'DEG' ? (v * 180) / Math.PI : v);
      } else if (tok.value === 'atan') {
        const v = Math.atan(x);
        st.push(mode === 'DEG' ? (v * 180) / Math.PI : v);
      } else if (tok.value === 'sqrt') st.push(x < 0 ? NaN : Math.sqrt(x));
      else if (tok.value === 'abs') st.push(Math.abs(x));
      else if (tok.value === 'ln') st.push(x <= 0 ? NaN : Math.log(x));
      else if (tok.value === 'log') st.push(x <= 0 ? NaN : Math.log10(x));
      else if (tok.value === 'exp') st.push(Math.exp(x));
    }
  }

  if (st.length !== 1) return NaN;
  const res = st[0];
  return Number.isFinite(res) ? res : NaN;
}

export function cleanResult(val: number): string {
  if (!Number.isFinite(val)) return 'Error';
  if (Math.abs(val) < 1e-12) return '0';
  return String(Number(val.toPrecision(12)));
}
