import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { grade, compareOutput, type TestCase } from './grader.ts';
import type { RunResult } from './runner.ts';

function fakeRunner(map: Record<string, Partial<RunResult>>) {
  return async (stdin: string): Promise<RunResult> => {
    const entry = map[stdin] ?? {};
    return {
      stdout: entry.stdout ?? '',
      stderr: entry.stderr ?? '',
      ms: entry.ms ?? 10,
      status: entry.status ?? 'ok',
    };
  };
}

describe('compareOutput', () => {
  it('supports exact mode trimming trailing spaces and blank lines', () => {
    assert.equal(compareOutput('a  \r\nb \n\n', 'a\nb', 'exact'), true);
    assert.equal(compareOutput(' a\nb', 'a\nb', 'exact'), false);
  });

  it('supports tokens mode ignoring whitespace differences and preserving case', () => {
    assert.equal(compareOutput('  YES   42\r\n', 'YES 42', 'tokens'), true);
    assert.equal(compareOutput('yes 42', 'YES 42', 'tokens'), false);
  });

  it('supports float mode with eps tolerance', () => {
    assert.equal(compareOutput('3.1415927', '3.1415926', 'float', 1e-6), true);
    assert.equal(compareOutput('3.142', '3.14159', 'float', 1e-6), false);
    assert.equal(compareOutput('ans 1.0000001', 'ans 1.0', 'float', 1e-5), true);
  });
});

describe('grade', () => {
  it('grades mixed pass/fail and preserves hidden flag and passed/total counts', async () => {
    const tests: TestCase[] = [
      { stdin: '2\r\n', expected: 'YES' },
      { stdin: '4\n', expected: 'NO', hidden: true },
    ];
    const run = fakeRunner({
      '2\n': { stdout: 'YES\r\n' },
      '4\n': { stdout: 'YES\n' },
    });

    const res = await grade(tests, run);
    assert.equal(res.status, 'failed');
    assert.equal(res.passed, 1);
    assert.equal(res.total, 2);
    assert.equal(res.results[0].pass, true);
    assert.equal(res.results[0].hidden, false);
    assert.equal(res.results[1].pass, false);
    assert.equal(res.results[1].hidden, true);
  });

  it('stops immediately on compile_error on the first test', async () => {
    let calls = 0;
    const tests: TestCase[] = [
      { stdin: '1', expected: 'NO' },
      { stdin: '2', expected: 'YES' },
    ];
    const res = await grade(tests, async () => {
      calls++;
      return { stdout: '', stderr: 'error: expected ;', ms: 5, status: 'compile_error' };
    });

    assert.equal(res.status, 'compile_error');
    assert.equal(res.stderr, 'error: expected ;');
    assert.equal(calls, 1);
    assert.equal(res.results.length, 0);
  });

  it('stops on unavailable and does not mark the user wrong', async () => {
    let calls = 0;
    const tests: TestCase[] = [
      { stdin: '1', expected: 'NO' },
      { stdin: '2', expected: 'YES' },
      { stdin: '3', expected: 'YES' },
    ];
    const res = await grade(tests, async (stdin) => {
      calls++;
      if (stdin === '2') {
        return { stdout: '', stderr: '', ms: 5, status: 'unavailable' };
      }
      return { stdout: 'NO', stderr: '', ms: 5, status: 'ok' };
    });

    assert.equal(res.status, 'unavailable');
    assert.equal(calls, 2);
  });

  it('counts timeout as a failed test with Time limit exceeded', async () => {
    const tests: TestCase[] = [{ stdin: '999999', expected: 'NO' }];
    const res = await grade(
      tests,
      fakeRunner({
        '999999': { stdout: '', stderr: '', ms: 2000, status: 'timeout' },
      })
    );

    assert.equal(res.status, 'failed');
    assert.equal(res.passed, 0);
    assert.equal(res.results[0].pass, false);
    assert.equal(res.results[0].actual, 'Time limit exceeded');
  });
});
