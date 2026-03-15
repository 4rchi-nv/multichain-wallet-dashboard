import { observer } from 'mobx-react-lite';

interface AddressInputProps {
  value: string;
  error: string | null;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export const AddressInput = observer(function AddressInput({
  value,
  error,
  disabled,
  onChange,
  onSubmit,
}: AddressInputProps) {
  return (
    <div className="address-input">
      <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-400">
        Адрес кошелька
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
          placeholder="0x... или Solana-адрес"
          disabled={disabled}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:placeholder:text-slate-500"
          aria-invalid={!!error}
          aria-describedby={error ? 'address-error' : undefined}
        />
        <button
          type="button"
          onClick={onSubmit}
          disabled={disabled}
          className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60 dark:focus:ring-offset-slate-900"
        >
          Показать баланс
        </button>
      </div>
      {error && (
        <p
          id="address-error"
          className="mt-1 text-sm text-red-600 dark:text-red-400"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
});
