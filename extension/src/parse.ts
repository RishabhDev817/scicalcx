import { evaluate, cleanResult } from './expr.ts';
import { convert } from '../../src/lib/units.ts';
import { BUILTIN_RATES } from '../../src/lib/rates-snapshot.ts';

export type ParsedSelection =
  | { kind: 'math'; expression: string; result: string }
  | { kind: 'calculus'; expression: string }
  | { kind: 'graphing'; expression: string }
  | { kind: 'matrix'; data: string }
  | { kind: 'unit'; value: number; from: string; to: string; category: string; result: string }
  | { kind: 'currency'; amount: number; from: string; to: string; result: string }
  | { kind: 'none' };

type UnitMeta = { id: string; category: string; defaultTo: string };

const UNIT_ALIASES: Record<string, UnitMeta> = {
  mm: { id: 'mm', category: 'length', defaultTo: 'in' },
  millimeter: { id: 'mm', category: 'length', defaultTo: 'in' },
  millimeters: { id: 'mm', category: 'length', defaultTo: 'in' },
  cm: { id: 'cm', category: 'length', defaultTo: 'in' },
  centimeter: { id: 'cm', category: 'length', defaultTo: 'in' },
  centimeters: { id: 'cm', category: 'length', defaultTo: 'in' },
  m: { id: 'm', category: 'length', defaultTo: 'ft' },
  meter: { id: 'm', category: 'length', defaultTo: 'ft' },
  meters: { id: 'm', category: 'length', defaultTo: 'ft' },
  metre: { id: 'm', category: 'length', defaultTo: 'ft' },
  metres: { id: 'm', category: 'length', defaultTo: 'ft' },
  km: { id: 'km', category: 'length', defaultTo: 'mi' },
  kilometer: { id: 'km', category: 'length', defaultTo: 'mi' },
  kilometers: { id: 'km', category: 'length', defaultTo: 'mi' },
  kilometre: { id: 'km', category: 'length', defaultTo: 'mi' },
  kilometres: { id: 'km', category: 'length', defaultTo: 'mi' },
  in: { id: 'in', category: 'length', defaultTo: 'cm' },
  inch: { id: 'in', category: 'length', defaultTo: 'cm' },
  inches: { id: 'in', category: 'length', defaultTo: 'cm' },
  ft: { id: 'ft', category: 'length', defaultTo: 'm' },
  foot: { id: 'ft', category: 'length', defaultTo: 'm' },
  feet: { id: 'ft', category: 'length', defaultTo: 'm' },
  yd: { id: 'yd', category: 'length', defaultTo: 'm' },
  yard: { id: 'yd', category: 'length', defaultTo: 'm' },
  yards: { id: 'yd', category: 'length', defaultTo: 'm' },
  mi: { id: 'mi', category: 'length', defaultTo: 'km' },
  mile: { id: 'mi', category: 'length', defaultTo: 'km' },
  miles: { id: 'mi', category: 'length', defaultTo: 'km' },

  mg: { id: 'mg', category: 'mass', defaultTo: 'g' },
  g: { id: 'g', category: 'mass', defaultTo: 'oz' },
  gram: { id: 'g', category: 'mass', defaultTo: 'oz' },
  grams: { id: 'g', category: 'mass', defaultTo: 'oz' },
  kg: { id: 'kg', category: 'mass', defaultTo: 'lb' },
  kilogram: { id: 'kg', category: 'mass', defaultTo: 'lb' },
  kilograms: { id: 'kg', category: 'mass', defaultTo: 'lb' },
  oz: { id: 'oz', category: 'mass', defaultTo: 'g' },
  ounce: { id: 'oz', category: 'mass', defaultTo: 'g' },
  ounces: { id: 'oz', category: 'mass', defaultTo: 'g' },
  lb: { id: 'lb', category: 'mass', defaultTo: 'kg' },
  lbs: { id: 'lb', category: 'mass', defaultTo: 'kg' },
  pound: { id: 'lb', category: 'mass', defaultTo: 'kg' },
  pounds: { id: 'lb', category: 'mass', defaultTo: 'kg' },

  '°c': { id: 'C', category: 'temperature', defaultTo: 'F' },
  c: { id: 'C', category: 'temperature', defaultTo: 'F' },
  celsius: { id: 'C', category: 'temperature', defaultTo: 'F' },
  '°f': { id: 'F', category: 'temperature', defaultTo: 'C' },
  f: { id: 'F', category: 'temperature', defaultTo: 'C' },
  fahrenheit: { id: 'F', category: 'temperature', defaultTo: 'C' },
  k: { id: 'K', category: 'temperature', defaultTo: 'C' },
  kelvin: { id: 'K', category: 'temperature', defaultTo: 'C' },

  'm/s': { id: 'ms', category: 'speed', defaultTo: 'kmh' },
  ms: { id: 'ms', category: 'speed', defaultTo: 'kmh' },
  'km/h': { id: 'kmh', category: 'speed', defaultTo: 'mph' },
  kmh: { id: 'kmh', category: 'speed', defaultTo: 'mph' },
  kph: { id: 'kmh', category: 'speed', defaultTo: 'mph' },
  mph: { id: 'mph', category: 'speed', defaultTo: 'kmh' },
  kn: { id: 'kn', category: 'speed', defaultTo: 'kmh' },
  knots: { id: 'kn', category: 'speed', defaultTo: 'kmh' },

  ml: { id: 'ml', category: 'volume', defaultTo: 'l' },
  l: { id: 'l', category: 'volume', defaultTo: 'gal' },
  liter: { id: 'l', category: 'volume', defaultTo: 'gal' },
  liters: { id: 'l', category: 'volume', defaultTo: 'gal' },
  litre: { id: 'l', category: 'volume', defaultTo: 'gal' },
  litres: { id: 'l', category: 'volume', defaultTo: 'gal' },
  gal: { id: 'gal', category: 'volume', defaultTo: 'l' },
  gallon: { id: 'gal', category: 'volume', defaultTo: 'l' },
  gallons: { id: 'gal', category: 'volume', defaultTo: 'l' },

  kb: { id: 'KB', category: 'data', defaultTo: 'MB' },
  mb: { id: 'MB', category: 'data', defaultTo: 'GB' },
  gb: { id: 'GB', category: 'data', defaultTo: 'MB' },
  tb: { id: 'TB', category: 'data', defaultTo: 'GB' },
  gib: { id: 'GiB', category: 'data', defaultTo: 'MB' },
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  '$': 'USD',
  '€': 'EUR',
  '£': 'GBP',
  '¥': 'JPY',
  '₹': 'INR',
  '₩': 'KRW',
};

function defaultCurrencyTarget(from: string, uiLang = 'en'): string {
  const base = uiLang.split('-')[0].toLowerCase();
  const preferred =
    base === 'ja' ? 'JPY' :
    base === 'ko' ? 'KRW' :
    base === 'pt' ? 'BRL' :
    base === 'es' || base === 'fr' || base === 'de' || base === 'nl' || base === 'it' ? 'EUR' :
    'EUR';
  if (from !== preferred) return preferred;
  return from === 'USD' ? 'EUR' : 'USD';
}

export function parseSelection(
  rawText: string,
  uiLang = 'en',
  ratesTable: Record<string, number> = BUILTIN_RATES
): ParsedSelection {
  const text = rawText.trim();
  if (!text || text.length > 200) return { kind: 'none' };

  // 1. Try Math expression
  const mathExpr = text.endsWith('=') ? text.slice(0, -1).trim() : text;
  if (mathExpr) {
    const mathVal = evaluate(mathExpr, 'DEG');
    if (Number.isFinite(mathVal)) {
      return {
        kind: 'math',
        expression: mathExpr,
        result: cleanResult(mathVal),
      };
    }
  }

  // 2. Try Unit conversion: "<num> <unit> (in|to) <unit>" or "<num> <unit>"
  const unitPairMatch = text.match(/^(-?\d+(?:[.,]\d+)?)\s*([a-zA-Z°/]+)\s+(?:in|to|as|->)\s+([a-zA-Z°/]+)$/i);
  if (unitPairMatch) {
    const val = Number(unitPairMatch[1].replace(',', '.'));
    const fromMeta = UNIT_ALIASES[unitPairMatch[2].toLowerCase()];
    const toMeta = UNIT_ALIASES[unitPairMatch[3].toLowerCase()];
    if (Number.isFinite(val) && fromMeta && toMeta && fromMeta.category === toMeta.category) {
      const converted = convert(val, fromMeta.id, toMeta.id, fromMeta.category);
      if (Number.isFinite(converted)) {
        return {
          kind: 'unit',
          value: val,
          from: fromMeta.id,
          to: toMeta.id,
          category: fromMeta.category,
          result: `${converted} ${toMeta.id}`,
        };
      }
    }
  }

  const loneUnitMatch = text.match(/^(-?\d+(?:[.,]\d+)?)\s*([a-zA-Z°/]+)$/);
  if (loneUnitMatch) {
    const val = Number(loneUnitMatch[1].replace(',', '.'));
    const fromMeta = UNIT_ALIASES[loneUnitMatch[2].toLowerCase()];
    if (Number.isFinite(val) && fromMeta) {
      const converted = convert(val, fromMeta.id, fromMeta.defaultTo, fromMeta.category);
      if (Number.isFinite(converted)) {
        return {
          kind: 'unit',
          value: val,
          from: fromMeta.id,
          to: fromMeta.defaultTo,
          category: fromMeta.category,
          result: `${converted} ${fromMeta.defaultTo}`,
        };
      }
    }
  }

  // 3. Try Currency: "$50", "50 USD", "€20 in GBP", "¥1000"
  const curPairMatch = text.match(/^([$€£¥₹₩])?\s*(\d+(?:[.,]\d+)?)\s*([a-zA-Z]{3})?\s+(?:in|to)\s+([a-zA-Z]{3})$/i);
  if (curPairMatch) {
    const sym = curPairMatch[1];
    const amt = Number(curPairMatch[2].replace(',', '.'));
    const fromCode = (sym ? CURRENCY_SYMBOLS[sym] : curPairMatch[3]?.toUpperCase()) || '';
    const toCode = curPairMatch[4].toUpperCase();
    if (Number.isFinite(amt) && ratesTable[fromCode] && ratesTable[toCode]) {
      const out = (amt / ratesTable[fromCode]) * ratesTable[toCode];
      return {
        kind: 'currency',
        amount: amt,
        from: fromCode,
        to: toCode,
        result: `${out.toFixed(2)} ${toCode}`,
      };
    }
  }

  const loneCurMatch =
    text.match(/^([$€£¥₹₩])\s*(\d+(?:[.,]\d+)?)$/) ||
    text.match(/^(\d+(?:[.,]\d+)?)\s*([A-Z]{3})$/);
  if (loneCurMatch) {
    const isSymbolFirst = Boolean(CURRENCY_SYMBOLS[loneCurMatch[1]]);
    const fromCode = isSymbolFirst ? CURRENCY_SYMBOLS[loneCurMatch[1]] : loneCurMatch[2].toUpperCase();
    const amt = Number((isSymbolFirst ? loneCurMatch[2] : loneCurMatch[1]).replace(',', '.'));
    const toCode = defaultCurrencyTarget(fromCode, uiLang);
    if (Number.isFinite(amt) && ratesTable[fromCode] && ratesTable[toCode]) {
      const out = (amt / ratesTable[fromCode]) * ratesTable[toCode];
      return {
        kind: 'currency',
        amount: amt,
        from: fromCode,
        to: toCode,
        result: `${out.toFixed(2)} ${toCode}`,
      };
    }
  }

  // 4. Try Matrix-like text (rows separated by ; or newline)
  if (text.includes(';') || text.includes('\n')) {
    const rows = text
      .split(/[;\n]+/)
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => r.split(/[\s,]+/).filter(Boolean));
    if (
      rows.length >= 2 &&
      rows.length <= 5 &&
      rows[0].length >= 2 &&
      rows[0].length <= 5 &&
      rows.every((r) => r.length === rows[0].length && r.every((c) => /^-?\d+(?:[.,]\d+)?$/.test(c)))
    ) {
      return { kind: 'matrix', data: text };
    }
  }

  // 5. Try Calculus or Graphing expressions (with x or calculus keywords)
  const hasCalcWord = /\b(derive|derivative|differentiate|integral|integrate)\b|d\/dx/i.test(text);
  if (hasCalcWord) {
    const cleaned = text
      .replace(/^\s*(?:d\/dx|derive|derivative\s+of|differentiate|integral\s+of|integrate)\s*/i, '')
      .trim();
    if (cleaned && /^[a-zA-Z0-9+\-*/^()., ]+$/.test(cleaned)) {
      return { kind: 'calculus', expression: cleaned };
    }
  }

  const graphPrefixMatch = text.match(/^\s*(?:y|f\s*\(\s*x\s*\)|g\s*\(\s*x\s*\))\s*=\s*(.+)$/i);
  if (graphPrefixMatch) {
    const rhs = graphPrefixMatch[1].trim();
    if (rhs && /^[a-zA-Z0-9+\-*/^()., ]+$/.test(rhs)) {
      return { kind: 'graphing', expression: rhs };
    }
  }

  if (
    /^[a-zA-Z0-9+\-*/^()., ]+$/.test(text) &&
    /(?:^|[^a-zA-Z])x(?:[^a-zA-Z]|$)|\d+x/i.test(text)
  ) {
    return { kind: 'calculus', expression: text };
  }

  return { kind: 'none' };
}

const SUPPORTED_SITE_LANGS = new Set(['es', 'fr', 'de', 'ja', 'nl', 'pt', 'ko', 'it']);

export function suggestedPage(result: ParsedSelection, uiLang?: string): string {
  const rawLang =
    uiLang ??
    (typeof chrome !== 'undefined' && chrome.i18n?.getUILanguage
      ? chrome.i18n.getUILanguage()
      : 'en');
  const baseLang = (rawLang || 'en').split('-')[0].toLowerCase();
  const origin = SUPPORTED_SITE_LANGS.has(baseLang)
    ? `https://scicalcx.com/${baseLang}`
    : 'https://scicalcx.com';

  if (!result || result.kind === 'none') {
    return `${origin}/`;
  }

  if (result.kind === 'calculus') {
    if (!result.expression || result.expression.length > 200) return `${origin}/`;
    return `${origin}/calculus/?d=${encodeURIComponent(result.expression)}`;
  }

  if (result.kind === 'graphing') {
    if (!result.expression || result.expression.length > 200) return `${origin}/`;
    return `${origin}/graphing/?d=${encodeURIComponent(result.expression)}`;
  }

  if (result.kind === 'math') {
    if (!result.expression || result.expression.length > 200) return `${origin}/`;
    return `${origin}/?d=${encodeURIComponent(result.expression)}`;
  }

  if (result.kind === 'unit') {
    return `${origin}/converter/?cat=${encodeURIComponent(result.category)}&from=${encodeURIComponent(result.from)}&to=${encodeURIComponent(result.to)}&v=${encodeURIComponent(String(result.value))}`;
  }

  if (result.kind === 'currency') {
    return `${origin}/converter/?cat=currency&from=${encodeURIComponent(result.from)}&to=${encodeURIComponent(result.to)}&v=${encodeURIComponent(String(result.amount))}`;
  }

  if (result.kind === 'matrix') {
    if (!result.data || result.data.length > 200) return `${origin}/`;
    return `${origin}/matrix/?data=${encodeURIComponent(result.data)}`;
  }

  return `${origin}/`;
}
