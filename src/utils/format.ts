/**
 * Format raw balance (wei/lamports string) to human-readable using decimals.
 * Max 6 decimal places, thousands separators. No precision loss: use rawBalance + decimals.
 */
export function formatTokenBalance(rawBalance: string, decimals: number): string {
  if (!rawBalance || decimals < 0) return '0';
  const raw = BigInt(rawBalance);
  if (raw === 0n) return '0';
  const divisor = 10 ** decimals;
  const intPart = raw / BigInt(divisor);
  const fracPart = raw % BigInt(divisor);
  const fracStr = fracPart.toString().padStart(decimals, '0').slice(0, 6);
  const trimmed = fracStr.replace(/0+$/, '') || '0';
  const intStr = intPart.toLocaleString('en-US');
  return trimmed === '0' ? intStr : `${intStr}.${trimmed}`;
}

/** USD with 2 decimals and thousands separator, e.g. $1,234.56 */
export function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Short hash: first 6 + ... + last 4 */
export function shortHash(hash: string, head = 6, tail = 4): string {
  if (!hash || hash.length <= head + tail) return hash;
  return `${hash.slice(0, head)}...${hash.slice(-tail)}`;
}

/** Short address (EVM/Solana) */
export function shortAddress(address: string, head = 6, tail = 4): string {
  return shortHash(address, head, tail);
}

/** Unix timestamp to locale date/time string */
export function formatTimestamp(ts: number): string {
  return new Date(ts * 1000).toLocaleString(undefined, {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}
