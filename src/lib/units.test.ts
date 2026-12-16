import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { convert } from './units.ts';

describe('convert', () => {
  it('converts length: 1 mile to km', () => {
    assert.equal(convert(1, 'mi', 'km', 'length'), 1.609344);
  });

  it('converts temperature: 0 C to 32 F', () => {
    assert.equal(convert(0, 'C', 'F', 'temperature'), 32);
  });

  it('converts temperature: 100 C to 212 F', () => {
    assert.equal(convert(100, 'C', 'F', 'temperature'), 212);
  });

  it('converts temperature: -40 C to -40 F', () => {
    assert.equal(convert(-40, 'C', 'F', 'temperature'), -40);
  });

  it('converts temperature: 0 K to -273.15 C', () => {
    assert.equal(convert(0, 'K', 'C', 'temperature'), -273.15);
  });

  it('converts data: 1 GiB to 1073.741824 MB', () => {
    assert.equal(convert(1, 'GiB', 'MB', 'data'), 1073.741824);
  });

  it('converts mass: 1 kg to lb within 1e-9', () => {
    const result = convert(1, 'kg', 'lb', 'mass');
    assert.ok(Math.abs(result - 2.2046226218) < 1e-9, `Expected ~2.2046226218, got ${result}`);
  });

  it('converts time: 60 min to 1 h', () => {
    assert.equal(convert(60, 'min', 'h', 'time'), 1);
  });

  it('returns the same value when converting a unit to itself', () => {
    assert.equal(convert(42.5, 'km', 'km', 'length'), 42.5);
    assert.equal(convert(25, 'C', 'C', 'temperature'), 25);
    assert.equal(convert(100, 'GB', 'GB', 'data'), 100);
  });
});
