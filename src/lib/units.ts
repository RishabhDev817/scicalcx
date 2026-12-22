export type UnitCategory =
  | 'length'
  | 'mass'
  | 'temperature'
  | 'speed'
  | 'area'
  | 'volume'
  | 'time'
  | 'data';

export const CATEGORIES: Record<UnitCategory, readonly string[]> = {
  length: ['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi'],
  mass: ['mg', 'g', 'kg', 't', 'oz', 'lb'],
  temperature: ['C', 'F', 'K'],
  speed: ['ms', 'kmh', 'mph', 'kn'],
  area: ['mm2', 'cm2', 'm2', 'ha', 'km2', 'in2', 'ft2', 'ac'],
  volume: ['ml', 'l', 'm3', 'tsp', 'tbsp', 'cup', 'gal'],
  time: ['ms', 's', 'min', 'h', 'day', 'week'],
  data: ['B', 'KB', 'MB', 'GB', 'TB', 'KiB', 'MiB', 'GiB'],
};

const UNIT_FACTORS: Record<Exclude<UnitCategory, 'temperature'>, Record<string, number>> = {
  length: {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.344,
  },
  mass: {
    mg: 1e-6,
    g: 0.001,
    kg: 1,
    t: 1000,
    oz: 0.028349523125,
    lb: 0.45359237,
  },
  speed: {
    ms: 1,
    kmh: 1 / 3.6,
    mph: 0.44704,
    kn: 0.514444,
  },
  area: {
    mm2: 1e-6,
    cm2: 1e-4,
    m2: 1,
    ha: 10000,
    km2: 1e6,
    in2: 0.00064516,
    ft2: 0.09290304,
    ac: 4046.8564224,
  },
  volume: {
    ml: 0.001,
    l: 1,
    m3: 1000,
    tsp: 0.00492892159375,
    tbsp: 0.01478676478125,
    cup: 0.2365882365,
    gal: 3.785411784,
  },
  time: {
    ms: 0.001,
    s: 1,
    min: 60,
    h: 3600,
    day: 86400,
    week: 604800,
  },
  data: {
    B: 1,
    KB: 1000,
    MB: 1e6,
    GB: 1e9,
    TB: 1e12,
    KiB: 1024,
    MiB: 1048576,
    GiB: 1073741824,
  },
};

const TEMP_UNITS = new Set(['C', 'F', 'K']);

function roundResult(x: number): number {
  if (!Number.isFinite(x)) return NaN;
  if (x === 0) return 0;
  const rounded = Number(x.toPrecision(10));
  return Object.is(rounded, -0) ? 0 : rounded;
}

function toKelvin(value: number, unit: string): number {
  switch (unit) {
    case 'C':
      return value + 273.15;
    case 'F':
      return ((value - 32) * 5) / 9 + 273.15;
    case 'K':
      return value;
    default:
      throw new Error(`Unsupported temperature unit: ${unit}`);
  }
}

function fromKelvin(kelvin: number, unit: string): number {
  switch (unit) {
    case 'C':
      return kelvin - 273.15;
    case 'F':
      return ((kelvin - 273.15) * 9) / 5 + 32;
    case 'K':
      return kelvin;
    default:
      throw new Error(`Unsupported temperature unit: ${unit}`);
  }
}

/**
 * Convert a numeric value between two units within a supported category.
 */
export function convert(value: number, from: string, to: string, category: string): number {
  if (!Number.isFinite(value)) return NaN;

  if (category === 'temperature') {
    if (!TEMP_UNITS.has(from) || !TEMP_UNITS.has(to)) {
      throw new Error(`Unsupported temperature unit: ${from} -> ${to}`);
    }
    if (from === to) return value;
    return roundResult(fromKelvin(toKelvin(value, from), to));
  }

  const table = UNIT_FACTORS[category as Exclude<UnitCategory, 'temperature'>];
  if (!table) {
    throw new Error(`Unsupported unit category: ${category}`);
  }

  const fromFactor = table[from];
  const toFactor = table[to];
  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error(`Unsupported unit in ${category}: ${from} -> ${to}`);
  }

  if (from === to) return value;

  return roundResult((value * fromFactor) / toFactor);
}
