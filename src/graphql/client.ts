import { createClient, fetchExchange } from 'urql';

const getGraphqlUrl = (): string => {
  const base = import.meta.env.VITE_API_URL;
  if (typeof base === 'string' && base) return `${base.replace(/\/$/, '')}/graphql`;
  return '/graphql';
};

export const graphqlClient = createClient({
  url: getGraphqlUrl(),
  exchanges: [fetchExchange],
});
