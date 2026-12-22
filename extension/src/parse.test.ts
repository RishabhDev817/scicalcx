import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseSelection, suggestedPage } from './parse.ts';

describe('parseSelection', () => {
  it('evaluates math expressions including trailing =', () => {
    const res = parseSelection('12*(3+4)=');
    assert.equal(res.kind, 'math');
    if (res.kind === 'math') assert.equal(res.result, '84');

    const pow = parseSelection('2^10');
    assert.equal(pow.kind, 'math');
    if (pow.kind === 'math') assert.equal(pow.result, '1024');
  });

  it('parses unit conversions with and without target unit', () => {
    const miles = parseSelection('5 miles in km');
    assert.equal(miles.kind, 'unit');
    if (miles.kind === 'unit') {
      assert.equal(miles.from, 'mi');
      assert.equal(miles.to, 'km');
      assert.ok(Math.abs(parseFloat(miles.result) - 8.04672) < 1e-4);
    }

    const temp = parseSelection('100 F to C');
    assert.equal(temp.kind, 'unit');
    if (temp.kind === 'unit') {
      assert.ok(Math.abs(parseFloat(temp.result) - 37.777778) < 1e-4);
    }

    const lone = parseSelection('30°C');
    assert.equal(lone.kind, 'unit');
    if (lone.kind === 'unit') {
      assert.equal(lone.to, 'F');
      assert.ok(lone.result.startsWith('86'));
    }
  });

  it('parses currency amounts', () => {
    const cur = parseSelection('$50');
    assert.equal(cur.kind, 'currency');
    if (cur.kind === 'currency') {
      assert.equal(cur.from, 'USD');
      assert.equal(cur.amount, 50);
    }
  });

  it('returns none for non-math, overlong text, and division by zero without throwing', () => {
    assert.equal(parseSelection('hello').kind, 'none');
    assert.equal(parseSelection('1+'.repeat(250)).kind, 'none');
    assert.equal(parseSelection('1/0').kind, 'none');
  });
});

describe('suggestedPage', () => {
  it('routes calculus words and x-expressions to /calculus/', () => {
    const p1 = parseSelection('3x^2+2sin(x)');
    assert.equal(suggestedPage(p1, 'en'), 'https://scicalcx.com/calculus/?d=3x%5E2%2B2sin(x)');

    const p2 = parseSelection('derive x^3');
    assert.equal(suggestedPage(p2, 'en'), 'https://scicalcx.com/calculus/?d=x%5E3');

    const p3 = parseSelection('d/dx cos(x)');
    assert.equal(suggestedPage(p3, 'en'), 'https://scicalcx.com/calculus/?d=cos(x)');
  });

  it('routes graphing expressions to /graphing/', () => {
    const p = parseSelection('y=x^2-4');
    assert.equal(suggestedPage(p, 'en'), 'https://scicalcx.com/graphing/?d=x%5E2-4');
  });

  it('routes plain math to /', () => {
    const p = parseSelection('2+3*4');
    assert.equal(suggestedPage(p, 'en'), 'https://scicalcx.com/?d=2%2B3*4');
  });

  it('routes unit conversions to /converter/ with query params', () => {
    const p = parseSelection('5 miles in km');
    assert.equal(
      suggestedPage(p, 'en'),
      'https://scicalcx.com/converter/?cat=length&from=mi&to=km&v=5'
    );
  });

  it('routes currency conversions to /converter/ with cat=currency', () => {
    const p = parseSelection('$50', 'en');
    assert.equal(
      suggestedPage(p, 'en'),
      'https://scicalcx.com/converter/?cat=currency&from=USD&to=EUR&v=50'
    );
  });

  it('routes matrix-like text to /matrix/ with encoded data', () => {
    const p = parseSelection('1 2; 3 4');
    assert.equal(
      suggestedPage(p, 'en'),
      'https://scicalcx.com/matrix/?data=1%202%3B%203%204'
    );
  });

  it('applies supported language prefixes and falls back to root for en/unsupported', () => {
    const p = parseSelection('2+2');
    assert.equal(suggestedPage(p, 'de-DE'), 'https://scicalcx.com/de/?d=2%2B2');
    assert.equal(suggestedPage(p, 'ja'), 'https://scicalcx.com/ja/?d=2%2B2');
    assert.equal(suggestedPage(p, 'sv-SE'), 'https://scicalcx.com/?d=2%2B2');
  });

  it('encodes unsafe <script> strings and rejects 300-character inputs', () => {
    const unsafeUrl = suggestedPage(
      { kind: 'math', expression: '<script>alert(1)</script>', result: '' },
      'en'
    );
    assert.ok(!unsafeUrl.includes('<script>'));
    assert.ok(unsafeUrl.includes('%3Cscript%3E'));

    const longParsed = parseSelection('1+'.repeat(150));
    assert.equal(longParsed.kind, 'none');
    assert.equal(suggestedPage(longParsed, 'en'), 'https://scicalcx.com/');

    const longDirect = suggestedPage(
      { kind: 'math', expression: 'x'.repeat(300), result: '' },
      'en'
    );
    assert.equal(longDirect, 'https://scicalcx.com/');
  });
});
