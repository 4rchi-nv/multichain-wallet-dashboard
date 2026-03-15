import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { ChainSelector } from '@/components/ChainSelector';
import { AddressInput } from '@/components/AddressInput';
import { Portfolio } from '@/components/Portfolio';
import { TransactionList } from '@/components/TransactionList';
import { PricesBlock } from '@/components/PricesBlock';
import { ChainStore } from '@/stores/ChainStore';
import { PortfolioStore } from '@/stores/PortfolioStore';
import { getAddressValidationError } from '@/utils/validate';

const chainStore = new ChainStore();
const portfolioStore = new PortfolioStore();

const App = observer(function App() {
  const [addressError, setAddressError] = useState<string | null>(null);
  const chainId = chainStore.selectedChainId;
  const chainType = chainStore.selectedChainType;

  useEffect(() => {
    chainStore.loadChains();
  }, []);

  const handleShowBalance = () => {
    const addr = portfolioStore.address;
    if (!chainType) {
      setAddressError('Выберите сеть');
      return;
    }
    const err = getAddressValidationError(addr, chainType);
    if (err) {
      setAddressError(err);
      return;
    }
    setAddressError(null);
    if (chainId) {
      portfolioStore.loadPortfolioAndTransactions(chainId);
    }
  };

  const handleChainSelect = (chain: import('@/types').Chain) => {
    chainStore.setSelectedChain(chain);
    portfolioStore.clear();
    setAddressError(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white sm:text-3xl">
            Multi-Chain Wallet Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Просмотр балансов в сетях EVM и Solana
          </p>
        </header>

        <div className="mb-8 space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
          <ChainSelector
            chains={chainStore.chains}
            selectedChain={chainStore.selectedChain}
            loading={chainStore.loading}
            error={chainStore.error}
            onSelect={handleChainSelect}
            onLoad={() => chainStore.loadChains()}
          />
          <AddressInput
            value={portfolioStore.address}
            error={addressError}
            disabled={portfolioStore.portfolioState === 'loading'}
            onChange={(v) => {
              portfolioStore.setAddress(v);
              if (addressError) setAddressError(null);
            }}
            onSubmit={handleShowBalance}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Portfolio
              data={portfolioStore.portfolio}
              state={portfolioStore.portfolioState}
              error={portfolioStore.portfolioError}
            />
            <TransactionList
              transactions={portfolioStore.transactions}
              loading={portfolioStore.transactionsLoading}
              error={portfolioStore.transactionsError}
              emptyMessage="Нет последних транзакций"
            />
          </div>
          <div>
            <PricesBlock />
          </div>
        </div>
      </div>
    </div>
  );
});

export default App;
