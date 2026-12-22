import fs from 'node:fs';
import path from 'node:path';
import { evaluate } from '../extension/src/expr.ts';
import { convert } from '../src/lib/units.ts';

const CHECKS_DIR = path.resolve('src/data/article-checks');
if (!fs.existsSync(CHECKS_DIR)) {
  console.error('src/data/article-checks/ not found.');
  process.exit(1);
}

const files = fs.readdirSync(CHECKS_DIR).filter((f) => f.endsWith('.json')).sort();
let total = 0;
let failures = 0;

for (const file of files) {
  const fullPath = path.join(CHECKS_DIR, file);
  const items = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  for (const item of items) {
    total++;
    const { expression, expected, angleMode = 'RAD', unit } = item;
    let actual;
    if (unit) {
      actual = convert(unit.value, unit.from, unit.to, unit.category);
    } else {
      actual = evaluate(expression, angleMode);
    }

    if (typeof expected === 'number') {
      if (!Number.isFinite(actual) || Math.abs(actual - expected) > 1e-9) {
        console.error(`FAIL [${file}] "${expression}": expected ${expected}, got ${actual}`);
        failures++;
      }
    } else {
      const actualStr = String(actual);
      if (actualStr !== String(expected)) {
        console.error(`FAIL [${file}] "${expression}": expected "${expected}", got "${actualStr}"`);
        failures++;
      }
    }
  }
}

console.log(`verify-articles: checked ${total} pairs across ${files.length} files, failures: ${failures}`);
if (failures > 0) process.exit(1);
