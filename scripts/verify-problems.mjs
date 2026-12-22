import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { compareOutput } from '../src/lib/grader.ts';

const COMPILER_DATA_DIR = path.resolve('src/data/compiler');
const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard']);
const LANGS = ['python', 'c', 'cpp'];

function findCommand(candidates) {
  for (const cmd of candidates) {
    const res = spawnSync(cmd, ['--version'], { encoding: 'utf8', timeout: 5000 });
    if (!res.error && res.status === 0) return cmd;
  }
  return null;
}

const pythonCmd = findCommand(['python3', 'python']);
const gccCmd = findCommand(['gcc']);
const gppCmd = findCommand(['g++']);

if (!pythonCmd) console.warn('[WARN] python3/python not found — skipping Python verification.');
if (!gccCmd) console.warn('[WARN] gcc not found — skipping C verification.');
if (!gppCmd) console.warn('[WARN] g++ not found — skipping C++ verification.');

const files = fs
  .readdirSync(COMPILER_DATA_DIR)
  .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts');

if (files.length === 0) {
  console.error('No problem files found in src/data/compiler/');
  process.exit(1);
}

const problems = [];
for (const file of files) {
  const mod = await import(pathToFileURL(path.join(COMPILER_DATA_DIR, file)).href);
  for (const val of Object.values(mod)) {
    if (Array.isArray(val)) {
      problems.push(...val);
    } else if (val && typeof val === 'object' && 'id' in val && 'tests' in val) {
      problems.push(val);
    }
  }
}

let failures = 0;
const seenIds = new Set();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'scicalcx-verify-'));
const verifiedLangs = new Set();

function fail(msg) {
  console.error(`[FAIL] ${msg}`);
  failures++;
}

try {
  for (const p of problems) {
    if (!p.id || typeof p.id !== 'string') {
      fail(`Problem missing valid id: ${JSON.stringify(p.title)}`);
      continue;
    }
    if (seenIds.has(p.id)) {
      fail(`Duplicate problem id: ${p.id}`);
    }
    seenIds.add(p.id);

    if (!VALID_DIFFICULTIES.has(p.difficulty)) {
      fail(`${p.id}: invalid difficulty "${p.difficulty}"`);
    }
    if (!Array.isArray(p.tests) || p.tests.length < 5) {
      fail(`${p.id}: must have at least 5 tests (found ${p.tests?.length ?? 0})`);
    } else if (!p.tests.some((t) => t.hidden === true)) {
      fail(`${p.id}: must have at least 1 hidden test`);
    }
    if (!Array.isArray(p.hints) || p.hints.length !== 3) {
      fail(`${p.id}: must have exactly 3 hints (found ${p.hints?.length ?? 0})`);
    }
    for (const lang of LANGS) {
      if (!p.starter?.[lang] || !p.starter[lang].trim()) {
        fail(`${p.id}: missing non-empty starter for ${lang}`);
      }
      if (!p.solution?.[lang] || !p.solution[lang].trim()) {
        fail(`${p.id}: missing non-empty solution for ${lang}`);
      }
    }

    // Run reference solutions against every test
    if (pythonCmd && p.solution?.python) {
      verifiedLangs.add('python');
      const pyFile = path.join(tmpDir, `${p.id}.py`);
      fs.writeFileSync(pyFile, p.solution.python, 'utf8');
      for (let i = 0; i < p.tests.length; i++) {
        const tc = p.tests[i];
        const run = spawnSync(pythonCmd, [pyFile], {
          input: tc.stdin,
          encoding: 'utf8',
          timeout: 10000,
        });
        if (run.error || run.status !== 0) {
          fail(`${p.id} [python] test ${i + 1}: execution failed (${run.stderr || run.error?.message})`);
        } else if (!compareOutput(run.stdout, tc.expected, tc.mode ?? 'tokens', tc.eps ?? 1e-6)) {
          fail(`${p.id} [python] test ${i + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(run.stdout)}`);
        }
      }
    }

    if (gccCmd && p.solution?.c) {
      verifiedLangs.add('c');
      const cFile = path.join(tmpDir, `${p.id}.c`);
      const cExe = path.join(tmpDir, `${p.id}_c${process.platform === 'win32' ? '.exe' : ''}`);
      fs.writeFileSync(cFile, p.solution.c, 'utf8');
      const comp = spawnSync(gccCmd, ['-O0', cFile, '-o', cExe], {
        encoding: 'utf8',
        timeout: 10000,
      });
      if (comp.error || comp.status !== 0) {
        fail(`${p.id} [c] compile error: ${comp.stderr || comp.error?.message}`);
      } else {
        for (let i = 0; i < p.tests.length; i++) {
          const tc = p.tests[i];
          const run = spawnSync(cExe, [], {
            input: tc.stdin,
            encoding: 'utf8',
            timeout: 10000,
          });
          if (run.error || run.status !== 0) {
            fail(`${p.id} [c] test ${i + 1}: runtime failed (${run.stderr || run.error?.message})`);
          } else if (!compareOutput(run.stdout, tc.expected, tc.mode ?? 'tokens', tc.eps ?? 1e-6)) {
            fail(`${p.id} [c] test ${i + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(run.stdout)}`);
          }
        }
      }
    }

    if (gppCmd && p.solution?.cpp) {
      verifiedLangs.add('cpp');
      const cppFile = path.join(tmpDir, `${p.id}.cpp`);
      const cppExe = path.join(tmpDir, `${p.id}_cpp${process.platform === 'win32' ? '.exe' : ''}`);
      fs.writeFileSync(cppFile, p.solution.cpp, 'utf8');
      const comp = spawnSync(gppCmd, ['-O0', cppFile, '-o', cppExe], {
        encoding: 'utf8',
        timeout: 10000,
      });
      if (comp.error || comp.status !== 0) {
        fail(`${p.id} [cpp] compile error: ${comp.stderr || comp.error?.message}`);
      } else {
        for (let i = 0; i < p.tests.length; i++) {
          const tc = p.tests[i];
          const run = spawnSync(cppExe, [], {
            input: tc.stdin,
            encoding: 'utf8',
            timeout: 10000,
          });
          if (run.error || run.status !== 0) {
            fail(`${p.id} [cpp] test ${i + 1}: runtime failed (${run.stderr || run.error?.message})`);
          } else if (!compareOutput(run.stdout, tc.expected, tc.mode ?? 'tokens', tc.eps ?? 1e-6)) {
            fail(`${p.id} [cpp] test ${i + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(run.stdout)}`);
          }
        }
      }
    }
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

if (failures > 0) {
  console.error(`\nVerification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(
  `Verified ${problems.length} problem(s) across languages: ${Array.from(verifiedLangs).join(', ') || 'none'}.`
);
