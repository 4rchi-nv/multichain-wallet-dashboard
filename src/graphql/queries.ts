import { gql } from 'urql';

export const PORTFOLIO_QUERY = gql`
  query Portfolio($address: String!, $chainId: String!) {
    portfolio(address: $address, chainId: $chainId) {
      address
      chain
      nativeBalance {
        symbol
        balance
        rawBalance
        decimals
        usdValue
        address
      }
      tokens {
        symbol
        balance
        rawBalance
        decimals
        usdValue
        address
      }
      totalUsdValue
    }
  }
` as import('urql').TypedDocumentNode<
  { portfolio: import('@/types').PortfolioData },
  { address: string; chainId: string }
>;

export const TRANSACTIONS_QUERY = gql`
  query Transactions($address: String!, $chainId: String!, $limit: Int) {
    transactions(address: $address, chainId: $chainId, limit: $limit) {
      hash
      from
      to
      value
      symbol
      timestamp
      status
    }
  }
` as import('urql').TypedDocumentNode<
  { transactions: import('@/types').TransactionData[] },
  { address: string; chainId: string; limit?: number }
>;
