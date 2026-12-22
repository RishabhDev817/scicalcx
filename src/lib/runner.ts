export type RunnerLanguage = 'python' | 'c' | 'cpp';

export type RunStatus =
  | 'ok'
  | 'compile_error'
  | 'runtime_error'
  | 'timeout'
  | 'unavailable';

export interface RunResult {
  stdout: string;
  stderr: string;
  ms: number;
  status: RunStatus;
}

const JUDGE0_URL = 'https://ce.judge0.com/submissions?wait=true';
const WANDBOX_URL = 'https://wandbox.org/api/compile.json';
const JUDGE0_TIMEOUT_MS = 20_000;
const WANDBOX_TIMEOUT_MS = 30_000;

export function wandboxPythonName(): string {
  return 'cpython-3.13.8';
}

function getJudge0LanguageId(lang: RunnerLanguage): number {
  if (lang === 'c') return 104;
  if (lang === 'cpp') return 105;
  return 100;
}

function getWandboxCompiler(lang: RunnerLanguage): string {
  if (lang === 'c') return 'gcc-13.2.0-c';
  if (lang === 'cpp') return 'gcc-13.2.0';
  return wandboxPythonName();
}

/**
 * Execute code once against Judge0 CE, falling back to Wandbox on error or rate limit.
 */
export async function runOnce(
  code: string,
  lang: RunnerLanguage,
  stdin: string
): Promise<RunResult> {
  const start = performance.now();

  // 1. Primary: Judge0 CE
  try {
    const response = await fetch(JUDGE0_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source_code: code,
        language_id: getJudge0LanguageId(lang),
        stdin,
      }),
      signal: AbortSignal.timeout(JUDGE0_TIMEOUT_MS),
    });

    if (response.ok) {
      const res = await response.json();
      const ms = Math.round(performance.now() - start);
      const stdout: string = res.stdout || '';
      const compileOut: string = res.compile_output || '';
      const runtimeErr: string = res.stderr || res.message || '';
      const stderr: string = runtimeErr || compileOut;
      const statusId: number | undefined = res.status?.id;

      let status: RunStatus = 'ok';
      if (statusId === 6 || (statusId === undefined && compileOut)) {
        status = 'compile_error';
      } else if (statusId === 5) {
        status = 'timeout';
      } else if (
        (statusId !== undefined && statusId >= 7) ||
        (statusId === undefined && runtimeErr)
      ) {
        status = 'runtime_error';
      }

      return { stdout, stderr, ms, status };
    }

    if (response.status === 429) {
      console.warn('[Compiler API] Judge0 CE rate-limited (429), falling back to Wandbox...');
    }
  } catch (judgeErr) {
    console.warn('[Compiler API] Judge0 CE unreachable, falling back to Wandbox...', judgeErr);
  }

  // 2. Fallback: Wandbox
  try {
    const response = await fetch(WANDBOX_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        compiler: getWandboxCompiler(lang),
        code,
        stdin,
      }),
      signal: AbortSignal.timeout(WANDBOX_TIMEOUT_MS),
    });

    if (response.ok) {
      const res = await response.json();
      const ms = Math.round(performance.now() - start);
      const stdout: string = res.program_output || '';

      if (res.compiler_error) {
        return { stdout, stderr: res.compiler_error, ms, status: 'compile_error' };
      }

      if (res.program_error) {
        const isTimeout =
          res.signal === 'SIGKILL' || String(res.program_error).includes('Killed');
        return {
          stdout,
          stderr: res.program_error,
          ms,
          status: isTimeout ? 'timeout' : 'runtime_error',
        };
      }

      if (!stdout && res.compiler_message) {
        return { stdout, stderr: res.compiler_message, ms, status: 'runtime_error' };
      }

      if (res.status !== undefined && String(res.status) !== '0') {
        return {
          stdout,
          stderr: res.program_message || `Exited with status ${res.status}`,
          ms,
          status: 'runtime_error',
        };
      }

      return { stdout, stderr: '', ms, status: 'ok' };
    }
  } catch (wandboxErr) {
    console.error('[Compiler API] Wandbox backend request failed:', wandboxErr);
  }

  return {
    stdout: '',
    stderr: '',
    ms: Math.round(performance.now() - start),
    status: 'unavailable',
  };
}
