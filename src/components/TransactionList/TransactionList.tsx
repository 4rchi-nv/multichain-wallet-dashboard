import { observer } from 'mobx-react-lite';
import type { TransactionData } from '@/types';
import { shortHash, shortAddress, formatTimestamp } from '@/utils/format';

interface TransactionListProps {
  transactions: TransactionData[];
  loading: boolean;
  error: string | null;
  emptyMessage?: string;
}

function TxRow({ tx }: { tx: TransactionData }) {
  return (
    <tr className="border-b border-slate-200 last:border-0 dark:border-slate-700">
      <td className="py-2 pr-2 font-mono text-xs text-slate-600 dark:text-slate-400" title={tx.hash}>
        {shortHash(tx.hash)}
      </td>
      <td className="py-2 pr-2 font-mono text-xs text-slate-700 dark:text-slate-300" title={tx.from}>
        {shortAddress(tx.from)}
      </td>
      <td className="py-2 pr-2 font-mono text-xs text-slate-700 dark:text-slate-300" title={tx.to}>
        {shortAddress(tx.to)}
      </td>
      <td className="py-2 pr-2 text-right font-mono text-sm tabular-nums text-slate-800 dark:text-slate-200">
        {tx.value} {tx.symbol}
      </td>
      <td className="py-2 text-right text-xs text-slate-500 dark:text-slate-400">
        {formatTimestamp(tx.timestamp)}
      </td>
    </tr>
  );
}

export const TransactionList = observer(function TransactionList({
  transactions,
  loading,
  error,
  emptyMessage = 'Нет транзакций',
}: TransactionListProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
      <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-200">
        История транзакций
      </h2>
      {loading && (
        <div className="flex items-center gap-2 py-4 text-slate-500 dark:text-slate-400">
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
          <span className="text-sm">Загрузка…</span>
        </div>
      )}
      {error && (
        <p className="py-2 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && transactions.length === 0 && (
        <p className="py-4 text-sm text-slate-500 dark:text-slate-400">
          {emptyMessage}
        </p>
      )}
      {!loading && !error && transactions.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="pb-2 pr-2 font-medium">Хеш</th>
                <th className="pb-2 pr-2 font-medium">From</th>
                <th className="pb-2 pr-2 font-medium">To</th>
                <th className="pb-2 pr-2 text-right font-medium">Сумма</th>
                <th className="pb-2 text-right font-medium">Дата</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <TxRow key={tx.hash} tx={tx} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
});
