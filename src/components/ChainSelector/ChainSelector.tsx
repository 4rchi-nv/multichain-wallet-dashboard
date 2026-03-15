import { observer } from 'mobx-react-lite';
import type { Chain } from '@/types';
import { getChainTypeLabel } from '@/types';

interface ChainSelectorProps {
  chains: Chain[];
  selectedChain: Chain | null;
  loading: boolean;
  error: string | null;
  onSelect: (chain: Chain) => void;
  onLoad: () => void;
}

export const ChainSelector = observer(function ChainSelector({
  chains,
  selectedChain,
  loading,
  error,
  onSelect,
  onLoad,
}: ChainSelectorProps) {
  return (
    <div className="chain-selector">
      <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-400">
        Сеть
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={selectedChain?.id ?? ''}
          onChange={(e) => {
            const c = chains.find((x) => x.id === e.target.value);
            if (c) onSelect(c);
          }}
          onFocus={chains.length === 0 ? onLoad : undefined}
          disabled={loading}
          className="min-w-[180px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
        >
          {chains.length === 0 && !loading && (
            <option value="">Загрузить сети</option>
          )}
          {chains.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({getChainTypeLabel(c.type)})
            </option>
          ))}
        </select>
        {loading && (
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Загрузка…
          </span>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
