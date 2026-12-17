import type { RunResult } from './runner';

/**
 * Cap tests at 8 per problem to respect public Judge0 CE rate limits.
 */
export const MAX_TESTS_PER_PROBLEM = 8;

export interface TestCase {
  stdin: string;
  expected: string;
  hidden?: boolean;
  mode?: 'exact' | 'tokens' | 'float';
  eps?: number;
}

export interface TestCaseResult {
  pass: boolean;
  hidden: boolean;
  stdin: string;
  expected: string;
  actual: string;
  stderr: string;
  ms: number;
}

export interface GradeResult {
  passed: number;
  total: number;
  status: 'passed' | 'failed' | 'compile_error' | 'unavailable';
  stderr?: string;
  results: TestCaseResult[];
}

export interface GradeOptions {
  concurrency?: number;
  onProgress?: (completed: number, total: number) => void;
}

function normalizeNewlines(s: string): string {
  return s.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

function normalizeExact(s: string): string {
  const lines = normalizeNewlines(s)
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''));
  while (lines.length > 0 && lines[lines.length - 1] === '') {
    lines.pop();
  }
  return lines.join('\n');
}

function tokenize(s: string): string[] {
  const trimmed = normalizeNewlines(s).trim();
  return trimmed ? trimmed.split(/\s+/) : [];
}

/**
 * Compare actual program output against expected output using the specified mode.
 */
export function compareOutput(
  actual: string,
  expected: string,
  mode: 'exact' | 'tokens' | 'float' = 'tokens',
  eps = 1e-6
): boolean {
  if (mode === 'exact') {
    return normalizeExact(actual) === normalizeExact(expected);
  }

  const actualTokens = tokenize(actual);
  const expectedTokens = tokenize(expected);
  if (actualTokens.length !== expectedTokens.length) {
    return false;
  }

  if (mode === 'tokens') {
    for (let i = 0; i < expectedTokens.length; i++) {
      if (actualTokens[i] !== expectedTokens[i]) return false;
    }
    return true;
  }

  // 'float' mode
  for (let i = 0; i < expectedTokens.length; i++) {
    const a = actualTokens[i];
    const e = expectedTokens[i];
    const aNum = Number(a);
    const eNum = Number(e);
    if (a !== '' && e !== '' && Number.isFinite(aNum) && Number.isFinite(eNum)) {
      if (Math.abs(aNum - eNum) > eps) return false;
    } else if (a !== e) {
      return false;
    }
  }
  return true;
}

/**
 * Grade a submission against up to MAX_TESTS_PER_PROBLEM test cases.
 */
export async function grade(
  tests: TestCase[],
  run: (stdin: string) => Promise<RunResult>,
  opts?: GradeOptions
): Promise<GradeResult> {
  const cappedTests = tests.slice(0, MAX_TESTS_PER_PROBLEM);
  const total = cappedTests.length;
  const concurrency = Math.min(2, Math.max(1, opts?.concurrency ?? 1));

  if (total === 0) {
    return { passed: 0, total: 0, status: 'passed', results: [] };
  }

  const results: TestCaseResult[] = new Array(total);
  let abortedStatus: 'compile_error' | 'unavailable' | null = null;
  let compileStderr = '';
  let completedCount = 0;

  const evaluateTest = async (index: number): Promise<void> => {
    if (abortedStatus) return;
    const tc = cappedTests[index];
    const res = await run(normalizeNewlines(tc.stdin));

    if (abortedStatus) return;

    if (index === 0 && res.status === 'compile_error') {
      abortedStatus = 'compile_error';
      compileStderr = res.stderr;
      return;
    }

    if (res.status === 'unavailable') {
      abortedStatus = 'unavailable';
      return;
    }

    const isTimeout = res.status === 'timeout';
    const actual = isTimeout ? 'Time limit exceeded' : res.stdout;
    const pass =
      res.status === 'ok' &&
      compareOutput(actual, tc.expected, tc.mode ?? 'tokens', tc.eps ?? 1e-6);

    results[index] = {
      pass,
      hidden: Boolean(tc.hidden),
      stdin: tc.stdin,
      expected: tc.expected,
      actual,
      stderr: res.stderr,
      ms: res.ms,
    };
    completedCount++;
    opts?.onProgress?.(completedCount, total);
  };

  // Run the first test alone so a compile_error aborts immediately without extra requests.
  await evaluateTest(0);
  if (abortedStatus === 'compile_error') {
    return {
      passed: 0,
      total,
      status: 'compile_error',
      stderr: compileStderr,
      results: [],
    };
  }
  if (abortedStatus === 'unavailable') {
    return {
      passed: 0,
      total,
      status: 'unavailable',
      results: [],
    };
  }

  // Run remaining tests with bounded concurrency (max 2).
  let nextIndex = 1;
  const worker = async () => {
    while (nextIndex < total && !abortedStatus) {
      const idx = nextIndex++;
      await evaluateTest(idx);
    }
  };

  const workers = Array.from({ length: Math.min(concurrency, Math.max(0, total - 1)) }, () =>
    worker()
  );
  await Promise.all(workers);

  if (abortedStatus === 'unavailable') {
    return {
      passed: 0,
      total,
      status: 'unavailable',
      results: [],
    };
  }

  const finishedResults = results.filter(Boolean);
  const passed = finishedResults.filter((r) => r.pass).length;

  return {
    passed,
    total,
    status: passed === total ? 'passed' : 'failed',
    results: finishedResults,
  };
}
