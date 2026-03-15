const getBaseUrl = (): string => {
  const url = import.meta.env.VITE_API_URL;
  if (typeof url === 'string' && url) return url.replace(/\/$/, '');
  return '';
};

const base = getBaseUrl();

export async function fetchChains(): Promise<import('@/types').Chain[]> {
  const res = await fetch(`${base}/api/chains`);
  if (!res.ok) throw new Error(`Chains: ${res.status} ${res.statusText}`);
  const data = await res.json();
  return data as import('@/types').Chain[];
}

export async function fetchPrices(symbols: string[]): Promise<import('@/types').PricesMap> {
  if (symbols.length === 0) return {};
  const query = new URLSearchParams({ symbols: symbols.join(',') });
  const res = await fetch(`${base}/api/prices?${query}`);
  if (!res.ok) throw new Error(`Prices: ${res.status} ${res.statusText}`);
  const data = await res.json();
  return data as import('@/types').PricesMap;
}
