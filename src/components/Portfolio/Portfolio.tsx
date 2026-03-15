import { observer } from 'mobx-react-lite';
import type { PortfolioData, TokenBalanceModel } from '@/types';
import { formatTokenBalance, formatUsd } from '@/utils/format';

interface PortfolioProps {
  data: PortfolioData | null;
  state: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
}

function BalanceRow({ item }: { item: TokenBalanceModel }) {
  const displayBalance = formatTokenBalance(item.rawBalance, item.decimals);
  return (
    <tr className="border-b border-slate-200 last:border-0 dark:border-slate-700">
      <td className="py-2 pr-4 font-medium text-slate-800 dark:text-slate-200">
        {item.symbol}
      </td>
      <td className="py-2 pr-4 font-mono text-sm tabular-nums text-slate-700 dark:text-slate-300">
        {displayBalance}
      </td>
      <td className="py-2 text-right tabular-nums text-slate-700 dark:text-slate-300">
        {formatUsd(item.usdValue)}
      </td>
    </tr>
  );
}

export const Portfolio = observer(function Portfolio({
  data,
  state,
  error,
}: PortfolioProps) {
  if (state === 'idle') {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
        <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-200">
          Портфель
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Введите адрес и нажмите «Показать баланс».
        </p>
      </section>
    );
  }

  if (state === 'loading') {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
        <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-200">
          Портфель
        </h2>
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
          <span>Загрузка…</span>
        </div>
      </section>
    );
  }

  if (state === 'error' && error) {
    return (
      <section className="rounded-xl border border-red-200 bg-white p-5 shadow-sm dark:border-red-900/30 dark:bg-slate-800/50">
        <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-200">
          Портфель
        </h2>
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      </section>
    );
  }

  if (!data) return null;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
      <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-200">
        Портфель
      </h2>
      <div className="mb-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/80">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Общая стоимость
        </p>
        <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
          {formatUsd(data.totalUsdValue)}
        </p>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:text-slate-400">
            <th className="pb-2 pr-4 font-medium">Токен</th>
            <th className="pb-2 pr-4 font-medium">Баланс</th>
            <th className="pb-2 text-right font-medium">USD</th>
          </tr>
        </thead>
        <tbody>
          <BalanceRow item={data.nativeBalance} />
          {data.tokens.map((t) => (
            <BalanceRow key={t.symbol + (t.address ?? '')} item={t} />
          ))}
        </tbody>
      </table>
    </section>
  );
});
