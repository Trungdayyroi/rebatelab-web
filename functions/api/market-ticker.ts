/**
 * Cloudflare Pages Function — GET /api/market-ticker
 * --------------------------------------------------
 * Aggregates live prices and REAL session/24h % changes for 9 core instruments:
 * XAU/USD, XAG/USD, BTC/USD, EUR/USD, GBP/USD, USD/JPY, AUD/USD, USD/CAD, USD/VND.
 *
 * Source priority (zero API keys required, multi-source fallback):
 * 1. Yahoo Finance v8 chart API (real price + previousClose -> real % change)
 * 2. Fallback per group if any symbol fails:
 *    - Binance public 24hr ticker (BTCUSDT, PAXGUSDT -> real 24h % change)
 *    - Frankfurter 10-day range (EUR, GBP, JPY, AUD, CAD -> real trading-day % change)
 *    - open.er-api.com (FX / USD-VND price fallback) & api.gold-api.com (XAU/XAG fallback)
 *
 * Edge-cached for 60s (`s-maxage=60, stale-while-revalidate=300`) so clients make 1 request.
 */

interface TickerQuote {
  id: string;
  symbol: string;
  price: number;
  formatted: string;
  changePct: number | null;
  updatedAt: string;
}

interface SymbolSpec {
  id: string;
  symbol: string;
  yahoo: string;
  decimals: number;
  comma: boolean;
}

const SPECS: SymbolSpec[] = [
  { id: 'xauusd', symbol: 'XAU/USD', yahoo: 'GC=F', decimals: 2, comma: true },
  { id: 'xagusd', symbol: 'XAG/USD', yahoo: 'SI=F', decimals: 2, comma: false },
  { id: 'btcusd', symbol: 'BTC/USD', yahoo: 'BTC-USD', decimals: 0, comma: true },
  { id: 'eurusd', symbol: 'EUR/USD', yahoo: 'EURUSD=X', decimals: 4, comma: false },
  { id: 'gbpusd', symbol: 'GBP/USD', yahoo: 'GBPUSD=X', decimals: 4, comma: false },
  { id: 'usdjpy', symbol: 'USD/JPY', yahoo: 'USDJPY=X', decimals: 2, comma: false },
  { id: 'audusd', symbol: 'AUD/USD', yahoo: 'AUDUSD=X', decimals: 4, comma: false },
  { id: 'usdcad', symbol: 'USD/CAD', yahoo: 'USDCAD=X', decimals: 4, comma: false },
  { id: 'usdvnd', symbol: 'USD/VND', yahoo: 'VND=X', decimals: 0, comma: true },
];

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function formatPrice(spec: SymbolSpec, price: number): string {
  if (spec.comma) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: spec.decimals,
      maximumFractionDigits: spec.decimals,
    });
  }
  return price.toFixed(spec.decimals);
}

function roundPct(pct: number): number | null {
  if (!Number.isFinite(pct) || Math.abs(pct) > 50) return null;
  return Math.round(pct * 100) / 100;
}

async function fetchJson(url: string, timeoutMs = 2600): Promise<any | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': UA, Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchYahooQuote(spec: SymbolSpec, nowIso: string): Promise<TickerQuote | null> {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(spec.yahoo)}?range=2d&interval=1d`;
  const data = await fetchJson(url, 2500);
  const meta = data?.chart?.result?.[0]?.meta;
  const price = typeof meta?.regularMarketPrice === 'number' ? meta.regularMarketPrice : null;
  if (!price || price <= 0) return null;
  const prev =
    typeof meta?.chartPreviousClose === 'number' && meta.chartPreviousClose > 0
      ? meta.chartPreviousClose
      : typeof meta?.previousClose === 'number' && meta.previousClose > 0
        ? meta.previousClose
        : null;
  const changePct = prev ? roundPct(((price - prev) / prev) * 100) : null;
  return {
    id: spec.id,
    symbol: spec.symbol,
    price,
    formatted: formatPrice(spec, price),
    changePct,
    updatedAt: nowIso,
  };
}

export const onRequestGet = async (): Promise<Response> => {
  const nowIso = new Date().toISOString();
  const map = new Map<string, TickerQuote>();

  // Tier 1: Yahoo Finance v8 chart in parallel for all 9 symbols
  const yahooResults = await Promise.all(SPECS.map((s) => fetchYahooQuote(s, nowIso)));
  for (const q of yahooResults) {
    if (q) map.set(q.id, q);
  }

  // Tier 2: Targeted fallbacks ONLY for any missing symbols
  const missingIds = SPECS.map((s) => s.id).filter((id) => !map.has(id));
  const fallbackTasks: Promise<void>[] = [];

  if (missingIds.includes('btcusd') || missingIds.includes('xauusd')) {
    fallbackTasks.push(
      (async () => {
        const d = await fetchJson(
          'https://api.binance.com/api/v3/ticker/24hr?symbols=%5B%22BTCUSDT%22,%22PAXGUSDT%22%5D',
          2200
        );
        if (!Array.isArray(d)) return;
        for (const row of d) {
          const price = parseFloat(row?.lastPrice);
          const pct = parseFloat(row?.priceChangePercent);
          if (!Number.isFinite(price) || price <= 0) continue;
          if (row.symbol === 'BTCUSDT' && !map.has('btcusd')) {
            const spec = SPECS.find((s) => s.id === 'btcusd')!;
            map.set('btcusd', {
              id: spec.id,
              symbol: spec.symbol,
              price,
              formatted: formatPrice(spec, price),
              changePct: roundPct(pct),
              updatedAt: nowIso,
            });
          }
          if (row.symbol === 'PAXGUSDT' && !map.has('xauusd')) {
            const spec = SPECS.find((s) => s.id === 'xauusd')!;
            map.set('xauusd', {
              id: spec.id,
              symbol: spec.symbol,
              price,
              formatted: formatPrice(spec, price),
              changePct: roundPct(pct),
              updatedAt: nowIso,
            });
          }
        }
      })()
    );
  }

  const fxNeedFrankfurter = ['eurusd', 'gbpusd', 'usdjpy', 'audusd', 'usdcad'].some((id) =>
    missingIds.includes(id)
  );
  if (fxNeedFrankfurter) {
    fallbackTasks.push(
      (async () => {
        const d10 = new Date(Date.now() - 10 * 86400 * 1000).toISOString().slice(0, 10);
        const d = await fetchJson(
          `https://api.frankfurter.dev/v1/${d10}..?base=USD&symbols=EUR,GBP,JPY,AUD,CAD`,
          2200
        );
        const dates = d?.rates ? Object.keys(d.rates).sort() : [];
        if (dates.length < 2) return;
        const prev = d.rates[dates[dates.length - 2]];
        const last = d.rates[dates[dates.length - 1]];
        const pairs: [string, string, boolean][] = [
          ['eurusd', 'EUR', true],
          ['gbpusd', 'GBP', true],
          ['usdjpy', 'JPY', false],
          ['audusd', 'AUD', true],
          ['usdcad', 'CAD', false],
        ];
        for (const [id, code, invert] of pairs) {
          if (map.has(id)) continue;
          const r0 = prev?.[code];
          const r1 = last?.[code];
          if (typeof r0 === 'number' && r0 > 0 && typeof r1 === 'number' && r1 > 0) {
            const p0 = invert ? 1 / r0 : r0;
            const p1 = invert ? 1 / r1 : r1;
            const spec = SPECS.find((s) => s.id === id)!;
            map.set(id, {
              id,
              symbol: spec.symbol,
              price: p1,
              formatted: formatPrice(spec, p1),
              changePct: roundPct(((p1 - p0) / p0) * 100),
              updatedAt: nowIso,
            });
          }
        }
      })()
    );
  }

  if (missingIds.includes('usdvnd') || fxNeedFrankfurter) {
    fallbackTasks.push(
      (async () => {
        const d = await fetchJson('https://open.er-api.com/v6/latest/USD', 2200);
        const rt = d?.rates;
        if (!rt) return;
        const entries: [string, number | null][] = [
          ['eurusd', rt.EUR > 0 ? 1 / rt.EUR : null],
          ['gbpusd', rt.GBP > 0 ? 1 / rt.GBP : null],
          ['usdjpy', rt.JPY > 0 ? rt.JPY : null],
          ['audusd', rt.AUD > 0 ? 1 / rt.AUD : null],
          ['usdcad', rt.CAD > 0 ? rt.CAD : null],
          ['usdvnd', rt.VND > 10000 ? rt.VND : null],
        ];
        for (const [id, val] of entries) {
          if (map.has(id) || !val) continue;
          const spec = SPECS.find((s) => s.id === id)!;
          map.set(id, {
            id,
            symbol: spec.symbol,
            price: val,
            formatted: formatPrice(spec, val),
            changePct: null,
            updatedAt: nowIso,
          });
        }
      })()
    );
  }

  for (const [id, sym] of [
    ['xauusd', 'XAU'],
    ['xagusd', 'XAG'],
  ] as const) {
    if (missingIds.includes(id)) {
      fallbackTasks.push(
        (async () => {
          const d = await fetchJson(`https://api.gold-api.com/price/${sym}`, 2200);
          if (typeof d?.price === 'number' && d.price > 0 && !map.has(id)) {
            const spec = SPECS.find((s) => s.id === id)!;
            map.set(id, {
              id,
              symbol: spec.symbol,
              price: d.price,
              formatted: formatPrice(spec, d.price),
              changePct: null,
              updatedAt: nowIso,
            });
          }
        })()
      );
    }
  }

  if (fallbackTasks.length > 0) {
    await Promise.allSettled(fallbackTasks);
  }

  const items: TickerQuote[] = [];
  for (const spec of SPECS) {
    const q = map.get(spec.id);
    if (q) items.push(q);
  }

  return new Response(JSON.stringify({ updatedAt: nowIso, items }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
