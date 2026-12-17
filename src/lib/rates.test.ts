import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { FIAT, currencyDigits } from './currencies.ts';
import { RATES_CACHE_KEY, convertCurrency, getRates, type RateTable } from './rates.ts';

function makeFakeStorage(initial?: Record<string, string>) {
  const store = new Map<string, string>(Object.entries(initial ?? {}));
  return {
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, val: string) {
      store.set(key, val);
    },
    _store: store,
  };
}

function make110Rates(): Record<string, number> {
  const rates: Record<string, number> = { USD: 1 };
  let i = 1;
  for (const code of FIAT) {
    if (code === 'USD') continue;
    rates[code] = 1 + i * 0.1;
    i++;
    if (Object.keys(rates).length >= 110) break;
  }
  return rates;
}

describe('rates', () => {
  it('returns fresh cache under 6 hours without calling fetch, and fetches when force: true', async () => {
    const freshTable: RateTable = {
      base: 'USD',
      rates: make110Rates(),
      updatedAt: Date.now() - 60 * 60 * 1000,
      source: 'er-api',
    };
    const storage = makeFakeStorage({
      [RATES_CACHE_KEY]: JSON.stringify({ table: freshTable }),
    });

    let fetchCount = 0;
    const fakeFetch = (async () => {
      fetchCount++;
      return new Response(
        JSON.stringify({
          result: 'success',
          time_last_update_unix: Math.floor(Date.now() / 1000),
          rates: make110Rates(),
        }),
        { status: 200 }
      );
    }) as unknown as typeof fetch;

    const cached = await getRates({ fetchFn: fakeFetch, storage });
    assert.equal(cached.source, 'cache');
    assert.equal(fetchCount, 0);

    const forced = await getRates({ force: true, fetchFn: fakeFetch, storage });
    assert.equal(forced.source, 'er-api');
    assert.equal(fetchCount, 1);
  });

  it('validates primary response, drops bad entries, and fails if fewer than 100 valid entries remain', async () => {
    const ratesWithBad: Record<string, unknown> = {
      ...make110Rates(),
      BAD1: 0,
      BAD2: -5,
      BAD3: 'abc',
    };
    const storage = makeFakeStorage();
    const okFetch = (async () =>
      new Response(
        JSON.stringify({
          result: 'success',
          time_last_update_unix: 1700000000,
          rates: ratesWithBad,
        }),
        { status: 200 }
      )) as unknown as typeof fetch;

    const res = await getRates({ fetchFn: okFetch, storage });
    assert.equal(res.source, 'er-api');
    assert.equal(res.rates.BAD1, undefined);
    assert.equal(res.rates.BAD2, undefined);
    assert.equal(res.rates.BAD3, undefined);
    assert.ok(storage.getItem(RATES_CACHE_KEY));

    // Too few valid entries (< 100) must fall through to fallback/builtin
    const tooFewFetch = (async () =>
      new Response(
        JSON.stringify({
          result: 'success',
          rates: { USD: 1, EUR: 0.9 },
        }),
        { status: 200 }
      )) as unknown as typeof fetch;
    const storage2 = makeFakeStorage();
    const fallbackRes = await getRates({ fetchFn: tooFewFetch, storage: storage2 });
    assert.equal(fallbackRes.source, 'builtin');
  });

  it('falls back to currency-api when primary fails, uppercasing and filtering non-fiat keys', async () => {
    const storage = makeFakeStorage();
    const lowerRates: Record<string, number> = { usd: 1, btc: 0.00001, eth: 0.0003, xau: 0.0004 };
    for (const [k, v] of Object.entries(make110Rates())) {
      lowerRates[k.toLowerCase()] = v;
    }

    const fakeFetch = (async (url: string | URL | Request) => {
      const u = String(url);
      if (u.includes('open.er-api.com')) {
        return new Response('err', { status: 500 });
      }
      return new Response(
        JSON.stringify({
          date: '2026-12-15',
          usd: lowerRates,
        }),
        { status: 200 }
      );
    }) as unknown as typeof fetch;

    const res = await getRates({ fetchFn: fakeFetch, storage });
    assert.equal(res.source, 'currency-api');
    assert.equal(res.updatedAt, Date.UTC(2026, 11, 15, 0, 0, 0));
    assert.equal(res.rates.BTC, undefined);
    assert.equal(res.rates.ETH, undefined);
    assert.equal(res.rates.XAU, undefined);
    assert.equal(res.rates.USD, 1);
    assert.ok(res.rates.EUR > 0);
  });

  it('returns stale cache when both sources fail, or builtin snapshot if no cache exists', async () => {
    const failingFetch = (async () => {
      throw new Error('network down');
    }) as unknown as typeof fetch;

    const staleTable: RateTable = {
      base: 'USD',
      rates: make110Rates(),
      updatedAt: Date.now() - 48 * 60 * 60 * 1000,
      source: 'er-api',
    };
    const staleStorage = makeFakeStorage({
      [RATES_CACHE_KEY]: JSON.stringify({ table: staleTable }),
    });
    const staleRes = await getRates({ fetchFn: failingFetch, storage: staleStorage });
    assert.equal(staleRes.source, 'cache');

    const emptyStorage = makeFakeStorage();
    const builtinRes = await getRates({ fetchFn: failingFetch, storage: emptyStorage });
    assert.equal(builtinRes.source, 'builtin');
    assert.equal(builtinRes.rates.USD, 1);
  });

  it('shares a single in-flight fetch across concurrent getRates() calls', async () => {
    const storage = makeFakeStorage();
    let fetchCount = 0;
    const slowFetch = (async () => {
      fetchCount++;
      await new Promise((r) => setTimeout(r, 20));
      return new Response(
        JSON.stringify({
          result: 'success',
          time_last_update_unix: Math.floor(Date.now() / 1000),
          rates: make110Rates(),
        }),
        { status: 200 }
      );
    }) as unknown as typeof fetch;

    const [a, b] = await Promise.all([
      getRates({ fetchFn: slowFetch, storage }),
      getRates({ fetchFn: slowFetch, storage }),
    ]);
    assert.equal(fetchCount, 1);
    assert.equal(a.source, 'er-api');
    assert.equal(b.source, 'er-api');
  });

  it('converts currencies accurately and handles missing/zero cases', () => {
    const table: RateTable = {
      base: 'USD',
      rates: { USD: 1, EUR: 0.5, JPY: 150 },
      updatedAt: Date.now(),
      source: 'builtin',
    };
    assert.equal(convertCurrency(42, 'USD', 'USD', table), 42);
    assert.equal(convertCurrency(10, 'EUR', 'JPY', table), 3000);
    assert.equal(convertCurrency(0, 'EUR', 'JPY', table), 0);
    assert.ok(Number.isNaN(convertCurrency(10, 'XYZ', 'USD', table)));
    const roundTrip = convertCurrency(convertCurrency(123.45, 'EUR', 'JPY', table), 'JPY', 'EUR', table);
    assert.ok(Math.abs(roundTrip - 123.45) < 1e-9);
  });

  it('returns currencyDigits and formats USD in de-DE', () => {
    assert.equal(currencyDigits('JPY'), 0);
    assert.equal(currencyDigits('USD'), 2);
    assert.equal(currencyDigits('KWD'), 3);

    const formatted = new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: currencyDigits('USD'),
    }).format(1234.5);
    assert.ok(formatted.includes('1.234,50'), `Expected 1.234,50 in "${formatted}"`);
    assert.ok(formatted.includes('$'), `Expected $ in "${formatted}"`);
  });
});
