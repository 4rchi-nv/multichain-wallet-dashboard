/** REST: GET /api/chains */
export interface ChainNativeCurrency {
  symbol: string;
  decimals: number;
}

export interface Chain {
  id: string;
  name: string;
  chainId: number | null;
  nativeCurrency: ChainNativeCurrency;
  type: 'evm' | 'solana';
}

/** REST: GET /api/prices → { [symbol]: usd } */
export type PricesMap = Record<string, number>;

/** GraphQL: TokenBalanceModel (portfolio native + tokens) */
export interface TokenBalanceModel {
  symbol: string;
  balance: string;
  rawBalance: string;
  decimals: number;
  usdValue: number;
  address?: string | null;
}

/** GraphQL: Portfolio */
export interface PortfolioData {
  address: string;
  chain: string;
  nativeBalance: TokenBalanceModel;
  tokens: TokenBalanceModel[];
  totalUsdValue: number;
}

/** GraphQL: Transaction */
export interface TransactionData {
  hash: string;
  from: string;
  to: string;
  value: string;
  symbol: string;
  timestamp: number;
  status: string;
}

/** Chain type for display (EVM / Solana) */
export function getChainTypeLabel(type: string): string {
  return type === 'solana' ? 'Solana' : 'EVM';
}
