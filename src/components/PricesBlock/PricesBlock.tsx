import { useEffect, useState, useCallback } from 'react';
import { fetchPrices } from '@/api/rest';
import type { PricesMap } from '@/types';
import { formatUsd } from '@/utils/format';

const PRICE_SYMBOLS = ['ETH', 'SOL', 'BNB', 'MATIC', 'USDT', 'USDC', 'DAI'];
const POLL_INTERVAL_MS = 30_000;

export function PricesBlock() {
  const [prices, setPrices] = useState<PricesMap>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchPrices(PRICE_SYMBOLS);
      setPrices(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка загрузки цен');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [load]);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
      <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-200">
        Цены токенов
      </h2>
      <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
        Обновление каждые 30 сек
      </p>
      {loading && (
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
          <span className="text-sm">Загрузка…</span>
        </div>
      )}
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && (
        <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {PRICE_SYMBOLS.map((symbol) => (
            <li
              key={symbol}
              className="flex min-w-0 items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/80"
            >
              <span className="shrink-0 font-medium text-slate-700 dark:text-slate-300">
                {symbol}
              </span>
              <span className="min-w-0 truncate text-right tabular-nums text-slate-600 dark:text-slate-400">
                {prices[symbol] != null ? formatUsd(prices[symbol]!) : '—'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
