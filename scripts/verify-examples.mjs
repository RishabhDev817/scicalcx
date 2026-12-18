import { TOOL_EXAMPLES } from '../src/data/examples.ts';
import { evaluate, cleanResult } from '../extension/src/expr.ts';
import { convert } from '../src/lib/units.ts';

let checked = 0;
let handSkipped = 0;
let failures = 0;

for (const ex of TOOL_EXAMPLES) {
  if (ex.verifiable === 'expr') {
    checked++;
    const val = evaluate(ex.input, ex.angleMode || 'DEG');
    const actual = Number.isFinite(val) ? cleanResult(val) : 'NaN';
    if (actual !== ex.expectedAnswer) {
      console.error(`FAIL [${ex.tool}] "${ex.input}": expected "${ex.expectedAnswer}", got "${actual}"`);
      failures++;
    }
  } else if (ex.verifiable === 'units' && ex.unitMeta) {
    checked++;
    const { value, from, to, category } = ex.unitMeta;
    const actual = String(convert(value, from, to, category));
    if (actual !== ex.expectedAnswer) {
      console.error(`FAIL [${ex.tool}] "${ex.input}": expected "${ex.expectedAnswer}", got "${actual}"`);
      failures++;
    }
  } else {
    handSkipped++;
  }
}

console.log(`verify-examples: checked ${checked} engine-verifiable examples, ${handSkipped} hand-verified, failures: ${failures}`);
if (failures > 0) process.exit(1);

