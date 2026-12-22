import { FIAT_SET } from './currencies.ts';
import { BUILTIN_RATES, SNAPSHOT_UPDATED_AT } from './rates-snapshot.ts';

export type RateTable = {
  base: 'USD';
  rates: Record<string, number>;
  updatedAt: number;
  source: 'er-api' | 'currency-api' | 'cache' | 'builtin';
};

export const RATES_CACHE_KEY = 'scicalcx_rates_v1';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;
const MIN_VALID_RATES = 100;

const PRIMARY_URL = 'https://open.er-api.com/v6/latest/USD';
const FALLBACK_URL = 'https://latest.currency-api.pages.dev/v1/currencies/usd.json';

let inflightPromise: Promise<RateTable> | null = null;

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // Storage blocked
  }
  return null;
}

function readCachedTable(storage: StorageLike | null): RateTable | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(RATES_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { table?: RateTable };
    const t = parsed?.table;
    if (
      !t ||
      t.base !== 'USD' ||
      typeof t.updatedAt !== 'number' ||
      !Number.isFinite(t.updatedAt) ||
      !t.rates ||
      typeof t.rates !== 'object' ||
      t.rates.USD !== 1
    ) {
      return null;
    }
    return { ...t, source: 'cache' };
  } catch {
    return null;
  }
}

function writeCachedTable(storage: StorageLike | null, table: RateTable): void {
  if (!storage) return;
  try {
    storage.setItem(RATES_CACHE_KEY, JSON.stringify({ table }));
  } catch {
    // Storage blocked or quota exceeded
  }
}

function sanitizeRates(rawRates: Record<string, unknown>, uppercaseAndWhitelist: boolean): Record<string, number> | null {
  const clean: Record<string, number> = {};
  for (const [rawCode, val] of Object.entries(rawRates)) {
    const code = uppercaseAndWhitelist ? rawCode.toUpperCase() : rawCode;
    if (uppercaseAndWhitelist && !FIAT_SET.has(code)) continue;
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
      clean[code] = val;
    }
  }
  if (clean.USD !== 1) return null;
  if (Object.keys(clean).length < MIN_VALID_RATES) return null;
  return clean;
}

async function fetchPrimary(fetchFn: typeof fetch): Promise<RateTable> {
  const res = await fetchFn(PRIMARY_URL, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`Primary HTTP ${res.status}`);
  const data = (await res.json()) as {
    result?: string;
    time_last_update_unix?: number;
    rates?: Record<string, unknown>;
  };
  if (data?.result !== 'success' || !data.rates || typeof data.rates !== 'object') {
    throw new Error('Invalid primary payload');
  }
  const rates = sanitizeRates(data.rates, false);
  if (!rates) throw new Error('Primary failed rate validation');
  const updatedAt =
    typeof data.time_last_update_unix === 'number' && Number.isFinite(data.time_last_update_unix)
      ? data.time_last_update_unix * 1000
      : Date.now();
  return { base: 'USD', rates, updatedAt, source: 'er-api' };
}

async function fetchFallback(fetchFn: typeof fetch): Promise<RateTable> {
  const res = await fetchFn(FALLBACK_URL, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`Fallback HTTP ${res.status}`);
  const data = (await res.json()) as {
    date?: string;
    usd?: Record<string, unknown>;
  };
  if (!data?.usd || typeof data.usd !== 'object') {
    throw new Error('Invalid fallback payload');
  }
  const rates = sanitizeRates(data.usd, true);
  if (!rates) throw new Error('Fallback failed rate validation');
  let updatedAt = Date.now();
  if (typeof data.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    const parsed = Date.parse(`${data.date}T00:00:00Z`);
    if (Number.isFinite(parsed)) updatedAt = parsed;
  }
  return { base: 'USD', rates, updatedAt, source: 'currency-api' };
}

function builtinTable(): RateTable {
  return {
    base: 'USD',
    rates: { ...BUILTIN_RATES },
    updatedAt: SNAPSHOT_UPDATED_AT,
    source: 'builtin',
  };
}

export function convertCurrency(amount: number, from: string, to: string, t: RateTable): number {
  if (!Number.isFinite(amount) || !t?.rates) return NaN;
  const fromRate = t.rates[from];
  const toRate = t.rates[to];
  if (
    typeof fromRate !== 'number' ||
    typeof toRate !== 'number' ||
    !Number.isFinite(fromRate) ||
    !Number.isFinite(toRate) ||
    fromRate <= 0 ||
    toRate <= 0
  ) {
    return NaN;
  }
  if (from === to) return amount;
  return (amount / fromRate) * toRate;
}

export async function getRates(opts?: {
  force?: boolean;
  fetchFn?: typeof fetch;
  storage?: StorageLike | null;
}): Promise<RateTable> {
  const force = Boolean(opts?.force);
  const fetchFn = opts?.fetchFn ?? globalThis.fetch;
  const storage = opts && 'storage' in opts ? (opts.storage ?? null) : getDefaultStorage();
  const isDefaultCall = !opts?.fetchFn && !(opts && 'storage' in opts);

  const cached = readCachedTable(storage);
  if (!force && cached && Date.now() - cached.updatedAt < CACHE_TTL_MS) {
    return cached;
  }

  const runFetch = async (): Promise<RateTable> => {
    try {
      const primary = await fetchPrimary(fetchFn);
      writeCachedTable(storage, primary);
      return primary;
    } catch {
      try {
        const fallback = await fetchFallback(fetchFn);
        writeCachedTable(storage, fallback);
        return fallback;
      } catch {
        if (cached) return cached;
        return builtinTable();
      }
    }
  };

  if (isDefaultCall) {
    if (!inflightPromise) {
      inflightPromise = runFetch().finally(() => {
        inflightPromise = null;
      });
    }
    return inflightPromise;
  }

  // Also share concurrent calls for test/injected callers if force is false and same path
  if (!inflightPromise) {
    inflightPromise = runFetch().finally(() => {
      inflightPromise = null;
    });
  }
  return inflightPromise;
}
