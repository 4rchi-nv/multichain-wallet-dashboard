import { makeAutoObservable } from 'mobx';
import type { PortfolioData, TransactionData } from '@/types';
import { graphqlClient } from '@/graphql/client';
import { PORTFOLIO_QUERY, TRANSACTIONS_QUERY } from '@/graphql/queries';

export type PortfolioState = 'idle' | 'loading' | 'success' | 'error';

export class PortfolioStore {
  address = '';
  portfolio: PortfolioData | null = null;
  transactions: TransactionData[] = [];
  portfolioState: PortfolioState = 'idle';
  portfolioError: string | null = null;
  transactionsLoading = false;
  transactionsError: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setAddress(value: string): void {
    this.address = value.trim();
  }

  setPortfolioLoading(): void {
    this.portfolioState = 'loading';
    this.portfolioError = null;
  }

  setPortfolioSuccess(data: PortfolioData | null): void {
    this.portfolio = data;
    this.portfolioState = 'success';
    this.portfolioError = null;
  }

  setPortfolioError(message: string): void {
    this.portfolioState = 'error';
    this.portfolioError = message;
    this.portfolio = null;
  }

  setPortfolioIdle(): void {
    this.portfolioState = 'idle';
    this.portfolio = null;
    this.portfolioError = null;
  }

  setTransactions(data: TransactionData[]): void {
    this.transactions = data;
    this.transactionsError = null;
  }

  setTransactionsLoading(loading: boolean): void {
    this.transactionsLoading = loading;
  }

  setTransactionsError(message: string): void {
    this.transactionsError = message;
    this.transactions = [];
  }

  async fetchPortfolio(chainId: string): Promise<void> {
    if (!this.address) return;
    this.setPortfolioLoading();
    try {
      const result = await graphqlClient
        .query(PORTFOLIO_QUERY, { address: this.address, chainId })
        .toPromise();
      if (result.error) {
        this.setPortfolioError(result.error.message);
        return;
      }
      const data = result.data?.portfolio ?? null;
      this.setPortfolioSuccess(data);
    } catch (e) {
      this.setPortfolioError(e instanceof Error ? e.message : 'Ошибка загрузки портфеля');
    }
  }

  async fetchTransactions(chainId: string): Promise<void> {
    if (!this.address) return;
    this.setTransactionsLoading(true);
    this.setTransactionsError('');
    try {
      const result = await graphqlClient
        .query(TRANSACTIONS_QUERY, { address: this.address, chainId, limit: 10 })
        .toPromise();
      if (result.error) {
        this.setTransactionsError(result.error.message);
        return;
      }
      const list = result.data?.transactions ?? [];
      this.setTransactions(Array.isArray(list) ? list : []);
    } catch (e) {
      this.setTransactionsError(e instanceof Error ? e.message : 'Ошибка загрузки транзакций');
    } finally {
      this.setTransactionsLoading(false);
    }
  }

  async loadPortfolioAndTransactions(chainId: string): Promise<void> {
    await Promise.all([
      this.fetchPortfolio(chainId),
      this.fetchTransactions(chainId),
    ]);
  }

  clear(): void {
    this.setPortfolioIdle();
    this.transactions = [];
    this.transactionsError = null;
  }
}
