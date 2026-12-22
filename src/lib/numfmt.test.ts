import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { LOCALES, formatNumber, formatReadable, parseLocalizedNumber } from './numfmt.ts';

describe('numfmt', () => {
  it('formats numbers with locale separators', () => {
    assert.equal(formatNumber(1234.5, 'en'), '1,234.5');
    assert.equal(formatNumber(1234.5, 'de'), '1.234,5');
    const fr = formatNumber(1234.5, 'fr').replace(/[\u00A0\u202F]/g, ' ');
    assert.equal(fr, '1 234,5');
  });

  it('formats native digits for Japanese and ignores native option when unsupported', () => {
    const jaNative = formatNumber(1234, 'ja', { native: true }).replace(/[,.]/g, '');
    assert.equal(jaNative, '一二三四');
    assert.equal(formatNumber(1234, 'ko', { native: true }), formatNumber(1234, 'ko'));
  });

  it('formats readable compact numbers for >= 10000 and returns empty string below', () => {
    assert.ok(formatReadable(1234567, 'ja').includes('万'));
    assert.ok(formatReadable(1234567, 'ko').includes('만'));
    assert.equal(formatReadable(500, 'ja'), '');
  });

  it('parses localized numbers and non-Western digits', () => {
    assert.equal(parseLocalizedNumber('１２３.５', 'ja'), 123.5);
    assert.equal(parseLocalizedNumber('一二三', 'ja'), 123);
    assert.equal(parseLocalizedNumber('٣.٥', 'en'), 3.5);
    assert.equal(parseLocalizedNumber('३५', 'en'), 35);
    assert.equal(parseLocalizedNumber('3,5', 'de'), 3.5);
    assert.equal(parseLocalizedNumber('1.234,5', 'de'), 1234.5);
    assert.equal(parseLocalizedNumber('2.5', 'de'), 2.5);
    assert.equal(parseLocalizedNumber('1.234', 'de'), 1234);
    assert.equal(parseLocalizedNumber('1 234,5', 'fr'), 1234.5);
    assert.equal(parseLocalizedNumber('1,234.5', 'en'), 1234.5);
    assert.equal(parseLocalizedNumber('−5', 'en'), -5);
    assert.equal(parseLocalizedNumber('.5', 'en'), 0.5);
  });

  it('returns NaN for invalid inputs', () => {
    for (const bad of ['', 'abc', '12abc', '--5', '1e3', '1.2.3']) {
      assert.ok(Number.isNaN(parseLocalizedNumber(bad, 'en')), `Expected NaN for "${bad}"`);
    }
  });

  it('round-trips formatted numbers across all 9 languages and ja native', () => {
    const values = [0, 1, -42, 1234.5, 0.000123, 1234567.891];
    for (const lang of Object.keys(LOCALES)) {
      for (const value of values) {
        const formatted = formatNumber(value, lang);
        const parsed = parseLocalizedNumber(formatted, lang);
        assert.equal(parsed, Number(value.toPrecision(10)), `Round-trip failed for ${lang} value=${value} formatted="${formatted}"`);
      }
    }
    for (const value of values) {
      const formatted = formatNumber(value, 'ja', { native: true });
      const parsed = parseLocalizedNumber(formatted, 'ja');
      assert.equal(parsed, Number(value.toPrecision(10)), `Round-trip failed for ja native value=${value} formatted="${formatted}"`);
    }
  });
});
