import { makeAutoObservable } from 'mobx';
import type { Chain } from '@/types';
import { fetchChains } from '@/api/rest';

export class ChainStore {
  chains: Chain[] = [];
  selectedChain: Chain | null = null;
  loading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  get selectedChainId(): string | null {
    return this.selectedChain?.id ?? null;
  }

  get selectedChainType(): 'evm' | 'solana' | null {
    if (!this.selectedChain) return null;
    return this.selectedChain.type as 'evm' | 'solana';
  }

  setSelectedChain(chain: Chain | null): void {
    this.selectedChain = chain;
  }

  setSelectedChainById(id: string): void {
    const chain = this.chains.find((c) => c.id === id) ?? null;
    this.selectedChain = chain;
  }

  async loadChains(): Promise<void> {
    this.loading = true;
    this.error = null;
    try {
      const data = await fetchChains();
      this.chains = data;
      if (data.length > 0 && !this.selectedChain) {
        this.selectedChain = data[0] ?? null;
      }
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Не удалось загрузить сети';
    } finally {
      this.loading = false;
    }
  }
}
